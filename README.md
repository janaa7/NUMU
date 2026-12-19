# NUMU

React and TypeScript web application built with Vite, React Router and Tailwind CSS.
The initial route displays a temporary NUMU text placeholder.

## Local development

Use Node.js 24 and npm. From the repository root on the `frontend` branch, run
`npm ci` after cloning, then `npm run dev`. Open the local URL printed by Vite.

## Verification

- `npm run lint` checks TypeScript and React rules.
- `npm run format:check` checks formatting. Use `npm run format` to apply it.
- `npm run build` checks types and builds the production bundle in `dist/`.
- `npm run preview` serves the production build locally.
