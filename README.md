# Kinship — Friendship Manager

A responsive friendship management dashboard that helps you remember to stay in touch. Browse your friends, view individual profiles, log calls/texts/video check-ins, review your interaction timeline, and see a simple analytics chart.

## Technologies
- React + Vite
- React Router DOM
- Context API and React Hooks
- Recharts
- Tailwind is not required; responsive styling is implemented with custom CSS
- Lucide React icons
- React Hot Toast
- Browser localStorage for timeline persistence

## Key features
1. Responsive home dashboard with friend cards, status labels, summary metrics, and loading skeletons.
2. Friend detail pages with profile information, editable contact goal UI, and Call / Text / Video check-ins with toast notifications.
3. Filterable, searchable, sortable timeline and Recharts friendship analytics.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Customize friend data
Edit `src/data/friends.json`. Each friend needs a unique numeric `id`, `name`, `picture`, `email`, `days_since_contact`, `status`, `tags`, `bio`, `goal`, and `next_due_date`. Valid statuses: `overdue`, `almost due`, `on-track`.

## Deployment
Deploy the project as a Vite static site (for example, Netlify or Vercel) using `npm run build` and output directory `dist`. For Netlify, add a `_redirects` file in `public/` containing `/* /index.html 200` so direct refreshes of nested routes work. For Vercel, configure SPA rewrites to `/index.html`.
