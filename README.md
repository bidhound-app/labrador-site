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

When you have the domain:

1. Copy `CNAME.example` to `CNAME` (no extension) and replace `www.example.com` with the host you want, for example `www.labrador.example`. Commit it. The workflow sees `CNAME` and switches asset paths to the domain root, which is what GitHub Pages does once a custom domain is set.
2. In the Porkbun DNS panel for the domain, add:
   - An **ALIAS** record on the apex (`@`) pointing at `bidhound-app.github.io`, if the site should answer on the bare domain.
   - A **CNAME** record on `www` pointing at `bidhound-app.github.io`.
   - If Porkbun cannot ALIAS the apex, use these A records instead, all on `@`:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
3. In **Settings → Pages → Custom domain**, enter the same host that is in `CNAME`. After DNS propagates, turn on **Enforce HTTPS**.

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

