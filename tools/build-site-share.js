#!/usr/bin/env node
// Draws img/share.jpg, the picture people see when the home page is shared (1200 by 630).
// Needs Playwright:  node tools/build-site-share.js
'use strict';
const path=require('path'),fs=require('fs'),{chromium}=require('playwright');
const root=path.join(__dirname,'..'),data=(f,t)=>`data:${t};base64,${fs.readFileSync(path.join(root,f)).toString('base64')}`;
const pets=[['golden-0',196],['cat-tuxedo-0',166],['corgi-0',150],['frenchie-10',160],['schnauzer-5',166],['pug-0',140],['dachshund-0',206]];
(async()=>{
  const browser=await chromium.launch(),tab=await browser.newPage({viewport:{width:1200,height:630}});
  const face=(style,file)=>`@font-face{font-family:G;font-style:${style};font-weight:400 800;src:url(${data('assets/fonts/'+file,'font/woff2')})}`;
  await tab.setContent(`<style>${face('normal','eb-garamond-latin-wght-normal.woff2')}${face('italic','eb-garamond-latin-wght-italic.woff2')}
    body{margin:0;height:630px;background:#203d32;color:#fbf6e9;font-family:G;text-align:center}h1{font-size:112px;font-weight:500;letter-spacing:-.03em;line-height:1;margin:0;padding-top:92px}p{font-size:46px;font-style:italic;margin:20px 0 0;line-height:1.2}
    div{position:absolute;left:0;right:0;bottom:0;height:218px;padding:0 28px 34px;box-sizing:border-box;background:#f3ecdd;display:flex;align-items:flex-end;justify-content:space-between}</style>
    <h1>Coat &amp; Tail</h1><p>One wardrobe. Every breed.</p><div>${pets.map(([f,w])=>`<img src="${data(`img/coats/${f}.webp`,'image/webp')}" style="${f.startsWith('cat')||f.startsWith('frenchie')?`height:${w}px`:`width:${w}px`}">`).join('')}</div>`);
  await tab.evaluate(()=>document.fonts.ready);await tab.waitForTimeout(300);
  await tab.screenshot({path:path.join(root,'img/share.jpg'),type:'jpeg',quality:88});await browser.close();
})();
