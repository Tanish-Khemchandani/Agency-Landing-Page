# Agency.ai — Landing Page

A responsive, animated agency-style landing page built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white)

## Overview

Originally built as a guided training project during a Web Development internship at Param Group of Companies, this landing page has since been extended into a fully typed, polished, interactive demo — including a custom animated splash screen, a light/dark theme toggle, an interactive services grid, and a custom animated cursor.

## Features

- 🌗 **Light/dark mode** — toggle in the navbar, applied site-wide
- ✨ **Animated splash screen** — typewriter-style logo intro on load
- 🖱️ **Custom cursor** — smooth-following outline with hover states on interactive elements
- 🧩 **Interactive service cards** — click to select/highlight a service
- 📜 **Scroll-reveal animations** — sections fade/slide in via `IntersectionObserver`
- 📱 **Fully responsive** — mobile nav menu, fluid layout across breakpoints
- 🧵 **Contact form** — client-side validated, with a success state
- ✅ **100% TypeScript** — strict mode, fully typed components, hooks, and events

## Tech Stack

| Category    | Tech                          |
| ----------- | ------------------------------ |
| Framework   | React 18                       |
| Language    | TypeScript 5 (strict mode)     |
| Build tool  | Vite 5                         |
| Styling     | Tailwind CSS 3                 |

## Project Structure

```
Agency-Landing-Page/
├── public/
│   └── tk-favicon.png        # Browser tab favicon
├── src/
│   ├── assets/
│   │   └── tk-logo.png
│   ├── components/
│   │   ├── Contact.tsx        # Contact form section
│   │   ├── CustomCursor.tsx   # Custom animated cursor
│   │   ├── Footer.tsx         # Footer with newsletter signup
│   │   ├── Hero.tsx           # Hero/landing section
│   │   ├── Navbar.tsx         # Nav bar, theme toggle, mobile menu
│   │   ├── OurWork.tsx        # Portfolio/work showcase
│   │   ├── Services.tsx       # Interactive services grid
│   │   ├── SplashScreen.tsx   # Animated intro/splash screen
│   │   ├── Team.tsx           # Team section
│   │   └── TrustedBy.tsx      # Social proof strip
│   ├── hooks/
│   │   └── useScrollReveal.ts # IntersectionObserver-based reveal hook
│   ├── App.tsx                # Root component, section composition
│   ├── index.css              # Global styles, Tailwind layers, keyframes
│   ├── main.tsx                # App entry point
│   └── vite-env.d.ts          # Vite/asset type declarations
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json               # TS project references
├── tsconfig.app.json           # TS config for src/
├── tsconfig.node.json          # TS config for vite.config.ts
└── vite.config.ts
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Tanish-Khemchandani/Agency-Landing-Page.git
cd Agency-Landing-Page

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Starts the Vite dev server (default: `http://localhost:5173`) with hot module reloading.

### Production build

```bash
npm run build
```

Type-checks the project (`tsc -b`) and produces an optimized build in `dist/`.

### Preview production build

```bash
npm run preview
```

## Scripts

| Script            | Description                                   |
| ------------------ | ---------------------------------------------- |
| `npm run dev`       | Start the local development server             |
| `npm run build`     | Type-check and build for production             |
| `npm run preview`   | Preview the production build locally            |

## Skills Practiced

- Component-based UI architecture in React + TypeScript
- Strict-mode TypeScript across components, hooks, refs, and DOM event handlers
- Responsive design with Tailwind CSS, including dark mode variants
- Custom hooks (`useScrollReveal`) built on native browser APIs
- Modern React development workflow with Vite

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

**Tanish Khemchandani**
- Portfolio: [tanishkhemchandani.vercel.app](https://tanishkhemchandani.vercel.app/)
- GitHub: [@Tanish-Khemchandani](https://github.com/Tanish-Khemchandani/)
- LinkedIn: [tanish-khemchandani](https://www.linkedin.com/in/tanish-khemchandani/)
