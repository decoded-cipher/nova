// Saves the preview Ghost as a static site for GitHub Pages. Subscribe, sign-in and notifications are switched off.
//
// Without LIVE_URL it saves the public demo: search reads saved copies of the Content API's answers, and search
// engines may index it. With LIVE_URL (the Inovus preview) comments and search read from that live blog, a banner
// says what the copy is, and search engines are told to skip it.
//
// GHOST_URL   the preview Ghost, e.g. http://localhost:2369/nova/
// PUBLIC_URL  where the copy is served; its path must match GHOST_URL's, e.g. https://decoded-cipher.github.io/nova/
// LIVE_URL    optional, the live blog, e.g. https://blog.inovuslabs.org/
// THEME_DIR   the Nova checkout the Ghost runs, whose assets are copied
// OUT         output folder (default site)

import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slash = (u) => u.replace(/\/?$/, '/');
const GHOST = slash(required('GHOST_URL'));
const PUBLIC = slash(required('PUBLIC_URL'));
const LIVE = process.env.LIVE_URL ? slash(process.env.LIVE_URL) : null;
const OUT = process.env.OUT || 'site';
const THEME = required('THEME_DIR');

const base = new URL(GHOST);
if (new URL(PUBLIC).pathname !== base.pathname) fail('GHOST_URL and PUBLIC_URL must have the same path.');

// Ghost's own endpoints and feeds, which a static copy cannot serve, and the Markdown copy of each post.
const SKIP = /^(ghost|members|p|email|r|rss|webmentions|unsubscribe|\.ghost|\.well-known)(\/|$)|\.md$/;
const MISSING = `${GHOST}demo-page-that-does-not-exist/`;
const TEXT = /^(text\/|application\/(javascript|json|xml|rss|ld\+json))/;
const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
const what = LIVE ? 'preview' : 'demo';

const seen = new Set();
const queue = [];
const failures = [];
let pages = 0;

// ---------- Crawl ----------

function enqueue(href) {
    const url = new URL(href, GHOST);
    url.hash = '';
    if (!url.href.startsWith(GHOST) && url.href !== GHOST.slice(0, -1)) return;
    if (SKIP.test(url.pathname.slice(base.pathname.length))) return;
    if (seen.has(url.href)) return;
    seen.add(url.href);
    queue.push(url.href);
}

async function visit(url) {
    const res = await fetch(url);
    // A page linked without its final slash is saved only under its full address.
    if (res.url === `${url}/`) return enqueue(res.url);
    if (!res.ok && url !== MISSING) {
        failures.push(`${res.status} ${url}`);
        return;
    }
    const type = res.headers.get('content-type') || '';
    const file = url === MISSING ? path.join(OUT, '404.html') : fileFor(url);
    let body;
    if (type.startsWith('text/html')) {
        const html = await res.text();
        links(html).forEach(enqueue);
        body = page(html, url);
        pages += 1;
    } else if (TEXT.test(type)) {
        const css = await res.text();
        if (type.startsWith('text/css')) cssLinks(css, url).forEach(enqueue);
        body = toPublic(css);
    } else {
        body = Buffer.from(await res.arrayBuffer());
    }
    await save(file, body);
}

// The query (asset versions) is dropped: GitHub Pages ignores it when serving.
function fileFor(url) {
    const rel = decodeURIComponent(new URL(url).pathname.slice(base.pathname.length));
    return path.join(OUT, rel === '' || rel.endsWith('/') ? `${rel}index.html` : rel);
}

async function save(file, body) {
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, body);
}

function links(html) {
    const found = [];
    // Stops at & too: share links carry a page's address followed by &amp;text=.
    const absolute = new RegExp(`${escape(base.origin)}${escape(base.pathname)}[^\\s"'<>()\\\\,&#]*`, 'g');
    for (const m of html.matchAll(absolute)) found.push(m[0]);
    // Not data-push-url: the push service is a separate server, which a static copy has no part of.
    for (const m of html.matchAll(/\s(?:href|src|data-(?!push-url)[\w-]+)="(\/[^"]*)"/g)) found.push(m[1]);
    for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) {
        m[1].split(',').forEach((part) => found.push(part.trim().split(/\s+/)[0]));
    }
    return found.filter((u) => !u.startsWith('//'));
}

function cssLinks(css, from) {
    return [...css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)]
        .map((m) => m[1])
        .filter((u) => !u.startsWith('data:'))
        .map((u) => new URL(u, from).href);
}

// ---------- Page changes ----------

function page(html, url) {
    if (LIVE) {
        html = html.replace(/<script[^>]*data-ghost-comments="[^"]*"[^>]*>/, (tag) => {
            const local = tag.match(/data-post-id="([^"]*)"/)?.[1];
            return tag
                .replace(/data-ghost-comments="[^"]*"/, `data-ghost-comments="${LIVE}"`)
                .replace(/data-api="[^"]*"/, `data-api="${LIVE}ghost/api/content/"`)
                .replace(/data-admin="[^"]*"/, `data-admin="${LIVE}ghost/"`)
                .replace(/data-key="[^"]*"/, `data-key="${liveKey}"`)
                .replace(/data-post-id="[^"]*"/, `data-post-id="${liveIdFor.get(local) || ''}"`);
        });
        // Nova's search reads this tag; its results then link to the live blog, which the script below sends back here.
        html = html.replace(/<script[^>]*data-sodo-search="[^"]*"[^>]*>/, (tag) => tag
            .replace(/data-sodo-search="[^"]*"/, `data-sodo-search="${LIVE}"`)
            .replace(/data-key="[^"]*"/, `data-key="${liveKey}"`));
        const rel = url === MISSING ? '' : new URL(url).pathname.slice(base.pathname.length);
        html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${LIVE}${rel}">`);
    }
    // Portal would call the copy's missing members API; Nova's own popups still open. Portal is also what shows
    // sign-up cards, which Ghost renders hidden.
    html = html.replace(/<script[^>]*portal\.min\.js[^>]*><\/script>/, '');
    html = html.replace(/(<div class="kg-card kg-signup-card[^>]*style="[^"]*)display: none;/g, '$1');
    html = html.replace(OWN_REF, '');
    html = toPublic(html);
    html = html.replace('</head>', `${HEAD}</head>`);
    if (LIVE) html = html.replace(/<body[^>]*>/, (tag) => `${tag}${BANNER}`);
    return html;
}

// Ghost adds ref=<its own host> to the end of outbound links, which here would be the throwaway localhost.
const OWN_REF = new RegExp(`(?:\\?|&amp;|&)ref=${new URL(GHOST).hostname.replace(/\./g, '\\.')}(?=["'#<\\s])`, 'g');

// Ghost writes some addresses without the scheme, such as the sitemap's stylesheet.
function toPublic(text) {
    const from = GHOST.slice(0, -1);
    const to = PUBLIC.slice(0, -1);
    return text.split(from).join(to).split(from.replace(/^https?:/, '')).join(to.replace(/^https?:/, ''));
}

const BANNER = `<div class="demo-banner">Preview of the theme's next version, with posts copied from the live blog on ${today}. Subscribe, sign-in and notifications are off here. <a href="${LIVE}">Go to the live blog</a></div>`;

const HEAD = `${LIVE ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<style>
${LIVE ? `.demo-banner { position: relative; z-index: 60; padding: 8px 16px; background: #15171C; color: #F4F4F1; font: 500 13px/1.45 'Red Hat Text', sans-serif; text-align: center; }
.demo-banner a { color: inherit; text-decoration: underline; text-underline-offset: 2px; }
` : ''}.demo-note { position: fixed; left: 50%; bottom: 24px; z-index: 2147483647; transform: translateX(-50%); max-width: calc(100vw - 32px); padding: 10px 16px; border-radius: 8px; background: #15171C; color: #F4F4F1; font: 500 14px/1.4 'Red Hat Text', sans-serif; box-shadow: 0 6px 24px rgba(0, 0, 0, 0.25); }
/* Clear of the notifications popup in the bottom corner. */
html:has(.push-card:not([hidden])) .demo-note { top: 24px; bottom: auto; }
</style>
<script>
(function () {
    var timer;
    function note(text) {
        var el = document.querySelector('.demo-note') || document.body.appendChild(document.createElement('div'));
        el.className = 'demo-note';
        el.setAttribute('role', 'status');
        el.textContent = text;
        clearTimeout(timer);
        timer = setTimeout(function () { el.remove(); }, 3500);
    }
    document.addEventListener('submit', function (e) {
        if (!e.target.closest('[data-members-form]')) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        note('Subscribe and sign-in are turned off in this ${what}.');
    }, true);
    // Nova's notifications popup and bell show, but nothing is behind them: stopped before the browser asks for permission.
    document.addEventListener('click', function (e) {
        if (!e.target.closest || !e.target.closest('[data-push-on], [data-push-off]')) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        note('Notifications are turned off in this ${what}.');
    }, true);
${LIVE ? `    var LIVE = ${JSON.stringify(LIVE)};
    var HERE = ${JSON.stringify(PUBLIC)};
    // Live-blog links to posts, tags and authors open the copy instead; images, files and Ghost's own pages stay live.
    var STAY = /^(ghost|members|content|r|p|email)\\//;
    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href]');
        if (!a || a.closest('.demo-banner')) return;
        var href = a.href;
        if (href.indexOf(LIVE) !== 0) return;
        var rest = href.slice(LIVE.length);
        if (STAY.test(rest) || /\\.[a-z0-9]+$/i.test(rest.split(/[?#]/)[0])) return;
        e.preventDefault();
        if (a.target === '_blank') window.open(HERE + rest, '_blank', 'noopener');
        else location.href = HERE + rest;
    }, true);
` : ''}})();
</script>
`;

// ---------- Answers a static copy has to have saved ----------

// GitHub Pages ignores the query, so each saved answer must hold everything: under 100 posts, no next page.
async function saveSearch(key) {
    const api = `${GHOST}ghost/api/content/`;
    const requests = {
        posts: 'posts/?limit=100&page=1&fields=title,url,excerpt,published_at&include=authors',
        tags: 'tags/?limit=100&filter=visibility:public&include=count.posts',
        authors: 'authors/?limit=100&include=count.posts'
    };
    for (const [kind, request] of Object.entries(requests)) {
        const body = await text(`${api}${request}&key=${key}`);
        if (JSON.parse(body).meta.pagination.next) fail(`Search can only be saved for up to 100 ${kind}.`);
        await save(path.join(OUT, 'ghost/api/content', kind, 'index.html'), toPublic(body));
    }
}

// Ghost's announcement bar script reads the bar's text from the members API.
async function saveAnnouncement() {
    const res = await fetch(`${GHOST}members/api/announcement/`);
    if (res.ok) await save(path.join(OUT, 'members/api/announcement/index.html'), toPublic(await res.text()));
}

// ---------- Helpers ----------

async function contentKey(site) {
    const key = (await text(site)).match(/data-key="([0-9a-f]{26})"/)?.[1];
    if (!key) fail(`No Content API key on ${site}`);
    return key;
}

async function idsBySlug(site, key) {
    const out = new Map();
    for (const kind of ['posts', 'pages']) {
        for (let page = 1; page; ) {
            const body = JSON.parse(await text(`${site}ghost/api/content/${kind}/?key=${key}&fields=id,slug&limit=100&page=${page}`));
            body[kind].forEach((p) => out.set(p.slug, p.id));
            page = body.meta.pagination.next;
        }
    }
    return out;
}

function locs(xml) {
    return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

async function text(url) {
    const res = await fetch(url);
    if (!res.ok) fail(`${res.status} ${url}`);
    return res.text();
}

function escape(s) {
    return s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
}

function required(name) {
    if (!process.env[name]) fail(`Set ${name}.`);
    return process.env[name];
}

function fail(message) {
    console.error(message);
    process.exit(1);
}

// ---------- Run ----------

const localKey = await contentKey(GHOST);
let liveKey;
let liveIdFor;
if (LIVE) {
    liveKey = await contentKey(LIVE);
    const liveIds = await idsBySlug(LIVE, liveKey);
    const localIds = await idsBySlug(GHOST, localKey);
    // The import gives posts new IDs; comments belong to the live ones.
    liveIdFor = new Map([...localIds].filter(([slug]) => liveIds.has(slug)).map(([slug, id]) => [id, liveIds.get(slug)]));
}

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
// Fonts and the comments stylesheet are only named in CSS and data attributes, so copy the theme's assets whole.
await cp(path.join(THEME, 'assets'), path.join(OUT, 'assets'), { recursive: true });

enqueue(GHOST);
enqueue(MISSING);
const sitemaps = locs(await text(`${GHOST}sitemap.xml`));
for (const sitemap of sitemaps) locs(await text(sitemap)).forEach(enqueue);
if (!LIVE) [`${GHOST}sitemap.xml`, `${GHOST}sitemap.xsl`, ...sitemaps].forEach(enqueue);
while (queue.length) {
    await Promise.all(queue.splice(0, 8).map(visit));
}

await saveAnnouncement();
if (LIVE) {
    console.log(`Saved ${pages} pages and ${seen.size - pages} other files to ${OUT}/`);
} else {
    await saveSearch(localKey);
    await writeFile(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${PUBLIC}sitemap.xml\n`);
    console.log(`Saved ${pages} pages, ${seen.size - pages} other files and the search data to ${OUT}/`);
}
if (failures.length) fail(`These could not be fetched:\n  ${failures.join('\n  ')}`);
