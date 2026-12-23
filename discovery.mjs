import {wordmark} from './identity.mjs'
const host='https://draftcreative.com.br'
const langs=['en','es','pt-BR'],roots=['/','/es/','/pt-br/']
const paths=[roots,['/web-development/','/es/desarrollo-web/','/pt-br/desenvolvimento-web/'],['/creative-ai/','/es/ia-creativa/','/pt-br/ia-criativa/']]
const names=[['Draft Creative Studio','Draft Creative Studio','Draft Creative Studio'],['Custom websites and web apps','Sitios y aplicaciones web a medida','Sites e aplicações web sob medida'],['Creative AI tools and automation','Herramientas de IA creativa y automatización','Ferramentas de IA criativa e automação']]
const intro=[null,[
'Draft Creative Studio designs interfaces and builds responsive websites and web applications. We work remotely from Brazil with founders and creative teams worldwide.',
'Draft Creative Studio diseña interfaces y desarrolla sitios y aplicaciones web adaptables. Desde Brasil trabajamos a distancia con startups y equipos creativos de todo el mundo.',
'A Draft Creative Studio cria interfaces, sites responsivos e aplicações web. Trabalhamos do Brasil com startups e equipes criativas de vários países.'],[
'Draft Creative Studio builds custom AI tools for creative teams. We connect APIs and design repeatable workflows for visual production, motion and interface reviews.',
'Draft Creative Studio crea herramientas de IA para equipos creativos. Conectamos APIs y diseñamos procesos reutilizables para producción visual, animación y revisión de interfaces.',
'A Draft Creative Studio desenvolve ferramentas de IA para equipes criativas. Integramos APIs e criamos fluxos reutilizáveis para produção visual, animação e revisão de interfaces.']]
const examples=[
['What can I commission?','¿Qué puedo encargar?','O que posso encomendar?'],
['Start with one user journey. For a course website, that might mean finding a course, checking its requirements and applying on a phone. We map the screens, test a prototype and implement the interface in React and TypeScript.',
'Empezamos por una tarea. En una web de cursos, por ejemplo, el visitante necesita encontrar un curso, consultar los requisitos e inscribirse desde el móvil. Diseñamos las pantallas, probamos el prototipo e implementamos la interfaz en React y TypeScript.',
'Começamos por uma tarefa. Em um site de cursos, por exemplo, o visitante precisa encontrar uma turma, conferir os requisitos e se inscrever pelo celular. Mapeamos as telas, testamos um protótipo e implementamos a interface em React e TypeScript.'],
['Need to adapt one campaign to several video formats? We can turn the layout, timing and brand rules into a template. Your team changes the text and media, previews each version and approves the result before export.',
'¿Necesitas adaptar una campaña a varios formatos de vídeo? Podemos convertir la composición, el ritmo y las reglas de marca en una plantilla. Tu equipo cambia textos e imágenes, revisa cada versión y aprueba la exportación.',
'Precisa adaptar uma campanha para vários formatos de vídeo? Podemos transformar a composição, o ritmo e as regras da marca em um modelo. Sua equipe troca textos e imagens, revisa cada versão e aprova a exportação.']]
const faqs=[
[['Where is Draft based?','¿Dónde trabaja Draft?','Onde a Draft atende?'],['Daniel Rodrigues leads Draft Creative Studio from Brazil. The studio works remotely with international clients in English, Spanish and Portuguese.','Daniel Rodrigues dirige Draft Creative Studio desde Brasil. Trabajamos a distancia con clientes internacionales en inglés, español y portugués.','Daniel Rodrigues lidera a Draft Creative Studio no Brasil. Atendemos clientes internacionais remotamente em inglês, espanhol e português.']],
[['Can I start with a prototype?','¿Puedo empezar con un prototipo?','Posso começar com um protótipo?'],['Yes. Choose one task your users need to complete. Draft can design a clickable prototype or build a functional MVP around that task.','Sí. Elige una tarea de tus usuarios. Podemos diseñar un prototipo interactivo o desarrollar un MVP funcional para probarla.','Sim. Escolha uma tarefa que seu público precisa realizar. A Draft pode criar um protótipo navegável ou um MVP funcional para testar essa tarefa.']],
[['How do I request a quote?','¿Cómo solicito un presupuesto?','Como peço um orçamento?'],['Use WhatsApp to describe the goal, audience and deadline. Draft will propose a scope, timeline and price based on the deliverables.','Cuéntanos por WhatsApp tu objetivo, público y plazo. Preparamos una propuesta con alcance, calendario y precio según las entregas.','Conte pelo WhatsApp qual é o objetivo, o público e o prazo. A Draft propõe escopo, cronograma e preço de acordo com as entregas.']]]
const beacon=`<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"2860cde7ca8845a4929d55906b395c9d"}'></script>`
const logo=wordmark.replace('<svg ','<svg class="mark" aria-hidden="true" ').replace('</g>\n<path d="M177','</g>\n<path d="M177').replace('</svg>','<g transform="translate(108 0)" class="energy"><path d="M14 46L9 41V24M49 43L54 38V18" fill="none" stroke="#fff3c7" stroke-width="4"/><circle cx="9" cy="20" r="4"/><circle cx="54" cy="14" r="4"/></g></svg>')
const css=`
.mark{width:148px;display:block}.energy path{stroke-dasharray:7 55;animation:wire 4s infinite}.energy circle{fill:#fff3b6;animation:spark 4s infinite}
@keyframes wire{0%{stroke-dashoffset:8}36%,100%{stroke-dashoffset:-51}}
@keyframes spark{0%,12%,36%,100%{opacity:0}22%,28%{opacity:1;filter:drop-shadow(0 0 5px #ff722c)}}
.paused .energy *{animation-play-state:paused}
.wa{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:calc(18px + env(safe-area-inset-bottom));z-index:20;display:grid;place-items:center;border-radius:50%;width:54px;height:54px;background:#25d366;color:#092519;box-shadow:0 5px 24px #0006;border:1px solid #afffca}
.wa:hover,.wa:focus-visible{background:#a6ffc1;color:#102719;transform:translateY(-4px)}
.wa svg{width:31px;height:31px}.morelink{display:block;color:#ff916f;margin-top:20px;font-size:16px}
#faq summary{font-size:clamp(20px,2vw,32px);letter-spacing:-.03em}
footer{padding-right:64px}.service main{max-width:920px;margin:auto;padding:8vw 0}
.service h1{font-size:clamp(42px,6.5vw,96px);line-height:1.03;margin:30px 0;letter-spacing:-.055em;overflow-wrap:anywhere}
.service h2{font-size:clamp(28px,3vw,46px);letter-spacing:-.04em;line-height:1.12}
.service p{max-width:62ch}.service section{margin-top:44px;padding:12px 0}.service .links{color:#ffa282}
@media(max-width:820px){.mark{width:116px}.wa{width:46px;height:46px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom))}.hero .row{padding-right:48px}.service main{padding-bottom:90px}}
@media(prefers-reduced-motion:reduce){.energy{display:none}}
`
function wa(i,k){
 const msg=['Hi Daniel! I found Draft through your website. I’d like to discuss a project.','¡Hola Daniel! Vengo del sitio de Draft y quiero hablar de un proyecto.','Olá, Daniel! Vim pelo site da Draft e gostaria de conversar sobre um projeto.'][i]
 return 'https://wa.me/5561995425995?text='+encodeURIComponent(msg+' [Draft • '+langs[i]+' • '+(k?names[k][i]:'Home')+']')
}
const external='target="_blank" rel="noopener noreferrer"'
function floating(i,k){
 return `<a class="wa" href="${wa(i,k)}" ${external} aria-label="WhatsApp · Draft Creative Studio" title="WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" d="M4 28l1.9-6A12.6 12.6 0 1 1 11 26.4Z"/><path fill="currentColor" d="M10 9q-4 4 2 10t10 3l1-2q.3-1-4-2.7l-2 2q-4-2-5-5l1.8-1.8L12 9Z"/></svg></a>`
}
const brand=i=>`<a class="logo" href="${roots[i]}" aria-label="Draft Creative Studio">${logo}</a>`
function meta(i,k,desc){
 const url=host+paths[k][i],lang=langs[i],org=host+'/#studio',image=host+'/draft-card.png'
 const graph=[
 {'@type':'Organization','@id':org,name:'Draft Creative Studio',legalName:'Draft Creative Studio Ltda',url:host+'/',logo:host+'/draft-card.png',founder:{'@type':'Person',name:'Daniel Rodrigues',url:'https://iwerry.github.io/danielrodrigues-cv.in/',sameAs:['https://www.linkedin.com/in/danielrodrigues-ux/','https://github.com/iwerry']},contactPoint:{'@type':'ContactPoint',contactType:'sales',telephone:'+5561995425995',availableLanguage:['English','Spanish','Portuguese']}},
 {'@type':'WebSite','@id':host+'/#website',name:'Draft Creative Studio',url:host+'/',publisher:{'@id':org},inLanguage:langs},
 {'@type':'WebPage','@id':url+'#page',url,name:names[k][i],description:desc,inLanguage:lang,isPartOf:{'@id':host+'/#website'},about:{'@id':k?url+'#service':org}},
 ...(k?[k]:[1,2]).map(n=>({'@type':'Service','@id':host+paths[n][i]+'#service',url:host+paths[n][i],name:names[n][i],description:intro[n][i],provider:{'@id':org},areaServed:'Worldwide'}))]
 if(!k)graph.push({'@type':'FAQPage','@id':url+'#faq',inLanguage:lang,mainEntity:faqs.map(([q,a])=>({'@type':'Question',name:q[i],acceptedAnswer:{'@type':'Answer',text:a[i]}}))},{'@type':'CreativeWork',name:'Motyro',creativeWorkStatus:'In development',creator:{'@id':org},url:url+'#products',sameAs:['https://x.com/motyroai','https://www.instagram.com/motyro.ai/']})
 return `<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:site_name" content="Draft Creative Studio"><meta property="og:locale" content="${['en_US','es_ES','pt_BR'][i]}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${image}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>`
}
export function publish(page,i,save){
 const desc=page.match(/name=description content="([^"]+)/)[1]
 const styles=page.match(/<style>([\s\S]*?)<\/style>/)[1]+css
 const faq='<section id="faq"><h2>'+['Common questions','Preguntas frecuentes','Perguntas frequentes'][i]+'</h2>'+faqs.map(([q,a])=>'<details><summary>'+q[i]+'</summary><p>'+a[i]+'</p></details>').join('')+'</section>'
 const links=['Explore the service','Ver el servicio','Conhecer o serviço'][i]
 for(const k of [1,2]){
  const path=paths[k][i],title=names[k][i],url=host+path
  page=page.replace(new RegExp('(<article id='+(k===1?'web':'ai')+'>[\\s\\S]*?)</article>'),'$1<a class="morelink" href="'+path+'">'+links+' ↗</a></article>')
  const alternates=langs.map((l,j)=>`<link rel="alternate" hreflang="${l}" href="${host+paths[k][j]}">`).join('')
  const nav=langs.map((l,j)=>`<a href="${paths[k][j]}" hreflang="${l}" ${i===j?'aria-current="page"':''}>${l.slice(0,2).toUpperCase()}</a>`).join('')
  const refs=k===1?'<a href="https://www.projetoentreelas.com.br/">Entre Elas ↗</a><a href="https://brasilmostrajapao.com.br/">Brasil Mostra Japão ↗</a>':'<a href="https://github.com/iwerry/designerx">DesignerX ↗</a><a href="https://github.com/iwerry/code2video">Code2Video ↗</a>'
  save(path+'index.html',`<!doctype html><html lang="${langs[i]}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | Draft Creative Studio</title><meta name="description" content="${intro[k][i]}"><link rel="icon" href="/draft-icon.svg"><link rel="canonical" href="${url}">${alternates}<link rel="alternate" hreflang="x-default" href="${host+paths[k][0]}"><meta property="og:title" content="${title} | Draft Creative Studio"><meta property="og:type" content="website"><meta property="og:url" content="${url}">${meta(i,k,intro[k][i])}<style>${styles}</style></head>
  <body class="service"><header>${brand(i)}<nav>${nav}</nav></header>
  <main><div class="tag">Draft Creative Studio</div><h1>${title}<em>.</em></h1><p>${intro[k][i]}</p>
  <a class="pill hot" ${external} href="${wa(i,k)}">${['Discuss on WhatsApp','Hablar por WhatsApp','Conversar no WhatsApp'][i]} ↗</a>
  <section><h2>${examples[0][i]}</h2><p>${examples[k][i]}</p><div class="links">${refs}</div></section>
  <section><h2>${faqs[2][0][i]}</h2><p>${faqs[2][1][i]}</p><div class="links"><a href="${roots[i]}#work">← ${['Selected work','Proyectos','Projetos'][i]}</a><a href="${paths[3-k][i]}">${names[3-k][i]} →</a></div></section></main>${floating(i,k)}${beacon}</body></html>`)
 }
 return page.replace(/<script type="application\/ld\+json">.*?<\/script>/,meta(i,0,desc))
 .replace('</style>',css+'</style>').replace(/<a href="#top" class=logo>.*?<\/a>/,brand(i))
 .replace('<section id=contact>',faq+'<section id=contact>')
 .replace(/data-offline="[^"]*"/,'data-offline="'+['Copy your brief and paste it into WhatsApp or LinkedIn.','Copia tu solicitud y pégala en WhatsApp o LinkedIn.','Copie seu pedido e cole no WhatsApp ou LinkedIn.'][i]+'"')
 .replace('id=alternative>','id=alternative><a class="pill" href="'+wa(i,0)+'" '+external+'>WhatsApp ↗</a>')
 .replace('</html>',floating(i,0)+beacon+'</html>')
}
export function sitemap(){
 return '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+paths.map(set=>set.map(p=>'<url><loc>'+host+p+'</loc>'+[...langs,'x-default'].map((l,j)=>'<xhtml:link rel="alternate" hreflang="'+l+'" href="'+host+set[j%3]+'"/>').join('')+'</url>').join('')).join('')+'</urlset>'
}
