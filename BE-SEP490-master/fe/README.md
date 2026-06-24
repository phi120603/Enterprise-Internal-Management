# BE-SEP490 Frontend

## Configuration

This project no longer uses `.env` files.

- Update the backend API target in `vite.config.ts` via `BACKEND_API_TARGET`.
- Toggle mock data in `src/data/config/app.config.ts` via `APP_CONFIG.features.useMock`.
- `API_ROUTES` owns the `/api` path prefix, and Vite proxies that path to the configured backend target during development.

## Scripts

- `npm run dev`
- `npm run build`
- `npm run test`
- `npm run lint`
