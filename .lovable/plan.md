# Version badge + Releases page

Add a version marker next to the footer copyright and a dedicated release-notes page.

## Footer change

In the footer bottom row, the copyright becomes:

```text
© 2026 Switchboard · v1.0 · Part of Vexto Apps
```

`v1.0` is a link to `/releases`, styled like the other footer links (muted, hover to foreground).

## New page: /releases

A new route `src/routes/releases.tsx` with:
- Heading "Releases" and a short line explaining it lists what changed in each version.
- A vertical timeline list of releases, each entry showing version number, date, and grouped bullet points (Added / Improved / Fixed).
- Same page shell and Footer as About/Privacy.
- Its own SEO metadata (title, description, og:title, og:description, canonical).

Initial content — v1.0 (current release), summarising the toolbox as it stands: 40+ local-first converters across documents, images, data, developer and text tools; pinned tools; command palette; offline PWA install. Written as a real changelog entry, not placeholder text.

## Technical details

- Single source of truth: a `RELEASES` array in `src/lib/releases.ts` holding `{ version, date, changes: { type, items }[] }`, plus an exported `APP_VERSION` constant that the Footer renders. Bumping the version means editing one file.
- Add `/releases` to the sitemap route list in `src/routes/sitemap[.]xml.tsx`.
- No backend involved; content is static.
