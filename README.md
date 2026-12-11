# GetWise Tutoring website

Source for [getwisetutors.com](https://getwisetutors.com) — affordable one-to-one online tutoring in Math, English, Coding and Science for students from kindergarten to senior year, based in Addis Ababa, Ethiopia, working with families across US time zones.

## What this is

A plain static site: no build step, no framework, no database.

| File | Purpose |
|---|---|
| `index.html` | The whole page: hero, subjects, why GetWise, steps, testimonials, FAQ, contact |
| `styles.css` | All styling (phone-responsive, 640px breakpoint) |
| `script.js` | Small page script |
| `logo.png` | GetWise owl logo |
| `favicon.png` | Browser tab icon |
| `robots.txt` / `sitemap.xml` | Search-engine basics |

## Deploy

Upload all files to any static host's web root (cPanel `public_html`, Cloudflare Pages, Netlify, GitHub Pages, …) keeping the same filenames. `index.html` must sit at the root. After editing `styles.css`, bump the cache-bust query in `index.html` (`styles.css?v=YYYYMMDDx`) so returning visitors get the new styles.

## Contact

- Book a free introductory call: https://calendly.com/getwisetutor/30min
- WhatsApp: https://wa.me/251704557266
- Telegram: https://t.me/NahomWise
- Instagram: https://instagram.com/getwisetutors
- LinkedIn: https://www.linkedin.com/company/getwise-tutoring
- Email: GetWiseTutor@gmail.com
