# Psyche Lab

A browser-based psychology study workspace built with the Next.js App Router, React, TypeScript, and Tailwind CSS.

## Development

Requires Node.js 20.9 or later.

```powershell
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run typecheck` for TypeScript checks. Run `npm run build` followed by `npm run start` to test the production server locally.

## Source layout

- `src/app/` contains the App Router entry point, layout, and Tailwind theme.
- `src/features/` contains the React workspace and study features.
- `src/lib/` contains typed question models, catalog access, and browser persistence.
- `src/data/` contains the editable curriculum, question banks, paradigm readings, profiles, and SVG region data.

The workspace keeps its original fragment routes and `psyche-study-*` browser storage keys. Catalog records carry explicit IDs. Preserve existing IDs when editing or reordering content so bookmarks, reviews, and flashcard histories keep their references.

Study data is scoped to the browser and site origin. The notebook supports JSON export and import.
