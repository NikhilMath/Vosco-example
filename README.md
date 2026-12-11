# Archive: old GoDaddy Website Builder site

A copy of Vosco's Barbershop's previous website, saved in December 2026 before
`voscosbarbershop.com` moved to GitHub Pages. This branch is a backup only. It
is not published anywhere.

The live original is still at https://voscosbarbershop.godaddysites.com for as
long as the GoDaddy Website Builder subscription stays active.

## What's here

- `pdf/`: each page printed to PDF (home, meet-the-team, contact-us), as it looked
- `pages/`: each page's HTML as rendered in a browser. These still load GoDaddy's
  scripts and styles, so they won't look right opened offline. Use the PDFs to see the pages.
- `images/`: the original full-size photos the site used
- `image-urls.txt`: where each photo was hosted on GoDaddy

## Switching the domain back to GoDaddy

This archive can't be uploaded back into Website Builder. To switch back, keep
the Website Builder subscription active and either reconnect the domain from
inside Website Builder, or restore these DNS records at GoDaddy:

| Type  | Name | Value                |
|-------|------|----------------------|
| A     | @    | 13.248.243.5         |
| A     | @    | 76.223.105.230       |
| CNAME | www  | voscosbarbershop.com |

Then remove the custom domain under the repo's Settings → Pages on GitHub.
