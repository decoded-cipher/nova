/* Theme: Nova by Inovus Labs, licensed CC BY 4.0: https://github.com/decoded-cipher/nova */
(function () {
    'use strict';

    // Ghost has no language field. A Malayalam post carries the Malayalam tag (is-ml on cards, tag-malayalam
    // on the post page); an untagged post still counts when its title is in Malayalam script.
    var MALAYALAM = /[\u0D00-\u0D7F]/;

    // From {{asset}} in default.hbs, so prism.js carries its own ?v= and a rebuilt copy isn't served from cache.
    var PRISM_URL = document.currentScript.getAttribute('data-prism');
    var PORTAL_CSS = document.currentScript.getAttribute('data-portal-css');
    var PUSH_URL = document.currentScript.getAttribute('data-push-url');
    var PUSH_SW = document.currentScript.getAttribute('data-push-sw');
    var PUSH_POPUP = document.currentScript.hasAttribute('data-push-popup');
    // Some older posts load their own Prism in code injection. This stops it colouring code by itself; Nova's does it.
    window.Prism = window.Prism || {};
    window.Prism.manual = true;

    function fillInitials(root) {
        root.querySelectorAll('[data-initials]').forEach(function (el) {
            if (el.textContent.trim()) return;
            var words = el.getAttribute('data-initials').trim().split(/\s+/).filter(function (w) {
                return /^\p{L}/u.test(w);
            });
            if (!words.length) return;
            var first = words[0].charAt(0);
            var last = words.length > 1 ? words[words.length - 1].charAt(0) : '';
            el.textContent = (first + last).toUpperCase();
        });
    }

    function markMalayalam(scope, titleSelector, textSelectors) {
        var title = scope.querySelector(titleSelector);
        var tagged = scope.classList.contains('is-ml') || scope.classList.contains('tag-malayalam');
        if (!tagged && !(title && MALAYALAM.test(title.textContent))) return;
        scope.classList.add('is-ml');
        textSelectors.forEach(function (sel) {
            scope.querySelectorAll(sel).forEach(function (el) {
                if (MALAYALAM.test(el.textContent)) el.setAttribute('lang', 'ml');
            });
        });
        var pill = scope.querySelector('.pill-ml');
        if (pill) pill.hidden = false;
    }

    function markCards(root) {
        var cards = root.matches && root.matches('[data-card]') ? [root] : root.querySelectorAll('[data-card]');
        cards.forEach(function (card) {
            markMalayalam(card, '.card-title', ['.card-title', '.card-excerpt']);
        });
    }

    function markPost() {
        var post = document.querySelector('[data-post]');
        if (post) markMalayalam(post, '.post-title', ['.post-title', '.post-dek', '.gh-content']);
        document.querySelectorAll('.post-nav-title').forEach(function (el) {
            if (MALAYALAM.test(el.textContent)) el.setAttribute('lang', 'ml');
        });
    }

    // "Originally published on …": names the sites post-origin.hbs has no name for, and hides links back to this site.
    function markOrigin() {
        var note = document.querySelector('[data-origin]');
        if (!note) return;
        note.hidden = note.host === location.host;
        var logo = note.querySelector('[data-origin-logo]');
        if (!logo || note.hidden) return;
        var host = note.hostname.replace(/^www\./, '');
        note.querySelector('[data-origin-host]').textContent = host;
        logo.textContent = host.charAt(0).toUpperCase();
        // Google returns the best icon a site has. One under 64px would look blurry here, so the letter stays.
        var icon = new Image();
        icon.alt = '';
        icon.referrerPolicy = 'no-referrer';
        icon.onload = function () { if (icon.naturalWidth >= 64) logo.replaceChildren(icon); };
        icon.src = 'https://www.google.com/s2/favicons?domain=' + note.hostname + '&sz=128';
    }

    // A part already under "More in this series" is dropped from the topic's list, which then fills from its spares.
    function dedupeRelated() {
        var shown = {};
        document.querySelectorAll('[data-related-series] .card-title a').forEach(function (a) { shown[a.href] = true; });
        document.querySelectorAll('[data-related-topic] [data-card]').forEach(function (card) {
            var a = card.querySelector('.card-title a');
            if (a && shown[a.href]) card.remove();
        });
    }

    // Each writer card shows the two topics most of their posts are in; a tie goes to the more recent topic.
    function writerTopics() {
        document.querySelectorAll('[data-writer-topics]').forEach(function (slot) {
            var source = slot.parentNode.querySelector('template[data-writer-topics-source]');
            if (!source) return;
            var seen = {};
            var order = [];
            Array.prototype.forEach.call(source.content.children, function (pill) {
                var slug = pill.getAttribute('data-slug');
                if (!seen[slug]) {
                    seen[slug] = { pill: pill, count: 0 };
                    order.push(slug);
                }
                seen[slug].count += 1;
            });
            order.sort(function (a, b) { return seen[b].count - seen[a].count; });
            order.slice(0, 2).forEach(function (slug) {
                slot.appendChild(document.importNode(seen[slug].pill, true));
            });
        });
    }

    function authorTags() {
        var nav = document.querySelector('[data-author-tags]');
        var source = document.querySelector('template[data-author-tags-source]');
        if (!nav || !source) return;
        var cards = Array.prototype.slice.call(document.querySelectorAll('[data-feed] [data-card]'));
        var seen = {};
        var order = [];
        Array.prototype.forEach.call(source.content.children, function (chip) {
            var slug = chip.getAttribute('data-slug');
            if (!seen[slug]) {
                seen[slug] = { chip: chip, count: 0 };
                order.push(slug);
            }
            seen[slug].count += 1;
        });
        if (order.length < 2) return;
        var browse = (nav.getAttribute('data-browse-tags') || '').split(/[\s,]+/);
        function isBrowse(slug) { return browse.indexOf(slug) !== -1; }
        order.sort(function (a, b) { return isBrowse(a) - isBrowse(b) || seen[b].count - seen[a].count; });

        var all = document.createElement('a');
        all.className = 'chip';
        all.href = location.pathname;
        all.textContent = 'All';
        var chips = [all];
        order.forEach(function (slug) {
            var chip = document.importNode(seen[slug].chip, true);
            chip.href = location.pathname + '?tag=' + encodeURIComponent(slug);
            chips.push(chip);
        });

        function show(slug) {
            if (!seen[slug]) slug = '';
            cards.forEach(function (card) {
                var tags = (card.getAttribute('data-tags') || '').split(' ');
                card.hidden = !!slug && tags.indexOf(slug) === -1;
            });
            chips.forEach(function (chip, i) {
                var on = i === 0 ? !slug : order[i - 1] === slug;
                chip.classList.toggle('chip-on', on);
                if (on) chip.setAttribute('aria-current', 'true');
                else chip.removeAttribute('aria-current');
            });
        }

        chips.forEach(function (chip, i) {
            chip.addEventListener('click', function (e) {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                var slug = i === 0 ? '' : order[i - 1];
                history.replaceState(null, '', chip.href);
                show(slug);
            });
            nav.appendChild(chip);
        });
        show(new URLSearchParams(location.search).get('tag') || '');
        nav.hidden = false;
        var active = nav.querySelector('.chip-on');
        if (active && active !== all) nav.scrollLeft += active.getBoundingClientRect().left - nav.getBoundingClientRect().left - 16;
    }

    function menu() {
        var header = document.querySelector('[data-header]');
        var button = document.querySelector('[data-menu-toggle]');
        var nav = document.getElementById('site-nav');
        if (!header || !button || !nav) return;
        var openedAt = 0;
        var fits = true;

        function set(open) {
            header.classList.toggle('is-open', open);
            button.setAttribute('aria-expanded', open ? 'true' : 'false');
            button.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
            if (!open) return;
            openedAt = window.scrollY;
            fits = nav.getBoundingClientRect().bottom <= window.innerHeight;
        }

        button.addEventListener('click', function () {
            set(!header.classList.contains('is-open'));
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && header.classList.contains('is-open')) {
                set(false);
                button.focus();
            }
        });

        document.addEventListener('pointerdown', function (e) {
            if (header.classList.contains('is-open') && !nav.contains(e.target) && !button.contains(e.target)) set(false);
        });

        // A menu taller than the screen stays open, since scrolling is the only way to reach its end.
        window.addEventListener('scroll', function () {
            if (header.classList.contains('is-open') && fits && Math.abs(window.scrollY - openedAt) > 10) set(false);
        }, { passive: true });
    }

    function loadMore() {
        var button = document.querySelector('[data-load-more]');
        var feed = document.querySelector('[data-feed]');
        var count = document.querySelector('[data-load-count]');
        if (!button || !feed) return;

        var wrap = button.closest('[data-load-more-wrap]');
        var total = count ? parseInt(count.getAttribute('data-total'), 10) : 0;

        function showCount() {
            if (!count || !total) return;
            var shown = document.querySelectorAll('.top [data-card], [data-feed] [data-card]').length;
            count.textContent = 'Showing ' + Math.min(shown, total) + ' of ' + total;
        }

        showCount();

        // Ghost serves 15 posts a page, which on the home page fill the top three and three rows of four.
        // Each batch adds 12, three more rows; the rest of a fetched page waits for the next batch.
        var BATCH = 12;
        var waiting = [];
        var nextUrl = button.href;
        var observer = null;

        function fetchUntilFull() {
            if (waiting.length >= BATCH || !nextUrl) return Promise.resolve();
            return fetch(nextUrl, { headers: { Accept: 'text/html' } })
                .then(function (res) {
                    if (!res.ok) throw new Error('HTTP ' + res.status);
                    return res.text();
                })
                .then(function (html) {
                    var doc = new DOMParser().parseFromString(html, 'text/html');
                    var next = doc.querySelector('[data-load-more]');
                    waiting = waiting.concat(Array.prototype.slice.call(doc.querySelectorAll('[data-feed] [data-card]')));
                    nextUrl = next ? new URL(next.getAttribute('href'), nextUrl).href : null;
                    if (nextUrl) button.href = nextUrl;
                    return fetchUntilFull();
                });
        }

        function showWaiting(focus) {
            var firstNew = null;
            waiting.splice(0, BATCH).forEach(function (card) {
                var node = document.adoptNode(card);
                feed.appendChild(node);
                fillInitials(node);
                markCards(node);
                if (!firstNew) firstNew = node;
            });
            showCount();

            // After a click, keyboard and screen reader users continue from the first new post.
            // Posts loaded by scrolling leave focus where the reader has it.
            var link = focus && firstNew && firstNew.querySelector('a');
            if (link) link.focus({ preventScroll: true });
        }

        function stopScrolling() {
            if (observer) observer.disconnect();
            observer = null;
            wrap.classList.remove('is-auto');
        }

        function load(fromClick) {
            if (wrap.classList.contains('is-loading')) return;
            wrap.classList.add('is-loading');

            fetchUntilFull()
                .then(function () {
                    showWaiting(fromClick);
                })
                .catch(function () {
                    // Going to the next page would skip the posts still waiting, so those show first.
                    // A load started by scrolling never leaves the page: it stops and the button comes back.
                    if (waiting.length) showWaiting(fromClick);
                    else if (fromClick) window.location.href = nextUrl;
                    stopScrolling();
                })
                .finally(function () {
                    wrap.classList.remove('is-loading');
                    if (!waiting.length && !nextUrl) {
                        button.remove();
                        stopScrolling();
                    } else if (observer) {
                        // Observed afresh, so a wrap still in range after this batch asks for the next one.
                        observer.unobserve(wrap);
                        observer.observe(wrap);
                    }
                });
        }

        button.addEventListener('click', function (e) {
            e.preventDefault();
            load(true);
        });

        // As on Ruby, the next posts load as the reader nears the end, and the button gives way to a spinner.
        // The link stays in the page for readers without scripts.
        if (window.IntersectionObserver && !wrap.hasAttribute('data-load-more-button')) {
            wrap.classList.add('is-auto');
            observer = new IntersectionObserver(function (entries) {
                if (entries[entries.length - 1].isIntersecting) load(false);
            }, { rootMargin: '0px 0px 600px 0px' });
            observer.observe(wrap);
        }
    }

    function copyLinks() {
        document.querySelectorAll('[data-copy-link]').forEach(function (button) {
            var label = button.querySelector('[data-copy-label]') || button;
            var text = label.textContent;
            button.addEventListener('click', function () {
                if (!navigator.clipboard) return;
                navigator.clipboard.writeText(button.getAttribute('data-copy-link')).then(function () {
                    label.textContent = 'Link copied';
                    setTimeout(function () { label.textContent = text; }, 2000);
                });
            });
        });
    }

    function nativeShare() {
        if (!navigator.share) return;
        document.querySelectorAll('[data-native-share]').forEach(function (button) {
            button.hidden = false;
            button.addEventListener('click', function () {
                // Closing the share sheet rejects the promise; that's not an error worth showing.
                navigator.share({
                    title: button.getAttribute('data-share-title'),
                    url: button.getAttribute('data-native-share')
                }).then(function () {
                    var dialog = button.closest('dialog');
                    if (dialog) dialog.close();
                }).catch(function () {});
            });
        });
    }

    // A post image opens full screen, and so does a diagram.
    // Gallery images page through their own gallery; linked images keep their link.
    function lightbox() {
        var content = document.querySelector('.gh-content');
        if (!content) return;
        var images = content.querySelectorAll('.kg-image-card > img.kg-image, .kg-gallery-image > img');
        if (!images.length && !content.querySelector('.diagram')) return;

        var icon = function (paths) {
            return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
        };
        var box = document.createElement('div');
        box.className = 'lightbox';
        box.hidden = true;
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.setAttribute('aria-label', 'Image viewer');
        box.innerHTML =
            '<span class="lightbox-count" aria-live="polite"></span>' +
            '<span class="lightbox-loader" role="img" aria-label="Loading"></span>' +
            '<button class="lightbox-zoom" type="button"></button>' +
            '<button class="lightbox-close" type="button" aria-label="Close (Esc)">' + icon('<path d="M6 6l12 12"/><path d="M18 6L6 18"/>') + '</button>' +
            '<button class="lightbox-prev" type="button" aria-label="Previous image">' + icon('<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>') + '</button>' +
            '<button class="lightbox-next" type="button" aria-label="Next image">' + icon('<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>') + '</button>' +
            '<figure class="lightbox-figure"><img alt=""><div class="lightbox-diagram"></div><figcaption></figcaption></figure>';
        document.body.appendChild(box);

        var photo = box.querySelector('.lightbox-figure img');
        var plate = box.querySelector('.lightbox-diagram');
        // Whichever of the two is showing.
        var view = photo;
        var caption = box.querySelector('figcaption');
        var count = box.querySelector('.lightbox-count');
        var zoomButton = box.querySelector('.lightbox-zoom');
        var set = [];
        var index = 0;
        var opener = null;
        // The full-size image on its way, if any.
        var loading = null;
        var scale = 1;
        var tx = 0;
        var ty = 0;
        photo.draggable = false;

        // Zoom is a transform on the image, so layout (offset*) still gives its unzoomed box.
        function levels() {
            var fit = view.offsetWidth ? (view === plate ? drawnWidth(plate) : photo.naturalWidth) / view.offsetWidth : 0;
            return { fit: fit, toggle: Math.min(Math.max(fit, 2), 3), max: Math.max(fit, 4) };
        }

        function baseCentre() {
            return { x: view.offsetLeft + view.offsetWidth / 2, y: view.offsetTop + view.offsetHeight / 2 };
        }

        // Keeps the image as close to where it was as it can while the screen stays covered (or the image stays in view).
        function clampAxis(value, size, centre, viewport) {
            var a = size / 2 - centre;
            var b = viewport - size / 2 - centre;
            return Math.min(Math.max(value, Math.min(a, b)), Math.max(a, b));
        }

        function setZoom(s, x, y) {
            var c = baseCentre();
            scale = s > 1.01 ? s : 1;
            tx = scale > 1 ? clampAxis(x, view.offsetWidth * scale, c.x, box.clientWidth) : 0;
            ty = scale > 1 ? clampAxis(y, view.offsetHeight * scale, c.y, box.clientHeight) : 0;
            view.style.transform = scale > 1 ? 'translate(' + tx + 'px, ' + ty + 'px) scale(' + scale + ')' : '';
            box.classList.toggle('is-zoomed', scale > 1);
            zoomButton.setAttribute('aria-label', scale > 1 ? 'Zoom out' : 'Zoom in');
            zoomButton.innerHTML = icon('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/><path d="M8 11h6"/>' + (scale > 1 ? '' : '<path d="M11 8v6"/>'));
        }

        // Zooms to s, keeping the point (px, py) of the screen still.
        function zoomAt(s, px, py) {
            var c = baseCentre();
            var k = s / scale;
            setZoom(s, px - (px - c.x - tx) * k - c.x, py - (py - c.y - ty) * k - c.y);
        }

        function toggleZoom(px, py) {
            if (scale > 1) setZoom(1, 0, 0);
            else zoomAt(levels().toggle, px, py);
        }

        // The widest srcset candidate, so the full screen view isn't a blurry thumbnail.
        function largest(img) {
            var best = img.currentSrc || img.src;
            var bestWidth = 0;
            (img.getAttribute('srcset') || '').split(',').forEach(function (part) {
                var bits = part.trim().split(/\s+/);
                var width = parseInt(bits[1], 10) || 0;
                if (bits[0] && width > bestWidth) {
                    best = bits[0];
                    bestWidth = width;
                }
            });
            return best;
        }

        // An image host can send a smaller copy than was uploaded, and the width Ghost saved gives that away.
        // Cloudflare, which does this for a site that asks, also serves the full size, without the photo's location data.
        // From any other host the request fails and the page's copy stays.
        function loadFull(img) {
            var url = new URL(largest(img), location.href);
            if (img.naturalWidth >= Number(img.getAttribute('width')) || url.pathname.indexOf('/cdn-cgi/') === 0) return;
            var full = loading = new Image();
            box.classList.add('is-loading');
            full.src = url.origin + '/cdn-cgi/image/format=auto,quality=90,metadata=none' + url.pathname + url.search;
            full.decode().then(function () {
                if (box.hidden || set[index] !== img || full.naturalWidth <= photo.naturalWidth) return;
                photo.src = full.src;
                return photo.decode().then(function () { setZoom(scale, tx, ty); });
            }).catch(function () {}).then(function () {
                if (loading === full) stopLoading();
            });
        }

        function stopLoading() {
            loading = null;
            box.classList.remove('is-loading');
        }

        // The viewer is dark in both themes, so on a light page the diagram is drawn again in its dark colours.
        function showDiagram(diagram) {
            function place(light) {
                // The drawing itself, since as an image it would lose the theme's fonts.
                var svg = plate.querySelector('svg');
                plate.classList.toggle('is-light', light);
                plate.style.setProperty('--width', svg.viewBox.baseVal.width);
                plate.style.setProperty('--ratio', svg.viewBox.baseVal.width / svg.viewBox.baseVal.height);
            }
            function copy(light) {
                plate.replaceChildren(diagram.querySelector('svg').cloneNode(true));
                place(light);
            }
            if (!diagram.drawDark) return copy(diagram.classList.contains('is-fixed-light'));
            plate.replaceChildren();
            box.classList.add('is-loading');
            diagram.drawDark().then(function (svg) {
                if (box.hidden || set[index] !== diagram) return;
                plate.innerHTML = svg;
                place(false);
            }).catch(function () { copy(true); }).then(stopLoading);
        }

        function show(i) {
            index = (i + set.length) % set.length;
            setZoom(1, 0, 0);
            stopLoading();
            var img = set[index];
            var diagram = img.matches('.diagram');
            view = diagram ? plate : photo;
            photo.hidden = diagram;
            plate.hidden = !diagram;
            if (diagram) {
                showDiagram(img);
                caption.hidden = true;
                count.textContent = '';
                return;
            }
            var figure = img.closest('figure');
            var text = figure && figure.querySelector('figcaption');
            photo.src = largest(img);
            loadFull(img);
            photo.alt = img.alt || '';
            caption.textContent = text ? text.textContent.trim() : '';
            caption.hidden = !caption.textContent;
            count.textContent = set.length > 1 ? (index + 1) + ' / ' + set.length : '';
        }

        function open(img) {
            var gallery = img.closest('.kg-gallery-card');
            set = gallery ? Array.prototype.slice.call(gallery.querySelectorAll('.kg-gallery-image > img')) : [img];
            box.setAttribute('aria-label', img.matches('.diagram') ? 'Diagram viewer' : 'Image viewer');
            box.classList.toggle('is-single', set.length < 2);
            opener = img;
            show(set.indexOf(img));
            box.hidden = false;
            document.documentElement.classList.add('lightbox-open');
            box.querySelector('.lightbox-close').focus();
        }

        function close() {
            box.hidden = true;
            stopLoading();
            photo.removeAttribute('src');
            plate.replaceChildren();
            document.documentElement.classList.remove('lightbox-open');
            if (opener) opener.focus({ preventScroll: true });
        }

        images.forEach(function (img) {
            // An empty alt marks an image as decorative, which clashes with the button role; the label names it instead.
            if (img.getAttribute('alt') === '') img.removeAttribute('alt');
            img.setAttribute('tabindex', '0');
            img.setAttribute('role', 'button');
            img.setAttribute('aria-label', 'Open image' + (img.alt ? ': ' + img.alt : ''));
            img.addEventListener('click', function () { open(img); });
            img.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    open(img);
                }
            });
        });

        content.addEventListener('click', function (e) {
            var diagram = e.target.closest('.diagram');
            if (!diagram || !diagram.querySelector('svg') || e.target.closest('a')) return;
            open(diagram);
            opener = diagram.querySelector('.diagram-open');
        });

        box.querySelector('.lightbox-close').addEventListener('click', close);
        box.querySelector('.lightbox-prev').addEventListener('click', function () { show(index - 1); });
        box.querySelector('.lightbox-next').addEventListener('click', function () { show(index + 1); });
        zoomButton.addEventListener('click', function () {
            var c = baseCentre();
            toggleZoom(c.x, c.y);
        });
        var dragged = false;
        box.addEventListener('click', function (e) {
            if (dragged) return;
            if (e.target === box || e.target.classList.contains('lightbox-figure')) close();
        });

        document.addEventListener('keydown', function (e) {
            if (box.hidden) return;
            if (e.key === 'Escape') close();
            else if (e.key === 'ArrowLeft' && set.length > 1) show(index - 1);
            else if (e.key === 'ArrowRight' && set.length > 1) show(index + 1);
            else if (e.key === 'Tab') {
                // Keep focus inside the viewer while it is open.
                var buttons = Array.prototype.filter.call(box.querySelectorAll('button'), function (b) { return b.offsetParent; });
                var first = buttons[0];
                var last = buttons[buttons.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
        });

        // Click (mouse) or double-tap (touch) the image to zoom; drag to pan when zoomed, swipe to page when not; pinch to zoom.
        var pointers = new Map();
        var drag = null;
        var pinch = null;
        var lastTap = null;

        function points() {
            var p = Array.from(pointers.values());
            return { mid: { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 }, dist: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1 };
        }

        box.addEventListener('pointerdown', function (e) {
            if (e.target.closest('button') || e.button > 0) return;
            dragged = false;
            pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (pointers.size === 1) {
                drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty, moved: false, onImage: view.contains(e.target) };
            } else if (pointers.size === 2) {
                var p = points();
                pinch = { dist: p.dist, scale: scale, mid: p.mid };
                drag.moved = true;
            }
        });

        box.addEventListener('pointermove', function (e) {
            if (!pointers.has(e.pointerId)) return;
            pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (pinch && pointers.size === 2) {
                var p = points();
                box.classList.add('is-dragging');
                setZoom(scale, tx + p.mid.x - pinch.mid.x, ty + p.mid.y - pinch.mid.y);
                zoomAt(Math.min(Math.max(pinch.scale * p.dist / pinch.dist, 1), levels().max), p.mid.x, p.mid.y);
                pinch.mid = p.mid;
                return;
            }
            var dx = e.clientX - drag.x;
            var dy = e.clientY - drag.y;
            if (!drag.moved && Math.hypot(dx, dy) < 6) return;
            drag.moved = true;
            box.classList.add('is-dragging');
            if (scale > 1) setZoom(scale, drag.tx + dx, drag.ty + dy);
        });

        function release(e) {
            if (!pointers.delete(e.pointerId)) return;
            if (pointers.size === 1 && pinch) {
                // One finger lifted mid-pinch: carry on panning with the other.
                var rest = pointers.values().next().value;
                pinch = null;
                drag = { x: rest.x, y: rest.y, tx: tx, ty: ty, moved: true, onImage: false };
                return;
            }
            if (pointers.size) return;
            pinch = null;
            box.classList.remove('is-dragging');
            if (drag.moved) {
                dragged = true;
                var dx = e.clientX - drag.x;
                if (scale === 1 && e.type === 'pointerup' && set.length > 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - drag.y)) {
                    show(index + (dx < 0 ? 1 : -1));
                }
                return;
            }
            if (!drag.onImage || e.type !== 'pointerup') return;
            if (e.pointerType === 'mouse') {
                toggleZoom(e.clientX, e.clientY);
            } else if (lastTap && e.timeStamp - lastTap.time < 300 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) {
                lastTap = null;
                toggleZoom(e.clientX, e.clientY);
            } else {
                lastTap = { time: e.timeStamp, x: e.clientX, y: e.clientY };
            }
        }

        box.addEventListener('pointerup', release);
        box.addEventListener('pointercancel', release);

        // Trackpad pinches arrive as ctrl + wheel; a plain scroll pans a zoomed image.
        var wheelTimer;
        box.addEventListener('wheel', function (e) {
            e.preventDefault();
            box.classList.add('is-dragging');
            clearTimeout(wheelTimer);
            wheelTimer = setTimeout(function () { box.classList.remove('is-dragging'); }, 150);
            if (e.ctrlKey) {
                var step = Math.exp(-Math.min(Math.max(e.deltaY, -50), 50) * 0.01);
                zoomAt(Math.min(Math.max(scale * step, 1), levels().max), e.clientX, e.clientY);
            } else if (scale > 1) {
                setZoom(scale, tx - e.deltaX, ty - e.deltaY);
            }
        }, { passive: false });

        window.addEventListener('resize', function () {
            if (!box.hidden) setZoom(1, 0, 0);
        });
    }

    // Ghost stores video embeds at the provider's preview size (YouTube's is 200×113). Scale them to the column
    // at their own shape; CSS can't read the shape from the width and height attributes.
    function videoEmbeds() {
        var hosts = /(^|\.)(youtube\.com|youtube-nocookie\.com|vimeo\.com|dailymotion\.com|loom\.com|wistia\.(com|net)|streamable\.com)$/;
        document.querySelectorAll('.gh-content iframe[width][height]').forEach(function (frame) {
            var width = frame.getAttribute('width');
            var height = frame.getAttribute('height');
            var host = '';
            try { host = new URL(frame.src).hostname; } catch (e) {}
            if (!/^\d+$/.test(width) || !/^\d+$/.test(height)) return;
            if (!hosts.test(host)) {
                // A fixed-size embed card (a GIF, say) narrows with its shape; an iframe in an HTML card keeps its height.
                if (!frame.closest('.kg-embed-card')) return;
                frame.style.aspectRatio = width + ' / ' + height;
                frame.classList.add('sized-embed');
                return;
            }
            frame.style.aspectRatio = width + ' / ' + height;
            frame.classList.add('video-embed');
            if (+height > +width) frame.classList.add('is-portrait');
        });
    }

    // A portrait video card, as phones record them, would stand almost twice as tall as the column is wide.
    // It narrows to a phone's shape instead. Ghost sets its height as padding, which can't follow a narrower width,
    // so CSS drops that and keeps this shape.
    function videoCards() {
        document.querySelectorAll('.gh-content .kg-video-card video[width][height]').forEach(function (video) {
            var width = +video.getAttribute('width');
            var height = +video.getAttribute('height');
            if (!(width > 0 && height > width)) return;
            video.parentElement.style.aspectRatio = width + ' / ' + height;
            video.closest('.kg-video-card').classList.add('is-portrait');
        });
    }

    // The language set on a code block in Ghost's editor, as written there: "CSS", "Dockerfile", "c++".
    function codeLanguage(code) {
        return ((code.className.match(/language-([\w+#-]+)/) || [])[1] || '').toLowerCase();
    }

    // Each code block gets a bar on top with its language and a Copy button, so the button never covers code.
    function codeBlocks() {
        if (!navigator.clipboard) return;
        document.querySelectorAll('.gh-content pre > code').forEach(function (code) {
            var pre = code.parentElement;
            var block = document.createElement('div');
            block.className = 'code-block';
            var bar = document.createElement('div');
            bar.className = 'code-bar';
            var lang = codeLanguage(code);
            if (lang) {
                var label = document.createElement('span');
                label.className = 'code-lang';
                label.textContent = lang;
                bar.appendChild(label);
            }
            var button = document.createElement('button');
            button.className = 'code-copy';
            button.type = 'button';
            button.textContent = 'Copy';
            button.setAttribute('aria-label', 'Copy code');
            bar.appendChild(button);
            pre.parentNode.insertBefore(block, pre);
            block.appendChild(bar);
            block.appendChild(pre);

            var timer;
            button.addEventListener('click', function () {
                navigator.clipboard.writeText(code.textContent).then(function () {
                    button.textContent = 'Copied';
                    button.classList.add('is-done');
                    clearTimeout(timer);
                    timer = setTimeout(function () {
                        button.textContent = 'Copy';
                        button.classList.remove('is-done');
                    }, 2000);
                });
            });
        });
    }

    // Names writers use that Prism knows by another name. Prism's own aliases (js, ts, sh, yml, py, html…) need no entry.
    var CODE_ALIASES = {
        'c++': 'cpp', 'c#': 'csharp', golang: 'go', zsh: 'bash', console: 'shell-session', terminal: 'shell-session',
        ps1: 'powershell', pwsh: 'powershell', bat: 'batch', cmd: 'batch', jsonc: 'json', conf: 'ini', env: 'properties'
    };
    var PLAIN_CODE = ['text', 'txt', 'plain', 'plaintext', 'none', 'output', 'log', 'mermaid'];

    // Code with a language set is coloured by Prism, fetched only on pages that have some.
    // A language Prism doesn't know stays as plain text, with its label.
    function highlightCode() {
        var blocks = Array.prototype.filter.call(document.querySelectorAll('.gh-content pre > code'), function (code) {
            var lang = codeLanguage(code);
            return lang && PLAIN_CODE.indexOf(lang) === -1;
        });
        if (!blocks.length) return;
        var script = document.createElement('script');
        script.src = PRISM_URL;
        script.onload = function () {
            blocks.forEach(function (code) {
                var lang = codeLanguage(code);
                lang = CODE_ALIASES[lang] || lang;
                var grammar = window.Prism.languages[lang];
                // Not highlightElement: it would add the language class to <pre> too, and a post's own Prism theme styles that.
                if (grammar) code.innerHTML = window.Prism.highlight(code.textContent, grammar, lang);
            });
        };
        document.head.appendChild(script);
    }

    // Mermaid diagrams, written as a code block set to "mermaid" or as <div class="mermaid"> in an HTML card.
    // Mermaid is too big to ship with the theme for a few posts, so it comes from jsDelivr, at this tested version,
    // and only on pages that have a diagram.
    var MERMAID_URL = 'https://cdn.jsdelivr.net/npm/mermaid@12.4.1/dist/mermaid.esm.min.mjs';

    // Nova's colours as plain hex, since Mermaid can't read CSS variables.
    var DIAGRAM_COLOURS = {
        light: { bg: '#FFFFFF', node: '#EEF5FF', border: '#9DB8DA', text: '#15171C', line: '#62666E', group: '#F7F7F5', groupLine: '#DADBD6', note: '#FBEFD9', shadow: 'rgba(21, 23, 28, 0.1)' },
        dark: { bg: '#131417', node: '#232C38', border: '#4F6684', text: '#F1F1EC', line: '#9B9EA5', group: '#202227', groupLine: '#34373E', note: '#3A3326', shadow: 'rgba(0, 0, 0, 0.45)' }
    };
    // Pie slices. Mermaid's own come from the colours above, where two are the same grey. Neighbours differ in hue,
    // and each is light or dark enough for the text drawn on it.
    var PIE_COLOURS = {
        light: ['#A9C4EC', '#9FD6CB', '#F0CF8A', '#EFAABC', '#C5B5E8', '#B5D6A3', '#F3BB91', '#C3C7CE', '#A6D8EE', '#DDB0D8', '#D3D29A', '#DCC3AA'],
        dark: ['#34507A', '#1F5E55', '#6E5420', '#74374A', '#4D3F75', '#3C5A2F', '#7A4626', '#464B54', '#235A70', '#643A63', '#5A5A26', '#5E4A36']
    };

    function drawnWidth(box) {
        var svg = box.querySelector('svg');
        return svg && svg.viewBox && svg.viewBox.baseVal ? svg.viewBox.baseVal.width : 0;
    }

    function diagrams() {
        var items = [];
        document.querySelectorAll('.gh-content pre > code').forEach(function (code) {
            if (codeLanguage(code) === 'mermaid') items.push({ el: code.parentElement, text: code.textContent });
        });
        document.querySelectorAll('.gh-content .mermaid').forEach(function (el) {
            // From innerHTML, decoded, since textContent would drop the <br> in a label.
            var decoder = document.createElement('textarea');
            decoder.innerHTML = el.innerHTML;
            items.push({ el: el, text: decoder.value });
        });
        if (!items.length) return;

        // Replacing each one also takes away the .mermaid class that a post's own Mermaid script looks for,
        // so that script, which still runs, finds nothing to draw a second time.
        items.forEach(function (item) {
            item.text = item.text.trim();
            item.box = document.createElement('div');
            item.box.className = 'diagram is-loading';
            item.el.replaceWith(item.box);
            // Colours a writer gives boxes are picked for a light page. Without a text colour as well,
            // the dark theme's light text would land on them, so such a diagram stays light in dark mode.
            item.fixedLight = item.text.split('\n').some(function (line) {
                return /^\s*(classDef|style)\s.*\bfill\s*:/.test(line) && !/\bcolor\s*:/.test(line);
            });
        });

        function showSource(item) {
            var pre = document.createElement('pre');
            var code = document.createElement('code');
            code.textContent = item.text;
            pre.appendChild(code);
            item.box.className = 'diagram-source';
            item.box.replaceChildren(pre);
        }

        Promise.all([import(MERMAID_URL), document.fonts ? document.fonts.ready : null]).then(function (loaded) {
            var mermaid = loaded[0].default;
            var font = getComputedStyle(document.body).fontFamily;
            var drawn = 0;
            var queue = Promise.resolve();

            // Draws one in the light or dark colours, inside host, so Mermaid measures its text with the page's styles.
            function render(item, light, host) {
                var c = DIAGRAM_COLOURS[light ? 'light' : 'dark'];
                var vars = {
                    darkMode: !light, background: c.bg, fontFamily: font, fontSize: '15px',
                    primaryColor: c.node, primaryBorderColor: c.border, primaryTextColor: c.text,
                    secondaryColor: c.group, tertiaryColor: c.group, lineColor: c.line, textColor: c.text,
                    clusterBkg: c.group, clusterBorder: c.groupLine, edgeLabelBackground: c.bg,
                    noteBkgColor: c.note, noteBorderColor: c.groupLine, noteTextColor: c.text,
                    // Mermaid's own shadow is a fixed light grey, which glows on a dark page.
                    dropShadow: 'drop-shadow(1px 2px 2px ' + c.shadow + ')', useGradient: false,
                    // Mermaid draws slices see-through, with black outlines.
                    pieOpacity: '1', pieStrokeColor: c.bg, pieOuterStrokeColor: c.bg,
                    pieTitleTextColor: c.text, pieSectionTextColor: c.text, pieLegendTextColor: c.text
                };
                PIE_COLOURS[light ? 'light' : 'dark'].forEach(function (colour, i) { vars['pie' + (i + 1)] = colour; });
                mermaid.initialize({
                    startOnLoad: false,
                    securityLevel: 'strict',
                    suppressErrorRendering: true,
                    theme: 'base',
                    fontFamily: font,
                    themeVariables: vars
                });
                var id = 'diagram-' + (++drawn);
                return mermaid.render(id, item.text, host).catch(function (error) {
                    var stray = document.getElementById('d' + id);
                    if (stray) stray.remove();
                    throw error;
                });
            }

            // For the full-screen viewer, drawn out of sight the first time it's asked for.
            function drawDark(item) {
                if (!item.darkSvg) {
                    item.darkSvg = queue.then(function () {
                        var host = document.createElement('div');
                        host.className = 'diagram diagram-hidden';
                        item.box.after(host);
                        return render(item, false, host).then(function (out) { return out.svg; }).finally(function () { host.remove(); });
                    });
                    queue = item.darkSvg.catch(function () {});
                }
                return item.darkSvg;
            }

            // One at a time: the theme is a global setting in Mermaid, and diagrams can differ.
            function draw() {
                var dark = document.documentElement.getAttribute('data-theme') === 'dark';
                return items.reduce(function (chain, item) {
                    return chain.then(function () {
                        if (item.failed) return;
                        var light = !dark || item.fixedLight;
                        return render(item, light, item.box).then(function (out) {
                            item.box.innerHTML = out.svg;
                            item.box.className = 'diagram' + (item.fixedLight ? ' is-fixed-light' : '') + (light && dark ? ' is-light' : '');
                            item.box.drawDark = light && !item.fixedLight ? function () { return drawDark(item); } : null;
                            var button = document.createElement('button');
                            button.type = 'button';
                            button.className = 'diagram-open sr-only';
                            button.textContent = 'Open diagram';
                            item.box.appendChild(button);
                        }).catch(function () {
                            item.failed = true;
                            showSource(item);
                        });
                    });
                }, Promise.resolve());
            }

            function redraw() { queue = queue.then(draw); }
            redraw();
            new MutationObserver(redraw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        }).catch(function () {
            items.forEach(showSource);
        });
    }

    // Ghost's members script stops listening to a form while it sends, so a second Enter would submit it natively and reload the page.
    function membersForms() {
        document.addEventListener('submit', function (e) {
            if (e.target.matches('[data-members-form].loading')) e.preventDefault();
        }, true);
    }

    // Sign in and subscribe open Nova's popup. Without it (signed in, or an old browser) the links fall back to Portal.
    function membersModal() {
        var dialog = document.querySelector('[data-members-modal-dialog]');
        if (!dialog || typeof dialog.showModal !== 'function') return;
        var opener = null;
        var checking = false;

        // Signing in asks Ghost for a code too, and Portal opens its own screen for typing it in.
        // That screen can't show above an open <dialog>, so this one steps aside when it appears.
        // It also makes way for Cloudflare's "are you human" check, which Ghost shows in a frame, and comes back after it.
        var portalWatch = new MutationObserver(function () {
            if (document.querySelector('#ghost-portal-root iframe[title="portal-popup"]')) {
                dialog.close();
                return;
            }
            var frame = document.querySelector('body > iframe[src*="/members/api/"]:not([aria-hidden])');
            if (checking === !!frame) return;
            checking = !!frame;
            if (checking) {
                dialog.close();
                frame.focus();
            } else {
                dialog.showModal();
            }
        });

        function show(view) {
            if (!dialog.querySelector('[data-view="' + view + '"]')) view = 'signin';
            dialog.querySelectorAll('[data-view]').forEach(function (section) {
                section.hidden = section.getAttribute('data-view') !== view;
            });
            dialog.setAttribute('aria-labelledby', 'members-title-' + view);
            if (!dialog.open) {
                dialog.showModal();
                portalWatch.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-hidden'] });
            }
            var input = dialog.querySelector('[data-view="' + view + '"] input');
            if (input) input.focus();
        }

        // Portal's links: #/portal opens sign-up; account pages need a sign-in first. Others stay Portal's.
        function portalView(hash) {
            var m = /^#\/portal\/?(?:(signup|signin|account)(?:[/?].*)?)?$/.exec(hash || '');
            if (!m) return null;
            return m[1] === 'signin' || m[1] === 'account' ? 'signin' : 'signup';
        }

        function clearHash() {
            history.replaceState(history.state, '', location.pathname + location.search);
        }

        // Capture phase, so Ghost's own handlers for these links never open Portal as well.
        document.addEventListener('click', function (e) {
            var trigger = e.target.closest('[data-members-modal], [data-portal], a[href^="#/portal"]');
            if (!trigger) return;
            var view = trigger.getAttribute('data-members-modal') ||
                portalView(trigger.hasAttribute('data-portal') ? '#/portal/' + trigger.getAttribute('data-portal') : trigger.getAttribute('href'));
            if (!view) return;
            e.preventDefault();
            e.stopPropagation();
            opener = trigger;
            show(view);
        }, true);

        // This file runs before Portal's deferred script, so it sees a #/portal link first, on load
        // or later (links to it from elsewhere, the comments' sign-up button). Capture runs ahead of Portal's listener.
        window.addEventListener('hashchange', function (e) {
            var view = portalView(location.hash);
            if (!view) return;
            e.stopImmediatePropagation();
            clearHash();
            opener = document.activeElement;
            show(view);
        }, true);

        var initial = portalView(location.hash);
        if (initial) {
            clearHash();
            show(initial);
        }

        dialog.querySelectorAll('[data-members-modal-view]').forEach(function (button) {
            button.addEventListener('click', function () { show(button.getAttribute('data-members-modal-view')); });
        });
        dialog.querySelector('[data-members-modal-close]').addEventListener('click', function () { dialog.close(); });
        // A click on the dimmed backdrop lands on the dialog itself; clicks inside land on the panel.
        dialog.addEventListener('click', function (e) {
            if (e.target === dialog) dialog.close();
        });
        dialog.addEventListener('close', function () {
            if (checking) return;
            portalWatch.disconnect();
            dialog.querySelectorAll('[data-members-form]').forEach(function (form) {
                if (form.classList.contains('success')) form.reset();
                form.classList.remove('success', 'error');
            });
            if (opener) opener.focus({ preventScroll: true });
        });
    }

    // The Share button opens Nova's popup. Ghost's #/share links open it too: this file runs before Portal's
    // deferred script and listens in the capture phase, so Portal's own share popup never opens as well.
    function shareModal() {
        var dialog = document.querySelector('[data-share-dialog]');
        if (!dialog || typeof dialog.showModal !== 'function') return;
        var opener = null;

        function open(from) {
            opener = from;
            if (!dialog.open) dialog.showModal();
        }

        function clearHash() {
            history.replaceState(history.state, '', location.pathname + location.search);
        }

        document.addEventListener('click', function (e) {
            var trigger = e.target.closest('[data-share-open], a[href="#/share"]');
            if (!trigger) return;
            e.preventDefault();
            e.stopPropagation();
            open(trigger);
        }, true);

        window.addEventListener('hashchange', function (e) {
            if (location.hash !== '#/share') return;
            e.stopImmediatePropagation();
            clearHash();
            open(document.activeElement);
        }, true);

        if (location.hash === '#/share') {
            clearHash();
            open(null);
        }

        dialog.querySelector('[data-share-close]').addEventListener('click', function () { dialog.close(); });
        dialog.addEventListener('click', function (e) {
            if (e.target === dialog) dialog.close();
        });
        dialog.addEventListener('close', function () {
            if (opener) opener.focus({ preventScroll: true });
        });
    }

    // Search opens Nova's popup in place of Ghost's. Ghost's search script stays on the page, so the key and
    // site address come from its tag; without that tag, or without <dialog>, the button stays Ghost's.
    function search() {
        var dialog = document.querySelector('[data-search-dialog]');
        var ghost = document.querySelector('script[data-sodo-search][data-key]');
        if (!dialog || !ghost || typeof dialog.showModal !== 'function') return;

        var api = ghost.getAttribute('data-sodo-search').replace(/\/?$/, '/') + 'ghost/api/content/';
        var key = encodeURIComponent(ghost.getAttribute('data-key'));
        var input = dialog.querySelector('[data-search-input]');
        var results = dialog.querySelector('[data-search-results]');
        var status = dialog.querySelector('[data-search-status]');
        var buttons = document.querySelectorAll('[data-ghost-search]');
        var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
        var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        var data = null;
        var loading = null;
        var failed = false;
        var options = [];
        var active = -1;
        var opener = null;

        function get(path) {
            return fetch(api + path + '&key=' + key).then(function (res) {
                if (!res.ok) throw new Error('Content API ' + res.status);
                return res.json();
            });
        }

        // The API hands out at most 100 posts at a time.
        function posts(page, list) {
            return get('posts/?limit=100&page=' + page + '&fields=title,url,excerpt,published_at&include=authors').then(function (res) {
                list = list.concat(res.posts);
                return res.meta.pagination.next ? posts(res.meta.pagination.next, list) : list;
            });
        }

        function load() {
            if (!loading) {
                failed = false;
                loading = Promise.all([
                    posts(1, []),
                    get('tags/?limit=100&filter=visibility:public&include=count.posts'),
                    get('authors/?limit=100&include=count.posts')
                ]).then(function (res) {
                    function hasPosts(item) { return item.count && item.count.posts > 0; }
                    function byCount(a, b) { return b.count - a.count; }
                    data = {
                        posts: res[0].map(function (p) {
                            var excerpt = (p.excerpt || '').replace(/\s+/g, ' ').trim();
                            var writer = p.authors && p.authors[0] ? p.authors[0].name : '';
                            // The API gives dates in the blog's time zone; reading the digits keeps the day the cards show.
                            var ymd = p.published_at.slice(0, 10).split('-');
                            return {
                                title: p.title, url: p.url, excerpt: excerpt, writer: writer,
                                date: +ymd[2] + ' ' + MONTHS[ymd[1] - 1] + ' ' + ymd[0],
                                time: Date.parse(p.published_at),
                                t: p.title.toLowerCase(), e: excerpt.toLowerCase(), w: writer.toLowerCase()
                            };
                        }),
                        tags: res[1].tags.filter(hasPosts).map(function (t) {
                            return { name: t.name, url: t.url, color: t.accent_color, count: t.count.posts, n: t.name.toLowerCase() };
                        }).sort(byCount),
                        writers: res[2].authors.filter(hasPosts).map(function (a) {
                            return { name: a.name, url: a.url, image: a.profile_image, count: a.count.posts, n: a.name.toLowerCase() };
                        }).sort(byCount)
                    };
                }).catch(function () {
                    loading = null;
                    failed = true;
                });
            }
            return loading;
        }

        function find(query) {
            var words = query.toLowerCase().split(/\s+/).filter(Boolean);
            function hasAll(text) {
                return words.every(function (w) { return text.indexOf(w) > -1; });
            }
            var found = [];
            data.posts.forEach(function (p) {
                if (!hasAll(p.t + ' ' + p.e + ' ' + p.w)) return;
                // Title hits rank first, a hit at the start of a word above one inside it; excerpt and writer hits follow.
                var score = 0;
                words.forEach(function (w) {
                    var i = p.t.indexOf(w);
                    if (i > -1) score += i === 0 || /[\s\-:'"‘“(]/.test(p.t.charAt(i - 1)) ? 6 : 4;
                    else if (p.e.indexOf(w) > -1) score += 1;
                });
                if (words.length > 1 && p.t.indexOf(words.join(' ')) > -1) score += 10;
                found.push({ post: p, score: score });
            });
            found.sort(function (a, b) { return b.score - a.score || b.post.time - a.post.time; });
            return {
                words: words,
                posts: found.map(function (f) { return f.post; }),
                tags: data.tags.filter(function (t) { return hasAll(t.n); }).slice(0, 6),
                writers: data.writers.filter(function (a) { return hasAll(a.n); }).slice(0, 6)
            };
        }

        function el(tag, className, text) {
            var node = document.createElement(tag);
            if (className) node.className = className;
            if (text) node.textContent = text;
            return node;
        }

        // Builds the text with each matched word wrapped in <mark>, without ever parsing it as HTML.
        function highlight(node, text, words) {
            if (MALAYALAM.test(text)) node.setAttribute('lang', 'ml');
            if (!words.length) { node.textContent = text; return node; }
            var pattern = new RegExp('(' + words.map(function (w) {
                return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            }).join('|') + ')', 'gi');
            text.split(pattern).forEach(function (part, i) {
                node.appendChild(i % 2 ? el('mark', '', part) : document.createTextNode(part));
            });
            return node;
        }

        // Starts the excerpt near its first match, so the match shows within two lines.
        function snippet(post, words) {
            var at = -1;
            words.forEach(function (w) {
                var i = post.e.indexOf(w);
                if (i > -1 && (at < 0 || i < at)) at = i;
            });
            if (at < 70) return post.excerpt;
            var start = post.excerpt.lastIndexOf(' ', at - 40);
            return '…' + post.excerpt.slice(start + 1);
        }

        function option(node, href) {
            node.href = href;
            node.id = 'search-option-' + options.length;
            node.setAttribute('role', 'option');
            node.setAttribute('aria-selected', 'false');
            options.push(node);
            return node;
        }

        function group(label, className) {
            var section = el('div', 'search-group');
            var heading = el('p', 'label', label);
            heading.id = 'search-group-' + label.toLowerCase();
            section.setAttribute('role', 'group');
            section.setAttribute('aria-labelledby', heading.id);
            section.appendChild(heading);
            var list = el('div', className);
            section.appendChild(list);
            results.appendChild(section);
            return list;
        }

        function topicChips(tags, words) {
            if (!tags.length) return;
            var list = group('Tags', 'search-chips');
            tags.forEach(function (t) {
                var chip = option(el('a', 'chip'), t.url);
                if (t.color) chip.style.setProperty('--tag', t.color);
                chip.appendChild(el('span', 'dot'));
                chip.appendChild(highlight(el('span'), t.name, words));
                list.appendChild(chip);
            });
        }

        function render() {
            var query = input.value.trim();
            results.textContent = '';
            options = [];
            active = -1;
            input.removeAttribute('aria-activedescendant');
            status.classList.remove('sr-only');

            if (!data) {
                status.textContent = failed ? 'Search couldn’t load. Check your connection, then type again to retry.' : 'Loading posts…';
            } else if (!query) {
                status.textContent = 'Search ' + data.posts.length + ' posts by title, tag or author.';
                topicChips(data.tags.slice(0, 8), []);
            } else {
                var found = find(query);
                topicChips(found.tags, found.words);
                if (found.writers.length) {
                    var writers = group('Authors', 'search-chips');
                    found.writers.forEach(function (a) {
                        var chip = option(el('a', 'chip search-writer'), a.url);
                        if (a.image) {
                            var img = el('img', 'search-avatar');
                            img.src = a.image;
                            img.alt = '';
                            img.loading = 'lazy';
                            chip.appendChild(img);
                        }
                        chip.appendChild(highlight(el('span'), a.name, found.words));
                        writers.appendChild(chip);
                    });
                }
                if (found.posts.length) {
                    var list = group('Posts', 'search-posts');
                    found.posts.slice(0, 20).forEach(function (p) {
                        var row = option(el('a', 'search-post'), p.url);
                        row.appendChild(highlight(el('span', 'search-post-title'), p.title, found.words));
                        if (p.excerpt) row.appendChild(highlight(el('span', 'search-post-excerpt'), snippet(p, found.words), found.words));
                        row.appendChild(el('span', 'search-post-meta', (p.writer ? p.writer + ' · ' : '') + p.date));
                        list.appendChild(row);
                    });
                }
                var total = found.posts.length;
                if (!options.length) {
                    status.textContent = 'Nothing matches “' + query + '”. Try another word.';
                } else {
                    status.textContent = total > 20 ? 'Showing 20 of ' + total + ' posts. Add a word to narrow it down.' : total + (total === 1 ? ' post' : ' posts') + ' found.';
                    if (total <= 20) status.classList.add('sr-only');
                }
            }
            input.setAttribute('aria-expanded', options.length ? 'true' : 'false');
            if (query && options.length) setActive(0);
        }

        function setActive(i) {
            if (!options.length) return;
            i = (i + options.length) % options.length;
            if (options[active]) {
                options[active].classList.remove('is-active');
                options[active].setAttribute('aria-selected', 'false');
            }
            active = i;
            options[i].classList.add('is-active');
            options[i].setAttribute('aria-selected', 'true');
            input.setAttribute('aria-activedescendant', options[i].id);
            options[i].scrollIntoView({ block: 'nearest' });
        }

        function open(trigger) {
            if (dialog.open) return;
            opener = trigger || document.activeElement;
            dialog.showModal();
            input.focus();
            input.select();
            render();
            if (!data) load().then(render);
        }

        function clearHash() {
            history.replaceState(history.state, '', location.pathname + location.search);
        }

        function isSearchHash() {
            return /^#\/search\/?(\?.*)?$/.test(location.hash);
        }

        // Ghost's search script finds its buttons by this attribute when clicked, so removing it hands them to Nova.
        buttons.forEach(function (button) {
            button.removeAttribute('data-ghost-search');
            button.setAttribute('aria-haspopup', 'dialog');
            button.addEventListener('click', function () { open(button); });
            button.addEventListener('pointerenter', load, { once: true });
        });

        // Capture runs ahead of Ghost's own Cmd/Ctrl+K and #/search listeners, which this file loads before.
        document.addEventListener('keydown', function (e) {
            if (!e.key || e.key.toLowerCase() !== 'k' || !(e.metaKey || (!isMac && e.ctrlKey))) return;
            e.preventDefault();
            e.stopImmediatePropagation();
            if (dialog.open) dialog.close();
            else if (!document.querySelector('dialog[open]')) open();
        }, true);

        window.addEventListener('hashchange', function (e) {
            if (!isSearchHash()) return;
            e.stopImmediatePropagation();
            clearHash();
            open();
        }, true);

        if (isSearchHash()) {
            clearHash();
            open();
        }

        input.addEventListener('input', function () {
            if (failed) load().then(render);
            render();
        });

        input.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                setActive(active + (e.key === 'ArrowDown' ? 1 : -1));
            } else if (e.key === 'Enter' && options[active]) {
                e.preventDefault();
                location.href = options[active].href;
            }
        });

        results.addEventListener('pointermove', function (e) {
            var hit = e.target.closest('[role="option"]');
            if (hit && options.indexOf(hit) !== active) setActive(options.indexOf(hit));
        });

        dialog.querySelector('[data-search-close]').addEventListener('click', function () { dialog.close(); });
        // A click on the dimmed backdrop lands on the dialog itself.
        dialog.addEventListener('click', function (e) {
            if (e.target === dialog) dialog.close();
        });
        dialog.addEventListener('close', function () {
            if (opener && opener.focus) opener.focus({ preventScroll: true });
        });
    }

    // The header button switches light and dark. A choice that matches the device's setting is forgotten, so
    // the blog goes back to following the device; any other choice is remembered on this device.
    function theme() {
        var root = document.documentElement;
        var system = window.matchMedia('(prefers-color-scheme: dark)');
        var buttons = document.querySelectorAll('[data-theme-toggle]');
        var comments = document.querySelector('script[data-ghost-comments]');

        var preset = root.getAttribute('data-theme-default');
        function defaultTheme() { return preset || (system.matches ? 'dark' : 'light'); }
        function saved() {
            try { return localStorage.getItem('nova-theme'); } catch (e) { return null; }
        }

        function apply(mode) {
            // Without this, every card's colour transition would animate at once.
            root.classList.add('theme-switching');
            root.setAttribute('data-theme', mode);
            buttons.forEach(function (button) {
                button.setAttribute('aria-pressed', mode === 'dark' ? 'true' : 'false');
                button.title = mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
            });
            // Ghost's comments re-render when this attribute changes; "auto" only reads the colours once.
            if (comments) comments.setAttribute('data-color-scheme', mode);
            requestAnimationFrame(function () {
                requestAnimationFrame(function () { root.classList.remove('theme-switching'); });
            });
        }

        apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

        buttons.forEach(function (button) {
            button.addEventListener('click', function () {
                var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
                try {
                    if (next === defaultTheme()) localStorage.removeItem('nova-theme');
                    else localStorage.setItem('nova-theme', next);
                } catch (e) {}
                apply(next);
            });
        });

        system.addEventListener('change', function () {
            if (!saved() && !preset) apply(defaultTheme());
        });
    }

    // Fonts picked in Ghost Admin need Ghost's Bunny Fonts stylesheet in the frame too.
    function addFonts(doc) {
        var own = document.getElementById('nova-fonts');
        if (own) doc.head.appendChild(own.cloneNode(true));
        document.querySelectorAll('link[rel="stylesheet"][href^="https://fonts.bunny.net/"]').forEach(function (link) {
            doc.head.appendChild(link.cloneNode(true));
        });
    }

    // Ghost's comments draw in a frame with their own stylesheet. Add comments.css there, with the page's colour
    // and font tokens, so they match Nova and follow light and dark.
    function commentsStyle() {
        var section = document.querySelector('.post-comments[data-comments-css]');
        if (!section) return;
        var tokens = ['--bg', '--card', '--card-line', '--line', '--line-soft', '--ink', '--text', '--body', '--muted',
            '--link', '--shadow', '--btn-dark-hover', '--font-display', '--font-ui', '--font-text'];
        var frame = null;

        function syncTokens() {
            var doc = frame && frame.contentDocument;
            if (!doc) return;
            var page = getComputedStyle(document.documentElement);
            tokens.forEach(function (name) {
                doc.documentElement.style.setProperty(name, page.getPropertyValue(name).trim());
            });
        }

        // Runs again on the frame's load: its first, empty document is replaced by the one Ghost renders into.
        function dress() {
            var doc = frame.contentDocument;
            if (!doc || !doc.head || doc.getElementById('nova-comments-css')) return;
            addFonts(doc);
            var sheet = doc.createElement('link');
            sheet.id = 'nova-comments-css';
            sheet.rel = 'stylesheet';
            sheet.href = section.getAttribute('data-comments-css');
            doc.head.appendChild(sheet);
            // comments.css scopes its rules under this id, so they win over Ghost's own whatever order they load in.
            doc.documentElement.id = 'nova';
            syncTokens();
        }

        new MutationObserver(function (changes, observer) {
            frame = section.querySelector('iframe[title="comments-frame"]');
            if (!frame) return;
            observer.disconnect();
            frame.addEventListener('load', dress);
            dress();
        }).observe(section, { childList: true, subtree: true });

        new MutationObserver(syncTokens).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }

    // Portal still draws the account pages, the sign-in code screen, the unsubscribe page and the notices after a
    // sign-in link, each in a frame of its own that comes and goes. Every one gets portal.css and the page's tokens.
    function portalStyle() {
        if (!PORTAL_CSS) return;
        var tokens = ['--bg', '--card', '--card-line', '--line', '--line-soft', '--ink', '--text', '--body', '--muted',
            '--link', '--error', '--backdrop', '--btn-dark-hover', '--font-display', '--font-ui', '--font-text', '--font-mono'];
        var frames = [];
        // Fetched ahead and written in as a <style>: a <link> loads after Portal's first paint, which flashes its own look.
        var cssText = null;
        fetch(PORTAL_CSS).then(function (response) {
            return response.ok ? response.text() : null;
        }).then(function (text) { cssText = text; }, function () {});

        function sync(frame) {
            var doc = frame.contentDocument;
            if (!doc) return;
            var page = getComputedStyle(document.documentElement);
            tokens.forEach(function (name) {
                doc.documentElement.style.setProperty(name, page.getPropertyValue(name).trim());
            });
            doc.documentElement.setAttribute('data-theme', document.documentElement.getAttribute('data-theme') || 'light');
        }

        // Runs again on the frame's load: its first, empty document is replaced by the one Portal renders into.
        function dress(frame) {
            var doc = frame.contentDocument;
            if (!doc || !doc.head || doc.getElementById('nova-portal-css')) return;
            addFonts(doc);
            var sheet = doc.createElement(cssText === null ? 'link' : 'style');
            sheet.id = 'nova-portal-css';
            if (cssText === null) {
                sheet.rel = 'stylesheet';
                sheet.href = PORTAL_CSS;
            } else {
                sheet.textContent = cssText;
            }
            doc.head.appendChild(sheet);
            // portal.css scopes its rules under this id, so they win over Portal's own whatever order they load in.
            doc.documentElement.id = 'nova';
            sync(frame);
        }

        function watch(root) {
            frames = frames.filter(function (frame) { return frame.isConnected; });
            root.querySelectorAll('iframe').forEach(function (frame) {
                if (frames.indexOf(frame) !== -1) return;
                frames.push(frame);
                frame.addEventListener('load', function () { dress(frame); });
                dress(frame);
            });
        }

        // Portal's script is deferred, so its root appears after this runs.
        new MutationObserver(function (changes, observer) {
            var root = document.getElementById('ghost-portal-root');
            if (!root) return;
            observer.disconnect();
            watch(root);
            new MutationObserver(function () { watch(root); }).observe(root, { childList: true, subtree: true });
        }).observe(document.body, { childList: true });

        new MutationObserver(function () { frames.forEach(sync); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }

    // The floating Subscribe button stays out of the way while the header, which has its own, is on screen.
    function memberButton() {
        var button = document.querySelector('[data-member-button]');
        if (!button) return;
        var header = document.querySelector('.site-header');
        if (!header || !window.IntersectionObserver) {
            button.classList.add('is-shown');
            return;
        }
        // Hidden over the footer too: on laptop widths it would sit on Back to top.
        var targets = [header, document.querySelector('.site-footer')].filter(Boolean);
        var inView = new Map();
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) { inView.set(entry.target, entry.isIntersecting); });
            button.classList.toggle('is-shown', !targets.some(function (target) { return inView.get(target); }));
        });
        targets.forEach(function (target) { observer.observe(target); });
    }

    // Back to top glides up instead of jumping, and keeps #top out of the address bar.
    function backToTop() {
        var link = document.querySelector('.footer-top');
        if (!link) return;
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
        link.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' });
        });
    }

    // Measured against the post's text, so it is full at the end of the post rather than at the footer.
    function readingProgress() {
        var bar = document.querySelector('[data-reading-progress]');
        var content = document.querySelector('[data-post] .post-content');
        if (!bar || !content) return;
        var queued = false;

        function update() {
            queued = false;
            // Scroll distance until the end of the text reaches the bottom of the screen. A post that fits on screen gets no bar.
            var end = content.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
            var progress = end > 0 ? Math.min(Math.max(window.scrollY / end, 0), 1) : 0;
            bar.style.transform = 'scaleX(' + progress + ')';
        }

        function queue() {
            if (queued) return;
            queued = true;
            requestAnimationFrame(update);
        }

        window.addEventListener('scroll', queue, { passive: true });
        window.addEventListener('resize', queue);
        // Images, embeds and diagrams loading change the text's height.
        if (window.ResizeObserver) new ResizeObserver(queue).observe(content);
        update();
    }

    // Notifications for new posts: a popup offers them, and the header's bell and the Subscribe popup turn them on and off.
    // The blog's extras service keeps the subscriptions and sends them; sw.js shows them. Its scope is its own folder,
    // so it controls no pages, and only readers who turn notifications on load it.
    function push() {
        var card = document.querySelector('[data-push-card]');
        if (!card || !PUSH_URL || !PUSH_SW) return;
        // iPhones and iPads have web push only in sites opened from the Home Screen, which Nova doesn't support yet.
        if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return;
        var blocks = document.querySelectorAll('[data-push]');
        // The header's bell, and on phones, where the header has no room for it, a row in the menu.
        var toggles = document.querySelectorAll('[data-push-toggle]');
        var opener = null;
        var BLOCKED = 'Your browser blocks notifications from this site. You can allow them in its site settings.';
        var FAILED = 'Notifications couldn’t be turned on. Please try again later.';
        var BRAVE = 'Brave turns these off by default. Turn on “Use Google services for push messaging” in Settings → Privacy and security, then try again.';
        var WEEK = 7 * 24 * 60 * 60 * 1000;
        var api = new URL(PUSH_URL, location.href).href.replace(/\/+$/, '');
        var worker = new URL(PUSH_SW, location.href);
        // A worker file can't read the setting, so it gets the address here.
        worker.searchParams.set('push', api);
        var scope = new URL('.', worker).href;
        var state = 'off';
        var closing;

        // A note goes only under the block that was clicked. With notifications blocked there's nothing to offer,
        // so the bell and the Subscribe popup's offer go, and only a block explaining why stays.
        function show(next, note, clicked) {
            state = next;
            blocks.forEach(function (block) {
                block.querySelectorAll('[data-push-when]').forEach(function (part) {
                    part.hidden = part.getAttribute('data-push-when') !== next;
                });
                block.classList.toggle('is-on', next === 'on');
                block.querySelector('[data-push-note]').textContent = block === clicked && note || '';
                block.querySelectorAll('button').forEach(function (button) { button.disabled = false; });
                if (block !== card) block.hidden = next === 'blocked' && block !== clicked;
            });
            toggles.forEach(function (toggle) {
                toggle.hidden = next === 'blocked';
                toggle.classList.toggle('is-on', next === 'on');
                toggle.setAttribute('aria-label', next === 'on' ? 'Notifications: on' : 'Notifications');
            });
        }

        function expanded(open) {
            toggles.forEach(function (toggle) { toggle.setAttribute('aria-expanded', open ? 'true' : 'false'); });
        }

        // Close buttons stay usable: a browser can leave its permission prompt unanswered.
        function busy() {
            clearTimeout(closing);
            blocks.forEach(function (block) {
                block.querySelectorAll('[data-push-on], [data-push-off]').forEach(function (button) { button.disabled = true; });
                block.querySelector('[data-push-note]').textContent = '';
            });
        }

        // Times kept in the browser: nova-push-sent, when extras last got the subscription, and nova-push-asked,
        // when the popup was last turned down.
        function stored(name, time) {
            try {
                if (time === undefined) return Number(localStorage.getItem(name)) || 0;
                if (time) localStorage.setItem(name, String(time));
                else localStorage.removeItem(name);
            } catch (e) {}
            return 0;
        }

        function open(from) {
            clearTimeout(closing);
            card.hidden = false;
            expanded(true);
            opener = from || null;
            if (from) (card.querySelector('[data-push-when]:not([hidden]) button') || card.querySelector('[data-push-close]')).focus();
        }

        // Turned down, it doesn't open by itself again for a week.
        function close(declined) {
            clearTimeout(closing);
            if (card.hidden) return;
            var refocus = card.contains(document.activeElement);
            card.hidden = true;
            if (declined && state === 'off') stored('nova-push-asked', Date.now());
            expanded(false);
            // Back to the bell that opened it, unless that was the menu's row and the menu has closed.
            if (refocus && opener && opener.offsetParent) opener.focus({ preventScroll: true });
        }

        function send(path, body) {
            return fetch(api + path, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            }).then(function (res) {
                if (!res.ok) throw new Error(path + ' answered ' + res.status);
            });
        }

        function details(sub, welcome) {
            var json = sub.toJSON();
            return { endpoint: json.endpoint, keys: json.keys, welcome: welcome };
        }

        function register() {
            return navigator.serviceWorker.register(worker.href, { scope: scope });
        }

        // A worker registered a moment ago is still installing, and the browser won't subscribe until it is active.
        function activated(reg) {
            var installing = reg.installing || reg.waiting;
            if (reg.active || !installing) return Promise.resolve(reg);
            return new Promise(function (resolve, reject) {
                installing.addEventListener('statechange', function () {
                    if (installing.state === 'activated') resolve(reg);
                    if (installing.state === 'redundant') reject(new Error('the worker failed to install'));
                });
            });
        }

        function key(b64) {
            var raw = atob(b64.trim().replace(/-/g, '+').replace(/_/g, '/'));
            return Uint8Array.from(raw, function (c) { return c.charCodeAt(0); });
        }

        function current() {
            return navigator.serviceWorker.getRegistration(scope).then(function (reg) {
                return reg ? reg.pushManager.getSubscription() : null;
            });
        }

        function turnOn(block) {
            busy();
            // Asked first, while the click still counts: browsers only ask in answer to one.
            Notification.requestPermission().then(function (permission) {
                if (permission === 'denied') return show('blocked', BLOCKED, block);
                if (permission !== 'granted') {
                    // The browser's prompt was closed unanswered.
                    stored('nova-push-asked', Date.now());
                    return show('off');
                }
                return Promise.all([
                    register().then(activated),
                    fetch(api + '/key').then(function (res) {
                        if (!res.ok) throw new Error('/key answered ' + res.status);
                        return res.text();
                    })
                ]).then(function (found) {
                    return found[0].pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key(found[1]) });
                }).then(function (sub) {
                    // Unsubscribed again if extras didn't keep it, or the bell would say on with nothing to send to.
                    return send('/subscribe', details(sub, true)).catch(function (err) {
                        return sub.unsubscribe().then(function () { throw err; });
                    });
                }).then(function () {
                    stored('nova-push-sent', Date.now());
                    show('on');
                    if (!card.hidden) closing = setTimeout(close, 6000);
                });
            }).catch(function (err) {
                show('off', navigator.brave && /push service/i.test(err && err.message) ? BRAVE : FAILED, block);
            });
        }

        function turnOff(block) {
            busy();
            current().then(function (sub) {
                if (!sub) return;
                var endpoint = sub.endpoint;
                return sub.unsubscribe().then(function () {
                    // If this is lost, extras drops the subscription anyway when its next send is refused.
                    send('/unsubscribe', { endpoint: endpoint }).catch(function () {});
                });
            }).then(function () {
                stored('nova-push-sent', 0);
                // Or the popup would offer them again on the next page.
                stored('nova-push-asked', Date.now());
                show('off');
                if (block === card) close();
            }, function () {
                show('on', 'Notifications couldn’t be turned off. Please try again.', block);
            });
        }

        blocks.forEach(function (block) {
            block.querySelector('[data-push-on]').addEventListener('click', function () { turnOn(block); });
            block.querySelector('[data-push-off]').addEventListener('click', function () { turnOff(block); });
        });
        card.querySelectorAll('[data-push-close]').forEach(function (button) {
            button.addEventListener('click', function () { close(true); });
        });
        // On the document: when the card opens by itself it doesn't take focus. A popup above it gets Escape first.
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !card.hidden && !document.querySelector('dialog[open]')) close(true);
        });
        toggles.forEach(function (toggle) {
            toggle.addEventListener('click', function () {
                if (!card.hidden) return close(true);
                var menu = document.querySelector('[data-header].is-open [data-menu-toggle]');
                if (menu) menu.click();
                open(toggle);
            });
        });

        if (Notification.permission === 'denied') return show('blocked');
        current().then(function (sub) {
            if (sub) {
                show('on');
                // Once a week: picks up a newer sw.js, and puts the subscription back if extras ever lost it.
                if (Date.now() - stored('nova-push-sent') < WEEK) return;
                register();
                send('/subscribe', details(sub, false)).then(function () { stored('nova-push-sent', Date.now()); }, function () {});
                return;
            }
            show('off');
            if (!PUSH_POPUP || Date.now() - stored('nova-push-asked') < WEEK) return;
            setTimeout(function () {
                // Not over a popup the reader has opened, such as Subscribe or search.
                if (state === 'off' && card.hidden && !document.querySelector('dialog[open]')) open();
            }, 2000);
        }, function () {
            show('off');
        });
    }

    fillInitials(document);
    markCards(document);
    markPost();
    markOrigin();
    readingProgress();
    dedupeRelated();
    writerTopics();
    authorTags();
    menu();
    loadMore();
    copyLinks();
    nativeShare();
    videoEmbeds();
    videoCards();
    diagrams();
    lightbox();
    codeBlocks();
    highlightCode();
    membersForms();
    membersModal();
    shareModal();
    search();
    theme();
    commentsStyle();
    portalStyle();
    memberButton();
    backToTop();
    push();
})();
