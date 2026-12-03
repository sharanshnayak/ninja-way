# NINJA WAY

NINJA WAY is a React, TypeScript, and Vite study app for JEE preparation. Its Express server serves the app and provides API endpoints for Gemini-powered chat, voice, formula sheets, virtual labs, and feedback.

## Run locally

**Prerequisites:** Node.js 22.12 or newer and npm.

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app and its API run through the same Express server.

The main study tools and locally stored app data work without API credentials. Gemini-backed features need a Google Gemini API key. Create `.env.local` in the project root and add:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Restart the dev server after changing environment variables. `.env.local` is git-ignored; do not commit API keys.

Email delivery for feedback is optional. Configure `GMAIL_USER` and `GMAIL_APP_PASSWORD` (or the corresponding SMTP variables) in `.env.local` to enable it. Without those settings, feedback is saved locally by the server.

## Other commands

- `npm run lint` — run the TypeScript check.
- `npm run build` — build the production frontend into `dist/`.
- `NODE_ENV=production npm start` — serve the production build after running `npm run build`.
