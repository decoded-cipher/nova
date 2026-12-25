// For the Inovus preview: sets Nova's Notifications to "Popup and bell" and its Push url, so the popup and bell show.
// There is no push service behind them: the script snapshot.mjs adds stops "Turn on" before the browser is asked.
// Run after the theme's dev/seed.mjs, with the same --import ./origin.mjs. It signs in with the login that seed wrote to
// dev/.env in THEME_DIR.

import { readFile } from 'node:fs/promises';
import path from 'node:path';

const env = Object.fromEntries((await readFile(path.join(process.env.THEME_DIR || fail('Set THEME_DIR.'), 'dev', '.env'), 'utf8')).split('\n')
    .map((line) => line.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2]]));
const LOCAL = env.LOCAL_URL.replace(/\/$/, '');
const API = `${LOCAL}/ghost/api/admin/custom_theme_settings/`;
const headers = { Origin: LOCAL, 'Content-Type': 'application/json', 'Accept-Version': 'v6.0' };
const VALUES = { notifications: 'Popup and bell', push_url: '/push' };

const login = await fetch(`${LOCAL}/ghost/api/admin/session/`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ username: env.LOCAL_EMAIL, password: env.LOCAL_PASSWORD })
});
headers.Cookie = (login.headers.getSetCookie().find((c) => c.startsWith('ghost-admin-api-session=')) || '').split(';')[0];
if (!headers.Cookie) fail(`Signing in to the preview Ghost failed: HTTP ${login.status}`);

// A brand-new session can be refused for a moment.
let settings;
for (let i = 0; i < 10 && !settings; i++) {
    const res = await fetch(API, { headers });
    if (res.ok) settings = (await res.json()).custom_theme_settings;
    else await new Promise((resolve) => setTimeout(resolve, 500));
}
if (!settings) fail('The preview Ghost did not accept the sign-in.');
const missing = Object.keys(VALUES).filter((key) => !settings.some((s) => s.key === key));
if (missing.length) fail(`This version of Nova has no ${missing.join(' or ')} setting.`);

const res = await fetch(API, {
    method: 'PUT',
    headers,
    body: JSON.stringify({
        custom_theme_settings: settings.map((s) => ({ key: s.key, value: s.key in VALUES ? VALUES[s.key] : s.value }))
    })
});
if (!res.ok) fail(`Setting the notifications settings failed: HTTP ${res.status} ${await res.text()}`);
console.log('Set Notifications to Popup and bell and Push url to /push, so the popup and bell show');

function fail(message) {
    console.error(message);
    process.exit(1);
}
