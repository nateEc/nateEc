// Repository-native graphics: no remote fonts, image APIs or live widgets.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
const root = fileURLToPath(new URL('..', import.meta.url))
const asset = name => join(root, 'profile', name)
const c = { ink: '#10232D', panel: '#193441', mint: '#7ECBB9', gold: '#F4C965', white: '#F3F7F6', muted: '#A8BCC4', blue: '#9AB7F0' }
const text = (x,y,size,content,fill=c.white,extra='') => `<text x="${x}" y="${y}" fill="${fill}" font-family="Arial,Helvetica,sans-serif" font-size="${size}" ${extra}>${content}</text>`
const mono = (x,y,content,fill=c.muted,size=13) => `<text x="${x}" y="${y}" fill="${fill}" font-family="monospace" font-size="${size}" letter-spacing="1.5">${content}</text>`
const svg = (w,h,title,body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${title}</title>${body}</svg>\n`
const rect = (x,y,w,h,fill,r=16) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const embedded = (file,type) => `data:image/${type};base64,${readFileSync(asset(file)).toString('base64')}`
const avatar = embedded('avatar.png','png')
writeFileSync(asset('hero.svg'), svg(1040,338,'Nathan Shan — AI agents beyond the demo',
  rect(0,0,1040,338,c.ink,24) +
  `<path d="M770 0V338M0 264H1040" stroke="#31505D"/><path d="M771 0H1016Q1040 0 1040 24V264H771Z" fill="${c.panel}"/>` +
  mono(40,38,'AI AGENT ENGINEER',c.mint) +
  text(36,132,78,'Nathan Shan.',c.white,'font-weight="700" letter-spacing="-4"') +
  text(40,188,32,'Agents, beyond the demo.',c.mint,'letter-spacing="-1"') +
  text(40,224,18,'Useful products. Reviewable work. Reliable delivery.',c.muted) +
  `<defs><clipPath id="portrait"><rect x="835" y="44" width="144" height="144" rx="32"/></clipPath></defs><image x="835" y="44" width="144" height="144" href="${avatar}" clip-path="url(#portrait)"/>` +
  mono(828,224,'BUILD / VERIFY / SHIP',c.gold,12) +
  [['TOOLS',40,c.mint],['CONTEXT',290,c.blue],['EVALUATION',540,c.gold],['PRODUCTS',800,c.white]].map(([label,x,color]) => `<circle cx="${x+6}" cy="302" r="5" fill="${color}"/>` + mono(x+24,307,label,color,14)).join('')
))
const data = JSON.parse(readFileSync(asset('contributions.json'),'utf8'))
const { merged, open, drafts } = data.yearTotals
const projects = data.repositories.length
const summary = `${data.year} · ${merged} merged pull requests and ${open} open pull requests including ${drafts} drafts across ${projects} public projects. Verified ${data.verifiedAt}.`
const totals = [
  [merged, 'merged PRs', c.mint],
  [open, 'open PRs', c.gold],
  [projects, 'projects', c.blue]
]
writeFileSync(asset('open-source.svg'), svg(1040, 164, summary,
  rect(0, 0, 1040, 164, c.ink, 18) +
  mono(28, 33, `${data.year}   /   OPEN SOURCE`, c.mint, 14) +
  mono(789, 33, `VERIFIED  ${data.verifiedAt}`, c.muted, 14) +
  '<path d="M355 61V136M711 61V136" stroke="#31505D"/>' +
  totals.map(([value, label, color], i) => {
    const x = [26, 384, 744][i]
    return text(x, 121, 68, String(value), color, 'font-weight="700" letter-spacing="-3"') +
      text(x + 38 * String(value).length + 12, 113, 24, label, c.white)
  }).join('')
))
writeFileSync(asset('open-source-mobile.svg'), svg(520, 206, summary,
  rect(0, 0, 520, 206, c.ink, 20) +
  mono(24, 36, `${data.year} / OPEN SOURCE`, c.mint, 15) +
  mono(288, 36, `AS OF ${data.verifiedAt}`, c.muted, 15) +
  totals.map(([value, label, color], i) => {
    const x = [24, 205, 382][i]
    return text(x, 128, 64, String(value), color, 'font-weight="700" letter-spacing="-2"') +
      text(x + 2, 169, 22, label, c.white)
  }).join('')
))

for (const item of data.repositories) {
  const title = `${item.name} · ${item.merged} merged, ${item.open} open including ${item.drafts} drafts`
  const pendingOnly = item.merged === 0
  const allDrafts = item.open > 0 && item.drafts === item.open
  const count = String(pendingOnly ? item.open : item.merged)
  const label = pendingOnly ? (allDrafts ? 'in draft' : 'open') : 'merged'
  const detail = pendingOnly ? '0 merged' : `${item.open} open`
  const dots = Array.from({ length: item.merged + item.open }, (_, i) => {
    const state = i < item.merged ? 'merged' : 'open'
    const x = 314 + (i % 8) * 20
    const y = 62 + Math.floor(i / 8) * 19
    const paint = state === 'merged' ? `fill="${item.accent}"` : `fill="none" stroke="${item.accent}" stroke-width="2"`
    return `<circle data-state="${state}" cx="${x}" cy="${y}" r="5" ${paint}/>`
  }).join('')
  writeFileSync(asset(`${item.asset}.svg`), svg(500, 238, title,
    rect(0, 0, 500, 238, c.ink, 18) +
    text(24, 41, 25, item.name, item.accent, 'font-weight="700"') +
    text(21, 129, 78, count, c.white, 'font-weight="700" letter-spacing="-3"') +
    mono(count.length > 1 ? 121 : 78, 117, label.toUpperCase(), item.accent, 16) +
    text(26, 168, 20, detail, c.muted) + dots +
    '<path d="M26 190H474" stroke="#31505D"/>' +
    text(26, 220, 18, item.focus.replaceAll('&', '&amp;'), c.white)
  ))
  writeFileSync(asset(`${item.asset}-mobile.svg`), svg(320, 192, title,
    rect(0, 0, 320, 192, c.ink, 18) +
    text(20, 43, item.name.length > 18 ? 20 : 27, item.name, item.accent, 'font-weight="700"') +
    text(17, 125, 76, count, c.white, 'font-weight="700" letter-spacing="-3"') +
    text(count.length > 1 ? 113 : 72, 116, 24, label, item.accent) +
    text(22, 166, 23, detail, c.muted)
  ))
}
writeFileSync(asset('focus.svg'),svg(1040,155,'Agents, reliability and products',rect(0,0,1040,155,c.ink,18)+
  `<path d="M347 22V133M694 22V133" stroke="#31505D"/>`+
  [[28,'Agents','Tools · skills · context',c.mint],[376,'Reliability','Evals · regression · recovery',c.gold],[723,'Products','Desktop · browser · voice',c.blue]].map(([x,title,desc,color])=>
    `<path d="M${x} 34h24m-12-10v20" stroke="${color}" stroke-width="2"/>`+text(x,83,28,title,c.white,'font-weight="700"')+text(x,117,17,desc,c.muted)).join('')
))
writeFileSync(asset('play.svg'),svg(1040,166,'Little Sunshine Snake — click to play',rect(0,0,1040,166,c.ink,20)+
  `<path d="M43 101h55V65h52v37h40" fill="none" stroke="${c.mint}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><circle cx="191" cy="98" r="2.5" fill="${c.ink}"/><circle cx="228" cy="101" r="7" fill="${c.gold}"/><path d="M228 84v-7m0 48v-7m17-17h7m-48 0h7" stroke="${c.gold}" stroke-width="2"/>`+
  mono(284,43,'A SMALL BREAK',c.gold,12)+text(281,91,38,'One more round?',c.white,'font-weight="700" letter-spacing="-1"')+text(284,127,17,'Little Sunshine Snake · no sign-in, just play.',c.muted)+
  rect(843,57,150,52,c.gold,26)+text(879,90,19,'Play  ↗',c.ink,'font-weight="700"')
))
for (const [name,file,type] of [['hipilot','hipilot.webp','webp'],['shortcutype','shortcutype.webp','webp'],['git-workbench','git-workbench.jpg','jpeg']]) {
  writeFileSync(asset(`${name}-card.svg`),svg(640,400,`${name} — real application screenshot`,rect(0,0,640,400,c.ink,0)+`<image x="0" y="0" width="640" height="400" preserveAspectRatio="xMidYMid meet" href="${embedded(file,type)}"/>`))
}
console.log('Built hero, evidence cards, focus strip, play banner and screenshot frames.')

// Alternate compositions preserve readable typography inside GitHub pictures.
writeFileSync(asset('hero-mobile.svg'),svg(520,320,'Nathan Shan — AI agents beyond the demo',
  rect(0,0,520,320,c.ink,22)+mono(26,34,'AI AGENT ENGINEER',c.mint,14)+
  text(24,106,52,'Nathan',c.white,'font-weight="700" letter-spacing="-2"')+text(24,163,52,'Shan.',c.white,'font-weight="700" letter-spacing="-2"')+
  `<image x="355" y="54" width="128" height="128" href="${avatar}"/>`+
  text(26,218,27,'Agents, beyond the demo.',c.mint,'font-weight="600"')+
  `<path d="M26 248H494" stroke="#31505D"/>`+mono(26,283,'BUILD / VERIFY / SHIP',c.gold,17)
))
const focusIcons=[`<circle cx="12" cy="6" r="4"/><circle cx="4" cy="25" r="4"/><circle cx="24" cy="25" r="4"/><path d="M10 10L5 21M14 10L22 21"/>`,`<path d="M2 16l8 8L27 5"/>`,`<rect x="1" y="2" width="28" height="23" rx="3"/><path d="M1 9h28"/>`]
writeFileSync(asset('focus-mobile.svg'),svg(520,350,'Agents, reliability and products',rect(0,0,520,350,c.ink,20)+
  [['Agents','Tools · skills · context',c.mint],['Reliability','Evals · regression · recovery',c.gold],['Products','Desktop · browser · voice',c.blue]].map(([name,desc,color],i)=>
    `<g transform="translate(27 ${31+i*108})" fill="none" stroke="${color}" stroke-width="2.5">${focusIcons[i]}</g>`+
    text(84,52+i*108,28,name,c.white,'font-weight="700"')+text(84,84+i*108,20,desc,c.muted)
  ).join('')
))
writeFileSync(asset('play-mobile.svg'),svg(520,185,'Little Sunshine Snake — click to play',rect(0,0,520,185,c.ink,20)+
  `<path d="M28 44h38V25h38v22h30" fill="none" stroke="${c.mint}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><circle cx="162" cy="46" r="6" fill="${c.gold}"/>`+
  text(26,107,35,'One more round?',c.white,'font-weight="700"')+text(26,148,20,'Little Sunshine Snake',c.muted)+
  rect(365,109,122,48,c.gold,24)+text(396,141,22,'Play ↗',c.ink,'font-weight="700"')
))
