# VANHEIMA Book Production

Reusable book-production scaffold for DIN A5 publications, set in monochrome with Vivliostyle.

## Build locally

Requires Node.js 22 or later.

```sh
npm install
npm run build
```

The build creates `vanheima-sample.pdf`. To preview the publication in a browser, run `npm run preview`.

## Project files

- `vivliostyle.config.js` — publication metadata, DIN A5 page size, HTML entry and PDF output
- `src/chapters/sample.html` — original sample chapter for layout checks
- `src/styles/vanheima.css` — monochrome print styles
- `.github/workflows/build.yml` — cloud PDF build and downloadable Actions artifact
- `package.json` — pinned Vivliostyle CLI dependency and build scripts

The sample chapter is generic layout copy. It does not contain text from the pilot manuscript.

## GitHub Actions

Every push to `main`, pull request targeting `main`, or manual workflow dispatch runs the PDF build. On success, download the `vanheima-din-a5-sample` artifact from the workflow run. Artifacts are retained for 14 days.

## Adding manuscript chapters

Add chapter HTML files under `src/chapters/`, then list them in `entry` in `vivliostyle.config.js`. Review the source manuscript before adding any pilot-book text.
