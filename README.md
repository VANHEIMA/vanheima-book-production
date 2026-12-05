# VANHEIMA Book Production

Vivliostyle-based book production scaffold for print-ready PDF output.

## Quick Start

```bash
npm install
vivliostyle build
```

## File Structure

| File | Purpose |
|------|---------|
| `vivliostyle.config.js` | Book layout & output configuration |
| `package.json` | Build dependencies |
| `src/chapters/` | Individual chapter HTML files |
| `src/styles/` | Print stylesheets |
| `.github/workflows/build.yml` | Automated PDF build on push/PR |

## Development

1. Edit chapter HTML files in `src/chapters/`.
2. Adjust layout in `vivliostyle.config.js`.
3. Run `vivliostyle build` to generate the PDF.
4. A draft PDF is also served at `http://localhost:4466` with `vivliostyle serve`.

## CI

A GitHub Actions workflow in `.github/workflows/build.yml` builds the PDF on every push and pull request, uploading the artifact for download.
