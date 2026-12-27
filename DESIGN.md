# GitHub profile

## Reading order

The introduction links to an agent reliability case study. Four project cards lead to demos and source code. Typebar, Motion Studies, Candidate Intel Agent and DataFlow have text links.

The contribution section opens with year-to-date totals. The first two rows pair T3 Code with OpenTV and Orca with TeamAI CLI. The links below the cards explain one or two merged changes in each project. Four open proposals show changes to Vega, Folium, libgit2 and uom. A disclosure groups 72 more proposals by topic. Cherry Studio and HyperFrames follow, then Material UI and Ant Design. Doocs LeetCode, Xmake Repo and The Algorithms cover algorithms and C++ packages. AG-UI links go to issue discussions and carry no pull request counts. A disclosure holds four more projects and the counting method.

Desktop cards use the same navy background, pale text, mint, blue and gold accents as the portfolio. Each filled dot represents one merged PR. Each outline represents one open PR, including drafts. A project with no merges leads with its open or draft count. The mobile version uses labels and numbers in place of the dot grid.

## Evidence and scope

The 2026-12-28 snapshot (07:00 UTC+8) covers public pull requests opened by `nateEc` during 2026 outside the author's own repositories. The source is GitHub's paginated GraphQL `User.pullRequests` connection. The results were checked against all REST search pages for the [same public activity](https://github.com/search?q=author%3AnateEc+is%3Apr+is%3Apublic+-user%3AnateEc+created%3A2026-01-01..2026-12-28&type=pullrequests).

- 498 public submissions include 118 merged and 291 open PRs across 91 project cards. All 291 open PRs are ready for review.
- 89 other PRs closed without a merge. Two additional repositories have only closed, unmerged submissions.
- `profile/contributions.json` records each PR for the 91 featured projects. It also records the counts and source queries for the two closed-only repositories. Card links open live GitHub lists, so their status can change after verification.
- The profile updates manually. When refreshing the snapshot, check ownership, visibility, merge timestamps, open status and draft status. Refresh the README dates, accessible text and examples alongside the data.

The portrait and product captures come from the public portfolio. The workspace GIF is an 8 fps camera move over a capture. Reduced-motion readers receive a still image. All images live in the repository.

## Local review

Run `node scripts/build-profile.mjs` to regenerate the SVGs, then `node scripts/check-profile.mjs` to check image paths, link schemes, motion fallbacks, project counts, dates, PR links, accessible labels and chart bounds.

`MARKED_MODULE=/absolute/path/to/marked/lib/marked.esm.js node scripts/preview.mjs` serves the local preview at `http://127.0.0.1:4180/`. Check desktop and mobile images, both themes and the expanded disclosure. Verify the published GitHub rendering separately.
