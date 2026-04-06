<<<<<<< HEAD
# Veerraju Singamsetti Portfolio

A modern personal portfolio website built with Angular, Tailwind CSS, and GSAP. The site showcases the portfolio sections for Hero, About, Skills, Experience, Projects, Contact, and Footer.

## 🚀 Overview

This project is a single-page portfolio website for a Full Stack Developer, featuring:
- Responsive layout for mobile, tablet, and desktop
- Glassmorphism UI design with layered card effects
- Smooth animations and scroll interactions
- Clean, standalone Angular components
- Contact section using `mailto:` to open the user's email client

## 🧩 Tech Stack

- Angular 21.2.x
- TypeScript 5.x
- Tailwind CSS 3.x
- GSAP 3.x
- Angular build system (`@angular/build`)
- Prettier for formatting

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── models/
│   │   │   │   └── portfolio.model.ts
│   │   │   └── services/
│   │   │       └── resume-data.service.ts
│   │   ├── features/
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── experience/
│   │   │   ├── hero/
│   │   │   ├── projects/
│   │   │   └── skills/
│   │   ├── shared/
│   │   │   └── components/
│   │   │       ├── footer/
│   │   │       └── navbar/
│   │   ├── app.html
│   │   ├── app.scss
│   │   └── app.ts
│   ├── main.ts
│   ├── styles.scss
│   └── index.html
├── angular.json
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## ⚙️ Getting Started

### Prerequisites
- Node.js 22+
- npm 10+
- Angular CLI (optional)

### Install dependencies

```bash
cd portfolio
npm install
```

### Run locally

```bash
npm start
```

Then open `http://localhost:4200/`.

### Build for production

```bash
npm run build
```

### Run tests

```bash
npm test
```

## ✨ App Structure

The application is composed of standalone Angular components:
- `App` - main shell with navigation and page sections
- `NavbarComponent` - sticky top navigation
- `HeroComponent` - hero section with CTA and scrolling effects
- `About` - profile summary and experience overview
- `Skills` - skill categories and progress visuals
- `Experience` - work history timeline
- `Projects` - featured projects section
- `Contact` - contact form using `mailto:` workflow
- `Footer` - site footer and links

## 💡 Notes

- The contact form opens the user's default email client via `mailto:`.
- Portfolio content is stored in `src/app/core/services/resume-data.service.ts`.
- The application uses `@angular/build:application` and `@angular/build:dev-server`.

## 🛠️ Scripts

| Command | Description |
|---|---|
| `npm start` | Start development server (`ng serve`) |
| `npm run build` | Build app for production |
| `npm run watch` | Build in watch mode |
| `npm test` | Run unit tests |

## 📌 Useful Files

- `src/app/core/services/resume-data.service.ts` - portfolio content & social links
- `src/app/app.ts` - main Angular root component
- `src/styles.scss` - global styles and Tailwind imports
- `tailwind.config.js` - Tailwind configuration
- `postcss.config.js` - PostCSS configuration

## 🚀 Deployment

This project is ready to deploy on any static hosting platform that supports Angular apps, such as Vercel, Netlify, or GitHub Pages.

## 📚 References
- [Angular](https://angular.io/)
- [Tailwind CSS](https://tailwindcss.com/)
- [GSAP](https://greensock.com/gsap/)

---

Created for a modern developer portfolio showcase.
