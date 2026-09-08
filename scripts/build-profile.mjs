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
for (const item of data.repositories) {
  const dots = Array.from({length:item.merged},(_,i) => `<circle cx="${361+(i%4)*26}" cy="${77+Math.floor(i/4)*26}" r="6" fill="${item.accent}"/>`).join('')
  writeFileSync(asset(`${item.asset}.svg`),svg(500,200,`${item.name}: ${item.merged} merged PRs as of ${data.verifiedAt}`,
    rect(0,0,500,200,c.ink,18)+mono(26,35,item.name.toUpperCase(),item.accent,15)+
    text(24,126,80,String(item.merged),c.white,'font-weight="700" letter-spacing="-4"')+
    mono(item.merged>9?132:99,102,'MERGED',item.accent,13)+mono(item.merged>9?132:99,122,'PULL REQUESTS',c.muted,10)+
    dots+`<path d="M26 150H474" stroke="#31505D"/>`+text(26,178,17,item.focus.replaceAll('&','&amp;'),c.muted)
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
for(const item of data.repositories){
  writeFileSync(asset(`${item.asset}-mobile.svg`),svg(400,260,`${item.name}: ${item.merged} merged PRs`,
    rect(0,0,400,260,c.ink,20)+text(24,48,29,item.name,item.accent,'font-weight="700"')+
    text(22,157,94,String(item.merged),c.white,'font-weight="700"')+text(24,212,25,'Merged pull requests',c.muted)
  ))
}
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
