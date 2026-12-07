# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev     # Next.js dev server on http://localhost:3000
npm run build   # Production build
npm start       # Serve the production build
npm run lint    # ESLint (flat config, next/core-web-vitals + next/typescript)
```

There is no test suite and no typecheck script; `npm run build` is the type-safety gate (`tsc --noEmit` also works since `tsconfig.json` sets `noEmit`).

## Environment

`.env.local` (untracked) holds:

- `RESEND_API_KEY` — contact form email delivery via Resend.
- `HF_TOKEN` — Hugging Face token with Inference Providers permission; without it `/api/chat` returns 503.
- `HF_CHAT_MODEL` — optional override, defaults to `meta-llama/Llama-3.1-8B-Instruct:cheapest`.

`next.config.ts` whitelists a LAN IP in `allowedDevOrigins` for testing the dev server from other devices.

## Architecture

Next.js 16 App Router + React 19 + Tailwind CSS v4, single-page portfolio. TypeScript path alias `@/*` maps to the repo root.

### Content lives in one file

`lib/data.ts` is the single source of truth for all page content: `links`, `siteSections`, `introStats`, `profilePillars`, `brandsData`, `capabilities`, `knowledgeAreas`, `blogPostsData`, `projectsData`, `certificatesData`, `skillGroups`, `experiencesData`, `milestonesData`. Images are imported as static `next/image` assets from `public/`. Changing site content means editing `lib/data.ts`, not the components.

`siteSections` holds the prose each section renders (kickers, headings, intros, the hero title lines and portrait, contact links, footer text). Headings mark italic serif words with `*asterisks*`: `components/section-heading.tsx#Emphasis` renders them and `knowledge.ts#stripEmphasis` removes them for the chatbot. Experience `points` may contain `<b>` highlights (rendered as HTML, stripped for the chatbot). Components read from it rather than hardcoding copy, so the chatbot's knowledge base and the rendered page can never drift apart. Add new copy there, not in JSX.

Two things derive from it automatically, so edits ripple:

1. **Navigation and scroll-spy.** `lib/types.ts` derives `SectionName` from `links`, so adding a nav entry changes the union type consumed by `useSectionInView`. `context/active-section-context.tsx` holds the active section plus `timeOfLastClick`; `lib/hooks.ts#useSectionInView` uses `react-intersection-observer` and suppresses observer updates for 1s after a nav click so clicking a link doesn't fight the scroll. Every section component calls `useSectionInView(<name>)` and spreads the returned `ref` on its `<section>`.
2. **The chatbot's knowledge base** (below).

`app/page.tsx` composes the sections in order (Intro, About, BrandsMarquee, Skills, Projects, Experience, Milestones, Certificates, Contact; sections are numbered `( 01 )`…`( 07 )` by hand in each component); `app/layout.tsx` wraps everything in `ThemeContextProvider` → `ActiveSectionContextProvider` and mounts the global `Preloader`, `Header`, `Footer`, `Toaster`, `ThemeSwitch`, and `PortfolioChatbot`.

### Hero and intro

The design follows an editorial dark portfolio: preloader with a counter (`components/Preloader.tsx`), then the hero (`components/Intro.tsx`) builds up — portrait, the curved 3D carousel (`components/BrandRing.tsx`, plain rAF + CSS 3D, repeats `brandsData` to ~20 cards), then the title. The timeline lives in `lib/intro.ts`. `Intro.tsx` carries its own nav; `Header.tsx` is a compact bar that only appears once the hero scrolls away. Carousel and marquee cards link to ids (`exp-*`, `project-*` from `Project.tsx#projectAnchor`, `ms-*`) and flash the target via `goTo`. A brand without `image` renders its name as a wordmark on a `plate`/`ink` colored plate. `siteSections.home.portrait.cutout` switches between a transparent PNG and an edge-faded photo (`.portrait-masked`).

### RAG chatbot

`components/PortfolioChatbot.tsx` (client, floating widget) POSTs the message history to `app/api/chat/route.ts`.

The route: trims history to the last 8 messages (3000 chars each), calls `retrieveRelevantKnowledge(lastUserMessage, 6)`, injects the retrieved chunks into a system prompt that makes the model answer **in first person as Fernando**, then calls the Hugging Face router (`https://router.huggingface.co/v1/chat/completions`, OpenAI-compatible, non-streaming). It responds with `{ answer, sources }`.

`lib/rag/knowledge.ts` (`import "server-only"`) builds the corpus at first request and memoizes it in a module-level promise. It flattens every export of `lib/data.ts` into `KnowledgeChunk`s — including one `site-*` chunk per rendered section of the page (`site-navigation`, `site-home`, `site-current-focus`, `site-about`, `site-projects`, `site-certificates`, `site-skills`, `site-experience`, `site-contact`, `site-footer`) — plus hardcoded identity/persona chunks and `lib/rag/cvText.ts` sliced into 850-char pieces. The chatbot therefore answers from the whole site, not just the CV. Retrieval is **keyword scoring, not embeddings**: diacritic-stripping normalization, tokenization with a bilingual stop-word list, synonym expansion via `TOKEN_SYNONYMS` (EN↔ES aliases), then scores +2 per token hit, +3 for a title hit, +4 for a long literal substring match.

Because a title hit is worth more than a body hit, a topic buried in a large chunk can lose to a weaker but better-titled one. That is why `currentFocus` is its own chunk instead of living inside `site-home`.

Consequences worth knowing: new content added to `lib/data.ts` becomes chatbot-answerable with no extra work, but retrieval quality depends on `TOKEN_SYNONYMS` and `STOP_WORDS` — add aliases there when a new topic won't surface. The persona rules (English by default, warm tone, never invent facts) live in the route's system prompt *and* in the `persona` chunk; keep them in sync.

### Contact form

`components/Contact.tsx` submits to the `"use server"` action `actions/sendEmail.ts`, which validates via `lib/utils.ts#validateString` and sends through Resend using the React Email template in `email/contact-form-email.tsx`. Errors surface as `react-hot-toast` toasts; `components/SubmitBtn.tsx` uses `useFormStatus` for pending state.

### Theming and styling

`context/theme-context.tsx` reads the theme through `useSyncExternalStore` (localStorage + `prefers-color-scheme`) and toggles a `dark` class on `<html>`. Reading browser-only state during render is what makes themes break hydration, so two rules hold: the store's server snapshot must stay `"light"`, and the inline script in `app/layout.tsx` applies the real class before first paint so there is no flash. `useTheme()` exposes `isThemeReady`; anything whose markup depends on the theme (e.g. the `ThemeSwitch` icon) must wait on it. All colors are CSS custom properties defined in `app/globals.css` under `:root` / `.dark` (`--background`, `--background-2`, `--foreground`, `--muted`, `--muted-strong`, `--card`, `--card-strong`, `--line`, `--plate`, `--accent`, `--accent-soft`, `--olive`). Tailwind's `dark:` variant is bound to the `.dark` class via `@custom-variant`. Components reference them as `text-[var(--muted)]`, `bg-[var(--card)]` etc. rather than Tailwind palette colors — follow that convention so dark mode keeps working. Shared classes: `.section`, `.section-kicker`, `.h2`, `.serif`, `.mono`, `.plate`, `.chip`, `.tag`, `.btn-pill`/`.btn-dot`, `.line-list`, `.arrow-list`, `.link-underline`, `.flash`, `.no-scrollbar`.

Fonts: `Instrument Serif` (`--font-serif`, display and `<em>`), `Inter` (`--font-sans`, body) and `JetBrains Mono` (`--font-mono`, kickers and tags) via `next/font/google`.

Animation is `framer-motion` throughout — sections use `initial`/`whileInView` with `viewport={{ once: true }}` and a per-index stagger delay.

MUI (`@mui/material`, `@emotion`) and `react-vertical-timeline-component` are installed; the latter has a local ambient type declaration in `types/`.

## Notes

- Every certificate in `public/certificates/` is a PDF, and `Certificates.tsx` relies on that: opening a row previews `certificate.fileUrl` in an `<iframe>`. Adding a scan means converting it to PDF first (multi-page documents merge into one file) — an image URL would render, but badly. The section shows 6 rows and reveals the rest behind a toggle.
