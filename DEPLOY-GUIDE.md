# Easy Drill Borehole Services: Deployment Guide

This guide explains how to take the site you were sent (`easydrill-astro.bundle`) and host it in your own git repository and on a web host.

The site is built with [Astro](https://astro.build). It builds to plain static files (HTML, CSS, images), so it runs on any static host and needs no server software or database.

## What you need

- **Git** (any recent version)
- **Node.js 18.20 or newer** (20 or newer recommended), which includes `npm`
- An account on a git host (GitHub, GitLab, Bitbucket) and a place to host the site (see step 5)

## 1. Unpack the bundle

A `.bundle` file is a git repository packed into one file. Save it somewhere, for example your Downloads folder, then run:

```
git clone easydrill-astro.bundle easydrill-astro
cd easydrill-astro
```

You now have the full project and its history in a normal folder.

## 2. Run it locally (optional, recommended)

```
npm install
npm run dev
```

Open the address it prints (normally http://localhost:4321) and check the pages look right.

To test the production build instead:

```
npm run build
npm run preview
```

## 3. Put it in your own git repository

Create an empty repository on your git host (do not add a README or licence), then:

```
git remote add origin https://github.com/YOUR-NAME/easydrill-astro.git
git push -u origin main
```

The project is about 40 MB because of site videos in `public/uploads/`. GitHub and GitLab accept this. If your host complains about file size, use [Git LFS](https://git-lfs.com) for the `.mp4` files.

## 4. Check the site address

Open `astro.config.mjs`. The `site` value sets canonical links and social-share image URLs:

```js
site: 'https://easydrillboreholeservices.co.ke',
```

Change it if the site will live on a different domain.

## 5. Deploy

The build command is `npm run build`. The output folder is `dist`. Pick one option.

**A. Connect your git repo to a host (recommended: redeploys on every push)**

| Host | Setup |
|---|---|
| Netlify | Add new site, import from git. Build command `npm run build`, publish directory `dist`. |
| Vercel | Import the repo. Framework preset: Astro. |
| Cloudflare Pages | Connect the repo. Build command `npm run build`, output `dist`. |
| GitHub Pages | Use the official [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/). |

**B. Upload by hand to normal web hosting (for example Hostinger)**

```
npm run build
```

Then upload everything inside the `dist/` folder (not the folder itself) to the site's web root, usually `public_html`. Replace the old WordPress files there first, and keep a backup of them.

## 6. Point the domain

If the host or domain changes, update the domain's DNS to the new host, following that host's instructions. Turn on HTTPS once the domain is connected (most hosts do this automatically).

## 7. Add proper redirects (important for search ranking)

Twenty-one old WordPress pages were published with no content, such as the city pages and several service pages. The new site sends visitors from those addresses to a real page. The list is in `astro.config.mjs` under `redirects`.

Out of the box, Astro creates these as "meta refresh" pages. They work for visitors but are weaker than real redirects for search engines. Add real 301 redirects on the server:

**Apache / Hostinger**: add lines like these to `.htaccess` in the web root, one per old URL:

```
Redirect 301 /borehole-drilling-company-in-nakuru/ /locations/
Redirect 301 /borehole-pump-lowering/ /borehole-maintenance/
Redirect 301 /solarization/ /services/
```

**Netlify / Cloudflare Pages**: add a file `public/_redirects` with lines like:

```
/borehole-drilling-company-in-nakuru/  /locations/  301
/borehole-pump-lowering/  /borehole-maintenance/  301
/solarization/  /services/  301
```

The full mapping:

| Old address | Redirects to |
|---|---|
| The 10 city pages (Nakuru, Gilgil, Nyandarua, Laikipia, Thika, Samburu, Machakos, Bomet, Nairobi, Kiambu) | `/locations/` |
| `/borehole-pump-lowering/`, `/borehole-flushing/`, `/borehole-fishing/` | `/borehole-maintenance/` |
| `/pump-installation-2/`, `/test-pumping/`, `/solarization/`, `/water-storage-and-distribution/`, `/water-tower-installation/`, `/borehole-projects/`, `/our-gallery/`, `/shop/` | `/services/` |

## Where things live

| What | Where |
|---|---|
| Page layouts (home, about, services, contact) | `src/pages/` |
| Business details: phone, services, testimonials, locations | `src/data/site.ts` |
| Long pages and blog posts (Markdown) | `src/content/pages/`, `src/content/posts/` |
| Colours, fonts, spacing | `src/styles/global.css` |
| Images and videos | `public/images/`, `public/uploads/` |

To change a phone number, edit `src/data/site.ts`. To edit a blog post, edit its Markdown file. Rebuild and redeploy afterwards.

## Known gaps

- There is **no contact form**. The old WordPress site did not have one. The contact page offers call, WhatsApp and social links.
- The old site published **24 pages with no content**. They are not rebuilt. Writing proper city and service pages would help local search.
- The Shallow Well Drilling page contains payment instructions copied from the old site. Review whether to keep them.
- Old WordPress `.htaccess` rules were not available, so any redirects set there need to be checked.

## Troubleshooting

- **`npm install` fails**: check `node -v`. It must be 18.20 or newer.
- **Blank page after upload**: make sure you uploaded the contents of `dist/`, not the folder, so that `index.html` sits in the web root.
- **Broken styling on a sub-folder URL**: the site is built to run at the domain root. Do not host it under a sub-path without changing the Astro `base` setting.
