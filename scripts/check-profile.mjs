import assert from 'node:assert/strict'
import { readFileSync, existsSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
const root=fileURLToPath(new URL('..',import.meta.url))
const readme=readFileSync(join(root,'README.md'),'utf8')
let count=0
for(const [,path] of readme.matchAll(/(?:src|srcset)="(profile\/[^\"]+)"/g)){
  assert(existsSync(join(root,path)),`Missing image: ${path}`)
  assert(statSync(join(root,path)).size<3*1024*1024,`Oversized asset: ${path}`)
  count++
}
for(const image of readme.matchAll(/<img\b[^>]*>/g)) assert(/alt="[^"]+"/.test(image[0]),'Image missing description')
for(const [,url] of readme.matchAll(/href="([^"]+)"/g)) assert(/^(https:\/\/|mailto:)/.test(url),`Unexpected link: ${url}`)
assert(!/<script|<iframe|style=|https:\/\/[^"\s]+\.(?:gif|svg|png)/.test(readme),'README must not depend on scripts, styles or remote image services')
assert(readme.includes('prefers-reduced-motion: reduce'),'Animated preview requires still alternative')
assert(readme.includes('not a live interaction recording'),'Editorial animation must be labelled honestly')
const data=JSON.parse(readFileSync(join(root,'profile/contributions.json'),'utf8'))
assert(readme.includes(data.verifiedAt),'Visible verification date missing')
for(const repo of data.repositories){
  const card=readFileSync(join(root,`profile/${repo.asset}.svg`),'utf8')
  assert.equal([...card.matchAll(/<circle /g)].length,repo.merged,'Evidence dots must encode the verified count')
  assert(readme.includes(`${repo.name}: ${repo.merged} merged`),'Accessible count and source snapshot differ')
}
console.log(`PASS: ${count} image references, descriptive alt text, safe links, size limits, reduced-motion fallback, media provenance and evidence counts`)
