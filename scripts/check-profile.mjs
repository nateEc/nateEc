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
assert.equal(data.schemaVersion,2,'Contribution evidence schema must be versioned')
assert.equal(data.author,'nateEc','Contribution author must be explicit')
assert(readme.includes(data.verifiedAt),'Visible verification date missing')
assert.equal(new Set(data.repositories.map(repo=>repo.repo)).size,data.repositories.length,'Duplicate upstream')
let mergedTotal=0,openTotal=0
for(const repo of data.repositories){
  assert.equal(repo.totalAuthored,repo.pullRequests.length,'Evidence snapshot must include every search result')
  assert.equal(new Set(repo.pullRequests.map(pr=>pr.number)).size,repo.pullRequests.length,'Duplicate PR evidence')
  for(const pr of repo.pullRequests){
    assert.equal(pr.author,data.author,'PR belongs to another author')
    assert(Number.isInteger(pr.number)&&pr.number>0,'Invalid PR number')
    assert.equal(pr.url,`https://github.com/${repo.repo}/pull/${pr.number}`,'PR evidence links to a different upstream')
    assert(['open','closed'].includes(pr.state),'Invalid PR state')
    if(pr.mergedAt){
      assert.equal(pr.state,'closed','Merged PR must be closed')
      assert(Number.isFinite(Date.parse(pr.mergedAt)),'Merged PR needs a valid acceptance timestamp')
    }
  }
  assert.equal(repo.merged,repo.pullRequests.filter(pr=>pr.mergedAt).length,'Merged count differs from merge evidence')
  assert.equal(repo.open,repo.pullRequests.filter(pr=>pr.state==='open').length,'Open count differs from state evidence')
  mergedTotal+=repo.merged;openTotal+=repo.open
  const card=readFileSync(join(root,`profile/${repo.asset}.svg`),'utf8')
  assert.equal([...card.matchAll(/data-state="merged"/g)].length,repo.merged,'Filled dots must encode merged PRs')
  assert.equal([...card.matchAll(/data-state="open"/g)].length,repo.open,'Outlined dots must encode open PRs')
  for(const [,cx,cy,r] of card.matchAll(/<circle[^>]*cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)){
    assert(+cx-+r>=0&&+cx+ +r<=500&&+cy-+r>=50&&+cy+ +r<192,'Evidence dot overflows its chart area')
  }
  assert(readme.includes(`${repo.name}: ${repo.merged} merged`),'Accessible count and source snapshot differ')
}
assert(readme.includes(`${mergedTotal} merged pull requests and ${openTotal} open pull requests`),'Summary alt text must match all upstream evidence')
assert(readme.includes('Open PRs are not counted as accepted contributions'),'Pending work must be clearly distinguished')
console.log(`PASS: ${count} image references; ${mergedTotal} merged / ${openTotal} open verified against complete authored-PR evidence; bounded dots, accessible labels, safe links and media fallbacks`)
