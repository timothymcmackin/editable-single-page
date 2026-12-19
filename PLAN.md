# Pilot: a hello-world site editable in Pages CMS

## Context

The real goal is a free one-page site that a nontechnical therapist can edit without touching GitHub. Nothing about the therapist goes online without their explicit permission. So the first step is a **pilot**: a site with placeholder ("hello world") content, a fictional person and an illustrated portrait. You publish it, connect it to Pages CMS, invite the therapist, and see whether they can edit it comfortably. The real content comes later, and only with their OK.

Pages CMS (pagescms.org) is a free hosted editor. It reads a config file in the repo, `.pages.yml`, and shows a simple form. Invited collaborators log in by email, so they need no GitHub account. When they click **Save**, Pages CMS commits the change for them.

## Approach

- **Framework: Astro**, a static site generator that builds plain HTML from components. You chose it to get experience with it. Each part of the page is its own `.astro` component, so the pilot exercises Astro's main ideas: components, props, layouts and importing data.
- **Hosting: GitHub Pages**, built by a GitHub Actions workflow that uses the official `withastro/action`. Each push or Pages CMS save triggers a build, and the site goes live in about 1–2 minutes.
  - The repo must be **public** on a free GitHub plan. That's fine for placeholder content.
- **Content: one data file** (`src/data/home.json`) holds all the editable text. The page imports it directly; no content collections, which keeps both Astro and Pages CMS simple. Pages CMS edits only that file and the `public/images/` folder, so its setup is a single content entry.
- **Placeholder content:** a fictional person ("Sam Sample, Example Counseling"), with text that is clearly marked as a demo. The portrait is an SVG illustration that I draw, not a photo of a real person.
- **Tools:** Node v26 and npm 12 are installed on this machine. The site runs on the latest stable Astro, with no extra integrations.

## Page layout (components to show)

1. **Header/hero:** portrait image, name, one-line tagline.
2. **Body text:** a short "About" section in rich text (paragraphs, bold, links).
3. **Tiles:** a responsive grid of 3 cards, each with a heading and a short text, for example "Individual therapy", "Couples", "Telehealth". Pages CMS shows these as a list, so the editor can add, remove or reorder tiles.
4. **Footer:** one line of text, for example contact email and "© 2026".

The design is plain responsive CSS with no framework. It's calm and readable, and it works on phones. Each component has its own scoped `<style>` block, Astro's default way of styling.

## Files to create

All files go in `/Users/tim/repos/editable-single-page/`:

| File | Purpose |
|---|---|
| `package.json` | Astro dependency, plus `dev`, `build` and `preview` scripts |
| `astro.config.mjs` | `site: 'https://<your-username>.github.io'`, `base: '/editable-single-page'` |
| `tsconfig.json` | Astro's default strict config |
| `src/pages/index.astro` | The page. It imports `home.json` and passes the data to the components |
| `src/layouts/Base.astro` | The HTML shell: `<head>`, page title, fonts and global styles |
| `src/components/Hero.astro` | Portrait, name and tagline |
| `src/components/About.astro` | Rich-text body, rendered with `set:html` (`.pages.yml` sets the field to store HTML) |
| `src/components/Tile.astro` / `Tiles.astro` | One card, and the grid that loops over `tiles` |
| `src/components/Footer.astro` | Footer text |
| `src/lib/url.ts` | A small `withBase()` helper that joins `import.meta.env.BASE_URL` with paths like `/images/portrait.svg`, so images work under the sub-path |
| `src/data/home.json` | All editable content: `name`, `tagline`, `portrait`, `about`, `tiles` (a list of `heading` and `text`), `footer` |
| `public/images/portrait.svg` | Illustrated placeholder portrait |
| `.github/workflows/deploy.yml` | Builds with `withastro/action` and deploys with `actions/deploy-pages` on each push to `main` |
| `.pages.yml` | The Pages CMS config (below) |
| `.gitignore` | Ignores `node_modules/`, `dist/` and `.astro/` |
| `README.md` | Setup steps for you, plus a short "How to edit your site" guide for the therapist |

### `.pages.yml` (as simple as possible)

```yaml
media:
  input: public/images
  output: /images
content:
  - name: home
    label: Home page
    type: file
    path: src/data/home.json
    fields:
      - { name: name, label: Name, type: string }
      - { name: tagline, label: Tagline, type: string }
      - { name: portrait, label: Portrait photo, type: image }
      - name: about
        label: About text
        type: rich-text
        options: { format: html, media: false }
      - name: tiles
        label: Tiles
        type: object
        list: true
        fields:
          - { name: heading, label: Heading, type: string }
          - { name: text, label: Text, type: text }
      - { name: footer, label: Footer text, type: string }
```

The therapist sees one entry, **Home page**, with six labeled fields.

## README contents

- **For you:**
  1. Run `npm install` and `npm run dev` to preview locally.
  2. Create a public GitHub repo named `editable-single-page` and push.
  3. Turn on Pages: Settings → Pages → Source: **GitHub Actions**.
  4. Sign in to app.pagescms.org with GitHub and open the repo.
  5. Invite yourself at a second email address and test what a collaborator sees.
  6. Invite the therapist.
- **For the therapist:** how to log in with the emailed link, edit fields, replace the photo, add a tile, click Save, and wait 1–2 minutes before refreshing the site.
- **Next phase:** once the therapist approves, swap in real content, consider a custom domain, and don't add a contact form that collects health details.

## Assumptions

- For the pilot, the site is served at a sub-path: the repo is named `editable-single-page`, so `base: '/editable-single-page'`. All image and link paths go through `withBase()`, so moving to `/` later (a `<account>.github.io` repo or a custom domain) means changing only `site` and `base` in `astro.config.mjs`. The README explains how.
- **Rich text:** Pages CMS saves rich text as Markdown by default, and `options.format: html` switches it to HTML ([docs](https://pagescms.org/docs/configuration/fields/rich-text/)). The plan uses `html`, so `About.astro` renders the field with `set:html` and needs no Markdown library. Only you and the therapist can edit, so the HTML isn't sanitized.
- **No images inside rich text** (`media: false`). Pages CMS writes the media `output` path (`/images/...`) into content as is, so an inline image would skip the `/editable-single-page` prefix and break. The portrait field doesn't have this problem because it goes through `withBase()`.

## Not in scope

- No commits or pushes; you'll do those yourself, or tell me to.
- No real therapist information.
- No custom domain.

## Verification

1. Run `npm run build` and confirm that it succeeds.
2. Run `npm run dev` and open http://localhost:4321/editable-single-page/. Check that the hero, body, tiles and footer all display, that the portrait loads, and that the layout works at phone width.
3. Edit `src/data/home.json` (change the tagline, add a 4th tile) and confirm that the page updates.
4. Check that `.pages.yml` is valid YAML.
5. After you push and connect it: check that the Actions workflow deploys, then edit a field in Pages CMS as the invited collaborator, save, and confirm that the commit appears and the live site updates. Also open the committed `home.json` and check that `about` holds HTML, not Markdown.
