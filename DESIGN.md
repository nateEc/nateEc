# Local README redesign

The profile is published. Contribution evidence refreshed on 2026-10-25; no scheduled statistics automation is installed.

## Direction

A visual entry point for engineers and collaborators, not a second résumé. Real product surfaces and accepted patches are the evidence. Signature: a warm illustrated portrait against a precise navy product gallery, without fake terminals or performance indicators.

Palette: ink `#10232D`, panel `#193441`, sea glass `#7ECBB9`, sunlight `#F4C965`, paper `#F3F7F6`, muted blue `#A8BCC4`. Bold Arial/Helvetica display graphics and monospace utility labels; body text keeps GitHub's own typography.

```
Identity / portrait / positioning
Portfolio · LinkedIn · email
Dub Studio          HiPilot
Shortcutype         Git Workbench
56 merged / 49 open / 4 public upstreams
TeamAI CLI 32+13    T3 Code 14+27
Hermes Agent 1+9    MetaBot 9+0
Agents / Reliability / Products
Little Sunshine → playable website
```

## Provenance

- Screenshots, portrait and motion source are existing public portfolio assets.
- The GIF is an 8 fps / 640 px looping camera move from the workspace segment of the existing editorial film. It is not live interaction. Reduced-motion readers receive the still image. HiPilot uses the panel/terminal view instead of the almost-empty initial thread picker.
- DataFlow's cover is a concept illustration, so it remains a text link rather than a purported app screenshot.
- GitHub REST search `author:nateEc is:pr repo:OWNER/REPO` was read completely for all four upstreams on 2026-10-25: 140 authored PR records, with no truncated or incomplete result sets. The checked-in snapshot retains numbers, titles, authors, states, links and merge timestamps. Visual totals are 56 merged and 49 open; 35 closed unmerged PRs are not visualized. These are four-repository counts, not total work.
- Filled dots encode merged PRs; outlined dots encode open PRs. The desktop dot grid uses eight columns to fit the larger counts. Mobile cards show both states as text. The summary and every accessible label use the same snapshot.
- Details use native HTML disclosure. Images have descriptive alt text. No JavaScript, remote fonts, live third-party images or inline style dependencies in the README.

## Local review

`node scripts/build-profile.mjs` regenerates code-native SVG assets from the checked-in source images and contribution snapshot.

`MARKED_MODULE=/absolute/path/to/marked/lib/marked.esm.js node scripts/preview.mjs` serves a local-only GitHub-style rendering on port 4180. The toolbar is not part of the README. Exact GitHub sanitization and spacing still require platform verification after approval; this draft is not uploaded to the GitHub Markdown API.

`node scripts/check-profile.mjs` validates asset paths and sizes, alt text, link schemes, reduced-motion fallback, media provenance and the mapping between evidence dots and counts. For this static-content change, these checks plus real browser inspection replace a contrived failing unit test.

Mobile-specific picture sources retain readable type instead of shrinking desktop diagrams. No publishing or statistics workflow is enabled in this draft.
