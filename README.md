# Editable single-page site (pilot)

A one-page static site that a nontechnical person can edit in a web form, with no GitHub knowledge needed. This pilot uses placeholder content about a made-up person, "Sam Sample". The goal is to test whether the editing workflow works for the therapist before anything real is published.

How it works:

```
Editor changes a form in Pages CMS → Pages CMS commits src/data/home.json → GitHub Actions builds with Astro → GitHub Pages serves the site
```

- **Astro** builds the page from components and a single content file.
- **Pages CMS** ([pagescms.org](https://pagescms.org)) is a free hosted editor. It reads `.pages.yml` and shows a form for the content file. People invited by email can edit without a GitHub account.
- **GitHub Pages** hosts the site for free.

Pilot URL, once deployed: https://timothymcmackin.github.io/editable-single-page/

The page includes `<meta name="robots" content="noindex">` to keep the demo out of search engines. Remove it in `src/layouts/Base.astro` for the real site.

## Project layout

| Path | What it is |
|---|---|
| `src/data/home.json` | **All editable content.** This is the only file Pages CMS changes. |
| `public/images/` | Images, including the portrait. Uploads from Pages CMS go here. |
| `src/pages/index.astro` | The page. It imports `home.json` and passes the data to the components. |
| `src/layouts/Base.astro` | HTML shell and global styles (colors, fonts) |
| `src/components/` | `Hero` (portrait, name, tagline), `About` (rich text), `Services` (bulleted list), `Tiles` and `Tile` (card grid), `Contact` (text and scheduling button), `Footer` |
| `src/lib/url.ts` | `withBase()`, which adds the site's sub-path to image paths |
| `.pages.yml` | Pages CMS config: which file and fields the editor sees |
| `.github/workflows/deploy.yml` | Builds and deploys on every push to `main` |
| `PLAN.md` | The original plan and its reasoning |

## Local development

Requires Node 22.23 or later.

```sh
npm install
npm run dev        # http://localhost:4321/editable-single-page/
npm run build      # outputs to dist/
npm run preview    # serves dist/
```

## Setup (one time)

1. Create a **public** GitHub repo named `editable-single-page` under `timothymcmackin`. Free GitHub Pages needs a public repo.
1. Push this project to its `main` branch.
1. In the repo, go to **Settings → Pages**, and under **Source** choose **GitHub Actions**. The **Deploy to GitHub Pages** workflow runs on the next push. You can also start it from the **Actions** tab.
1. Go to [app.pagescms.org](https://app.pagescms.org), sign in with GitHub, and open the repo. Install the Pages CMS GitHub App on the repo if prompted.
1. In the project, open **Collaborators → Invite collaborator** and invite yourself at a second email address. Make a test edit to see exactly what the therapist will see.
1. Invite the therapist by email. Only invited people (and GitHub users with write access to the repo) can edit.

## Editing guide for the therapist

1. Open the invitation email from Pages CMS and follow the link to sign in. Later visits: go to app.pagescms.org and sign in with the same email address.
1. Click **Home page**. You'll see these fields:
   - **Name** and **Tagline**: the large heading and the line under it.
   - **Portrait photo**: click it to upload a new photo. A square photo works best.
   - **About text**: type as you would in an email. Use the toolbar for bold, italics, links and lists.
   - **Services heading** and **Services**: the bulleted list under the About text. Each service is its own box. Click **Add** for a new one, the trash icon to remove one, or drag to reorder.
   - **Modalities heading** and **Modalities**: the heading and cards below the services list. Click **Add** for a new card, the trash icon to remove one, or drag a card to reorder.
   - **Contact heading**, **Contact text**, **Scheduling button text** and **Scheduling link**: the "Contact me" section below the tiles. The button opens the scheduling link in a new tab. Paste the full address of your scheduling page, starting with `https://`.
   - **Footer text**: the small line at the bottom of the page.
1. Click **Save**.
1. Wait 1–2 minutes, then refresh the website to see your change.

You can't break the layout from this form. If something looks wrong, tell Tim, who can undo any change.

## Notes on the configuration

- **Rich text is stored as HTML.** `.pages.yml` sets `format: html` on the About field (the default is Markdown), so `About.astro` shows it with `set:html`. The HTML isn't sanitized, because only trusted people can edit.
- **Tile layout adjusts to the number of tiles.** `Tiles.astro` uses one row for 1–3 tiles, 2 × 2 for 4, and rows of 3 for 5 or more, with a short last row centered. On phones the tiles stack.
- **No images inside the About text.** Pages CMS writes image paths as `/images/...`, which would miss the `/editable-single-page` sub-path. The portrait field goes through `withBase()`, so it works.

## Moving to the root path or a custom domain

In `astro.config.mjs`, set `site` to the new address and `base` to `'/'`. For a custom domain, also add `public/CNAME` containing the domain, and set up DNS as described in GitHub's Pages docs. Once the site is at `/`, images inside rich text would work, so you could remove `media: false` from `.pages.yml`.

## Before going live with real content

- Get the therapist's explicit OK on all text and photos.
- Remove the `noindex` meta tag.
- Don't add a contact form that invites clients to share health details. Link to email or a booking tool instead.
