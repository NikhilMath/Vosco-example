# Vosco's Barbershop

Website for Vosco's Barbershop in Logan, Utah, hosted on GitHub Pages.

**Live site:** https://voscosbarbershop.com (GitHub Pages; the domain is registered at GoDaddy)

## Files

- `index.html`: the page content (services and prices, barbers, hours, contact)
- `styles.css`: layout, colours and fonts (colours are CSS variables at the top)
- `script.js`: open/closed status, gallery photo list, lightbox, mobile menu
- `.nojekyll`: tells GitHub Pages to serve the files as-is
- `CNAME`: the custom domain GitHub Pages serves the site on

## Editing

Change any file, commit and push to `main`. GitHub Pages republishes in about a minute.

To preview locally:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Domain and DNS

The domain `voscosbarbershop.com` is registered at GoDaddy. Its DNS records point to GitHub Pages:

| Type  | Name | Value                  |
|-------|------|------------------------|
| A     | @    | 185.199.108.153        |
| A     | @    | 185.199.109.153        |
| A     | @    | 185.199.110.153        |
| A     | @    | 185.199.111.153        |
| CNAME | www  | nikhilmath.github.io   |

### Switching back to GoDaddy Website Builder

Before the move (December 2026), the GoDaddy Website Builder site used these records:

| Type  | Name | Value                |
|-------|------|----------------------|
| A     | @    | 13.248.243.5         |
| A     | @    | 76.223.105.230       |
| CNAME | www  | voscosbarbershop.com |

To switch back, put those records back in GoDaddy (or reconnect the domain from inside Website Builder), then remove the custom domain under the repo's Settings → Pages. This only works while the Website Builder subscription is still active.
