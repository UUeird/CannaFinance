# CannaFinance

Source for [cannafinance.co](https://cannafinance.co), which tracks the financials of public cannabis companies. The site is moving here from Notion Sites.

## Stack

- [Astro](https://astro.build) builds a static site: one page per company from JSON data, plus the comparison page.
- [Observable Plot](https://observablehq.com/plot/) draws the charts, loaded only on pages that have them.
- GitHub Actions builds the site, runs the Playwright tests against the built files, and deploys to GitHub Pages on every push to `main`.

## Data

- `src/data/companies.json` holds each company's reported figures in its own currency.
- `src/data/fx.json` holds one recent exchange rate per currency, with its date and source. Every non-USD figure is converted with that one rate for charts that mix currencies.

Both files hold **sample numbers** for now, not real financials.

## Comparison page

`/compare/?c=slug,slug,...` compares 2 to 8 companies. The cap matches the 8 colorblind-safe Okabe-Ito colors. Past 4 companies the chart switches to small multiples.

## Draft site

Until cannafinance.co moves over, the site is served at `https://uueird.github.io/CannaFinance/`. `DRAFT` in `src/site.js` turns on the draft banner and the `noindex` tag on every page. Set it to `false` at launch.

## Working locally

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # writes dist/
npx playwright install chromium
npm test           # serves dist/ and runs the tests in tests/
```
