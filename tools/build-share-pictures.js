#!/usr/bin/env node
// Draws the picture people see when a breed page is shared (1200 by 630).
// Needs Playwright. Run after build-breed-pages.js if the artwork changes:
//   node tools/build-share-pictures.js
'use strict';
const fs=require('fs'),path=require('path'),http=require('http');
const {chromium}=require('playwright');
const {pages}=require('./build-breed-pages.js');
const root=path.join(__dirname,'..'),out=path.join(root,'collections/share');
const types={'.css':'text/css','.webp':'image/webp','.woff2':'font/woff2'};
(async()=>{
  fs.mkdirSync(out,{recursive:true});
  const server=http.createServer((req,res)=>{
    const url=req.url.split('?')[0],file=path.join(root,path.normalize(url));
    if(url==='/blank'){res.setHeader('content-type','text/html');return res.end('<!doctype html><link rel="stylesheet" href="/style.css"><body>');}
    if(!fs.existsSync(file)){res.statusCode=404;return res.end();}
    res.setHeader('content-type',types[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
  }).listen(0);
  await new Promise(done=>server.once('listening',done));
  const browser=await chromium.launch(),tab=await browser.newPage({viewport:{width:1200,height:630}});
  await tab.goto(`http://localhost:${server.address().port}/blank`);
  await tab.addStyleTag({content:`body{display:grid;grid-template-columns:600px 600px;height:630px;background:#203d32;color:#fbf6e9;align-items:center}
    .art{height:630px;background:#f3ecdd;display:grid;place-items:center}.art img{width:480px;height:520px;object-fit:contain}
    .words{padding:0 52px}.words h1{font-size:76px;line-height:1}.words p{font:27px/1.35 var(--font);margin-top:26px}.words .wordmark{font-size:40px;margin-top:56px}`});
  for(const p of pages){
    await tab.evaluate(async p=>{
      document.body.innerHTML='<div class="art"><img></div><div class="words"><h1></h1><p>Hats, polos, hoodies and more. Coming soon.</p><div class="wordmark">Coat &amp; Tail</div></div>';
      const h=document.querySelector('h1');h.append(p.name+', ');const em=document.createElement('em');em.textContent='embroidered.';h.append(em);
      const img=document.querySelector('img');img.src=`/img/coats/${p.slug}-${p.lead}.webp`;await img.decode();await document.fonts.ready;
    },p);
    await tab.screenshot({path:path.join(out,p.url.split('/').pop()+'.jpg'),type:'jpeg',quality:82});
  }
  await browser.close();server.close();
  console.log(`${pages.length} share pictures written.`);
})();
