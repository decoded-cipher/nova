// Loads the placeholder content from content.mjs into a throwaway Ghost and activates Nova, for the public demo.
// Usage: LOCAL_URL=http://localhost:2369/nova/demo node seed.mjs (build.sh runs it)
//
// It wipes the Ghost at LOCAL_URL, so it refuses port 2368, where the theme's dev/compose.yaml runs the everyday local Ghost.
// The owner's sign-in is saved to .env.

import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as content from './content.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(here, '.env');
const env = await readEnv();
const LOCAL = (process.env.LOCAL_URL || env.LOCAL_URL || '').replace(/\/+$/, '');
if (!LOCAL) fail('Set LOCAL_URL, e.g. http://localhost:2369/nova');
if (new URL(LOCAL).port === '2368') fail('LOCAL_URL is on port 2368, the everyday local Ghost. Seeding would wipe it.');
// Ghost refuses an Origin header with a path in it.
const ORIGIN = new URL(LOCAL).origin;

const SETTINGS = ['title', 'description', 'accent_color', 'navigation', 'secondary_navigation', 'announcement_content',
    'announcement_background', 'announcement_visibility', 'comments_enabled', 'twitter', 'facebook'];
const DAY = 24 * 60 * 60 * 1000;

// ---------- 1. Build a Ghost import file ----------

const id = () => randomBytes(12).toString('hex');
const roleId = id();
const users = content.authors.map((a) => ({ id: id(), email: `${a.slug}@example.com`, status: 'active',
    name: a.name, slug: a.slug, bio: a.bio, location: a.location, website: a.website,
    profile_image: a.avatar && content.photo(a.avatar, 400, 400) }));
const userId = Object.fromEntries(users.map((u) => [u.slug, u.id]));
const tags = content.tags.map((t) => ({ id: id(), name: t.name, slug: t.slug, description: t.description,
    accent_color: t.accent_color, visibility: t.visibility || 'public', feature_image: t.image && content.photo(t.image) }));
const tagId = Object.fromEntries(tags.map((t) => [t.slug, t.id]));

// The newest post is dated yesterday, which is in the past in every time zone, and older ones a few days apart.
const newest = new Date();
newest.setUTCHours(9, 0, 0, 0);
newest.setUTCDate(newest.getUTCDate() - 1);
const items = [];
const postsTags = [];
const postsAuthors = [];
for (const [list, type] of [[content.posts, 'post'], [content.pages, 'page']]) {
    list.forEach((p, i) => {
        const item = {
            id: id(), type, status: 'published', title: p.title, slug: p.slug, html: p.body, custom_excerpt: p.excerpt,
            featured: Boolean(p.featured), visibility: p.visibility || 'public',
            published_at: new Date(newest - (type === 'post' ? i * 2.5 * DAY : 80 * DAY)).toISOString()
        };
        if (p.image) Object.assign(item, { feature_image: content.photo(p.image), feature_image_caption: content.credit(p.image) });
        items.push(item);
        (p.tags || []).forEach((slug, n) => postsTags.push({ post_id: item.id, tag_id: tagId[slug], sort_order: n }));
        [].concat(p.author || 'maya').forEach((slug, n) => postsAuthors.push({ post_id: item.id, author_id: userId[slug], sort_order: n }));
    });
}

const importFile = {
    db: [{
        meta: { exported_on: Date.now(), version: '6.0.0' },
        data: {
            posts: items, tags, posts_tags: postsTags, users, posts_authors: postsAuthors,
            roles: [{ id: roleId, name: 'Author' }],
            roles_users: users.map((u) => ({ role_id: roleId, user_id: u.id }))
        }
    }]
};

// ---------- 2. Load it into the Ghost ----------

let cookie = '';
console.log(`Waiting for ${LOCAL}`);
await waitForGhost();

const setup = await adminApi('GET', 'authentication/setup/');
if (!setup.setup[0].status) {
    env.LOCAL_EMAIL ||= 'owner@example.com';
    env.LOCAL_PASSWORD ||= randomBytes(18).toString('base64url');
    await writeFile(envPath, `LOCAL_EMAIL=${env.LOCAL_EMAIL}\nLOCAL_PASSWORD=${env.LOCAL_PASSWORD}\n`, { mode: 0o600 });
    await adminApi('POST', 'authentication/setup/', {
        setup: [{ name: 'Demo Owner', email: env.LOCAL_EMAIL, password: env.LOCAL_PASSWORD, blogTitle: content.site.title }]
    });
    console.log('  Created the owner account (sign-in details are in .env)');
} else if (!env.LOCAL_EMAIL || !env.LOCAL_PASSWORD) {
    fail('This Ghost is already set up, but .env has no sign-in for it. Reset it with: docker compose down -v');
}
cookie = await signIn();

await adminApi('DELETE', 'db/');
const form = new FormData();
form.append('importfile', new Blob([JSON.stringify(importFile)], { type: 'application/json' }), 'import.json');
const result = await adminApi('POST', 'db/', form);
for (const problem of result.problems || []) console.log(`  Import note: ${problem.message} ${problem.help || ''}`.trimEnd());
await waitForPosts(content.posts.length);
await restoreBigQuotes([...content.posts.map((p) => ['posts', p]), ...content.pages.map((p) => ['pages', p])]);

for (const key of SETTINGS) {
    const value = content.site[key];
    await adminApi('PUT', 'settings/', { settings: [{ key, value: Array.isArray(value) ? JSON.stringify(value) : value }] });
}

const theme = (await adminApi('PUT', 'themes/nova/activate/')).themes[0];
console.log(`Activated theme "${theme.name}"`);
for (const kind of ['errors', 'warnings']) {
    for (const item of theme[kind] || []) console.log(`  Theme ${kind.slice(0, -1)} [${item.code || item.rule}]: ${item.rule.replace(/<[^>]+>/g, '')}`);
}

const current = (await adminApi('GET', 'custom_theme_settings/')).custom_theme_settings;
const missing = Object.keys(content.themeSettings).filter((k) => !current.some((s) => s.key === k));
if (missing.length) fail(`This version of Nova has no ${missing.join(', ')} setting.`);
await adminApi('PUT', 'custom_theme_settings/', {
    custom_theme_settings: current.map((s) => ({ key: s.key, value: s.key in content.themeSettings ? content.themeSettings[s.key] : s.value }))
});
console.log(`Set the site and theme settings. Open ${LOCAL}/`);

// ---------- helpers ----------

async function adminApi(method, endpoint, body) {
    const headers = { Origin: ORIGIN, 'Accept-Version': 'v6.0' };
    if (cookie) headers.Cookie = cookie;
    let payload = body;
    if (body && !(body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
        payload = JSON.stringify(body);
    }
    const res = await fetch(`${LOCAL}/ghost/api/admin/${endpoint}`, { method, headers, body: payload });
    if (res.status === 204) return {};
    const text = await res.text();
    const data = text ? JSON.parse(text) : {};
    if (!res.ok) {
        const msg = data.errors ? data.errors.map((e) => `${e.message} ${e.context || ''}`.trim()).join('; ') : text;
        fail(`${method} ${endpoint}: HTTP ${res.status}: ${msg}`);
    }
    return data;
}

async function signIn() {
    const res = await fetch(`${LOCAL}/ghost/api/admin/session/`, {
        method: 'POST',
        headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: env.LOCAL_EMAIL, password: env.LOCAL_PASSWORD })
    });
    if (!res.ok) fail(`Signing in failed: HTTP ${res.status} ${await res.text()}`);
    const value = (res.headers.getSetCookie().find((c) => c.startsWith('ghost-admin-api-session=')) || '').split(';')[0];
    if (!value) fail('Signing in returned no session cookie.');
    // A brand-new session can be refused for a moment.
    for (let i = 0; i < 10; i++) {
        const me = await fetch(`${LOCAL}/ghost/api/admin/users/me/`, { headers: { Origin: ORIGIN, Cookie: value } });
        if (me.ok) return value;
        await sleep(500);
    }
    fail('Ghost did not accept the new sign-in session.');
}

async function waitForGhost() {
    for (let i = 0; i < 90; i++) {
        try {
            if ((await fetch(`${LOCAL}/ghost/api/admin/site/`)).ok) return;
        } catch {}
        await sleep(2000);
    }
    fail(`No Ghost at ${LOCAL}. Start it with: THEME_DIR=<a Nova checkout> GHOST_URL=${LOCAL}/ docker compose up -d`);
}

// The import finishes in the background.
async function waitForPosts(expected) {
    for (let i = 0; i < 90; i++) {
        const total = (await adminApi('GET', 'posts/?limit=1&filter=status:published&fields=id')).meta.pagination.total;
        if (total >= expected) return console.log(`  Imported ${total} posts`);
        await sleep(2000);
    }
    fail(`The import did not finish: fewer than ${expected} posts after three minutes.`);
}

// Ghost's HTML import turns the big centred quote (kg-blockquote-alt) into a normal one; switch those back, in order.
async function restoreBigQuotes(entries) {
    for (const [resource, source] of entries) {
        const isBig = [...source.body.matchAll(/<blockquote( class="kg-blockquote-alt")?>/g)].map((m) => Boolean(m[1]));
        if (!isBig.includes(true)) continue;
        const local = (await adminApi('GET', `${resource}/slug/${source.slug}/?formats=lexical`))[resource][0];
        const doc = JSON.parse(local.lexical);
        const quotes = doc.root.children.filter((n) => n.type === 'quote' || n.type === 'extended-quote' || n.type === 'aside');
        if (quotes.length !== isBig.length) fail(`The quotes in "${source.slug}" did not line up after the import.`);
        quotes.forEach((n, i) => Object.assign(n, isBig[i] ? { type: 'aside', version: 1 } : {}));
        await adminApi('PUT', `${resource}/${local.id}/`, { [resource]: [{ lexical: JSON.stringify(doc), updated_at: local.updated_at }] });
    }
}

async function readEnv() {
    if (!existsSync(envPath)) return {};
    return Object.fromEntries((await readFile(envPath, 'utf8')).split('\n')
        .map((line) => line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/)).filter(Boolean).map((m) => [m[1], m[2]]));
}

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function fail(message) {
    console.error(message);
    process.exit(1);
}
