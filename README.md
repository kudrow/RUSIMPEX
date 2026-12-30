# RUSIMPEX

Static landing page for RUSIMPEX. All site files live in `docs/`, the folder
GitHub Pages can publish from.

Live site (once GitHub Pages is enabled): https://kudrow.github.io/RUSIMPEX/

## Enable GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose the `main` branch and the `/docs` folder, then click **Save**.

After that, every change merged into `main` is published automatically.

## Run locally

```sh
python3 -m http.server 8000 --directory docs
```

Then open http://localhost:8000.

## Quote form

The quote form runs in demo mode and sends nothing. To receive requests, set
`FORM_ENDPOINT` in `docs/script.js` to an HTTPS URL that accepts a JSON POST
with `name`, `email`, `category` and `details`.
