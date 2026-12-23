# Baseline Family Church Bassonia

Website by AutoWeb Solutions. Plain HTML, CSS and JavaScript, no build step. Currently a **demo for client review**.

```
index, about, ministries, sermons, give, contact   the six pages
privacy, terms, cookies, 404                       supporting pages
css/styles.css      all styles (contents listed at the top)
js/main.js          menu, scroll motion, ministry cards, sermon player
css/demo.css, js/demo.js   red / colour switch, demo only
assets/images/      each photo as -800 (phones) and -1600 (computers)
```

Preview: `python3 -m http.server 8541`, then open http://localhost:8541

## Demo switch

The heartbeat line is red by default. Share one version directly with `?line=red` or `?line=colour`.

## New sermon

In `index.html` and `sermons.html`, change the YouTube ID (three places) and the title (two places) of the newest sermon, and move the older ones down.

## Before launch

- [ ] Church confirms: RIC day, event dates, phone, email, account number, branch code, Information Officer (search for `tbc`)
- [ ] Connect both forms. Prayer requests are private, so they must only reach the people the visitor chose
- [ ] Church reviews the privacy, terms and cookie pages
- [ ] Replace the temporary logo (`logo.webp`, `social-share.jpg`) with the original
- [ ] Replace the stock kids photo (`kids-stock-placeholder`); real photos of children need parents' permission
- [ ] Church chooses the red or colour line. For colour, add `data-line="colour"` to every `<html>` tag
- [ ] Church chooses photo corners (kids photo is rounded, the rest are straight)
- [ ] Remove the two "DEMO ONLY" blocks from every page, plus `css/demo.css` and `js/demo.js` (keep `noindex` on `404.html`)
