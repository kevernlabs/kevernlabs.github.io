# Kevern Labs website

Static site, no build step: plain HTML, CSS and a little JavaScript. No cookies, no trackers.
Upload this folder as-is to any static host (GitHub Pages, Netlify, Cloudflare Pages, S3).

Preview locally:  python3 -m http.server 8000   then open http://localhost:8000

## Pages
- index.html: home (lab benches, experiment log, founder bio, process, FAQ, contact)
- support.html: support page (use as the App Store "Support URL")
- privacy.html: privacy policy (use as the App Store "Privacy Policy URL")
- terms.html: terms of service (includes Apple's required EULA terms)
- accessibility.html, 404.html
- robots.txt, sitemap.xml, site.webmanifest, humans.txt, .well-known/security.txt

## Before going live
- Domain: everything assumes https://kevernlabs.com. Find/replace it if yours differs.
- Email addresses (hello@, support@, privacy@, legal@, press@, accessibility@, security@) need to exist.
- Fill in [Street Address], [City, State ZIP], [STATE] and [COUNTY] in privacy.html and terms.html.
- The privacy policy promises: no recording of camera video, a parental gate on outbound links/purchases in kids' games,
  in-app account deletion, and AI providers that don't train on user data. Make sure each app actually does this.
- Have a lawyer review privacy.html and terms.html, especially for the care/health apps.
- Remove any project you don't want public, such as client or employer work.
