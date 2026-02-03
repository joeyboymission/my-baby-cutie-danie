# My Love, Baby Danie (my-baby-cutie-danie)

A small web date invitation for Danie (Loopie). Built to be cute, playful, and a hands-on way for me to practice front-end development.

## Why this exists

Valentine’s Day is coming, and I wanted to surprise my girlfriend with something special that also helps me improve my front-end skills. This project is a web-based Valentine invitation that guides her through a short flow: invitation → celebration → date selection → sweet summary.

## Tech Stack

- **Front-End:** React + Vite
- **Styling:** Tailwind CSS v4 (via Vite plugin)
- **UI Components:** shadcn/ui (Vite setup)
- **Routing:** React Router (`react-router-dom`)
- **Date Picker:** `react-datepicker`
- **Background Effects:** `@mesh-gradient/react`
- **Deploy:** Vercel

## Color Palette

- Soft Cream: `#F9EFE3`
- Rose Blush: `#E9A8A6`
- Light Pink: `#F7C8D0`
- Soft Red: `#C84C44`
- Warm Nude: `#D1AFA3`
- Soft Gold: `#E8D6A4`

## MVP (Minimum Viable Product) Roadmap

### MVP 0: Foundation

**Goal:** Run locally and deploy without broken routes.

- Create React + Vite app
- Add Tailwind CSS v4 via Vite plugin
- Add React Router routes for each page
- Configure Vercel SPA (Single Page Application) rewrites so deep links like `/happy` work after deploy

**Acceptance checks**

- Visiting `/`, `/happy`, `/date`, `/summary` works locally.
- After deploying, refreshing on `/date` still works (no 404).

### MVP 1: Landing Page (Page 1.1)

**Goal:** The “question + buttons” experience works on desktop and mobile.

- Message: “My dear, sweet Loopie, will you be my Valentine?”
- Buttons: **Yes** and **No**
- Behaviors:
  - Desktop: “No” dodges when the mouse is about to hover. “Yes” stays.
  - Mobile: pressing “No” gradually shrinks “No” and grows “Yes” until “No” becomes too small to see.

**Acceptance checks**

- Desktop: user cannot easily click “No”.
- Mobile: repeated “No” taps make it smaller and “Yes” bigger.

### MVP 2: Happy Message Page (Page 1.2)

**Goal:** After “Yes”, she sees celebration and can proceed.

- Message: “Yaay! I’m so happy! I love you so much, Loopie. I can't wait for our Valentine’s Day date! 💖”
- Confetti effect (hearts and sparkles): 🩷 💖 ✨
- Happy image or gif
- “Let’s Go!” button routes to date selection

**Acceptance checks**

- Clicking “Yes” on landing navigates here.
- Confetti is visible and celebratory.
- “Let’s Go!” routes to the date picker page.

### MVP 3: Date Selection Page (Page 1.3)

**Goal:** She picks a date and confirms.

- Card prompt: “When are you free to celebrate together?”
- Date picker using `react-datepicker`
- “Done!” button routes to summary and passes the selected date

**Acceptance checks**

- Selecting a date updates state.
- “Done!” routes to summary and carries the chosen date.

### MVP 4: Summary Page (Page 1.4)

**Goal:** Sweet confirmation, and selected date is shown.

- Message: “Yay! Thank you, my dear. I’m already counting down the days until [Date]! See you then! 🥰”
- Cute picture or gif
- Final message: “I love you my cutie baby Danie!”
- Date persists on refresh (via `localStorage`)

## Project Structure

```txt
src/
  pages/
    landing.jsx
    happy.jsx
    date.jsx
    summary.jsx
  App.jsx
  main.jsx
  index.css
public/
  (favicons)
```

## Getting Started

### Prerequisites

- Node.js and npm

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## UI Setup Notes

### Tailwind CSS v4

Tailwind v4 uses a single import in your global CSS file:

```css
@import "tailwindcss";
```

### shadcn/ui components

Initialize once:

```bash
npx shadcn@latest init
```

Add components as needed (example):

```bash
npx shadcn@latest add button card
```

## Deployment (Vercel)

### Vercel setup (recommended)

Vercel detects Vite projects and deploys them with the right defaults.

### SPA route refresh fix (React Router)

Because this is a SPA (Single Page Application), deep-link refreshes like `/happy` can return 404 unless rewritten to `index.html`. Add this `vercel.json` at the project root:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

## Dependencies

Install extras used in later MVPs:

```bash
npm install react-router-dom
npm install react-datepicker
npm install @mesh-gradient/react
```

## Personal Note

Hi Danie. I made this with love. 💖