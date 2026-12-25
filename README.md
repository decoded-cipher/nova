# Nova

The Ghost theme for [Inovus Blogs](https://blog.inovuslabs.org), the writing space of the Inovus Labs community. It needs Ghost 6.

## What it covers

| Page | Template |
| --- | --- |
| Home: the three newest posts up top, then the rest in a grid with tag chips, loading more as the reader scrolls or from a button | `index.hbs` |
| Post | `post.hbs` |
| Page (privacy policy, terms) | `page.hbs` |
| Tag: one tag and its posts | `tag.hbs` |
| Author: one author's profile and posts | `author.hbs` |
| Authors directory | `page-authors.hbs`, used by the Ghost page with the slug `authors` |
| Tags directory | `page-tags.hbs`, used by the Ghost page with the slug `tags` |
| Not found, and other errors | `error-404.hbs`, `error.hbs` |

Shared pieces (header, footer, cards, icons, fonts, the Subscribe and Sign in popup) are in `partials/`. All styles are in `assets/css/screen.css` and all scripts in `assets/js/main.js`, apart from `assets/css/comments.css` and `assets/css/portal.css`, which style Ghost's comments and its member screens.

## How content shows up

- **Post lists:** tag and author pages show all their posts at once, up to 100. The home page opens with 15, the three up top and three rows of four, and loads 12 more, three more rows, each time the reader nears the end, as Ruby did, or each time Load more posts is clicked when the Load more setting is "With a button". While posts load on scroll, its subscribe box and footer come into view once every post has loaded. The page size is `posts_per_page` in `package.json`; the 12 is in `loadMore()` in `main.js`. Without scripts, a "Load more" button goes to the next page of 15.
- **Featured posts** get a "Featured" badge on their cards. Use Ghost's Featured switch on a post for this.
- **A post's main tag** is its primary tag, the first tag on the post. Its pill takes the tag's accent colour, set in Ghost under Tags.
- **Projects, Tutorials and Malayalam** (slugs `project`, `tutorials`, `malayalam`) are labels, not subjects: they cut across the other tags and are never a post's first tag. The Tags page lists them separately under "More ways to browse", because the Browse tags setting names them.
- **Malayalam posts** are the ones tagged Malayalam. An untagged post whose title is in Malayalam script counts too. They get a "മലയാളം" pill and the Noto Sans Malayalam font for their Malayalam text; a title or excerpt in English keeps the English type. On a tagged post the title, excerpt and text are marked as Malayalam (`lang="ml"`) in the page's HTML, so search engines and screen readers know the language without running scripts.
- **The Authors and Tags pages** build their lists from Ghost's authors and tags. The page's own body is not shown; its title and excerpt are the heading and intro.
- **Author cards** on the Authors page show the photo, the number of posts, the year of the first post, the two tags most of their posts are in, the profile icons and their latest post. The bio and location are on the author's own page.
- **Series:** an internal tag whose name starts with `#series-` (for example `#series-cuda`) links the parts of a series. Each part lists the others under "More in this series", in publishing order.
- **More in a tag,** below each post, shows the 4 posts published just before and after it in its main tag, so neighbouring posts show different sets. Parts already listed under the series are left out.
- **Reading progress:** a thin line across the top of the screen fills as a post is read, in the colour of its main tag. It is full at the end of the post's text; the comments and footer don't count.
- **Previous and Next,** below the author, link to the posts published just before and after this one across the whole blog, whatever their tags.
- **Authors and tags with no posts** are left out of those lists.
- **An author's bio** is hidden if it starts with a link, so a list of URLs never shows as a bio. Website and social profiles from the author's Ghost profile appear as icon buttons.
- **Quotes** come in Ghost's two styles. A plain quote has a blue line on its left. The alternative style (press the editor's quote button twice) is a large centred pull quote.
- **Images and galleries** in a post open full screen on click. A gallery pages through its own images, with arrows, the keyboard or a swipe. Click, double-tap or pinch to zoom in, and drag to look around.
- **Sharing:** the Share buttons, round beside the author's name and in full below the post, open Nova's share popup, with a preview of the post, Copy link, WhatsApp, X, LinkedIn, Email and, where the browser has one, a … button for the device's own share sheet. Ghost's `#/share` links open it too.
- **Code blocks** get a bar showing the language, if the author set one, and a Copy button. A block whose language is set in Ghost's code card is coloured by [Prism](https://prismjs.com), bundled in `assets/js/prism.js` with about 40 common languages and loaded only on pages with such a block. A language outside the bundle stays plain. To add one, rebuild the file from the `prismjs` package's `components/*.min.js`, in the order its header lists.
- **Mermaid diagrams** are drawn from a code card whose language is `mermaid`, or from `<div class="mermaid">` in an HTML card. Mermaid 12.4.1 is loaded from jsDelivr only on pages with a diagram. Diagrams use the theme's fonts and colours and redraw when light or dark mode changes. One that gives its boxes a fill colour without a text colour stays light, on a white panel. A diagram that fails to draw shows its source instead. Posts don't need their own Prism or Mermaid in code injection; if one has it, Nova leaves it unused.
- **Videos** from YouTube, Vimeo and similar sites fill the text column at their own shape. Upright ones, like YouTube Shorts, stay phone-sized and centred, and so does an upright video uploaded to a post, as phones record them.
- **Ghost's other cards** (call to action, toggle, button, video, audio, file, product, header and sign-up) take Nova's type, corners and lines, and follow light and dark. Colours an author picks for a card stay. A button left on the site's accent colour, Ghost's default, turns Nova's ink, like Nova's own buttons, on the cards that sit on the page: call to action, button and product. Header and sign-up cards keep it, since ink could vanish on their own background. A black call-to-action button, Ghost's default, turns light in dark mode.
- **Fonts** are Red Hat Display for titles, headings and the interface (menus, buttons, excerpts), Red Hat Text for reading and Red Hat Mono for code, with Noto Sans Malayalam for Malayalam. They are served from the theme's `assets/fonts` rather than from Google Fonts. Others can be picked in Ghost Admin → Settings → Design & branding → Brand: the Heading font takes over titles and headings, including the site's name, pull quotes and the author's name below a post, and the Body font everything else, reading text included. Code keeps Red Hat Mono, Malayalam text keeps Noto Sans Malayalam, and Ghost's comments and member screens follow the picks. Ghost loads picked fonts from Bunny Fonts (fonts.bunny.net), and Nova still preloads its two Red Hat files.
- **The browser icon** is Nova's four-square mark until a Publication icon is set in Ghost Admin under Settings → Design & branding → Brand. From then on Ghost's icon is used in browser tabs and search results. The home-screen icon on phones stays Nova's mark on white, since iOS puts a transparent icon on black.
- **Light and dark** follow the reader's device setting, unless the Colour scheme setting is Light or Dark. The sun and moon button in the header switches between them. A reader's choice is kept in their browser's local storage (`nova-theme`) until they switch back to the default. Ghost's comments and member screens switch along with the page. Embeds and anything an author styles in an HTML card keep their own colours.
- **Subscribe and Sign in** open Nova's own popup and only show when membership is on. Ghost's sign-up and sign-in links (`#/portal/signup`, `#/portal/signin`) and the comments' sign-up buttons open it too. Ghost sends the emails as usual. A sign-in email carries a 6-digit code as well as the link: once it is sent, Nova's popup closes and Ghost's screen for typing the code opens. When sign-up is by invitation only (Ghost Admin → Settings → Membership), the Subscribe buttons, the sign-up form and the subscribe box are hidden.
- **The subscribe box** at the bottom of pages shows while the Subscribe box setting is on. Its heading and the line under it are the Subscribe heading and Subscribe text settings. A field left empty shows Nova's default, "Join the conversation" and "Subscribe for free to comment on posts and talk with their authors."
- **Notifications** for new posts are offered when the Notifications setting isn't Off and Push url is filled in. Push url is the address of the blog's push service: `/push` for the `extras` service in the blog's repo. With "Popup and bell", a popup in the bottom corner offers them a moment after a reader arrives, on any page. "Not now" keeps it away for a week, and it stops once they are on. With either choice, the header's bell opens it any time to turn them on or off (on phones, Notifications in the menu), and the bell is filled while they are on. The Subscribe popup offers them too, under its form. The browser asks for permission only after "Turn on" is clicked. `assets/js/sw.js` shows the notifications, and only readers who turn them on load it. Readers who have blocked notifications see none of this, and neither do browsers without web push or, for now, iPhones and iPads, which have it only in sites added to the Home Screen. Setting Notifications back to Off only stops offering them: readers who turned them on keep getting them until the push service stops sending, or they turn them off in their browser's site settings.
- **Member screens** are still Ghost's (its Portal): the screen for the sign-in code, a signed-in member's Account, profile and email settings, and the notices after a sign-in link. Nova writes `assets/css/portal.css` into their frames, with the page's colour and font tokens, so they match the theme in light and dark. Ghost's "Powered by Ghost" badge is hidden. The rules hang on Ghost's class names; if a Ghost update renames one, that part falls back to Ghost's own look. The emails Ghost sends keep Ghost's design.
- **The round button** in the bottom corner is Nova's, in place of Ghost's own: Subscribe for visitors, Account for signed-in members. It appears once the header has scrolled out of view and steps aside over the footer. It follows Ghost's Portal settings (Settings → Membership → Portal): turning off "Show Portal button" hides it, and its style and label are used, with Nova's own icon. Visitors don't get it when sign-up is by invitation only.
- **The announcement bar** set in Ghost Admin (Settings → Announcement bar) takes Nova's type. Its Dark background uses Nova's dark colours, Light uses the page's, and Accent keeps the site's accent colour.
- **Comments** are Ghost's, drawn in a frame. Nova adds `assets/css/comments.css` to that frame, along with the page's colour and font tokens, so they match the theme and switch between light and dark. Its rules hang on Ghost's `data-testid` attributes; if a Ghost update renames one, that part falls back to Ghost's own look.
- **Search** opens Nova's own popup from the search button, ⌘K (Ctrl+K on Windows and Linux) or a `#/search` link. It searches post titles, excerpts and authors, lists matching tags and authors too, and loads everything from Ghost's Content API the first time it opens.
- **The footer** shows the site description, the primary and secondary navigation and the site's social profiles from Ghost's settings. At the bottom are a Back to top button and the copyright line: the year and the Copyright setting (the site's title when empty), linked to Copyright link if one is set, then the Footer note.
- **Social icons** exist for every network Ghost's settings and author profiles offer: X, LinkedIn, Instagram, Bluesky, Facebook, YouTube, Threads, Mastodon and TikTok. Adding one in Ghost Admin shows it in the footer or on the author's page, with no theme update.
- **Search and sharing tags** come from Ghost, and Nova fills the gaps Ghost leaves. A post with no excerpt or meta description gets the start of its text as its description, and an author with no bio gets "Posts by {name} on {site title}". An author with no cover image is shared with their profile photo, and one with neither uses the site's Facebook card image from Ghost Admin. Tag and author pages list every post on their first page, so their later pages (`/page/2/` and on) tell search engines not to index them.

## Settings

These are in Ghost Admin → Settings → Design & branding → Customize, on the Theme tab. Fonts are picked on its Brand tab (see Fonts above).

| Setting | What it does | Default |
| --- | --- | --- |
| Colour scheme | What first-time visitors see: their device's setting, Light or Dark | Reader's device |
| Subscribe box | The subscribe box at the bottom of pages | On |
| Subscribe heading, Subscribe text | That box's heading and the line under it | "Join the conversation" and "Subscribe for free to comment on posts and talk with their authors." |
| Notifications | Browser notifications for new posts: Off, Bell only, or Popup and bell | Off |
| Push url | The push service's address, shown once Notifications isn't Off | Empty |
| Browse tags | Tag slugs, separated by commas, that the Tags page lists apart under "More ways to browse" | Empty: one list of all tags |
| Copyright | The name after the © in the footer | The site's title |
| Copyright link | Where that name links to | No link |
| Footer note | A short line after the copyright | None |
| Load more (Homepage) | More posts on the home page as the reader scrolls, or with a button | As the reader scrolls |
| Reading progress (Post) | The line across the top of a post that fills as it is read | On |
| Author box (Post) | The author's photo, post count and Writing since, below each post | On |
| More posts (Post) | Previous and Next, and More in a tag (Latest posts for a post with no tag), below each post. A series' parts still show. | On |

Inovus Blogs sets Browse tags to `project, tutorials, malayalam`, Copyright to "Inovus Labs", Copyright link to `https://inovuslabs.org/` and Footer note to "Posts belong to their authors." `dev/seed.mjs` sets the same values locally.

## Working on it locally

This needs Docker and Node 20 or later.

```sh
docker compose -f dev/compose.yaml up -d   # Ghost 6 at http://localhost:2368, with this folder as the theme
node dev/seed.mjs                          # copy the live blog's public content in and switch on Nova
```

The seed script only reads public data from the live blog's Content API: posts, pages, tags, authors' public profiles and site settings. Authors get placeholder emails, and code injection is not copied, so local visits never reach the live site's analytics. Ghost's import turns large centred quotes into plain ones, so the script switches them back afterwards.

On its first run it creates the local owner account and saves the sign-in details in `dev/.env`. Use them for the local admin at http://localhost:2368/ghost. Run it again any time to replace the local content with a fresh copy.

Edits to templates, CSS and JS show up on reload, with no restart needed. The local Ghost has no mail server, so anything that sends an email, such as subscribing, shows an error. To stop Ghost, run `docker compose -f dev/compose.yaml down`. Add `-v` to also delete the local content.

## Making the theme zip

```sh
git archive --format zip -o nova.zip HEAD
```

This packs the committed files only. `dev/` and the git dotfiles are left out (see `.gitattributes`).

To install it, upload `nova.zip` in Ghost Admin under Settings → Design → Change theme. Ghost checks the theme on upload and lists any problems.
