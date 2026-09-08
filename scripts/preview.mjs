import http from 'node:http'
import { readFileSync, existsSync } from 'node:fs'
import { resolve, extname, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('..', import.meta.url))
const { marked } = await import(process.env.MARKED_MODULE || 'marked')
const css = `*{box-sizing:border-box}body{margin:0;background:#0d1117;color:#e6edf3;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}body.light{background:#fff;color:#1f2328}.toolbar{max-width:1012px;margin:24px auto 0;padding:0 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;font-size:13px;color:#919da8}.toolbar b{color:inherit}button{border:1px solid #52616d;border-radius:7px;background:transparent;color:inherit;padding:8px 12px;cursor:pointer}.markdown-body{max-width:1012px;margin:18px auto 40px;padding:32px;border:1px solid #30363d;border-radius:8px;overflow-wrap:break-word}.light .markdown-body{border-color:#d0d7de}h2{font-size:24px;font-weight:600;line-height:1.25;margin:30px 0 16px;padding-bottom:.3em;border-bottom:1px solid #30363d}.light h2{border-color:#d8dee4}h3{font-size:20px;margin:18px 0 10px;line-height:1.3}p{margin:0 0 16px}a{color:#58a6ff;text-decoration:none}.light a{color:#0969da}a:hover{text-decoration:underline}a:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid #58a6ff;outline-offset:4px}img{max-width:100%;height:auto;vertical-align:middle}table{border-spacing:0;border-collapse:collapse;display:block;max-width:100%;margin-bottom:16px;overflow:auto}td{padding:16px;border:1px solid #30363d}.light td{border-color:#d0d7de}td p{font-size:15px}td img{display:block}td h3{margin-top:16px}sub{font-size:12px;line-height:1.7;vertical-align:baseline;color:#9ba9b5}.light sub{color:#57606a}details{margin:18px 0}summary{cursor:pointer;font-size:14px}li{margin:8px 0}code{font:12px monospace;padding:4px 7px;background:#6e768133;border-radius:5px}p[align=center]{text-align:center}@media(max-width:600px){.toolbar{margin-top:14px}.markdown-body{border:0;padding:16px;margin-top:12px}td{padding:9px}td p{font-size:13px}h3{font-size:17px}h2{font-size:21px}.toolbar span{display:none}}`
const types={'.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.gif':'image/gif','.json':'application/json'}
http.createServer((req,res)=>{
  const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname)
  if(pathname==='/'){
    const content=marked.parse(readFileSync(resolve(root,'README.md'),'utf8'))
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'})
    res.end(`<!doctype html><html lang="en"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nathan Shan · README local preview</title><style>${css}</style><body><header class="toolbar"><div><b>nateEc / README</b> <span> · local draft · not published</span></div><button id="theme">Preview light theme</button></header><article class="markdown-body">${content}</article><script>document.getElementById('theme').onclick=()=>{const light=document.body.classList.toggle('light');document.getElementById('theme').textContent=light?'Preview dark theme':'Preview light theme'}</script></body></html>`)
    return
  }
  const target=resolve(root,'.'+pathname)
  if(!target.startsWith(resolve(root,'profile')+sep)||!existsSync(target)){res.writeHead(404);res.end('Not found');return}
  res.writeHead(200,{'Content-Type':types[extname(target)]||'application/octet-stream'});res.end(readFileSync(target))
}).listen(4180,'127.0.0.1',()=>console.log('Local-only README preview: http://127.0.0.1:4180/'))
