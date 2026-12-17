# Alphabets Marketing Solutions – website

Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + Motion (Framer Motion) + Lucide icons,
exported as a static site (`output: "export"`), so it can be hosted on Netlify or any static host.

## Run and build
```bash
npm install
npm run dev      # local preview at http://localhost:3000
npm run build    # writes the deployable site to ./out
```

## Contact form → Sajee's inbox (choose one)
**A. Web3Forms (recommended, works on any host)**
1. Go to https://web3forms.com, enter the email address that should receive enquiries, and copy the access key it emails you.
2. Create a file `.env.local` next to this README containing `NEXT_PUBLIC_WEB3FORMS_KEY=your-key` (see `.env.example`).
3. Run `npm run build` and deploy `out`. Enquiries are emailed to that address.

**B. Netlify Forms (only when hosted on Netlify)**
Leave the key empty. After the first deploy: Netlify → the site → Forms → enable form detection, redeploy once,
then Project configuration → Notifications → Form submission notifications → add an email notification to the recipient.
`public/__forms.html` declares the form for Netlify; don't delete it.

Both options include: required-field validation, honeypot and timing spam checks, double-submit and duplicate-enquiry protection,
and success/error states.

## Deploy to Vercel (UAT / staging)
1. Put this folder in a GitHub repo (private is fine), then in Vercel choose **Add New → Project → Import** that repo. Vercel detects Next.js; leave the build settings as they are.
   Or, from this folder in a terminal: `npx vercel` (preview) and `npx vercel --prod`.
2. In **Settings → Environment Variables** add `NEXT_PUBLIC_WEB3FORMS_KEY` (all environments), then redeploy. Netlify Forms does not work on Vercel, so the contact form needs this key.
3. `vercel.json` marks every `*.vercel.app` address as noindex, so the UAT copy never shows up in Google. The real domain is not affected.

## Deploy to Netlify
Build, then on the site's **Deploys** page drag in the **contents** of `out` (so `index.html` is at the top level).
Or connect a Git repo with build command `npm run build` and publish directory `out`.
Custom domain: point only the website records (A record for `@`, CNAME for `www`) to Netlify. Keep the domain's MX records,
or the company email will stop working.

## Where to edit content
| What | File |
|---|---|
| Phone, email, WhatsApp, city, live domain (`SITE_URL`) | `lib/site.ts` → `company`, `SITE_URL` |
| Services (text, photos, key points) | `lib/site.ts` → `services` |
| Process steps, FAQ | `lib/site.ts` → `process`, `faqs` |
| Portfolio captions and category introductions | `lib/site.ts` → `captions`, `chapters` (captions only from verified information) |
| Portfolio photos | WebP files in `public/work/` (`name.webp` 1600px + `name-sm.webp` 720px), listed in `lib/gallery.json` |
| Client logos | `public/clients/` + `lib/clients.json` |
| Testimonials | `app/testimonials/page.tsx` → `testimonials` (approved reviews only) |
| Logo | `components/Logo.tsx` (one component for header and footer) + `public/brand/wordmark-white.png` (official wordmark separated exactly from its violet field; the field is drawn in CSS in the same violet `#4322b4`) |
| Font | Manrope variable, self-hosted via `next/font/local` from `app/fonts/` (set up in `app/layout.tsx`) |
| 3D circular gallery (Home, Our Work) | Projects: `components/WorkGallery.tsx` → `picks`. Component: `components/ui/circular-gallery.tsx` (props: `autoRotateSpeed`, `scrollFactor`, `priority`) |
| Colours | `app/globals.css` → `@theme` (navy, indigo, violet, lavender, soft, off) and `.on-light` / `.on-dark` scoped tokens |
| Hero network animation | `components/NetworkCanvas.tsx` (pauses off-screen, still frame for reduced motion) |

## Structure
- `app/` – pages (home, about, services, our-work, testimonials, contact), sitemap, robots, 404
- `components/motion.tsx` – shared animation primitives (reveals, staggers, parallax, counters); all respect "reduce motion"
- `components/Hero.tsx`, `Portfolio.tsx` (editorial chapters + lightbox), `ServiceList.tsx`, `SelectedWork.tsx`, `ContactForm.tsx`, `Header.tsx`, `Footer.tsx`
