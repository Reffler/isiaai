# ClarAI by ISIaAI

The ISIaAI website, built with [Astro](https://astro.build) and Geist. Live at https://reffler.github.io/isiaai/.

## Commands

```sh
npm install        # install dependencies (Node 22.12+)
npm run dev        # local dev server at http://localhost:4321
npm run build      # static build into ./dist
npm run preview    # serve the build locally
npm run deploy -- "What changed"   # send this folder to the public repo, which publishes it
```

## Publishing

Every push to `main` of the public repo runs `.github/workflows/deploy.yml`, which builds the site and puts it on GitHub Pages.

The site runs at `/isiaai/` there and at `/` locally. Internal links therefore start with `base` from `src/site.ts`.
For a custom domain, set `site` in `astro.config.mjs` to it and remove `base`.

## Structure

```
src/
  team.ts                 The people in the About us section: name, role, photo
  site.ts                 Shared links (demo, pilot form, email, LinkedIn) and nav items
  styles/global.css       Design tokens, typography, buttons, cards, scroll-reveal motion
  layouts/Base.astro      <head>, meta/OG tags, nav, footer, reveal observer
  pages/
    index.astro           Landing page for team leads and managing directors (section order lives here)
    product.astro         Product detail, to forward to IT, data protection or compliance
    impressum.astro       Legal notice (placeholder: paste the current text)
    datenschutz.astro     Privacy policy (placeholder: paste the current text)
  components/
    Landing page
    Hero.astro            Headline, CTAs, provider strip
    Desk.astro            Four questions leaders get about AI, each with an answer and evidence (tabs)
    Crossroads.astro      Forbid it / look the other way / lead it
    Roles.astro           What changes for managing directors and for team leads
    Protect.astro         A message with its confidential parts blacked out, with block / warn / ask modes
    Grow.astro            From a first try to a prompt worth keeping
    Steer.astro           AI use as figures for management
    Answers.astro         EU AI Act: questions leaders get, and the answer ClarAI gives them
    EUActDocument.astro   EU AI Act regulation cover illustration
    Fair.astro            Three principles that keep it fair to employees
    About.astro           About us: the team wall (edit the people in src/team.ts)
    MadeInGermany.astro   Rotating "Made in Germany" seal
    FAQ.astro             Accessible accordion
    Start.astro           Start with one team: steps, demo and pilot (also on the product page)
    Product page
    DLP.astro             Data leak prevention with interactive policy modes
    AppWindow.astro       HTML recreation of the ClarAI History view
    HowItWorks.astro      01 Capture / 02 Seal / 03 Verify
    VerifyDemo.astro      Live fingerprint demo (SHA-256 in the browser)
    Features.astro        Bento: coaching, library, history, dashboard
    Shared
    CubeField.astro       Animated landscape of logo cubes (canvas), used in Hero and Start
    Providers.astro       ChatGPT / Claude / Copilot / Gemini strip
    UsageBars.astro       Weekly usage chart (sample data lives in site.ts)
    Footer.astro
    Icon.astro            Inline Lucide icons
  provider-logos.ts       Monochrome ChatGPT/Claude/Copilot/Gemini marks (@lobehub/icons, MIT)
    CubeMark.astro        ISIaAI three-cube mark
```

## Copy rules

- Written for team leads and managing directors: say what changes for them first, name the feature second.
- Feature detail belongs on the product page. Names: ClarAI and ISIaAI, always spelled like this.
- Figures in illustrations are sample data and labelled as such. No invented results or testimonials.

## The team

Edit `src/team.ts`. Each entry has a `name`, a `role` and an optional `photo`. Put photos in `public/team/`
(portrait format, 4:5 works best). Set `photo: 'team/<file>.jpg'`. Entries without a photo show a coloured silhouette.

## Design rules

- The logo's cubes set the look: flat colour blocks, hard edges, and the isometric cube field in the hero and at the end.
- Strong contrast: ink `#0A1412` and white against mint `#D8FAF2` / `#A2F4E3` and teal. Teal for text and buttons is `#007A6D` (AA contrast).
- Every section has its own layout and one idea. Big type, few words, no decoration without a meaning.
- Geist for all text, Geist Mono for fingerprints and small labels.
- Inline SVG icons only (Lucide, 1.5px stroke). No emoji.
- All motion respects `prefers-reduced-motion`; content is fully visible without JavaScript.
