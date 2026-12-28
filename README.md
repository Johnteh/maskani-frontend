# Maskani frontend

The web app for Maskani, a property management system. It talks to the Django backend (`maskani_project`) over `/api/v1/`.

Built with React, Vite and Tailwind CSS.

## Run locally

Needs Node 18 or later (22 recommended).

```bash
npm install
npm run dev      # http://localhost:5173
```

In development, requests to `/api` are proxied to the backend at `http://localhost:8000` (see `vite.config.js`), so the backend needs no CORS setup. Start it with `python manage.py runserver` in the backend repo.

## Commands

- `npm run dev`: dev server with live reload
- `npm run build`: production build into `dist/`
- `npm run lint`: lint the code

## Structure

- `src/main.jsx`: entry point
- `src/App.jsx`: header and routes
- `src/pages/`: one file per screen
- `src/components/`: reusable pieces
- `src/assets/`: images imported by code
- `src/index.css`: Tailwind and the brand colour tokens
