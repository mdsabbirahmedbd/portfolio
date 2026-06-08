# Md. Sabbir Ahmed — Portfolio

A modern, fully animated portfolio website built with **Next.js 14**, **GSAP**, **Lenis Smooth Scroll**, and **Tailwind CSS**.

## ✨ Features

- **GSAP Animations** — Scroll-triggered reveals, staggered text, counters
- **Lenis Smooth Scrolling** — Buttery smooth scroll experience
- **Custom Cursor** — Interactive cursor with hover effects
- **Dark Theme** — Deep dark with electric cyan accent
- **Sections**: Hero, About, Skills, Projects, Competitive Programming, Education, Contact
- **Fully Responsive** — Mobile-first design

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
sabbir-portfolio/
├── app/
│   ├── layout.js       # Root layout + fonts
│   ├── page.js         # Main page
│   └── globals.css     # Global styles + custom cursor + utilities
├── components/
│   ├── SmoothScroll.jsx    # Lenis + GSAP ScrollTrigger setup
│   ├── CustomCursor.jsx    # Custom cursor component
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── ProblemSolving.jsx
│   ├── Education.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── package.json
├── tailwind.config.js
└── next.config.mjs
```

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Animation**: GSAP + ScrollTrigger
- **Smooth Scroll**: Lenis by Studio Freight
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **Fonts**: Syne, Outfit, JetBrains Mono (Google Fonts)

## 🎨 Design

- Color: Electric Cyan `#7DF9FF` on deep dark `#04040a`
- Typography: Syne (headings) + Outfit (body) + JetBrains Mono (code)
- Custom noise texture overlay
- Grid background
- Animated blobs + orbit decoration
- Glassmorphism cards

## 🌐 Deployment

Deploy easily on **Vercel**:

```bash
npx vercel
```

Or push to GitHub and connect to Vercel dashboard.
