# swapnil-portfolio

Personal portfolio for Swapnil Bhattacharya — AI/ML engineer. Built with Next.js 16 App Router, React 19, and a custom Editorial/Terminal design system. Features a streaming AI chat interface, an embedded live demo of [Prism](https://github.com/NorthCommits/prism-frontend) (an intelligent LLM router), and a transactional contact form.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.2 (App Router, TypeScript strict) |
| UI | React 19, Tailwind CSS v4 |
| Animation | motion/react (Framer Motion v12) |
| AI | Vercel AI SDK v3 · `@ai-sdk/anthropic` · `@ai-sdk/openai` |
| Email | Resend (mailto fallback) |
| Theming | next-themes (dark/light, no-flash inline script) |
| Analytics | Vercel Analytics + Speed Insights |
| Fonts | Bricolage Grotesque · Geist Mono · Geist Sans (Google Fonts) |
| Deployment | Vercel |

---

## Design system

All design values are expressed as CSS custom properties defined in `src/app/globals.css`:

```css
--font-display: 'Bricolage Grotesque'   /* headings */
--font-mono:    'Geist Mono'            /* labels, numbers, code */
--font-sans:    'Geist Sans'            /* body copy */

--accent:       #ff3b2f                 /* Swiss vermilion */
--radius-card:  6px
--radius-pill:  4px
--radius-btn:   5px
--border-rule                           /* section dividers */
--border-accent                         /* focus / hover state */
```

Three typographic voices: display (Bricolage Grotesque) for editorial headlines, mono (Geist Mono) for section indices, labels, and metadata, and sans (Geist Sans) for prose. Sections are numbered `01`–`08` as mono eyebrows above every heading.

---

## Sections

| # | Label | Component |
|---|---|---|
| 01 | Experience | `src/components/work.tsx` |
| 02 | Open Source | `src/components/projects.tsx` |
| 03 | Capabilities | `src/components/skills.tsx` |
| 04 | Interactive | `src/components/chat-section.tsx` |
| 05 | Research & Learning | `src/components/writing.tsx` |
| 06 | Prism | `src/components/prism.tsx` |
| 07 | About | `src/components/about.tsx` |
| 08 | Get in touch | `src/components/contact.tsx` |

All copy and structured data (experience, projects, skills, writing) live in `src/data/content.ts`.

---

## Features

### AI chat (section 04)
Visitors can ask questions about my work. The server route at `src/app/api/chat/route.ts` streams responses using the Vercel AI SDK. It checks for `ANTHROPIC_API_KEY` first and falls back to `OPENAI_API_KEY`. Suggested prompts are hardcoded; no visitor messages are stored or logged anywhere. If no key is present the section shows a static fallback panel — the build always succeeds without secrets.

### Prism embed (section 06)
An interactive browser-chrome mockup that embeds the live Prism demo in an iframe. Prism is an intelligent LLM router that dispatches each prompt to the optimal model in real time — the routing decision is surfaced as a badge on each response. The CTA opens the full Prism app in a new tab.

### Contact form (section 08)
Server action at `src/app/actions/contact.ts` sends mail via Resend. If `RESEND_API_KEY` is absent it opens a pre-filled `mailto:` link as a fallback, so the form never silently fails.

---

## Local development

```bash
git clone https://github.com/NorthCommits/swapnil-portfolio
cd swapnil-portfolio
npm install
cp .env.example .env.local   # then fill in your keys
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `ANTHROPIC_API_KEY` | Yes (or OpenAI) | AI chat — Claude models, checked first |
| `OPENAI_API_KEY` | Yes (or Anthropic) | AI chat — GPT fallback |
| `CHAT_MODEL` | No | Override the default model (`claude-haiku-4-5-20251001` / `gpt-4o-mini`) |
| `RESEND_API_KEY` | No | Contact form email delivery |
| `CONTACT_EMAIL` | No | Destination address for contact form submissions |

Both AI keys are server-side only and are never included in the client bundle or network responses.

---

## Deployment

The site deploys to Vercel automatically on push to `main`. Set the environment variables above in **Vercel → Settings → Environment Variables**.

```bash
npm run build   # verify the build locally before pushing
```
