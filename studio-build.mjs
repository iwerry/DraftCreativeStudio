import {icon,wordmark,scene,css,motion} from './identity.mjs'
import {mkdirSync,readFileSync,writeFileSync,rmSync} from 'node:fs'
import {createServer} from 'node:http'
import {Script} from 'node:vm'
import assert from 'node:assert/strict'
const origin='https://draftcreative.com.br'
const headers={
 'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; connect-src 'self'; form-action 'self'",
 'X-Content-Type-Options':'nosniff',
 'X-Frame-Options':'DENY',
 'Referrer-Policy':'strict-origin-when-cross-origin',
 'Permissions-Policy':'camera=(), microphone=(), geolocation=()'
}
const files=new Map()
function save(path,data){
 files.set(path,data)
 mkdirSync('dist'+path.slice(0,path.lastIndexOf('/')),{recursive:true})
 writeFileSync('dist'+path,data)
}
rmSync('dist',{recursive:true,force:true})
save('/draft.svg',wordmark)
save('/icon-urucum.png',Buffer.from(readFileSync('previews/icon-urucum.png.b64','utf8'),'base64'))
save('/draft-icon.svg',icon)
for(const id of ['entre-elas','brasil-mostra-japao','foto-cidade','fotografia']){
 const photo=Buffer.from(readFileSync('previews/'+id+'.jpg.b64','utf8'),'base64')
 assert(photo.readUInt16BE(0)===0xffd8 && photo.readUInt16BE(photo.length-2)===0xffd9)
 save('/work/'+id+'.jpg',photo)
}
const locales=['/','/es/','/pt-br/']
const legacy={'/services':'/#services','/servicos':'/pt-br/#services','/projects':'/#work','/projetos':'/pt-br/#work','/investigative-journalism':'/#editorial','/osint':'/#editorial'}
for(const [i,path] of locales.entries()){
 const source=readFileSync('global'+path+'index.html','utf8')
 const original=source.match(/<script>([\s\S]*?)<\/script>/)[1]
 const js=original+readFileSync('hero.js','utf8')+'\n'+motion+'\n'+readFileSync('contact.js','utf8')
 new Script(js)
 assert.equal(js,files.get('/studio.js')??js)
 save('/studio.js',js)
 const page=source.replace('<script>'+original+'</script>','<script src="/studio.js" defer></script>')
  .replace(/<link rel="icon".*?>/,'<link rel="icon" href="/draft-icon.svg" type="image/svg+xml">')
  .replace(/\.logo:before\{[^}]*\}/,'')
  .replace('<b>Motyro</b>','<img class="urucum" src="/icon-urucum.png" width="1024" height="1024" alt="">')
  .replace('</footer>','</footer><div class="signoff" aria-hidden="true"><img src="/draft.svg" alt="" width="278" height="66" style="height:auto"></div>')
  .replace('</style>',css+readFileSync('hero.css','utf8')+'</style>')
  .replace('<header id="top">',scene+'<header id="top">')
  .replace('class=logo>Draft</a>','class=logo><img src="/draft.svg" width="278" height="66" alt="Draft"></a>')
 assert(page.includes('src="/draft.svg"') && page.includes('class="depth"'))
 assert(page.includes('<html lang="'+['en','es','pt-BR'][i]+'"'))
 assert(page.includes('rel=canonical href="'+origin+path+'"'))
 assert(!/workers\.dev|draftcreativestudio\.com|\[\[/.test(page))
 JSON.parse(page.match(/application\/ld\+json">([^<]+)/)[1])
 for(const [,id] of page.matchAll(/href="#([^"]+)"/g)) assert(new RegExp('id="?'+id+'[" >]').test(page),id)
 for(const link of locales) assert(page.includes('href="'+link+'"'))
 save(path+'index.html',page)
}
for(const [path,target] of Object.entries(legacy)){
 save(path+'/index.html','<!doctype html><meta charset=utf-8><meta http-equiv=refresh content="0;url='+target+'"><link rel=canonical href="'+origin+target.split('#')[0]+'"><title>Draft</title><a href="'+target+'">Draft Creative Studio →</a>')
}
save('/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
save('/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+locales.map(p=>'<url><loc>'+origin+p+'</loc></url>').join('')+'</urlset>')
save('/_headers','/*\n'+Object.entries(headers).map(([k,v])=>'  '+k+': '+v).join('\n')+'\n')
save('/404.html','<!doctype html><meta charset=utf-8><title>404 | Draft</title><h1>404</h1><a href="/">Draft Creative Studio ↗</a>')
console.log('Validated three locales, six legacy routes, structured data, anchors and JS.')
if(process.argv.includes('--serve')) createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 const key=files.has(path)?path:path.replace(/\/?$/,'/')+'index.html'
 const mime=key.endsWith('.png')?'image/png':key.endsWith('.jpg')?'image/jpeg':key.endsWith('.svg')?'image/svg+xml':key.endsWith('.js')?'text/javascript':key.endsWith('.xml')?'application/xml':key.endsWith('.html')?'text/html':'text/plain'
 res.writeHead(files.has(key)?200:404,{...headers,'Content-Type':mime+'; charset=utf-8'})
 res.end(files.get(key)??files.get('/404.html'))
}).listen(3000,'127.0.0.1')
