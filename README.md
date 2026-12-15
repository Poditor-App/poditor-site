<img src="logo-512.png" alt="Poditor logo" width="72">

# poditor.app

The public website for Poditor. It's a static page with a sign-in link to the studio app at [studio.poditor.app](https://studio.poditor.app) (repo: [poditor-app](https://github.com/Poditor-App/poditor-app)), plus a privacy page that Google's OAuth consent screen can link to.

No build step: `index.html`, `privacy.html`, `styles.css` and `site.js` are served as they are. Screenshots of the app live in `img/` as WebP, with a `-dark` copy of each for dark mode. Headings and the wordmark use Opus Nexus (Regular, Italic, SemiBold and Bold, as WOFF2 with the OTF as a fallback). It has no digits or a few symbols yet, so `fonts/opus-nexus-fill-*.woff2` (small Manrope subsets) supply those. Body text is Manrope (SIL Open Font License, see `fonts/OFL.txt`). Both are served from this repo.

Logos in `img/brands/` are the official files, used unmodified: YouTube and Google Drive from Google's logo servers, TMDB from themoviedb.org/about/logos-attribution. Keep the trademark and TMDB notices under the "Works with" cards.

The product name is written **Poditor Studio** (and **Poditor** for short), with capitals. Domains, repo names and file names stay lowercase.

## Publishing on GitHub Pages

1. **Settings > Pages**: set **Source** to **Deploy from a branch**, branch `main`, folder `/ (root)`.
2. **Custom domain**: `poditor.app` (the `CNAME` file in this repo keeps it set). Tick **Enforce HTTPS** once GitHub offers it.
3. Recommended: verify the domain for the poditor organization under **Organization settings > Pages > Add a domain**. GitHub gives you a TXT record to add at GoDaddy. This stops anyone else from using your domain on GitHub Pages.

## DNS at GoDaddy

In GoDaddy, open **My Products > poditor.app > DNS**. First delete the default **A record for `@` that points to "Parked"**, and the default **CNAME `www` that points to `@`** if there is one. Then add:

| Type | Name | Value | TTL |
| --- | --- | --- | --- |
| A | `@` | `185.199.108.153` | 1 hour |
| A | `@` | `185.199.109.153` | 1 hour |
| A | `@` | `185.199.110.153` | 1 hour |
| A | `@` | `185.199.111.153` | 1 hour |
| AAAA | `@` | `2606:50c0:8000::153` | 1 hour |
| AAAA | `@` | `2606:50c0:8001::153` | 1 hour |
| AAAA | `@` | `2606:50c0:8002::153` | 1 hour |
| AAAA | `@` | `2606:50c0:8003::153` | 1 hour |
| CNAME | `www` | `poditor-app.github.io` | 1 hour |
| CNAME | `studio` | `poditor.github.io` | 1 hour |
| TXT | `_github-pages-challenge-poditor` | value from GitHub (step 3 above) | 1 hour |

The `studio` record is for the app. `.app` domains only work over HTTPS, so the site won't load until GitHub has issued the certificate, which usually takes from a few minutes to an hour after DNS is in place.

## Editing

Change the HTML or CSS, open a pull request, and the site updates when it merges into `main`.
