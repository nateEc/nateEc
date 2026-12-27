import assert from 'node:assert/strict'
import { readFileSync, existsSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
const root=fileURLToPath(new URL('..',import.meta.url))
const readme=readFileSync(join(root,'README.md'),'utf8')
let count=0
for(const [,path] of readme.matchAll(/(?:src|srcset)="(profile\/[^\"]+)"/g)){
  const localPath=path.split(/[?#]/)[0]
  assert(existsSync(join(root,localPath)),`Missing image: ${path}`)
  assert(statSync(join(root,localPath)).size<3*1024*1024,`Oversized asset: ${path}`)
  count++
}
for(const image of readme.matchAll(/<img\b[^>]*>/g)) assert(/alt="[^"]+"/.test(image[0]),'Image missing description')
for(const [,url] of readme.matchAll(/href="([^"]+)"/g)) assert(/^(https:\/\/|mailto:)/.test(url),`Unexpected link: ${url}`)
assert(!/<script|<iframe|style=|https:\/\/[^"\s]+\.(?:gif|svg|png)/.test(readme),'README must not depend on scripts, styles or remote image services')
assert(readme.includes('prefers-reduced-motion: reduce'),'Animated preview requires still alternative')
assert(readme.includes('not a live interaction recording'),'Editorial animation must be labelled honestly')
const data=JSON.parse(readFileSync(join(root,'profile/contributions.json'),'utf8'))
assert.equal(data.schemaVersion, 3, 'Contribution evidence schema must be versioned')
assert.equal(data.author, 'nateEc', 'Contribution author must be explicit')
assert(readme.includes(`Verified ${data.verifiedAt}`), 'Visible verification date missing')
assert.equal(new Set(data.repositories.map(repo => repo.repo)).size, data.repositories.length, 'Duplicate upstream')
const counts = { totalAuthored: 0, merged: 0, open: 0, drafts: 0, closedUnmerged: 0 }
const links = new Set()
const checkedDate = data.verifiedAt.replaceAll('-', '')
for (const repo of data.repositories) {
  const { pullRequests: prs, merged, open, drafts, asset, name } = repo
  assert.equal(repo.totalAuthored, prs.length, 'Missing evidence')
  assert(merged + open > 0 && drafts <= open, 'Invalid project totals')
  assert(readme.includes(`href="${repo.sourceQuery}"`), `Missing live PR list for ${name}`)
  for (const pr of prs) {
    assert.equal(pr.author, data.author, 'PR belongs to another author')
    assert(Number.isInteger(pr.number) && pr.number > 0, 'Invalid PR number')
    assert.equal(pr.url, `https://github.com/${repo.repo}/pull/${pr.number}`, 'PR points to another upstream')
    assert(!links.has(pr.url), `Duplicate PR ${pr.url}`)
    links.add(pr.url)
    assert(['open', 'closed'].includes(pr.state) && typeof pr.isDraft === 'boolean', 'Invalid PR state')
    assert.equal(new Date(pr.createdAt).getUTCFullYear(), data.year, 'PR opened outside reporting year')
    assert(pr.createdAt.slice(0, 10) <= data.verifiedAt, 'PR opened after the snapshot')
    if (pr.mergedAt) {
      assert.equal(pr.state, 'closed', 'Merged PR must be closed')
      assert(Date.parse(pr.mergedAt) >= Date.parse(pr.createdAt), 'Invalid acceptance timestamp')
      assert(pr.mergedAt.slice(0, 10) <= data.verifiedAt, 'Merge after snapshot')
    }
  }
  assert.equal(merged, prs.filter(pr => pr.mergedAt).length, 'Merge count differs from evidence')
  assert.equal(open, prs.filter(pr => pr.state === 'open').length, 'Open count differs from evidence')
  assert.equal(drafts, prs.filter(pr => pr.state === 'open' && pr.isDraft).length, 'Draft count differs from evidence')
  counts.merged += merged
  counts.open += open
  counts.drafts += drafts
  counts.totalAuthored += prs.length
  counts.closedUnmerged += prs.length - merged - open
  for (const suffix of ['', '-mobile']) {
    const path = `profile/${asset}${suffix}.svg`
    assert(readme.includes(`${path}?v=${checkedDate}`), `Stale card reference for ${name}`)
    const card = readFileSync(join(root, path), 'utf8')
    assert(card.includes(`<title>${name} · ${merged} merged, ${open} open including ${drafts} drafts</title>`), `Stale title for ${name}`)
    if (suffix) continue
    assert.equal([...card.matchAll(/data-state="merged"/g)].length, merged, 'Filled dots must encode merged PRs')
    assert.equal([...card.matchAll(/data-state="open"/g)].length, open, 'Outlined dots must encode open PRs')
    for (const [, cx, cy, r] of card.matchAll(/<circle[^>]*cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)) {
      assert(+cx - +r >= 300 && +cx + +r <= 480 && +cy - +r >= 50 && +cy + +r < 190, 'Evidence dot overflows chart')
    }
  }
  assert(readme.includes(`alt="${name} — ${merged} merged, ${open} open${drafts ? `, including ${drafts} drafts` : ''}.`), 'Accessible project count is stale')
}
for (const repo of data.closedOnlyRepositories) {
  assert(!data.repositories.some(r => r.repo === repo.repo), 'Closed-only project also has a card')
  counts.totalAuthored += repo.closedUnmerged
  counts.closedUnmerged += repo.closedUnmerged
}
assert.deepEqual(counts, data.yearTotals, 'Annual totals must match project evidence')
assert(readme.includes(`I opened ${counts.totalAuthored} public PRs outside my own repositories in ${data.year}.`), 'Annual PR count is stale')
for (const [url] of readme.matchAll(/https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/pull\/\d+/g)) {
  assert(links.has(url), `Missing evidence for linked PR ${url}`)
}
const headline = `${counts.merged} merged pull requests and ${counts.open} open pull requests across ${data.repositories.length} public projects in ${data.year}.` + (counts.drafts ? ` Open includes ${counts.drafts} drafts.` : '')
assert(readme.includes(`alt="${headline}"`), 'Summary alt text must match the snapshot')
const reviewStatus = counts.drafts
  ? `Of ${counts.open} open PRs, ${counts.open - counts.drafts} are ready for review and ${counts.drafts} are drafts.`
  : `All ${counts.open} open PRs are ready for review.`
assert(readme.includes(reviewStatus), 'Draft disclosure is stale')
assert(readme.includes(`The ${counts.closedUnmerged} PRs closed without a merge`), 'Closed count is stale')
for (const suffix of ['', '-mobile']) {
  const path = `profile/open-source${suffix}.svg`
  assert(readme.includes(`${path}?v=${checkedDate}`), 'Stale summary reference')
  const banner = readFileSync(join(root, path), 'utf8')
  assert(banner.includes(`${counts.merged} merged pull requests and ${counts.open} open pull requests including ${counts.drafts} drafts across ${data.repositories.length} public projects. Verified ${data.verifiedAt}.`))
}
console.log(`PASS · ${count} images · ${counts.merged} merged · ${counts.open} open including ${counts.drafts} drafts · ${counts.closedUnmerged} closed unmerged`)
