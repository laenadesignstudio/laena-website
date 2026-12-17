# LAENA Design Studio website

Source snapshot of LAENA Design Studio's static website, maintained by Hari Kowshick Lakshmanan.

## Included

- Responsive studio homepage and services
- Selected-work filters and project detail viewer
- Package selection and comparison
- Email enquiry preparation
- Subtle motion and project-card depth effects

## Local preview

Requirements: Python 3 and a browser. No package installation or build step is required.

```sh
python3 -m http.server 8080 --directory dist
```

Open http://localhost:8080 in your browser.

## Structure

- `dist/index.html`: page structure
- `dist/style.css`: visual styles and responsive layouts
- `dist/app.js`: project viewer, packages and enquiry behaviour
- `dist/interactions.js`: scroll reveals and project-card effects
- `dist/assets/`: project imagery

## Hosting

Publish `dist/` as the static document root on a chosen hosting service. This repository does not automatically deploy to the existing ChatGPT Site. The current studio preview remains at https://laena-design-studio.harikowshick111.chatgpt.site and currently requires authorised access.

This snapshot was exported from Site source commit `3906546d6c238d5230dabe2ab8a5e08ec854a183`. Later changes in either location must be synced explicitly.

## Project status

The site includes work in progress. Confirm descriptions, permissions, package prices and project status before a public launch. Do not commit client personal data or authentication credentials.

## Contact

laenadesignstudio@gmail.com
