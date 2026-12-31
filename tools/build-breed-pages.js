#!/usr/bin/env node
// Writes a real page for every breed, so search engines can find each one.
// Run from anywhere after changing breeds, coats, pieces or breed-copy.txt:
//   node tools/build-breed-pages.js
// Search wording for single breeds is in breed-details.txt.
// It makes collections/*.html and sitemap.xml. Don't edit those by hand.
// Addresses match Shopify's (/collections/golden-retriever), so they can stay
// the same when the shop moves there.
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const root=path.join(__dirname,'..'),out=path.join(root,'collections');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const ORIGIN='https://'+read('CNAME').trim();

// Run the site's own scripts against a stand-in page, to use its breeds and mockups.
const stub=new Proxy(function(){},{
  get:(t,k)=>k===Symbol.toPrimitive?()=>'':k===Symbol.iterator?function*(){}:k==='length'?0:stub,
  set:()=>true,apply:()=>stub,construct:()=>stub
});
const box=vm.createContext({document:stub,window:stub,matchMedia:stub,history:stub,navigator:stub,location:{hash:'',search:'',href:''},URLSearchParams,console});
const files=[...read('index.html').matchAll(/<script src="([\w-]+\.js)/g)].map(m=>m[1]);
const scripts=files.map(read).join('\n').replace(/^render\(\);\s*$/m,''); // define everything, draw nothing
vm.runInContext(scripts+'\n;globalThis.shop={breeds,coats,product,blank,garment,designHash,artURL,pet,firstTone,coatOrder,wear,closeUps,facePicture};',box);
const {breeds,coats,product,blank,garment,designHash,artURL,pet,firstTone,coatOrder,wear,closeUps,facePicture}=box.shop;

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const version=f=>f+'?v='+crypto.createHash('sha1').update(read(f)).digest('hex').slice(0,8);
const rooted=html=>html.replace(/(src|srcset|href)="(?!\/|#|https?:)/g,'$1="/').replace(/href="#(?!arrow|down|magnify|hamburger|close|plus|main)/g,'href="/#');

const copy=new Map(read('tools/breed-copy.txt').split('\n').filter(l=>l&&l[0]!=='#').map(l=>{
  const [slug,name,group,text]=l.split('|');return [slug,{name,group,text}];
}));
const missing=breeds.filter(b=>!copy.has(b.slug)).map(b=>b.slug);
if(missing.length){console.error('Add these to tools/breed-copy.txt: '+missing.join(', '));process.exit(1);}
// Breeds with their own search wording. The rest use the shared wording in breedPage().
const details=new Map(read('tools/breed-details.txt').split('\n').filter(l=>l&&l[0]!=='#').map(l=>{
  const [slug,...rest]=l.split('|');
  if(!copy.has(slug)||rest.length!==4||rest.some(t=>!t))throw new Error('Check this line in tools/breed-details.txt: '+slug);
  return [slug,{seoTitle:rest[0],seoText:rest[1],coatNote:rest[2],pieceNote:rest[3]}];
}));
const pages=breeds.map(b=>{
  const c={...copy.get(b.slug),...details.get(b.slug)};
  return {...b,...c,kind:pet(b.slug),coats:coats[b.slug],lead:firstTone(b.slug),order:coatOrder(b.slug),url:'/collections/'+c.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')};
});
if(new Set(pages.map(p=>p.url)).size!==pages.length)throw new Error('Two breeds share an address');

const index=read('index.html');
const symbols=index.match(/<svg aria-hidden[\s\S]*?<\/svg>\n/)[0];
const groupURL=kind=>`/collections/${kind.toLowerCase()}s`;
const realLinks=html=>html.replace(/href="#(dogs|cats)"/g,'href="/collections/$1"').replace(/href="#home"/g,'href="/"');
const header=rooted(realLinks(index.match(/<div class="announcement">[\s\S]*?<\/header>/)[0]));
const footer=rooted(realLinks(index.match(/<footer>[\s\S]*?<\/footer>/)[0]));
const icon=n=>`<svg aria-hidden="true"><use href="#${n}"/></svg>`;
const menu=[['/#shop','The collection'],['/collections/dogs','Dogs'],['/collections/cats','Cats'],['/#request','Request a breed'],['/#story','Our story'],['/#faq','Questions'],['/#shipping','Shipping &amp; returns']];

function page({url,title,description,image,crumbs,main}){
  const trail={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['Home','/'],...crumbs].map(([name,u],i)=>({'@type':'ListItem',position:i+1,name,item:ORIGIN+u}))};
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#203d32">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${ORIGIN+url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Coat &amp; Tail">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${ORIGIN+url}">
  <meta property="og:image" content="${ORIGIN+image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/img/icon-64.png" type="image/png">
  <link rel="apple-touch-icon" href="/img/icon-180.png">
  <link rel="preload" href="/assets/fonts/eb-garamond-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/${version('style.css')}">
  <link rel="stylesheet" href="/${version('collections/pages.css')}">
  <script type="application/ld+json">${JSON.stringify(trail).replace(/</g,'\\u003c')}</script>
</head>
<body>
  ${symbols}  <a href="#main" class="skip">Skip to content</a>
  ${header}
  <main id="main" tabindex="-1">${main}</main>
  ${footer}
  <dialog id="drawer" aria-labelledby="drawer-title">
    <div class="tray-head"><h2 id="drawer-title">Coat &amp; Tail</h2><button aria-label="Close" class="icon-button" data-dismiss autofocus>${icon('close')}</button></div>
    <nav class="mobile-nav" aria-label="Mobile">${menu.map(([h,l])=>`<a href="${h}">${l}${icon('arrow')}</a>`).join('')}</nav>
  </dialog>
  <script>
    const drawer=document.getElementById('drawer');
    document.querySelector('[data-open]').addEventListener('click',()=>drawer.showModal());
    drawer.querySelector('[data-dismiss]').addEventListener('click',()=>drawer.close());
    // Keep campaign tags such as ?utm_source=club on links within the site.
    const tags=new URLSearchParams([...new URLSearchParams(location.search)].filter(([k])=>k.startsWith('utm_'))).toString();
    if(tags)document.querySelectorAll('a[href^="/"]').forEach(a=>{const [p,h]=a.getAttribute('href').split('#');a.setAttribute('href',p+'?'+tags+(h?'#'+h:''));});
    drawer.addEventListener('click',e=>{if(e.target===drawer&&e.clientX<drawer.getBoundingClientRect().left)drawer.close();});
  </script>
</body>
</html>
`;
}

const tile=(p,lazy=true)=>`<a class="breed-tile" href="${p.url}"><img src="/img/tiles/${p.slug}.webp" alt="" ${lazy?'loading="lazy"':''}><span>${esc(p.kind==='Cat'&&!p.pattern?p.name.replace(/(?<!Forest) Cat$/,''):p.name)}</span></a>`;
const tool=(p,type,tone,col='navy')=>'/'+designHash({...blank,type,slug:p.slug,col:wear(type,p.slug,tone,col),tone});
// The pieces shown on each breed page, with a color that suits it.
const shown=[['cap','navy'],['beanie','wine'],['polo','navy'],['hoodie','natural'],['crew','forest'],['tote','natural']].filter(([t])=>product[t]);

// Breeds from the same group first, then the next ones in the same species.
function related(p){
  const same=pages.filter(q=>q.kind===p.kind&&q!==p),near=same.filter(q=>q.group===p.group);
  const i=same.findIndex(q=>pages.indexOf(q)>pages.indexOf(p)),start=i<0?0:i;
  return [...new Set([...near,...same.slice(start),...same])].slice(0,6);
}
const note=t=>t?`\n    <p class="row-note">${esc(t)}</p>`:'';
const closeUp=p=>closeUps[p.slug]?`    <div class="close-up"><div>${rooted(facePicture(p.slug))}</div><div><h2>Look <em>closer.</em></h2><p>The stitches follow the coat. Dark tones go down first and lighter hairs cross over them, so the color shifts the way fur does.</p><p class="fine">This is a digital picture, not a photo. We haven’t stitched samples yet. The sewn version is small, so its stitches will be simpler than this.</p></div></div>\n`:'';
function breedPage(p){
  const lower=c=>c.toLowerCase(),n=p.coats.length;
  const list=n>1?p.coats.slice(0,-1).map(lower).join(', ')+' and '+lower(p.coats[n-1]):lower(p.coats[0]);
  const cards=shown.map(([type,col])=>{
    const d={...blank,type,slug:p.slug,col:wear(type,p.slug,p.lead,col),tone:p.lead};
    return `<article class="product-card"><a href="/${designHash(d)}"><div class="still">${rooted(garment(d))}<small>Mockup</small></div><h3>${product[type].title}</h3></a><p class="breed-caption">${esc(product[type].copy)}</p></article>`;
  }).join('');
  return page({
    url:p.url,image:`/collections/share/${p.url.split('/').pop()}.jpg`,
    title:`${p.seoTitle||p.name+' Embroidered Hats & Sweatshirts'} | Coat & Tail`,
    description:p.seoText||`A small embroidered ${p.name} emblem for hats, beanies, polos, hoodies and more, in ${n>4?n+' coat colors':(n>1?n+' coat colors: ':'')+list}. Try it on now. Coming soon.`,
    crumbs:[[p.kind+'s',groupURL(p.kind)],[p.name,p.url]],
    main:`<section class="browse wrap breed-page">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="${groupURL(p.kind)}">${p.kind}s</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span></nav>
    <div class="breed-intro">
      <div class="still"><img src="/${artURL(p.slug,p.lead,true)}" alt="${esc(p.name)} emblem, ${lower(p.coats[p.lead])}, digital mockup" fetchpriority="high"><small>Mockup</small></div>
      <div><h1>${esc(p.name)}, <em>embroidered.</em></h1><p>${esc(p.text)}</p><a class="cta" href="${tool(p,'cap',p.lead,'forest')}">Design yours ${icon('arrow')}</a><p class="fine">Not for sale yet. You can try colors, names and a second pet now.</p><p class="ask">Want this breed first? <a class="mail" href="mailto:hello@coatandtail.com?subject=${encodeURIComponent('Coat & Tail: '+p.name+(n>1?', '+lower(p.coats[p.lead]):''))}">Email us</a> at hello@coatandtail.com.</p></div>
    </div>
    <h2 class="row-title">${n>1?'Pick their':'Their'} <em>coat.</em></h2>${note(p.coatNote)}
    <div class="coat-row">${p.order.map(i=>[p.coats[i],i]).map(([c,i])=>`<a href="${tool(p,'cap',i)}"><img src="/${artURL(p.slug,i)}" alt="${esc(p.name)} emblem in ${esc(lower(c))}" loading="lazy"><span>${esc(c)}</span></a>`).join('')}</div>
${closeUp(p)}    <h2 class="row-title">See it on the <em>pieces.</em></h2>${note(p.pieceNote)}
    <div class="product-grid">${cards}</div>
    <div class="all-pieces"><a class="cta" href="/#breed/${p.slug}">See all ${Object.keys(product).length} pieces ${icon('arrow')}</a></div>
    <h2 class="row-title">More ${p.kind.toLowerCase()}s to <em>meet.</em></h2>
    <div class="library more-breeds">${related(p).map(q=>tile(q)).join('')}</div>
    <div class="request-row"><a class="more" href="${groupURL(p.kind)}">All ${p.kind.toLowerCase()}s ${icon('arrow')}</a></div>
  </section>`});
}
function groupPage(kind){
  const list=pages.filter(p=>p.kind===kind).sort((a,b)=>a.name.localeCompare(b.name)),k=kind.toLowerCase();
  const plain=list.filter(p=>!p.pattern),patterns=list.filter(p=>p.pattern);
  const grid=l=>`<div class="library">${l.map((p,i)=>tile(p,i>9)).join('')}</div>`;
  const intro=kind==='Dog'?`${plain.length} dogs so far, from Labs and doodles to the borzoi. Each one is built around the thing that gives the breed away, then colored to match real coats.`
    :`${plain.length} cat breeds and ${patterns.length} coat patterns. If your cat is a one-off from the shelter, start with the patterns.`;
  return page({
    url:groupURL(kind),image:'/img/share.jpg',
    title:`Embroidered ${kind} Breed Hats & Sweatshirts | Coat & Tail`,
    description:kind==='Dog'?`Find your dog among ${plain.length} breeds, embroidered small on hats, beanies, polos, hoodies and more, and matched to their coat. Coming soon.`:`Find your cat among ${plain.length} breeds and ${patterns.length} coat patterns, embroidered small on hats, beanies, polos, hoodies and more. Coming soon.`,
    crumbs:[[kind+'s',groupURL(kind)]],
    main:`<section class="browse wrap">
    <div class="title"><h1>Embroidered <em>${k}s.</em></h1><p class="group-intro">${intro}</p></div>
    ${patterns.length?`<h2 class="row-title">Cat coat <em>patterns.</em></h2>${grid(patterns)}<h2 class="row-title">Cat <em>breeds.</em></h2>`:''}${grid(plain)}
    <div class="request-row">Can’t find your breed or mix? <a class="more" href="/#request">Request a breed ${icon('arrow')}</a></div>
  </section>`});
}

for(const f of fs.readdirSync(out))if(f.endsWith('.html'))fs.unlinkSync(path.join(out,f));
const write=(url,html)=>fs.writeFileSync(path.join(root,url+'.html'),html);
for(const kind of ['Dog','Cat'])write(groupURL(kind),groupPage(kind));
for(const p of pages)write(p.url,breedPage(p));
const urls=['/',groupURL('Dog'),groupURL('Cat'),...pages.map(p=>p.url)];
fs.writeFileSync(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`  <url><loc>${ORIGIN+u}</loc></url>`).join('\n')}\n</urlset>\n`);
if(require.main===module)console.log(`${pages.length} breed pages and ${urls.length} sitemap addresses written.`);
module.exports={pages};
