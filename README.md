# Labrador

Static marketing site for Labrador. Home, About, and a 404 page, built with [Eleventy](https://www.11ty.dev/) so the navigation, footer, and project form stay in one layout. The published files are plain HTML, CSS, and a small script. There is no app server.

The live Framer site is the visual reference. This rebuild keeps that look and fixes the problems called out in the handoff: the Get Started button actually appears after the hero, the bottom of the page has a real button, text on photographs sits on a scrim, tap targets are at least 44px, and the menu, form, and FAQ work from the keyboard.

## Edit the site

- Page copy is in `src/index.njk` (Home) and `src/studio.njk` (About).
- Shared text, navigation, the contact email, the city line, LinkedIn, and the form endpoint are in `src/_data/site.js`.
- Colors, type, and layout are in `src/css/site.css`. Behavior is in `src/js/site.js`.
- Images, the logo, icons, and self-hosted fonts are in `src/assets/`.

Navigation is the `nav` array in `src/_data/site.js`. Work, Journal, and Gallery are left out until there is real work to show. Adding a label and a path there is enough to put them in the menu and the footer.

`/studio` is the About page. `/about` redirects there.

## Run it locally

```bash
npm install
npm run dev
```

`npm run build` writes the site to `_site/`. Local builds use root-relative paths (`/`), which is what you want when you open the folder on a local server.

## GitHub Pages

The site is a project site, so it is served from a subpath until a custom domain is attached.

1. Push this repository to `main`.
2. On GitHub, open **Settings**, then **Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. The workflow `.github/workflows/pages.yml` builds on every push to `main` and deploys the result.

With no `CNAME` file, the workflow sets the base path to `/labrador-site/` and the site is at:

https://bidhound-app.github.io/labrador-site/

The first deployment can take a minute. The Actions tab shows the run.

## A custom domain on Porkbun

The prepared domain is `labrador.inc`. The `CNAME` file is what turns it on. While that file is absent, the site stays at https://bidhound-app.github.io/labrador-site/ with asset paths under `/labrador-site/`. When `CNAME` is on `main` and Pages deploys it, GitHub serves `https://labrador.inc` and the workflow builds with a base path of `/`.

Do not add `CNAME` until Porkbun is already pointing at GitHub. GitHub will redirect the github.io address to the custom domain as soon as the file is deployed, and a domain with no DNS will take the site offline.

To attach it, point Porkbun at GitHub first, then merge the pull request that adds `CNAME` (or commit the file yourself):

1. Apex (`@`): an **ALIAS** record to `bidhound-app.github.io`. If Porkbun cannot ALIAS the apex, use these **A** records on `@` instead:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
2. `www`, if you want it: a **CNAME** record to `bidhound-app.github.io`.
3. Merge the `CNAME` change. The file contains only `labrador.inc`. The workflow reads it and sets the base path to `/`.
4. In **Settings → Pages → Custom domain**, confirm `labrador.inc`. After DNS propagates, turn on **Enforce HTTPS**.

To go back to the github.io address, delete `CNAME` and push to `main`. The next deploy uses `/labrador-site/` again.

GitHub’s own notes on this are at https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site.

## Forms

The project form and the footer newsletter both post to one endpoint, `formEndpoint` in `src/_data/site.js`. The placeholder is `https://formspree.io/f/placeholder`, and the pages say so until it is replaced.

To connect them:

1. Create a form at [Formspree](https://formspree.io/) (the free tier is enough for a static site).
2. Paste its endpoint into `formEndpoint`, for example `https://formspree.io/f/abcdwxyz`.
3. The inquiry sends `email`, `service`, and `message`. The newsletter sends `email`. Both include a hidden `form-name` (`project` or `newsletter`) so one inbox can tell them apart, and a honeypot field named `website`.

`bookCallUrl` in the same file is the “Book a Call with Us” link. Leave it empty and the button points at the contact email with a short note. Set it to a Cal.com or Calendly URL when you have one.

## Still open

These are marked `TODO-RYAN` in the source:

- Form endpoint and the booking link (above).
- Confirm `hello@labradorinc.com`, the Washington, DC line, and the LinkedIn company page. No street address and no phone number were published, so none are shown.
- A vector logo. The site uses the extracted Labrador wordmark PNG.
- Real photos for the About hero, the process background, and Ryan Martins and Alex Mahoney. The team is monograms until those exist. The current About hero and hallway are stock and should be swapped.
- Work, Journal, and Gallery, when there is something real to publish.

## Fonts

Inter and IBM Plex Mono are self-hosted and licensed under the SIL Open Font License 1.1. See `src/assets/fonts/`.

