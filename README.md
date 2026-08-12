# 🍽️ Urban Plate — Premium Restaurant Website

> **Taste. Crafted. Remembered.**

A complete, production-quality restaurant website built as a professional portfolio project. Designed to impress real restaurant/café clients.

---

## 🖥️ Live Preview

> Deploy to Vercel in 60 seconds — see [Deployment](#-deployment) below.

---

## ✨ Features

| Feature | Details |
|---|---|
| **5 Full Pages** | Home, About, Menu, Gallery, Contact |
| **36 Menu Items** | 6 categories with filter animation |
| **Gallery Lightbox** | Keyboard-navigable (← → ESC) |
| **Booking Form** | Full validation + success state |
| **Contact Form** | Separate validated contact form |
| **Floating WhatsApp** | Pulsing button with tooltip |
| **Sticky Navbar** | Glass-blur on scroll, mobile drawer |
| **Scroll Animations** | IntersectionObserver reveal |
| **Fully Responsive** | 375px mobile → 1440px+ desktop |
| **SEO Ready** | Open Graph, meta tags, semantic HTML |

---

## 🛠️ Tech Stack

- **React 18** + **Vite** — fast HMR, instant builds
- **React Router v6** — client-side routing
- **Lucide React** — 800+ clean icons
- **Plain CSS Modules** — scoped, no Tailwind needed
- **IntersectionObserver API** — zero-dep scroll animations

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# 1. Clone or unzip the project
cd "Restaurant website"

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar/           — Sticky navbar, mobile drawer
│   ├── Footer/           — Full 4-column footer
│   ├── Button/           — Reusable button (primary/secondary/ghost)
│   ├── DishCard/         — Featured dish card (Home page)
│   ├── MenuCard/         — Horizontal menu card (Menu page)
│   ├── TestimonialCard/  — Review card with star rating
│   ├── BookingForm/      — Reservation form with validation
│   ├── GalleryModal/     — Lightbox with keyboard nav
│   └── WhatsAppButton/   — Floating WhatsApp CTA
├── pages/
│   ├── Home/             — Hero, featured dishes, about teaser, why us, reviews, CTA
│   ├── About/            — Story, stats, chef profiles, values, gallery strip
│   ├── Menu/             — Category filter + 36 items
│   ├── Gallery/          — Filterable image grid + lightbox
│   └── Contact/          — Info, contact form, map, booking form
├── data/
│   ├── menuData.js        — 36 menu items + featured picks
│   ├── testimonialsData.js — 4 customer reviews
│   ├── galleryData.js     — 12 gallery images
│   └── teamData.js        — 3 chef profiles
└── styles/
    ├── variables.css      — Design tokens (colors, fonts, spacing)
    └── global.css         — Reset + global utilities
```

---

## 🎨 Customisation

### Change restaurant name / tagline
Edit `index.html` meta tags and `src/components/Navbar/Navbar.jsx`.

### Change WhatsApp number & contact details
All contact information is centralised in **one file**:
```js
// src/data/siteConfig.js
export const PHONE_DISPLAY  = '+91 89795 16455';
export const PHONE_TEL      = '+918979516455';
export const WHATSAPP_NUMBER = '918979516455';  // digits only, with country code
export const ADDRESS_LINES  = ['Aligarh,', 'Uttar Pradesh, India'];
export const EMAIL          = 'hello@urbanplate.com';
```
Edit `src/data/siteConfig.js` and all pages (Contact, Footer, WhatsApp button) update automatically.

### Change contact information
Edit `src/components/Footer/Footer.jsx` and `src/pages/Contact/Contact.jsx`.

### Update color palette
```css
/* src/styles/variables.css */
--color-primary: #C8A96E;   /* change to your brand color */
```

### Add / edit menu items
```js
// src/data/menuData.js
// Add new items following the existing pattern
```

### Connect backend (booking / contact forms)
Both forms are structured for easy API integration:
```js
// BookingForm.jsx — line 66 (handleSubmit)
// Replace the setTimeout with your API call:
const response = await fetch('/api/reservations', {
  method: 'POST',
  body: JSON.stringify(form),
  headers: { 'Content-Type': 'application/json' },
});
```

---

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

---

## ☁️ Deployment

### Vercel (Recommended — 60 seconds)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. Select your repo → click **Deploy**
4. Done! ✅

### GitHub Pages

```bash
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "npm run build && gh-pages -d dist"

npm run deploy
```

### Netlify

Drag & drop the `dist/` folder to [netlify.com/drop](https://netlify.com/drop).

---

## ♿ Accessibility

- Semantic HTML5 (`main`, `section`, `article`, `nav`, `header`, `footer`)
- All images have meaningful `alt` text
- Form inputs have associated `<label>` elements
- Keyboard navigation supported throughout
- `:focus-visible` outline on all interactive elements
- Gallery modal traps focus and closes on Escape
- ARIA roles and labels on nav, tabs, dialogs

---

## 📄 SEO

- Per-page `<title>` tags (updated dynamically via `TitleUpdater`)
- Meta description in `index.html`
- Open Graph & Twitter Card meta tags
- Semantic heading hierarchy (one `<h1>` per page)
- SVG favicon

---

## 📸 Image Credits

All images from [Unsplash](https://unsplash.com) — free for commercial use.

---

## 📝 License

This project is provided as a portfolio template. Feel free to use it for client projects or personal use. Attribution appreciated but not required.

---

*Built with ❤️ for the Urban Plate brand.*
