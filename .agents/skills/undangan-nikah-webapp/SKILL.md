---
name: undangan-nikah-webapp
description: Use when building, customizing, or deploying a mobile-first digital wedding invitation web app (undangan pernikahan digital) with React/Vite/Next.js/Astro, Tailwind CSS, RSVP, digital envelope, and zero-cost hosting. Do not use for general SaaS dashboards, video editing, or non-invitation sites.
---

# Undangan Nikah WebApp Builder (Token-Efficient)

## Principles
- **Config-driven first:** Put all couple data, events, bank accounts, gallery paths, theme tokens, and section toggles in a single file (`src/config/wedding.ts`). For new client orders, edit ONLY that file, CSS variables, and `public/` assets.
- **Zero-cost default:** Prefer static deployment (Vercel) + Google Sheets via Apps Script for RSVP/wishes. Never require paid API keys unless requested.
- **Mobile-first 390px:** Design vertically for smartphone viewing from WhatsApp links, with centered max-width frame (`max-w-[430px]`) on desktop if single-column.
- **Lean reads:** Never scan `node_modules/`, `dist/`, `.next/`, `package-lock.json`, or binary assets inside `public/`. Read only target components when editing.

## Reference Loading (Read ONLY when needed)
- Choosing stack or wiring free RSVP backend -> read `references/stack-and-backend.md`
- Checking Indonesian wedding UX, WhatsApp preview metadata, or QR check-in -> read `references/id-features-checklist.md`
- Creating initial client data file -> copy pattern from `assets/wedding.config.example.ts`
- Setting up Google Sheets RSVP endpoint -> copy from `assets/apps-script-rsvp.gs`

## Workflow
1. **Collect minimal brief (1 turn):** Gather bride/groom names & parents, Akad/Resepsi date-time-venue-Maps link, theme mood, religion/greeting style, optional bank/e-wallet details, RSVP mode (`static` | `google-sheets` | `supabase`), and whether QR check-in is needed. Use sensible defaults for missing optional items.
2. **Scaffold or clone:** Reuse existing workspace template if present. Otherwise follow the stack chosen in `references/stack-and-backend.md`. Install only needed packages (`motion`, `lucide-react`, `add-to-calendar-button`, optional `lenis`, `canvas-confetti`, `qrcode.react`/`html5-qrcode`).
3. **Wire config & theme:** Update `src/config/wedding.ts` and `:root` color/font tokens first. Ensure `?to=Nama+Tamu` URL decoding renders safely as plain text (no `dangerouslySetInnerHTML`).
4. **Build core sections:** Cover gate (unlocks audio + scroll), greeting/quote, couple profiles, event cards + Google Maps + Save the Date, countdown, story/gallery, RSVP + wishes list, digital envelope with copy feedback, and subtle music toggle. Honor `prefers-reduced-motion`.
5. **Verify concisely:** Run `npm run build` (and typecheck if configured). Fix errors with minimal targeted diffs. Confirm Open Graph tags (`og:title`, `og:description`, `og:image`) are set for WhatsApp link previews.

## Safety
- Store backend URLs (`VITE_GOOGLE_SCRIPT_URL`, `VITE_RSVP_CODE`) in `.env.local` and document them in `.env.example`; never commit real credentials or private guest phone lists to public repos.
- Validate and sanitize RSVP inputs on both client and Apps Script (`textContent`/React escaping).
- Confirm before deleting user assets, overwriting existing `config/wedding.ts`, or deploying to production.