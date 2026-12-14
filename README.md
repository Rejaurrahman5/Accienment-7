# Kinship — Friendship Manager

A responsive friendship-management dashboard built with **Next.js App Router**, React, Tailwind CSS and DaisyUI. Keep track of friends, set relationship goals, log check-ins and review your connection history.

## Technologies
- Next.js (App Router) and React
- Tailwind CSS v4 + DaisyUI
- Recharts for friendship analytics
- Lucide React icons
- React Hot Toast notifications
- Browser localStorage for timeline persistence

## Features
1. Responsive dashboard with friend cards, contact summaries and loading skeletons.
2. Dynamic friend profiles with relationship goals and Call / Text / Video check-ins.
3. Filterable, searchable and sortable timeline plus Recharts interaction analytics.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Routes
- `/` — Home dashboard
- `/friends/[friendId]` — Friend details
- `/timeline` — Interaction history
- `/stats` — Friendship analytics
- Unknown routes — Custom 404 page

Friend profiles are stored in `src/data/friends.json`. Timeline events are saved in browser localStorage.

## Suggested Git commit sequence
1. `chore: initialize Next.js app router project`
2. `feat: add DaisyUI and Tailwind styling`
3. `feat: add friend profile JSON data`
4. `feat: build responsive dashboard and friend cards`
5. `feat: add dynamic friend detail pages`
6. `feat: implement quick check-in timeline events`
7. `feat: add timeline filters and friendship analytics`
8. `docs: add project setup and deployment guide`
