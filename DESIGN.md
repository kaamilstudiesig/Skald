# Skald — design plan

Built on the Delta Scaling skeleton (loader → glass pill nav → collage hero with a poster band,
halftone figure, CTA pill and a paper note), re-skinned and extended for Skald.

## Subject
Skald is a social media studio: a shoot crew (photo + video), editors, social media
management, and Meta ads. A *skald* was the Norse poet who kept a people's stories; the logo's S
is a lyre with copper strings. Tagline from the logo: "Social media. Strategy. Story. Growth."

Audience: owners and marketing leads of brands who want to look bigger than they are online.
Primary job of the site: make Skald look like the studio big brands hire, and get a brief sent.

## Colour (sampled from the logo pixels)
| Token | Hex | Role |
| --- | --- | --- |
| ink | `#242321` | logo black. Hero, footer, dark sections |
| parchment | `#D8CCBE` | logo background. Paper sections (lighter `#E9E1D5` for large areas) |
| bone | `#EFE8DC` | text on ink |
| steel | `#447089` | logo blue. Highlight box, blue sections (`#2F4F63` deep) |
| copper | `#B6673C` | the lyre strings. Lines, small marks, focus rings. Never a big fill |

Copper is a line colour, not a fill: it appears as strings, rules and the diamond from the
logo's "A". Steel blue carries the big colour moments.

## Type
- **Cormorant Garamond 600/700** — display. Classical, carved, echoes the wordmark.
- **Marcellus** — the SKALD wordmark only, wide tracking, like the logo.
- **Jost** — body and UI. Geometric, matches the logo tagline.

## Signature
The lyre. One memorable interaction: the process section is a set of strings you can pluck
(hover or tap), each string a step of the method. Everything else stays quiet.

## Layout
Left-aligned editorial. Sections alternate ink / paper / steel so neighbours never match.
No gradient washes, no stock or AI photos: media slots are styled, named placeholders
(9:16 reel frames) until the client's real work arrives.

## Honesty rule
Results, testimonials, client names and package details are **samples** in
`src/content/site.ts`, flagged `sample: true`. Flagged items render with a small "Sample" tag
so nothing fake ships by accident. Replace them with real numbers, then set `sample: false`.
