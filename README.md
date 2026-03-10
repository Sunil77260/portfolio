# Sunil Bishnoi — Portfolio Website

A modern, professional developer portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Dark/Light Mode** — Automatic system preference detection with toggle
- **Framer Motion Animations** — Scroll-triggered reveals, staggered animations, micro-interactions
- **Fully Responsive** — Mobile-first design, optimized for all screen sizes
- **SEO Optimized** — Proper meta tags, Open Graph, Twitter Card support
- **Performance** — Optimized images, lazy loading, minimal bundle size
- **Glassmorphism UI** — Elegant glass-effect cards and navigation
- **Contact Form** — Ready to integrate with any email service
- **GitHub Activity** — Live contribution chart

## 🏗 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + CSS Variables
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Syne (display) + DM Sans (body) + JetBrains Mono

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css        # Global styles & CSS variables
│   ├── layout.tsx         # Root layout + SEO metadata
│   └── page.tsx           # Main page composing all sections
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx     # Sticky navigation with theme toggle
│   │   ├── Footer.tsx     # Footer with social links
│   │   └── ThemeProvider.tsx  # Dark/Light mode context
│   └── sections/
│       ├── Hero.tsx       # Hero with CTA buttons
│       ├── About.tsx      # About me with highlights
│       ├── Skills.tsx     # Animated skill bars with category tabs
│       ├── Experience.tsx # Timeline work history
│       ├── Projects.tsx   # Filterable project cards
│       ├── GitHub.tsx     # GitHub activity & contribution graph
│       └── Contact.tsx    # Contact info + form
└── lib/
    └── utils.ts           # cn() utility function
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Sunil77260/portfolio.git
cd portfolio

# Install dependencies
npm install
# or
pnpm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🌐 Deployment on Vercel

### Option 1: Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option 2: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and click **New Project**
3. Import your GitHub repository
4. Vercel auto-detects Next.js — just click **Deploy**
5. Your site is live at `https://your-project.vercel.app`

### Custom Domain

1. In Vercel dashboard → **Settings → Domains**
2. Add your domain (e.g., `sunilbishnoi.dev`)
3. Update your DNS records as instructed

## 🎨 Customization Guide

### Update Personal Info

Edit the data in each section component:

- **Hero** (`src/components/sections/Hero.tsx`) — Name, role, tagline, stats
- **About** (`src/components/sections/About.tsx`) — Bio text, highlight cards
- **Skills** (`src/components/sections/Skills.tsx`) — Add/remove skills and adjust levels
- **Experience** (`src/components/sections/Experience.tsx`) — Work history
- **Projects** (`src/components/sections/Projects.tsx`) — Add GitHub URLs and live links
- **Contact** (`src/components/sections/Contact.tsx`) — Email, phone, social links

### Change Colors

Edit CSS variables in `src/app/globals.css`:

```css
:root {
  --accent: #0066FF;   /* Primary accent color (light mode) */
}
.dark {
  --accent: #4D9FFF;   /* Primary accent color (dark mode) */
}
```

### Add Resume PDF

Place your resume at `public/resume.pdf` — the Download Resume button links to it automatically.

### Connect Contact Form

Replace the mock `handleSubmit` in `Contact.tsx` with a real service:

- **EmailJS**: Free, client-side email sending
- **Resend**: Modern email API
- **Formspree**: Drop-in form backend
- **Nodemailer**: Via a Next.js API route

## 📧 Contact Form Integration (EmailJS Example)

```bash
npm install @emailjs/browser
```

```typescript
import emailjs from "@emailjs/browser";

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  await emailjs.send(
    "YOUR_SERVICE_ID",
    "YOUR_TEMPLATE_ID", 
    { ...form },
    "YOUR_PUBLIC_KEY"
  );
};
```

## 📄 License

MIT — feel free to use this as a template for your own portfolio.

---

Built with ❤️ by [Sunil Bishnoi](https://github.com/Sunil77260)
