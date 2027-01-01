# Changelog

Nova follows [semantic versioning](https://semver.org): a major version for changes that need a site to change its setup, a minor one for new features, a patch for fixes.

## 1.1.0 (2027-01-01)

- A post whose canonical URL is on another site has a card under its byline that names the site, such as Medium or Hashnode, and links to the original
- An author's page has a row of the tags on their posts, to show only the posts under one, with the tags set under Browse tags last. Adding `?tag=` and a tag's slug to the page's address, such as `/author/arjun/?tag=project`, opens it that way
- Three or more authors on a post read as a list, "A, B & C", instead of "A & B & C", and on the post's page a name moves to the next line whole
- On phones, the photos of four or more authors sit on a row of their own above the names

## 1.0.2 (2026-12-27)

- Diagrams open full screen whole and centred on phones and computers, straight on the backdrop with no panel behind them
- The home page's row of tags leaves out the tags set under Browse tags, and shows six instead of seven so that it fits on one line on most computers
- If a site's Cloudflare rule asks a reader to prove they're human, the check opens above the sign-in and subscribe popup instead of behind it

## 1.0.1 (2026-12-27)

- Signed-in members get a round account button in the header, with their photo if they have one
- The sign-in and subscribe forms show a "Sending…" spinner while the email is sent
- Pressing Enter again while a form sends no longer reloads the page
- The comment button's spinner is visible in dark mode
- The phone menu closes on a tap outside it or a scroll
- Ghost's account, email settings and sign-in code screens match Nova's own popups, and no longer fill the screen on phones
- The notice after signing in fits the screen on phones
- On phones, popups close with a tap outside them and no longer show a close button
- On phones, the second and third posts on the home page use full-size cards like the rest
- Full-screen images load at the size they were uploaded, even if the page shows a smaller copy, with a spinner while they do
- Mermaid diagrams open full screen like images, and fit the screen on phones
- On phones, the footer is shorter, with the social accounts as a row of icons
- English text in Malayalam posts uses Nova's usual fonts, and only Malayalam letters use Noto Sans Malayalam

## 1.0.0 (2026-12-25)

The first release, for Ghost 6 and later.

- Templates for the home page, posts, pages, tags, authors, the Authors and Tags directories, and error pages
- Light and dark modes, following the reader's device, with a switch in the header
- Search, share, Subscribe and Sign in popups, and full-screen images and galleries
- Code highlighting with Prism, Mermaid diagrams, and styles for Ghost's cards
- Series, More in a tag, Previous and Next, a reading progress line and an author box below posts
- Browser notifications for new posts, through a web push service
- Malayalam posts set in Noto Sans Malayalam and marked with `lang="ml"`
- Ghost's comments and member screens restyled to match
- Fonts picked in Ghost Admin applied to headings and text
- 14 theme settings in Ghost Admin
