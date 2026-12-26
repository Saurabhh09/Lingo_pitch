# Lingo for Institutes — Niksau Studio

Static sales site and interactive brand preview for **Lingo for Institutes**, a customised, institute-branded edition of Lingo built by **Niksau Studio**.

- **Language:** `en-IN`
- **Currency:** `INR`
- **Stack:** React 19 + TypeScript (strict) + Vite + CSS Modules + Motion (`motion/react`) + `lucide-react` + bundled variable Manrope font (`@fontsource-variable/manrope`)
- **Hosting target:** Static site (`dist/`) on Netlify (`netlify.toml` included)

---

## Local commands

```bash
npm ci               # Install locked dependencies
npm run dev          # Start local dev server (shows editable draft prices for design review)
npm run typecheck    # Strict TypeScript check
npm run lint         # ESLint check
npm test             # Run Vitest + React Testing Library suite
npm run test:e2e     # Run Playwright browser tests against built dist/
npm run build        # Type-check and build production bundle to dist/
npm run preview      # Preview production dist/ locally on http://127.0.0.1:4173
```

### Playwright browser installation

If Chromium is not yet installed locally, run:

```bash
npx playwright install chromium
```

*(Note: WebKit simulation is not currently installed in this Windows environment; running WebKit requires `npx playwright install webkit` and is still not a substitute for testing on a physical iPhone.)*

---

## Editable configuration map

All business terms, release switches, pricing figures and destinations are centralised so changes require editing configuration only:

| Setting | File / Env Var | Default | Notes |
|---|---|---|---|
| Public beta link switch | `VITE_BETA_ENABLED` (`src/config/site.ts`) | `false` | Strictly parsed against `"true"`. When `false`, `BetaLink` CTAs show **Request beta access** (the header & mobile hero include the explicit **Test beta app ↗** button requested by the owner). |
| Working beta URL | `src/config/site.ts` (`betaUrl`) | `https://lingo-ruby-three.vercel.app/` | Single source of truth. Never embedded in an iframe. |
| Pricing visibility switch | `VITE_PRICING_APPROVED` (`src/config/site.ts`) | `true` (default when unset) | Approved prices (`₹9,999` / `₹29,999` / `₹49,999`) stay visible on normal production builds even when unset. Only an explicit `"false"` switches to quote-only mode. |
| Plan fees & copy | `src/data/plans.ts` | ₹9,999 / ₹29,999 / ₹49,999 + 6 optional add-ons | Edit fee amounts, revisions, bug-fix periods, comparison & add-ons here only. |
| WhatsApp number | `VITE_WHATSAPP_NUMBER` (`src/config/site.ts`) | blank | Digits only with country code, no leading zero, 8–15 digits (e.g. `9198XXXXXXXX`). When blank or invalid, CTAs show **Write my enquiry** with Copy fallback. |
| Optional site origin | `VITE_SITE_ORIGIN` (`src/config/site.ts`) | blank | Used only for canonical / Open Graph URL metadata once confirmed. |
| Academy design presets | `src/data/academyStyles.ts` | Professional, Playful, Minimal, Futuristic | Initial colours, radii, borders and default appearance. |
| Sample quizzes & game | `src/data/scenarios.ts` | 6 prepared topics + 1 vocab lesson + 1 game round | Fictional learner Mira (`7` days, `1,240` XP, `45` words, `8` lessons). |
| Use cases & after-class copy | `src/data/useCases.ts` | 7 academy situations + 3 evening moments | Editable sales copy. |
| Process & FAQ | `src/data/faq.ts` | 6 steps + 9 FAQs | Dynamic beta wording follows `VITE_BETA_ENABLED`. |

Copy `.env.example` to `.env.local` for local overrides. Never commit a real `.env` file.

---

## Working beta vs. interactive simulation

- **Working beta (`https://lingo-ruby-three.vercel.app/`):** Separate React/Vite + Express + Supabase + AI-provider application. Tested by the developer on web and Android; **iPhone testing is pending**. May require an account and may have occasional delays or bugs.
- **This sales site (`lingo-for-institutes`):** Standalone static frontend using local React state only. Brand Studio customisation, desktop preview layout, six practice topics, vocabulary flip card, simulated classroom game (Default & Hacker themes, fictional credits, Host observing), daily goal and reminder toggles are **local interactive concepts**. There are no AI API calls, student databases, microphone prompts, browser notification requests, real multiplayer sockets or automatic message sends.

---

## Commercial & cost responsibilities

- Each tier covers a **licence** to use the agreed branded edition of Lingo. The underlying source code is retained by **Niksau Studio**.
- One-time setup fees do **not** bundle lifetime hosting, domain, database, AI usage or ongoing support.
- Domain, database, hosting and any billable AI usage are **client-paid directly to their providers** as agreed in writing before payment of the 50% advance.
- Keep the sales site and app accounts/deployments completely separate.

---

## Netlify static deployment (when approved)

1. Create a new Netlify site connected to this repository (or drag-and-drop `dist/`).
2. Build settings are preconfigured in `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** `22`
3. Set approved environment variables in Netlify Site Settings:
   - `VITE_BETA_ENABLED`
   - `VITE_PRICING_APPROVED`
   - `VITE_WHATSAPP_NUMBER`
   - `VITE_SITE_ORIGIN`
4. Security headers (including CSP, `X-Frame-Options: DENY`, `Permissions-Policy` blocking mic/camera/notifications) are already defined in `netlify.toml`.

---

## Pre-launch owner checklist (unresolved decisions)

- [ ] **WhatsApp number:** Confirm the international digits-only number for `VITE_WHATSAPP_NUMBER` (`src/config/site.ts` / Netlify env).
- [ ] **Tier prices & scope:** Approved pricing ladder is configured as ₹9,999 (Basic) / ₹29,999 (Professional) / ₹49,999 (Premium) with 6 optional paid add-ons in `src/data/plans.ts`. Set `VITE_PRICING_APPROVED=true` in deployment env to show prices in the production build.
- [ ] **Beta & AI audience eligibility:** Confirm the working beta deployment is suitable for commercial demos and confirm provider terms/adult-audience requirements before setting `VITE_BETA_ENABLED=true`.
- [ ] **Final public URL:** Confirm domain and set `VITE_SITE_ORIGIN` (no trailing slash).
- [ ] **Physical iPhone QA:** Complete iPhone testing on both the sales site and the separate beta app.
- [ ] **Consultation checklist:** Prepare written scope templates covering deliverables, recurring provider costs, optional maintenance, timeline, licence, cancellation and refund terms before accepting any advance.

---

## Private optional opening pitch (never auto-sent)

**When direct beta access is approved (`VITE_BETA_ENABLED=true`):**

> Hi [Name], I noticed [specific course the academy actually offers]. I put together a short example of how learners could practise [relevant situation] between classes. You can put [Academy]'s name on the app preview and try the working beta here — [site URL]. Would that fit how you run your next batch?

**When direct beta access is disabled (`VITE_BETA_ENABLED=false`):**

> Hi [Name], I noticed [specific course the academy actually offers]. I put together a short example of how learners could practise [relevant situation] between classes. You can put [Academy]'s name on the app preview and request beta access here — [site URL]. Would that fit how you run your next batch?
