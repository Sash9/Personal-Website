# CLAUDE.md

Personal site for Sashank Merugumuvvala. A single, minimal page that reads like a short note,
not a résumé. Every change must keep the page consistent with the rules below. If a request
conflicts with these rules, say so before breaking one.

## Stack

- Vite + React 19 + Tailwind CSS v4 (via `@tailwindcss/vite`). No other runtime dependencies.
- `npm run dev` to develop, `npm run build` to verify, `npm run lint` before finishing.

## Structure

```
index.html              font loading, <title>, meta, favicon
src/main.jsx            React entry
src/index.css           Tailwind import + design tokens (@theme) + base styles. The ONLY css file.
src/App.jsx             page layout: cat → intro → projects → links. Nothing else.
src/content.jsx         ALL copy, links and project data. Edit text here, not in components.
src/components/
  Cat.jsx               ascii cat (the "toy" slot at the top)
  Link.jsx              the one link style, used for every <a>
  Org.jsx               inline logo + link for a school / company
public/logos/           small square logos used by <Org> (16×16 display size)
public/favicon.svg
```

One page. No routing, no navbar, no tabs, no sections with headings, no loading screen.

## Design tokens

Defined once in `src/index.css` under `@theme`. Use the token classes only; never hard-code
hex values, font names or arbitrary Tailwind values (`text-[13px]`, `#fff`, etc.) in components.

| token          | value       | class            | use                                   |
| -------------- | ----------- | ---------------- | ------------------------------------- |
| `--color-bg`   | `#0a0a0a`   | `bg-bg`          | page background (set on body)         |
| `--color-fg`   | `#e6e4e0`   | `text-fg`        | all body text, link text              |
| `--color-muted`| `#7d7d7d`   | `text-muted`     | secondary text: hints, descriptions   |
| `--color-line` | `#4a4a4a`   | `decoration-line`| resting link underline                |
| `--color-accent`| `#e87500`  | `decoration-accent` | link underline on hover/focus ONLY |
| `--font-mono`  | JetBrains Mono | `font-mono`   | the only typeface (set on body)       |
| `--text-art`   | 0.75rem / 1.15 | `text-art`    | ascii art only                        |

Rules that follow from the tokens:

- **One typeface, one text size, one weight.** Body size and line-height are set on `body`.
  No headings, no bold, no italics, no font-size utilities except `text-art` for ascii.
- **Two text colours.** `text-fg` and `text-muted`. Colour on the page otherwise comes only from
  the logos in `public/logos/`. The accent appears only as a hover/focus underline.
- **No decoration.** No cards, borders, shadows, gradients, rounded boxes, icons-as-buttons,
  emoji, or background images.
- **Motion is minimal.** Only the cat animates, plus one exception: every `<Link>` lifts slightly
  on hover/focus (`-translate-y-0.5 scale-105`, 200ms ease-out, `motion-safe:` only). This lives
  in `Link.jsx`; don't add per-link motion elsewhere.
  Respect `prefers-reduced-motion`.

## Layout

- Single column: `max-w-2xl`, centred with `mx-auto`, text left-aligned, `px-6` side padding,
  `py-24` (`md:py-32`) vertical padding.
- Vertical rhythm: every top-level block is separated by `gap-8` on the `<main>` flex column.
  Blocks never add their own top/bottom margins.
- Inline groups (footer links, cat + hint) use `gap-6`.
- Must work at 360px wide with no horizontal scroll (the ascii cat is narrow enough).

## Components

- **Every anchor is `<Link>`.** It handles external `target`/`rel`, underline, and hover.
  Don't style `<a>` elsewhere.
- **Every school/company mention is `<Org>`.** Logo image then linked name. Logos are square
  SVGs in `public/logos/`, displayed at `size-4`. The current logos are placeholders.
- Projects without a URL render the name as plain `text-fg`, not a dead link. Never use `href="#"`.

## Voice (for anything in `src/content.jsx`)

- all lowercase, including names and places ("ut dallas", "utd sae").
- short, plain sentences. first person. no buzzwords ("passionate", "leveraging", "synergy").
- the only exclamation mark is the greeting.
- each intro paragraph is one idea. at most four intro paragraphs.
- project lines are `name — what it is`, under ~70 characters, no trailing period.
- at most five projects. at most four footer links.

## Placeholder content (replace when real info is known)

- All intro copy in `src/content.jsx` is filler written from the old site's résumé data.
- The email link is `hello@example.com`.
- `public/logos/utd.svg`, `sae.svg` and `ibm.svg` are solid colour squares, not real logos.
- The ibm line has no role or team yet.
- The cat is a stand-in for a more personal ascii piece.

## Before finishing any change

1. `npm run lint` and `npm run build` pass.
2. No new colours, fonts, sizes, or arbitrary values were introduced outside `@theme`.
3. New copy follows the voice rules.
4. Page still reads top to bottom as: cat, intro, projects, links.
