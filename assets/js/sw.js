// Shows the notifications the blog's extras service sends for new posts. main.js registers it, with push_url in ?push=.
var API = new URL(self.location.href).searchParams.get('push');

// A newer copy takes over at once instead of waiting for every tab to close.
self.addEventListener('install', function () {
    self.skipWaiting();
});

self.addEventListener('push', function (event) {
    var message = {};
    try { message = event.data.json(); } catch (e) {}
    // Browsers require a notification for every push, so a broken message still shows one.
    event.waitUntil(self.registration.showNotification(message.title || 'New post', {
        body: message.body,
        image: message.image,
        tag: message.tag,
        icon: new URL('../images/apple-touch-icon.png', self.location.href).href,
        data: { url: message.url || new URL('/', self.location.href).href }
    }));
});

self.addEventListener('notificationclick', function (event) {
    // Normalised, so the site's address matches an open tab's, which ends in a slash.
    var url = new URL(event.notification.data.url, self.location.href).href;
    event.notification.close();
    event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (tabs) {
        for (var i = 0; i < tabs.length; i++) {
            if (tabs[i].url === url) return tabs[i].focus();
        }
        return clients.openWindow(url);
    }));
});

// Firefox renews subscriptions by itself now and then. extras gets the new one in place of the old.
self.addEventListener('pushsubscriptionchange', function (event) {
    if (!API) return;
    var old = event.oldSubscription;
    event.waitUntil(Promise.resolve(event.newSubscription || subscribe(old)).then(function (sub) {
        var json = sub.toJSON();
        return fetch(API + '/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ endpoint: json.endpoint, keys: json.keys, replaces: old ? old.endpoint : '' })
        });
    }));
});

function subscribe(old) {
    if (old && old.options.applicationServerKey) return self.registration.pushManager.subscribe(old.options);
    return fetch(API + '/key').then(function (res) { return res.text(); }).then(function (b64) {
        var raw = atob(b64.trim().replace(/-/g, '+').replace(/_/g, '/'));
        var key = Uint8Array.from(raw, function (c) { return c.charCodeAt(0); });
        return self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
    });
}
