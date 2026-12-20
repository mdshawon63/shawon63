# Md Shawon Sikdar — Portfolio

A personal portfolio built with React and Vite to showcase my skills, projects, training, and contact information.

## Features

- Responsive portfolio pages for Home, About, Skills, Projects, Training, and Contact
- Project cards with screenshots, technology tags, GitHub links, and optional live links
- Animated page transitions and section reveals
- Resume viewing and download links

## Tech stack

- React 19 and Vite
- Tailwind CSS
- React Router
- Framer Motion
- React Icons

## Getting started

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Updating projects

Edit the project entries in `src/data/projects.js`. Add project screenshots to `src/assets/`, import them in that data file, and set each entry's `image` property. The `link` property is optional for projects without a live deployment.
