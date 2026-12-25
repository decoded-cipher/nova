# Contributing to Nova

Thanks for helping make Nova better. Everyone taking part follows the [code of conduct](CODE_OF_CONDUCT.md).

## Issues

Search the existing issues first. For a bug, say which Nova and Ghost versions, browser and device you used, the steps that show it, and add a screenshot if it's visual. For an idea, say what a reader or a site owner would get from it.

## Pull requests

1. Fork the repository and branch from `master`.
2. Run Nova locally, as the README's Development section explains.
3. Keep each commit to one change, with a message that says what it does in a sentence, such as "Show the author's posts on their page".
4. Before opening the pull request:
   - run `npx gscan@6 --v6 .` and fix anything it reports
   - check the change in light and dark, at a phone width and a desktop width
   - check a Malayalam post if the change touches text or fonts
   - update the README or `docs/how-it-works.md` if what readers or site owners see changes
5. Describe what changed and why, with screenshots for visual changes.

## Style

- Nova is plain Handlebars, CSS and JavaScript, with no build step. Keep it that way.
- Write comments only where they explain why something is done.
- Use Ghost's own terms in code, copy and docs: posts, pages, tags, authors and members.

## Licence

By contributing, you agree that your contribution is licensed under CC BY 4.0, like the rest of Nova, and becomes part of the work credited as "Nova by Inovus Labs".
