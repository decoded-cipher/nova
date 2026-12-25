# Nova previews

This branch builds two static copies of [Nova](https://github.com/decoded-cipher/nova) and publishes them to GitHub Pages. It holds only the build scripts: the theme itself is on `master` and `develop`.

| Folder | Theme from | Content |
| --- | --- | --- |
| [`demo/`](https://decoded-cipher.github.io/nova/demo/) | `master` | Placeholder posts written for the demo, with photos from Unsplash (`content.mjs`) |
| [`inovus/`](https://decoded-cipher.github.io/nova/inovus/) | `develop` | Inovus Blogs' public posts, for trying changes on real content. Search engines are asked to skip it. |

The site's root sends visitors to `demo/`. Subscribe, sign-in and notifications are switched off in both copies.

## How it builds

Every push to this branch runs `.github/workflows/previews.yml`, which checks out `master` and `develop` and runs `build.sh`. For each copy, the script starts a throwaway Ghost (`compose.yaml`) with that branch's Nova, loads the content, and saves the site as static pages (`snapshot.mjs`):

- `demo/`: `seed.mjs` loads `content.mjs`.
- `inovus/`: the theme's own `dev/seed.mjs` copies the live blog's public content, with `origin.mjs` so it works under a subfolder, and `notifications.mjs` turns on the notifications popup and bell.

To rebuild with new commits on `master` or `develop`, open the latest run in the Actions tab and choose **Re-run all jobs**.

## Building locally

With Docker and Node 22:

```sh
git worktree add --detach master master
git worktree add --detach develop develop
./build.sh http://localhost:8099/nova
mkdir -p /tmp/nova-serve && ln -sfn "$PWD/site" /tmp/nova-serve/nova
python3 -m http.server 8099 -d /tmp/nova-serve     # open http://localhost:8099/nova/
```

The throwaway Ghost runs on port 2369, apart from the everyday local Ghost on 2368, and `build.sh` removes it when it's done. Use fresh checkouts of `master` and `develop`, not your working copy: the script writes `dev/.env` in the develop checkout, and refuses to run if one is already there.
