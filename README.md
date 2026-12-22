# Kishan Kumar — Backend Engineer Portfolio & Interview Trainer

Interactive personal portfolio and backend engineering interview trainer built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS v4**, ready for static deployment on **Netlify**.

## About

**Kishan Kumar** — Backend Engineer (**Node.js & NestJS** | **Open to Remote**)

- **Experience:** 4+ years building scalable web applications and APIs with Node.js, NestJS, Express.js, TypeScript, PostgreSQL, and MongoDB (`CT Solutions Private Limited`, Nov 2022 – Dec 2026)
- **Prior Foundation:** 3 years in Mechanical Quality Assurance (`PD Steels`, 2018 – 2021), translating structured root-cause analysis, specification checks, and defect prevention into reliable backend engineering
- **Education:** B.Tech in Mechanical Engineering — Punjab Technical University (2014 – 2018)
- **Contact:** [Kkishan1230@gmail.com](mailto:Kkishan1230@gmail.com) · [LinkedIn](https://www.linkedin.com/in/kkishan1230) · [GitHub](https://github.com/kkishan1230)

## Features

### Portfolio Route (`/`)

- **Hero & Quick Actions:** Clear Backend / Node.js & NestJS positioning, remote-readiness indicator, one-click **CV download** (`/cv/kishan_kumar_cv.pdf`), **copy email** with toast feedback, and links to GitHub, LinkedIn, and `/quiz`.
- **Role / Lens Filter:** Toggle between **All / Full-Stack Context**, **Backend**, and **Security** to dynamically highlight and reorder relevant skills, experience bullets, architecture cards, and projects.
- **Interactive Architecture Inspector Drawer:** Clickable slide-over drawer (`Esc` to close, focus-managed) detailing step-by-step backend request flows and sub-flows:
  - **Popkittie & EZ-Gift:** Client → NestJS Guard/RBAC → DTO/Zod validation → TypeORM/Prisma Query Builder → PostgreSQL, plus Stripe payment/webhook and Twilio OTP/notification flows
  - **Auth Hardening:** JWT access & refresh token rotation/revocation, RBAC, DTO/Zod boundaries, and Burp Suite HTTP traffic inspection
  - **Query & Pagination:** Selective Query Builder projections and cursor/scroll-based pagination vs. offset caveats
- **Career Timeline Scrubber:** Interactive transition view from `2014–2018` (B.Tech) → `2018–2021` (PD Steels Mechanical QA) → `Nov 2022–Dec 2026` (CT Solutions Private Limited SDE).
- **Honest Skill Scoping:** Explicitly labels **Redis & BullMQ** as *training completed / foundational knowledge* and **React Native / ClickLikeMe** as *basic / prototype*.

### Backend Interview Trainer Route (`/quiz`)

- **100-question typed bank** in `src/data/quizQuestions.ts` balanced across 6 topics:
  - Node.js Core & Runtime (17)
  - NestJS Architecture (17)
  - Databases & Pagination (17)
  - REST APIs & Validation (17)
  - Auth & Web Security (16)
  - Integrations & Concepts — Stripe, Twilio, Redis & BullMQ (16)
- **Fisher-Yates shuffling** for both question selection and option order per 10-question round
- Optional topic filter (`All Topics` or a single category)
- **Instant grading:** locks options on submit, highlights correct/incorrect choices, and displays a concise interview explanation
- **Keyboard shortcuts:** `1–4` to select an option, `Enter` to submit or advance
- **Round summary:** total score, topic-by-topic breakdown, missed-question review, **Retry Missed Questions**, and **Start New Random 10**

## Tech Stack

- **Frontend:** React 19, TypeScript, React Router DOM 7
- **Styling & Icons:** Tailwind CSS 4 (`@tailwindcss/vite`), Lucide React
- **Build & Hosting:** Vite 7, Netlify (`public/_redirects` & `netlify.toml` SPA routing)

## Project Structure

```text
├── public/
│   ├── _redirects               # Netlify SPA fallback (/* /index.html 200)
│   └── cv/
│       └── kishan_kumar_cv.pdf  # Static downloadable CV
├── src/
│   ├── components/
│   │   ├── ui/                  # Reusable Button, Badge, Tabs, Toast, Drawer
│   │   ├── ArchitectureDrawer.tsx
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   └── TimelineScrubber.tsx
│   ├── data/
│   │   ├── profile.ts           # Verified candidate data, flows & timeline
│   │   └── quizQuestions.ts     # 100 typed interview questions + shuffle utils
│   ├── pages/
│   │   ├── Home.tsx             # Portfolio view (/)
│   │   └── Quiz.tsx             # Interview trainer (/quiz)
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── netlify.toml
├── package.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Netlify Deployment

Both `public/_redirects` and `netlify.toml` are configured so direct navigation or refreshes on `/quiz` resolve cleanly without 404 errors.

- **Build command:** `npm run build`
- **Publish directory:** `dist`
