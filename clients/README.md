# Client sites (all future client sites live here)

Each client is its own app in its own folder; the agency site at the repo root ignores this folder (tsconfig exclude).

| Folder | Client | Copied from | Live preview |
|---|---|---|---|
| `united-plumbing-site/` | United Plumbing (Jim, Pomona CA), Astro, 52 pages | branch `claude/project-thread-lela0k` @ 72cbf34 | https://united-plumbing-pomona.vercel.app |
| `plumbing-by-paul-v3/` | Plumbing by Paul (St. Petersburg FL), 30 pages | branch `claude/project-thread-onzaga` @ 5f0d5f7 | https://plumbing-by-paul.vercel.app |
| `metal-kolor-site/` | Metal Kolor (paint and building-materials shop, Ruma, Serbia), Astro, homepage in progress; rules: its `BUILDERS.md` | built here from the approved Figma | none yet |

The rejected Paul v2 (`plumbing-by-paul-site/`) stays only on `claude/project-thread-onzaga`.
The Vercel previews are not connected to this repo (25 Dec 2026): a push uploads nothing. After a change, upload that one site by hand (pk-brain `tools/vercel-preview/`).
New client: add `clients/<client-slug>/` here.
