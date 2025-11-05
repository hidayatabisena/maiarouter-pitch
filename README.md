# MAIA Router Slide Deck

Interactive slide deck built with Bun, Vite, React, TypeScript, and Tailwind CSS for the MAIA Router / AI Platform narrative.

## Features
- 16:9 responsive slides with monochrome MAIA theme and mint accent (#8AC44B)
- Hash-based navigation (`#/0`, `#/1`, …) via `useHashIndex`
- Keyboard controls: `←/H` prev, `→/Space/L` next, `Home` first, `End` last, `P` print mode, `F` fullscreen
- Print mode renders all slides stacked with `page-break` utility for PDF export
- Progress header with slide count and accent progress bar
- Fullscreen toggle scoped to deck container
- Modular slides (one component per file) plus reusable `IframeSlide`

## Getting Started
```bash
bun install
bun dev
```

Visit http://localhost:5173 and use keyboard controls to navigate.

## Build & Preview
```bash
bun run build      # Outputs to dist/
bun run preview    # Serves production build
```

## Deployment
- Netlify: `netlify.toml` specifies `bun run build` and publishes `dist/`
- Cloudflare Pages: set build command to `bun run build` and output directory to `dist`

## Slides Structure
Slides live in `src/slides/` with one component per slide.
Update the iframe source in `src/slides/IframeDemoSlide.tsx` to point to your live demo.

## Theme Tokens
- Base: `#0B1215`
- Panel: `#0F1A24`
- Accent: `#8AC44B`
- Typography: `-apple-system`, `system-ui`, `SF Pro Text`, `SF Pro Display`, `Segoe UI`, `Roboto`, `Inter`, `Helvetica Neue`, `Arial`, `Noto Sans`, `Apple Color Emoji`, `Segoe UI Emoji`

## Author
Hidayat Abisena (https://www.linkedin.com/in/hidayat-abisena)[https://www.linkedin.com/in/hidayat-abisena]

## License
MIT
