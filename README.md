# Rider Galaxy — Shop Website

Static, mobile-first catalog website for **Rider Galaxy** (Birati, Kolkata).
Built with **React + TypeScript + Vite**. Every product links straight to a
pre-filled WhatsApp chat.

## Run it

```bash
npm install     # first time only
npm run dev     # local preview at http://localhost:5173
npm run build   # production build → dist/
npm run preview # preview the production build
```

## Update shop details

Everything (WhatsApp number, phone, email, address, timings) lives in one file:
[src/config.ts](src/config.ts). Edit, save, rebuild.

## Add / remove products — no coding needed

The product images **are** the catalog. Drop a photo into:

- `src/assets/products/accessories/` → shows under **Accessories**
- `src/assets/products/key-rings/` → shows under **Key Rings**

Name the file `PRODUCT NAME-PRICE.jpeg`, e.g. `LED HEAD LIGHT-520.jpeg`.
The site reads the name and ₹ price from the filename at build time.
A file without a price (`SOME PRODUCT-.jpeg`) shows **“Ask for price”**.
Delete a file to remove the product. Then run `npm run build` again.

Tip: keep photos under ~900 px — on a Mac:
`sips --resampleHeightWidthMax 900 photo.jpeg`

## Replace logo / banner

Drop files named exactly `logo.jpeg` (or .png/.svg/.webp) and `banner.jpeg`
into `src/assets/brand/`. The current real logo and banner are already there.

## Going live on GitHub Pages

This repo ships a ready deploy workflow at `.github/workflows/deploy.yml`,
set to **manual-only** so nothing publishes until you choose to. To go live:

1. Repo **Settings → Pages → Source → “GitHub Actions”**
2. **Actions** tab → *Deploy to GitHub Pages* → **Run workflow**
3. To publish automatically on every push, add this above `workflow_dispatch:`
   in that file:
   ```yaml
   push:
     branches: [main]
   ```

## Deploy (free options)

> **At launch:** once you know the final domain, set an absolute URL in
> [index.html](index.html) — `<meta property="og:image" content="https://YOUR-DOMAIN/og-banner.jpeg" />`
> and add `<meta property="og:url" content="https://YOUR-DOMAIN/" />` — so
> WhatsApp/Facebook link previews show the shop banner. Relative og:image
> URLs are unreliable with link-preview scrapers.

The `dist/` folder after `npm run build` is the whole website — host it anywhere:

- **Netlify**: drag-and-drop the `dist/` folder at <https://app.netlify.com/drop>
- **Vercel**: `npx vercel` in this folder (framework auto-detected)
- **GitHub Pages**: push the repo, enable Pages with a build action, or upload
  `dist/` to a `gh-pages` branch. Works from a sub-path (`base: './'` is set).
