# Booknext web

Marketing landing page for Booknext (Next.js).

## Routes

- `/` — landing
- `/about-us`
- `/privacy-policy`
- `/terms-of-service`

Admin and authenticated app UI live on the backend / mobile clients — this package is landing-only.

## Setup

```bash
npm install
```

Create `.env.local`:

```bash
SERVER_URL=http://localhost:7777
STORAGE_URL=http://localhost:7777/files
```

```bash
npm run dev
```
