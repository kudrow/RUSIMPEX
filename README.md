# RUSIMPEX

Static landing page for RUSIMPEX. All site files live in `public/`.

## Run locally

```sh
python3 -m http.server 8000 --directory public
```

Then open http://localhost:8000.

## Quote form

The quote form runs in demo mode and sends nothing. To receive requests, set
`FORM_ENDPOINT` in `public/script.js` to an HTTPS URL that accepts a JSON POST
with `name`, `email`, `category` and `details`.
