# CyberGuard AI Frontend UI Upgrade

This package contains an upgraded React/Tailwind frontend UI based on the CyberGuard AI design direction.

## What changed

- Added landing page at `/`
- Added SOC-lite authenticated layout with sidebar and top status bar
- Redesigned Dashboard, URL Analyzer, Text Analyzer, Password Checker, and Scan History
- Preserved existing API integration through `src/api/api.js`
- Preserved JWT/localStorage authentication logic
- Password scans still hide raw password content in history and reports

## How to apply

1. Back up your current frontend folder.
2. Copy the provided `src` folder into your existing `frontend` folder.
3. Keep your existing `.env` file.
4. From the frontend folder, run:

```powershell
npm install
npm run dev
```

## Important

The UI uses your current backend endpoints:

- `/auth/login/`
- `/auth/register/`
- `/scans/stats/`
- `/scans/`
- `/scans/url/`
- `/scans/text/`
- `/scans/password/`
- `/scans/<id>/`

No backend changes are required for this UI update.
