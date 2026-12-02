# Psyche Lab

A browser-based psychology study workspace built with the Next.js App Router, React, TypeScript, and Tailwind CSS.

## Development

Requires Node.js 20.9 or later.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:3000. Run `npm.cmd run typecheck` for TypeScript checks and `npm.cmd run build` for the production static export in `out/`. The Sites manifest points at that directory.

## Source layout

- `app/` contains the App Router entry point, layout, and Tailwind theme.
- `src/features/` contains the React workspace and study features.
- `src/lib/` contains typed question models, catalog access, and browser persistence.
- `src/data/` contains the editable curriculum, question banks, paradigm readings, profiles, and SVG region data.

The workspace keeps its original fragment routes and `psyche-study-*` browser storage keys. Catalog records carry explicit IDs. Preserve existing IDs when editing or reordering content so bookmarks, reviews, and flashcard histories keep their references.

Study data is scoped to the browser and site origin. The notebook supports JSON export and import.
