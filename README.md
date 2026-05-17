# Navtattva Studios — Coming Soon

Premium cinematic "Coming Soon" website for Navtattva Studios.

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS v4** (via `@tailwindcss/vite` plugin)
- **Framer Motion** for animations
- Fully responsive, mobile-first

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Deploy to Vercel

### Option A — Vercel CLI (fastest)

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Vite.

### Option B — GitHub + Vercel Dashboard

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo
4. Framework: **Vite** (auto-detected)
5. Build command: `npm run build`
6. Output directory: `dist`
7. Click **Deploy**

## Project Structure

```
navtattva-studios/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Cursor.jsx          # Custom cursor dot + ring
│   │   ├── Particles.jsx       # Canvas floating particles
│   │   ├── Navbar.jsx          # Fixed top nav
│   │   ├── Hero.jsx            # Cinematic hero section
│   │   ├── MarqueeStrip.jsx    # Infinite scrolling services marquee
│   │   ├── Statement.jsx       # Brand philosophy statement
│   │   ├── Services.jsx        # Services grid
│   │   ├── ColorPhilosophy.jsx # Brand palette blobs
│   │   ├── Countdown.jsx       # Live countdown timer
│   │   ├── Contact.jsx         # Email + phone contact cards
│   │   ├── Footer.jsx          # Minimal footer
│   │   ├── Divider.jsx         # Section divider line
│   │   └── SectionReveal.jsx   # Scroll-triggered reveal wrapper
│   ├── data/
│   │   └── brand.js            # All brand data (services, palette, contact)
│   ├── hooks/
│   │   ├── useCountdown.js     # Countdown timer hook
│   │   └── useCursor.js        # Custom cursor logic hook
│   ├── App.jsx                 # Root component
│   ├── index.css               # Global styles + Tailwind v4
│   └── main.jsx                # Entry point
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

## Updating Content

All brand content lives in **`src/data/brand.js`**:
- `SERVICES` — add/remove service cards
- `PALETTE` — brand color blobs
- `CONTACT` — email and phone
- `LAUNCH_DATE` — countdown target date
- `SOCIALS` — footer social links
