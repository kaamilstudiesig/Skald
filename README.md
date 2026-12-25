# Skald — website

Next.js 16 (App Router) + Tailwind CSS 4. Built on the Delta Scaling skeleton (loader, glass
pill nav, collage hero, staggered phone menu), re-skinned for Skald. Design notes: `DESIGN.md`.

```bash
npm install
npm run dev -- -p 3100   # http://localhost:3100
npm run build
```

## Pages
| Route | What's there |
| --- | --- |
| `/` | Loader (once per session) → hero → tagline marquee → problem → 4 services (expanding panels) → the method (pluckable strings) → numbers → selected work → quotes → who it's for → FAQ → CTA |
| `/services` | All four services, three ways to work, the method, FAQ |
| `/services/[slug]` | production, post-production, social-media, meta-ads |
| `/work`, `/work/[slug]` | Case studies with service filters, and one page per case |
| `/about` | The name story, principles, the crew |
| `/contact` | Brief form + contact lines + FAQ |
| `/privacy`, `/terms` | Draft legal text |

## Where things live
- `src/content/site.ts` — **all copy and data**. Edit here, not in components.
- `src/content/legal.ts` — privacy and terms (draft).
- `src/app/skald.css` — tokens, nav, loader, hero, posters. `src/app/sections.css` — everything else.
- `src/components/sk/` — all components. `posters.tsx` are the hero band graphics.
- `public/brand/` — the mark, keyed out of the logo screenshot. `public/posters/` — rendered posters.
- `scripts/render-posters.cjs` — re-renders posters and the share image from `/poster-sheet`.

## Positioning without inventing anything
The site makes Skald look big through things he controls, not through made-up results:
- **Standards, not results** (`numbers`): 4-in-1 crew, a month planned ahead, 3 hooks per ad, 48h to first cut.
- **What we make** (`formats`): six formats shown as reel frames, no client names.
- **A small roster, on purpose** (`roster`): selectivity, the founder on every account, results shown live on a call.
- **Case studies** (`work`) is empty. Add real ones as campaigns finish and the cards, `/work/<slug>` pages,
  service-page "Where we've done it" and quotes appear automatically.

## Before launch: what the client must send or confirm
1. **The standards** in `numbers` and `roster`: confirm he'll keep them for every account (48h first cut, 3 hooks, a month ahead, founder on every account).
2. **Real case studies** (`work`), with quotes he has permission to use.
3. **Real media**: a reel or photo per format and per service. The striped frames (`frame.tsx`) and service posters stand in until then.
4. **Team** (`about.crew`): names, roles, photos.
5. **Contact** (`CONTACT`): email (now `hello@example.com`, also in `legal.ts`), WhatsApp number, Instagram, LinkedIn, city. Domain in `layout.tsx` (`metadataBase`, now `example.com`).
6. **Logo**: the original vector/PNG file. The current mark is cut from a profile-picture screenshot.
7. **Pricing**: the three ways to work on `/services` say "quoted after a call".
8. **Industries** he wants to target (`fit.industries`).
9. **Contact form backend**: right now "Send brief" opens the visitor's mail app with the brief filled in. Wire it to Formspree / Resend / a route handler.
10. **Legal**: entity name, address, governing law; have a lawyer review `legal.ts`.
11. **Copy that states how he works** (written as a sensible default, not confirmed): what each service includes, revision rounds, travel, platforms, approvals, "ad spend is paid to Meta", "you own the content", "at least three months", "30-minute call", "free audit", and the three ways to work on `/services`.

Search the code for `TODO(client)` to find every spot.

## Contributors
- [@kaamilstudiesig](https://github.com/kaamilstudiesig)
- [@inter-rootlabs](https://github.com/inter-rootlabs)
