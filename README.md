# The Address · QR Menu

Digital QR menu for The Address (Slotermeerlaan 111, Amsterdam), built with Next.js
App Router so it can be deployed to Vercel directly.

Ported from the Claude Design source `The Address QR Menu.dc.html`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm start        # serve the production build
```

## Deploy to Vercel

The repo is a stock Next.js app — Vercel detects everything automatically.

**From the dashboard:** import the Git repository at [vercel.com/new](https://vercel.com/new).
No build settings, environment variables, or overrides are needed.

**From the CLI:**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

## Structure

| Path | Purpose |
| --- | --- |
| `app/layout.tsx` | Document shell, fonts, metadata |
| `app/page.tsx` | Route entry |
| `app/globals.css` | Design tokens, keyframes, hover states |
| `components/Menu.tsx` | Header, hero, search, category grid, footer, selection bar |
| `components/CategoryPanel.tsx` | Full-screen category view with quantity steppers |
| `components/SelectionSheet.tsx` | Bottom-sheet basket with running total |
| `lib/menu.ts` | Menu data (13 categories, 146 items) + price helpers |
| `lib/i18n.ts` | NL/EN copy and translation lookups |
| `lib/types.ts` | Shared types |
| `public/uploads/` | Logo, category photography, hero video |

## Notes

- **Bilingual (NL/EN).** Language choice persists in `localStorage`.
- **Selection is an indication, not an order.** Nothing is transmitted anywhere;
  the basket persists in `localStorage` and is meant to be shown to staff.
- **Prices** are stored as Dutch-format strings (`'11,99'`) and parsed by `num()`
  in `lib/menu.ts`, matching the source design.
- **Hover states** that the design expressed as `style-hover` attributes are
  regular CSS classes in `app/globals.css`, since React has no inline equivalent.
- **The hero video** is muted before `play()` so iOS Safari allows autoplay.

### Editing the menu

`lib/menu.ts` is the single source of truth. Each item is a tuple:

```ts
['Adana Kebab', 'Hete gekruide lams- / rundergehakt spies', '11,99', 'HOT']
//  name          description                                 price    tag?   unit?
```

English names/descriptions are looked up in `lib/i18n.ts`; an entry with no
translation falls back to the Dutch text.
