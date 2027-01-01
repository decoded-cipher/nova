# Nova

A clean, quietly expressive [Ghost](https://ghost.org) theme for writing communities. Made by [Inovus Labs](https://inovuslabs.org) for [Inovus Blogs](https://blog.inovuslabs.org), the writing space of its community.

[Demo](https://decoded-cipher.github.io/nova/) · [Download](https://github.com/decoded-cipher/nova/releases/latest/download/nova.zip) · [Changelog](CHANGELOG.md) · [How it works](docs/how-it-works.md)

![Nova's home page in light mode](docs/screenshot-home.jpg)

![Nova's Tags page in dark mode](docs/screenshot-tags-dark.jpg)

## Features

- A home page with the newest posts up top, then the rest in a grid that loads more as the reader scrolls
- Light and dark modes that follow the reader's device, with a switch in the header
- Authors and Tags directory pages, showing each one's post count and latest post
- A row of tags on each author's page that shows only their posts under one; a link ending in `?tag=` and a tag's slug opens the page that way
- Nova's own search (⌘K or Ctrl+K), share and Subscribe popups, and full-screen images and galleries
- Code highlighting for about 40 languages and Mermaid diagrams, loaded only on posts that use them
- Series, related posts, Previous and Next, a reading progress line and an author box below each post
- Browser notifications for new posts, through a separate push service
- Malayalam posts set in Noto Sans Malayalam and marked as Malayalam for search engines and screen readers
- Ghost's comments and member screens restyled to match, in light and dark
- Self-hosted fonts, and support for the fonts picked in Ghost Admin
- Descriptions and sharing images filled in where Ghost leaves gaps
- 14 settings in Ghost Admin, so no code needs editing

## Requirements

Ghost 6 or later. Nova passes gscan, Ghost's theme checker, for Ghost 6 and 7.

## Install

1. Download `nova.zip` from the [latest release](https://github.com/decoded-cipher/nova/releases/latest).
2. In Ghost Admin, go to Settings → Theme, choose Change theme, then Upload theme, and pick the zip.
3. Activate Nova.

To update, upload the new `nova.zip` the same way. Ghost names a theme after its zip file, so keep the name `nova.zip`: Ghost then replaces the theme and keeps its settings. The "Source code" zips GitHub adds to each release would install as a separate theme.

## Set up

- **Navigation:** the header shows the primary links from Settings → Navigation, and the footer shows the primary and secondary links.
- **Authors and Tags pages:** create a Ghost page with the slug `authors` and another with the slug `tags`, then link them in Navigation. Nova lists every author and tag with posts on them, and the page's title and excerpt become the heading and intro. Create the Tags page even if it isn't in Navigation: the home page, tag pages and the Not found page link to `/tags/`.
- **Tags:** a post's first tag is its main tag. The tag's accent colour, set under Tags in Ghost Admin, colours its pill and the reading progress line. Tag feature images show on the Tags page.
- **Series:** give each part of a series the same internal tag starting with `#series-`, such as `#series-cuda`. Each part then lists the others.
- **Malayalam:** posts tagged `malayalam` get Noto Sans Malayalam for their Malayalam text.
- **Notifications:** these need a web push service. Once one is running, set the Notifications and Push url settings. [What the service must do](docs/how-it-works.md#the-push-service).
- **Membership:** Subscribe and Sign in only show when membership is on. When sign-up is by invitation only, the Subscribe buttons, sign-up form and subscribe box are hidden, and Sign in stays.
- **Branding:** a Publication logo set in Ghost Admin → Settings → Design & branding → Brand replaces Nova's four-square mark and the site's name in the header and footer, and a Publication icon is used in browser tabs. Nova's mark stays as a decoration on cards without a feature image and in its popups, and on the phone home-screen and notification icons.

## Settings

These are in Ghost Admin → Settings → Design & branding → Customize, on the Theme tab.

| Setting | What it does | Default |
| --- | --- | --- |
| Colour scheme | What first-time visitors see: their device's setting, Light or Dark | Reader's device |
| Subscribe box | The subscribe box at the bottom of pages | On |
| Subscribe heading, Subscribe text | That box's heading and the line under it | "Join the conversation" and "Subscribe for free to comment on posts and talk with their authors." |
| Notifications | Browser notifications for new posts: Off, Bell only, or Popup and bell | Off |
| Push url | The push service's address, such as `/push` | Empty |
| Browse tags | Tag slugs, separated by commas, that the Tags page lists apart under "More ways to browse", the home page's row of tags leaves out, and an author's row puts last | Empty: one list of all tags |
| Copyright | The name after the © in the footer | The site's title |
| Copyright link | Where that name links to | No link |
| Footer note | A short line after the copyright | None |
| Load more (Homepage) | More posts on the home page as the reader scrolls, or with a button | As the reader scrolls |
| Reading progress (Post) | The line across the top of a post that fills as it is read | On |
| Author box (Post) | The author's photo, post count and Writing since, below each post | On |
| More posts (Post) | Previous and Next, and More in a tag, below each post. A series' parts still show. | On |

## Fonts

Nova uses Red Hat Display for titles and the interface, Red Hat Text for reading, Red Hat Mono for code and Noto Sans Malayalam for Malayalam, all served from the theme.

To use other fonts, pick them in Ghost Admin → Settings → Design & branding → Brand. The Heading font takes over titles and headings, and the Body font everything else. Code keeps Red Hat Mono and Malayalam text keeps Noto Sans Malayalam. Ghost loads picked fonts from Bunny Fonts.

## Development

This needs Docker and Node 20 or later.

```sh
docker compose -f dev/compose.yaml up -d   # Ghost 6 at http://localhost:2368, with this folder as the theme
node dev/seed.mjs                          # copy Inovus Blogs' public content in and switch on Nova
```

The seed script only reads public data from Inovus Blogs' Content API: posts, pages, tags, authors' public profiles and site settings. Authors get placeholder emails, and code injection is not copied. On its first run it creates a local owner account and saves the sign-in details in `dev/.env`, for the local admin at http://localhost:2368/ghost. Run it again any time for a fresh copy.

Edits to templates, CSS and JavaScript show on reload, with no build step or restart. The local Ghost has no mail server, so anything that sends an email shows an error. To stop it, run `docker compose -f dev/compose.yaml down`, adding `-v` to also delete the local content.

To check and pack the theme:

```sh
npx gscan@6 --v6 .                          # Ghost's theme checker
git archive --format zip -o nova.zip HEAD   # the theme zip, from committed files only
```

The zip leaves out `dev/`, `docs/`, `.github/`, the changelog and the git dotfiles (see `.gitattributes`). GitHub runs the same check on every push to `master` and every pull request, and pushing a version tag such as `v1.0.0` publishes a release with `nova.zip` attached.

## Contributing

Bug reports, ideas and pull requests are welcome: see [CONTRIBUTING](.github/CONTRIBUTING.md) and the [code of conduct](.github/CODE_OF_CONDUCT.md). Report security problems privately, as [SECURITY](.github/SECURITY.md) explains, not in an issue.

## License and credit

Nova is © 2026 Inovus Labs. It was designed and built by Arjun Krishna for Inovus Labs, and is licensed under [Creative Commons Attribution 4.0](LICENSE) (CC BY 4.0). You may use, change and share it for any purpose, as long as you give credit.

On a site that uses Nova, or a theme made from it, Inovus Labs asks for the credit to be where readers can find it, such as a line in the footer:

```html
Theme: <a href="https://github.com/decoded-cipher/nova">Nova</a> by Inovus Labs, CC BY 4.0
```

In copies of the code, keep `LICENSE`, `NOTICE` and the credit lines at the top of `default.hbs`, `assets/css/screen.css` and `assets/js/main.js`, and say what you changed.

Some parts come from other projects and keep their own licences, in the `.txt` files beside them:

- The Red Hat fonts and Noto Sans Malayalam, in `assets/fonts` (SIL Open Font License 1.1)
- [Prism](https://prismjs.com), for code highlighting, in `assets/js/prism.js` (MIT)
- The bell icon from [Lucide](https://lucide.dev), in `partials/icons` (ISC)

[Mermaid](https://mermaid.js.org) (MIT) is loaded from jsDelivr on posts with diagrams. The brand icons are their owners' logos, used to link to profiles and posts on their sites. The photos in the demo and its screenshots are from Unsplash, under the Unsplash License.
