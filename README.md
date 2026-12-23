# Orin

A single-page studio site built with React, TypeScript and Vite.

## Local development

Use Node.js 22.12+ or 24. Run `npm ci` and `npm run dev`.

## Deploy to Vercel

Import the repository at its root using the Vite preset. The build command is `npm run build` and the output directory is `dist`. No environment variables are required.

Run `npm run build` followed by `npm run preview` for a local production preview.

## Content

Edit the email, availability, tools, services and planner options in `src/main.tsx`. The contact dialog uses a mailto link and a clipboard button. There is no server-side form or message storage. The planner creates a draft in the default email app. Image assets are in `public`.
