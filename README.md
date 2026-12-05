# Universal Executive Portfolio Template — School Principal

A production-ready, institution-agnostic executive portfolio website designed for school principals and senior educational leaders. Built with **React**, **TypeScript**, **Tailwind CSS v4**, and **Vite**.

## Design System

- **Aesthetic**: Executive academic monograph — serene, authoritative, spacious, and timeless.
- **Colour Palette**:
  - Deep Navy: `#14243A` (`#0D1929` deep accent)
  - Ivory: `#F8F7F3`
  - Pure White: `#FFFFFF`
  - Muted Gold: `#B69A63` (with `#7D6333` accessible text-gold on light backgrounds)
  - Charcoal: `#343A40`
- **Typography**: `Cormorant Garamond` (serif headings & pull quotes) paired with `Plus Jakarta Sans` (clean body copy).

## 10 Portfolio Sections

1. **Hero / Professional Identity** (`#hero`)
2. **About the Principal** (`#about`)
3. **Educational Qualifications** (`#qualifications`)
4. **Professional Journey** (`#journey`)
5. **Educational Philosophy** (`#philosophy`)
6. **Achievements and Recognition** (`#achievements`)
7. **Leadership and Contributions** (`#leadership`)
8. **Professional Gallery** (`#gallery`)
9. **Message and Vision** (`#vision`)
10. **Contact and Footer** (`#contact`)

---

## How to Customize for a Client

All content and branding are strictly separated from UI components:

### 1. Replace Content & Placeholders
Edit `src/data/portfolioContent.ts`. Every bracketed placeholder (`[Principal Full Name]`, `[School Name]`, `[School Location]`, `[Educational Qualification]`, `[Years of Experience]`, `[Previous Institution]`, `[Professional Achievement]`, `[Educational Vision]`, `[Professional Email]`, etc.) is typed via `src/types/portfolio.ts`.

### 2. Add Verified Photographs & School Crest
- **Principal Portrait**: Place an optimized portrait image in `public/images/principal-portrait.jpg` (recommended `4:5` portrait aspect ratio) and update `hero.portraitSrc` in `src/data/portfolioContent.ts` from `null` to `"/images/principal-portrait.jpg"`.
- **School Logo / Crest**: Place the crest in `public/images/school-crest.png` and update `themeConfig.branding.schoolLogoSrc` in `src/config/theme.ts` (or adjust `monogram` for the fallback seal).
- **Gallery Photographs**: Replace the SVG editorial plates in `public/images/` or point `gallery.items[].imageSrc` in `src/data/portfolioContent.ts` to verified event photography.

### 3. Customize Colours & Fonts
Edit `src/config/theme.ts` (`palette`, `typography`, `branding`). On mount, `applyThemeVariables` updates the CSS custom properties globally.

### 4. Update SEO & JSON-LD Metadata
Update the `<title>`, `<meta name="description">`, Open Graph tags, and `<script type="application/ld+json">` inside `index.html`.

---

## Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build production bundle to dist/
npm run preview  # Preview production bundle locally
```
