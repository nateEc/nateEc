# Local README redesign

Local review draft: nothing pushed, no scheduled automation installed.

## Direction

A visual entry point for engineers and collaborators, not a second résumé. Real product surfaces and accepted patches are the evidence. Signature: a warm illustrated portrait against a precise navy product gallery, without fake terminals or performance indicators.

Palette: ink `#10232D`, panel `#193441`, sea glass `#7ECBB9`, sunlight `#F4C965`, paper `#F3F7F6`, muted blue `#A8BCC4`. Bold Arial/Helvetica display graphics and monospace utility labels; body text keeps GitHub's own typography.

```
Identity / portrait / positioning
Portfolio · LinkedIn · email
Dub Studio          HiPilot
Shortcutype         Git Workbench
MetaBot 9           T3 Code 11
Agents / Reliability / Products
Little Sunshine → playable website
```

## Provenance

- Screenshots, portrait and motion source are existing public portfolio assets.
- The GIF is an 8 fps / 640 px looping camera move from the workspace segment of the existing editorial film. It is not live interaction. Reduced-motion readers receive the still image. HiPilot uses the panel/terminal view instead of the almost-empty initial thread picker.
- DataFlow's cover is a concept illustration, so it remains a text link rather than a purported app screenshot.
- GitHub search `author:nateEc is:pr is:merged repo:xvirobotics/metabot` and `repo:pingdotgg/t3code` returned 9 and 11 on 2026-09-08. These are two-repository counts, not total work. Refresh evidence before publication.
- Details use native HTML disclosure. Images have descriptive alt text. No JavaScript, remote fonts, live third-party images or inline style dependencies in the README.

## Local review

`node scripts/build-profile.mjs` regenerates code-native SVG assets from the checked-in source images and contribution snapshot.

`MARKED_MODULE=/absolute/path/to/marked/lib/marked.esm.js node scripts/preview.mjs` serves a local-only GitHub-style rendering on port 4180. The toolbar is not part of the README. Exact GitHub sanitization and spacing still require platform verification after approval; this draft is not uploaded to the GitHub Markdown API.

`node scripts/check-profile.mjs` validates asset paths and sizes, alt text, link schemes, reduced-motion fallback, media provenance and the mapping between evidence dots and counts. For this static-content change, these checks plus real browser inspection replace a contrived failing unit test.

Mobile-specific picture sources retain readable type instead of shrinking desktop diagrams. No publishing or statistics workflow is enabled in this draft.
