# Waheed Abdulbaki Shurbaji — Portfolio (`abdulbakishurbaji.com`)

Minimalist, responsive, bilingual (DE / EN) personal portfolio built with zero third-party requests, self-hosted assets, and WCAG AA contrast.

## Highlights
- **Strict 5-Color Design System**: Built exclusively around `--color-charcoal` (`#2B2D31`), `--color-slate` (`#5A6068`), `--color-light-grey` (`#D8DADD`), `--color-off-white` (`#F7F7F5`), and `--color-coral` (`#FF6B4A`), alternating dark and light full-width bands.
- **Restrained Animations & Accessibility**:
  - Word-by-word scroll reveal in **About** and `IntersectionObserver` section/card reveals (`transform` + `opacity` only).
  - Desktop pinned **Featured Project** showcase (`>= 900×700` when content fits) powered by self-hosted GSAP `ScrollTrigger` with `1080×1080` silent looping MRI videos, automatically falling back to stacked cards on mobile, short viewports, and `prefers-reduced-motion: reduce`.
- **Zero Third-Party Requests**: System font stack (`-apple-system, BlinkMacSystemFont`) with self-hosted `Inter` WOFF2 (`vendor/fonts/`) and self-hosted `GSAP` (`vendor/`). No tracking, cookies, or external CDNs.
- **Bilingual (DE / EN) & Separate Legal Pages**: Full German and English localization plus dedicated `impressum.html` and `datenschutz.html` pages.
- **Featured Work**:
  - *Chess Meets Science — Multimodal Chess Biometrics Platform* (UKSH Translational Psychiatry & Lübecker Schachverein, with live LSV press links)
  - *Brain Tumor Segmentation from MRI Scans* (BraTS 2020 FLAIR & T1ce pipeline)
  - *Hospital Information System (KIS) & HL7* (JavaFX 17+, MVC, H2 SQL, HL7)
  - *Mad Machines — 2D Physics Puzzle Game* (Java 11+, JavaFX, Maven)
  - *Automated Job Application & CV Pipeline* (n8n, Docker, Crawl4AI)
  - *Shaghil Mokhak — Trivia & Charades Web App* (Flask, SQLAlchemy)

## Project Structure
- `index.html` — Semantic entry point, SEO & Open Graph metadata
- `styles.css` — Custom CSS variables, responsive grid, and reduced-motion rules
- `main.js` — Bilingual content, scroll reveals, modal logic, and GSAP pinning
- `impressum.html` & `datenschutz.html` — Standalone German legal pages
- `assets/media/` — Optimized project visuals, screenshots, and `1080×1080` MRI loops
- `vendor/` — Self-hosted `Inter` WOFF2 fonts and `GSAP` + `ScrollTrigger`

## Local Preview
```bash
python3 -m http.server 8765
```
