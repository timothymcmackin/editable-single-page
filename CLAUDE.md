# CLAUDE.md

A one-page Astro site for a therapist, which the therapist edits in Pages CMS (pagescms.org) without touching GitHub. It's currently a **pilot** with placeholder content about a fictional "Sam Sample". See `README.md` for setup and the editing guide, and `PLAN.md` for the original reasoning.

Live site: https://timothymcmackin.github.io/editable-single-page/

## Rules

- **Never add real information about the therapist** (name, photo, contact details, credentials) unless the user explicitly says the therapist approved it. Placeholder content only.
- **Pull before editing.** The therapist's Pages CMS saves commit directly to `main`. Run `git pull --ff-only` before you change anything.
- **Keep the Pages CMS setup simple.** The editor sees a single "Home page" entry. Don't add collections, extra files, or complex field types unless asked.
- **Keep `src/data/home.json` and `.pages.yml` in sync.** Every key in `home.json` needs a matching field `name` in `.pages.yml`, and the reverse. If you rename a key, change both files and every use in `src/`, then push them together. Field `label`s are what the therapist sees (the tiles show as **Modalities**); data keys are internal names.
- **Update `README.md` in the same change**, including the therapist's editing guide when fields change.
- Don't commit or push unless the user asks.

## How the site fits together

- `src/data/home.json` holds all the editable content. `src/pages/index.astro` imports it and passes values to the components in `src/components/`.
- The site is served from the sub-path `/editable-single-page` (`base` in `astro.config.mjs`). Wrap every image or internal path in `withBase()` from `src/lib/url.ts`. Pages CMS writes image paths as `/images/...` without the base.
- The About field's rich text is stored as **HTML** (`format: html` in `.pages.yml`) and rendered with `set:html`. Images inside rich text are turned off (`media: false`), because their paths would miss the base.
- `Tiles.astro` picks the column count from the number of tiles. The tiles' data key is `modalities`.
- `.github/workflows/deploy.yml` builds and deploys to GitHub Pages on each push to `main`. A deploy takes about 1–2 minutes.
- `Base.astro` has a `noindex` meta tag to keep the demo out of search engines. Leave it in until the real site launches.

## Commands

```sh
npm install
npm run dev      # http://localhost:4321/editable-single-page/
npm run build    # must pass before committing
```

## Checking changes

1. Run `npm run build`.
2. For visual changes: run `npx astro preview` and take screenshots with headless Chrome at a desktop width and a phone width. Headless Chrome's minimum window width is about 500px, so use 500 for the phone check.
3. Stop any preview server you started.
4. After a push: run `gh run watch` on the deploy run, then fetch the live page to confirm the change.
