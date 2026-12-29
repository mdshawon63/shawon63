# Md Shawon Sikdar | Developer Portfolio

A responsive portfolio for Md Shawon Sikdar, built with React and Vite. It highlights selected projects, development skills, training, and contact information with a dark editorial visual style.

## Features

- Responsive pages for Home, About, Education, Skills, Projects, Training, and Contact
- Project cards with screenshots, technology tags, GitHub links, and optional live links
- Animated page transitions and section reveals
- View-only resume links that open the PDF in a new browser tab

## Tech stack

- React 19 and Vite
- Tailwind CSS
- React Router
- Framer Motion
- React Icons
- React Type Animation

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

## Resume

Replace `src/assets/Shawon_Resume.pdf` to update the resume. The portfolio opens it in a new tab; it does not provide a download button.
