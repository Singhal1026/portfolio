# Portfolio — Software Engineer

A production-ready, static portfolio site built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **TypeScript**.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router, static export) |
| Styling | Tailwind CSS |
| Language | TypeScript |
| Font | Outfit (Google Fonts) |
| Deploy | Vercel (recommended) |

---

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css        # Global styles + Tailwind directives
│   ├── layout.tsx         # Root layout, metadata, font loading
│   └── page.tsx           # Main page — composes all sections
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Impact.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── icons.tsx          # Shared SVG icons
├── public/                # Static assets (favicon, OG image, etc.)
├── next.config.js         # Static export config
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
```

This outputs a fully static site to the `/out` directory — no server required.

---

## Deployment

### Vercel (recommended)

1. Push the project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo.
3. Vercel auto-detects Next.js. Click **Deploy**.

That's it. Every push to `main` triggers a new deployment.

### Other static hosts (Netlify, GitHub Pages, S3)

The `/out` directory after `npm run build` is a standard static site. Point any static host at that folder.

---

## Personalisation Checklist

Search for `[` across all files to find every placeholder:

- `app/layout.tsx` — Update `<title>` and `<meta description>`
- `components/Hero.tsx` — Replace `Your Name`, GitHub URL, LinkedIn URL
- `components/About.tsx` — Rewrite the three paragraphs with your background
- `components/Projects.tsx` — Fill in real project details and `XX%` metrics
- `components/Skills.tsx` — Add or remove skills from each category
- `components/Experience.tsx` — Replace `[Company Name]`, `[Month Year]`, and bullet metrics
- `components/Impact.tsx` — Replace all `XX` stat values with real numbers
- `components/Contact.tsx` — Replace email, GitHub, LinkedIn links
- `components/Footer.tsx` — Replace `Your Name`
- `components/Navbar.tsx` — Replace `YN` monogram with your initials

### Contact Form

The form is static by default. To make it send real emails:

**Option A — Formspree (easiest):**
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and get your endpoint URL
3. In `Contact.tsx`, replace the `handleSubmit` function:

```ts
async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  await fetch("https://formspree.io/f/YOUR_FORM_ID", {
    method: "POST",
    body: data,
    headers: { Accept: "application/json" },
  });
  setSubmitted(true);
}
```

**Option B — EmailJS:**
See [emailjs.com/docs](https://www.emailjs.com/docs/) for a similar approach.

---

## Accent Color

The accent color is defined in `tailwind.config.ts`:

```ts
colors: {
  accent: "#0EA5E9",       // sky-500
  "accent-dark": "#0284C7",
},
```

Change `#0EA5E9` to any color to retheme the entire site instantly.

---

## Performance Notes

- Static export (`output: "export"`) means zero server-side compute on every request.
- Outfit font loads via `next/font/google` — automatically subset, preloaded, no layout shift.
- No heavy animation libraries — all effects are CSS transitions.
- Target: Lighthouse Performance 95+.
