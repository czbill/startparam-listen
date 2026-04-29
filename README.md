This is a Next.js demo mini app for Telegram `startapp` parameter listening.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What this demo includes

- Uses `@telegram-apps/sdk` in a reusable `StartParamListener` component.
- Tracks `startapp` / `tgWebAppStartParam` changes when the host webview reopens the mini app.
- Shows current value and a change history on the demo page.

## Core files

- `src/components/start-param-listener.tsx`: generic listener component.
- `src/components/start-param-demo.tsx`: UI demo of the listener.
- `src/app/page.tsx`: demo page entry.

## Verify

Run:

```bash
npm run lint
```
