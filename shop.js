'use strict';

const breeds = dogs.map(([slug,name,aliases])=>({slug,name,aliases}));
for(const [slug,name,tones,pattern] of cats){
  coats[slug]=tones;
  breeds.push({slug,name,pattern,aliases:'cat kitten feline '+(pattern?'domestic shorthair mixed coat pattern ':'')+({'Tabby':'orange ginger tabbies','Black Cat':'void','Gray Cat':'grey','Tortoiseshell':'tortie','Piebald':'cow cat bicolor','Tuxedo':'black white','Maine Coon':'mainecoon','Sphynx':'hairless sphinx'}[name]||'')});
}

// place: [x, y, width] of the emblem, in percent of the product picture.
// dark: the same place on every color but the first, where those pictures are framed differently.
// raise: how far the emblem moves up to make room for a name.
// pair: how much each emblem shrinks when there are two. printed: this piece can't be embroidered.
const product = {
  cap: {title:'The Washed Cap', short:'washed cap', menu:'Washed cap', light:'Natural', shade:'#e7d9bf',
    copy:'A soft, unstructured crown and a curved brim.',
    places:{front:['Front',50,32,12],side:['Off center',63.5,33.5,9]}, worn:[44.45,17.6,14.4]},
  beanie: {title:'The Cuffed Beanie', short:'beanie', menu:'Beanie', light:'Oat', shade:'#ddcbaa',
    copy:'A ribbed knit with a folded cuff that frames the emblem.',
    places:{front:['Front',51,66,15]}, dark:{front:[49,65,17]}, raise:3},
  polo: {title:'The Piqué Polo', short:'piqué polo', menu:'Polo', light:'White', shade:'#f7f6f2',
    copy:'A classic collared polo with the emblem just over the heart.',
    places:{chest:['Left chest',62,30,6]}, worn:[63.6,47.9,10]},
  hoodie: {title:'The Hoodie', short:'hoodie', menu:'Hoodie', light:'Sand', shade:'#d9bd92',
    copy:'A warm pullover with a drawstring hood and a front pocket.',
    places:{chest:['Left chest',64,40,7.6],center:['Center chest',50,47.3,11]}},
  crew: {title:'The Crewneck', short:'crewneck', menu:'Crewneck', light:'Oat', shade:'#ddd3c4',
    copy:'A relaxed sweatshirt with a ribbed collar, cuffs and hem.',
    places:{chest:['Left chest',63,34,7.6],center:['Center chest',50,38,17]}},
  tee: {title:'The Everyday Tee', short:'tee', menu:'Tee', light:'Ivory', shade:'#efe4cd',
    copy:'A short-sleeved tee you’ll reach for first.',
    places:{chest:['Left chest',62.5,34,7.4],center:['Center chest',50,39,16]}},
  zip: {title:'The Quarter-Zip', short:'quarter-zip', menu:'Quarter-zip', light:'Oat', shade:'#ddd3c4',
    copy:'A stand collar, a short zip and one emblem beside it.',
    places:{chest:['Left chest',65,37,7.4]}},
  tote: {title:'The Canvas Tote', short:'canvas tote', menu:'Canvas tote', light:'Natural', shade:'#eadcc0',
    copy:'Long handles and a larger emblem in the middle of the canvas.',
    places:{front:['Front',50,63,24]}, pair:.75},
  socks: {title:'The Crew Socks', short:'crew socks', menu:'Crew socks', light:'Ivory', shade:'#efe4cd',
    copy:'Ribbed socks with two stripes and an emblem on each one.',
    places:{cuff:['Below the stripes',60.4,34,9]}},
  pants: {title:'The Pajama Pants', short:'pajama pants', menu:'Pajama pants', light:'Sage', shade:'#9aa583',
    copy:'A drawstring waist, a straight leg and an emblem on the hip.',
    places:{hip:['Hip',62,29,8]}},
  set: {title:'The Matching Set', short:'cap and bandana set', menu:'Matching set', light:'Natural', shade:'#e7d9bf',
    copy:'A washed cap for you and a bandana for your pet, with the same emblem.',
    places:{front:['Front',50,32,12]}},
  bandana: {title:'The Pet Bandana', short:'pet bandana', menu:'Pet bandana', light:'Oat', shade:'#ddd3c4',
    copy:'A matching piece for your pet. We’re still working out the sizes.',
    places:{front:['Front',48,47,18]}},
  mug: {title:'The Morning Mug', short:'mug', menu:'Mug', light:'Ivory', shade:'#efe8d8', printed:true,
    copy:'A ceramic mug printed with a picture of the stitched emblem.',
    places:{front:['Front',39.5,49,26]}, pair:.6},
  sticker: {title:'The Breed Sticker', short:'sticker', menu:'Sticker', light:'White', shade:'#fffdf8', printed:true,
    copy:'A die-cut sticker printed with a picture of the stitched emblem.',
    places:{front:['Front',50,49,64]}, pair:.6}
};
const range=Object.keys(product);
// Garment colors: img/studio/<piece>-<color>.webp. The first one is each piece's own light color.
const dyes={
  natural:['Natural','#e7d9bf'],
  white:['White','#f4f2ec'],
  ivory:['Ivory','#eee5d0'],
  stone:['Stone','#cfc0a8'],
  khaki:['Khaki','#b59a72'],
  camel:['Camel','#a88460'],
  brown:['Chocolate','#4f3527'],
  gray:['Gray','#b3b1ac'],
  charcoal:['Charcoal','#46464a'],
  black:['Black','#1d1d1f'],
  navy:['Navy','#28354b'],
  royal:['Royal blue','#2c4a8f'],
  denim:['Slate blue','#566a80'],
  sky:['Sky blue','#b4cadb'],
  seafoam:['Seafoam','#b5cfc4'],
  forest:['Forest','#294838'],
  olive:['Olive','#585636'],
  sage:['Sage','#97a187'],
  butter:['Butter','#f0d48e'],
  gold:['Mustard','#d29a2c'],
  rust:['Rust','#b4562a'],
  red:['Red','#a9242b'],
  wine:['Burgundy','#7d3543'],
  plum:['Plum','#5a3350'],
  rose:['Dusty rose','#c08a86'],
  pink:['Pink','#edc0c2'],
  lavender:['Lavender','#c3b5d3']
};
const NAME_MAX=12;

const $ = (s,ctx=document)=>ctx.querySelector(s);
const $$ = (s,ctx=document)=>Array.from(ctx.querySelectorAll(s));
const esc = s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const main = $('#main'), drawer = $('#drawer');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const breedBy = slug => breeds.find(b=>b.slug===slug) || breeds[0];
const pet = slug => slug.startsWith('cat-')?'Cat':'Dog';
const normalize = s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const colorName = (type,col)=>col==='natural'?product[type].light:dyes[col][0];
const colorHex = (type,col)=>col==='natural'?product[type].shade:type==='beanie'&&col==='gray'?'#a19f9b':dyes[col][1]; // the beanie's gray is the planned beanie's heather
// A piece whose own light color is already white, ivory or sage doesn't list it twice.
const colorsFor = type=>Object.keys(dyes).filter(c=>c==='natural'||dyes[c][0]!==product[type].light);
const isDark = (type,col)=>{
  if(col==='natural')return false;
  const [r,g,b]=dyes[col][1].match(/\w\w/g).map(v=>parseInt(v,16));
  return r*.3+g*.59+b*.11<125;
};
// Breeds that open on a coat other than the first one listed.
const lead = {frenchie:10,schnauzer:5};
const firstTone = slug=>lead[slug]||0;
const coatOrder = slug=>[firstTone(slug),...coats[slug].map((_,i)=>i).filter(i=>i!==firstTone(slug))];
const toneFor = (slug,value)=>/^\d\d?$/.test(value)&&value<coats[slug].length?+value:firstTone(slug);
// Hats have little room, so these breeds are shown there as a head. The white pug still has its earlier picture, whole dog only.
const headOn = (type,slug,tone)=>['cap','beanie'].includes(type)&&['frenchie','schnauzer','corgi','golden','lab','pug','dachshund','cat-tuxedo','rottweiler','yorkie','boxer','shihtzu','aussie','gsp','canecorso','mixed','pitbull','cattledog','maltese','greatdane','dalmatian','cocker','havanese','westie','springer','sheltie','bichon','jackrussell','berner','doberman','goldendoodle','gsd','cat-tabby','cat-mainecoon','poodle','chi','cat-black'].includes(slug)&&!['pug-4','gsd-6'].includes(slug+'-'+tone);
// Pictures never open on a garment color the coat would disappear into. Shoppers can still pick it.
const wear = (type,slug,tone,col)=>{
  const coat=`${slug}-${tone}`, dark=['poodle-1','poodle-6','poodle-8','chi-1','chi-5','chi-6','chi-8','cat-black-0','berner-0','doberman-0','doberman-1','doberman-2','goldendoodle-1','goldendoodle-4','gsd-5','cat-tabby-5','cat-mainecoon-5','cat-mainecoon-7','frenchie-4','frenchie-6','frenchie-10','schnauzer-3','schnauzer-4','lab-2','lab-6','pug-3','pug-5','dachshund-0','dachshund-6','dachshund-9','cat-tuxedo-0','cat-tuxedo-6','shihtzu-8','aussie-2','aussie-4','gsp-4','canecorso-1','canecorso-4','mixed-1','mixed-6','pitbull-1','pitbull-5','pitbull-8','greatdane-1','cocker-1','cocker-9','havanese-5','sheltie-2','sheltie-4','rottweiler-0','rottweiler-1','rottweiler-2'].includes(coat);
  // On hats only the head shows, and these coats have a dark head on a lighter body.
  const darkHead=headOn(type,slug,tone)&&(slug==='gsp'||['aussie-5','boxer-4','canecorso-0','canecorso-3','canecorso-5','canecorso-7','cocker-3','cocker-10','dachshund-1','frenchie-8','havanese-9','jackrussell-2','jackrussell-5','jackrussell-9','lab-1','mixed-2','pitbull-7','sheltie-1','springer-1','springer-2','springer-3'].includes(coat));
  const grayCoat=['poodle-8','chi-6','chi-8','doberman-2','lab-6','cat-tuxedo-6','cat-tabby-5','canecorso-0','canecorso-7'].includes(coat);
  if((dark||darkHead)&&['black','navy','charcoal','forest'].includes(col))return type!=='beanie'?'natural':grayCoat?'white':'gray'; // the planned beanie has no natural
  if(type==='beanie'&&grayCoat&&col==='gray')return 'white';
  if(['poodle-3','poodle-4','poodle-9','chi-2','chi-3','chi-7','goldendoodle-2','goldendoodle-7','gsd-6','cat-tabby-3','cat-mainecoon-4','cat-mainecoon-6','schnauzer-5','frenchie-3','frenchie-5','frenchie-7','frenchie-9','golden-1','lab-3','pug-4','dachshund-4','dachshund-8','boxer-5','shihtzu-9','pitbull-9','maltese-0','maltese-1','cocker-4','havanese-3','havanese-4','havanese-6','westie-0','bichon-0','bichon-1','mixed-3','jackrussell-7','jackrussell-8','jackrussell-9','dalmatian-2'].includes(coat)&&['white','ivory','gray','natural'].includes(col))return 'navy';
  return col;
};
// These coats differ only on the body, so their heads match on a hat.
const sameHead = (type,slug,tone)=>headOn(type,slug,tone)&&({yorkie:[[0,1]],jackrussell:[[0,7]]}[slug]||[]).some(g=>g.includes(+tone));
const artURL = (slug,tone,large)=>`img/coats/${large?'':'small/'}${slug}-${tone}.webp`;
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const link = (href,label,kind='more')=>`<a href="#${href}" class="${kind}">${label} ${icon('arrow')}</a>`;
const photo = (url,alt,cls='',lazy=true)=>`<img class="${cls}" src="${url}" alt="${alt}" ${lazy?'loading="lazy"':''}>`;
// Phones get smaller files from img/phone (made by tools/build-phone-pictures.py).
// Close-up faces: digital pictures, not photos. Breed, then what the picture shows.
const closeUps = {
  pug:['Pug','a fawn Pug in thread on burgundy cloth, with stitches following each wrinkle'],
  golden:['Golden Retriever','a Golden Retriever in thread on navy cloth, with light and dark gold stitches crossing'],
  frenchie:['French Bulldog','a tuxedo French Bulldog in thread on natural cloth, with gray stitches marking the folds'],
  corgi:['Pembroke Welsh Corgi','a red and white Corgi in thread on green cloth, with a white blaze between the eyes'],
  schnauzer:['Miniature Schnauzer','a white Miniature Schnauzer in thread on navy cloth, with long stitches in the brows and beard'],
  dachshund:['Dachshund','a black and tan Dachshund in thread on natural cloth, with a tan spot over each eye'],
  lab:['Labrador Retriever','a yellow Labrador Retriever in thread on green cloth, with short stitches along the ear'],
  'cat-tuxedo':['Tuxedo Cat','a black and white Tuxedo Cat in thread on green cloth, with green eyes']
};
const facePicture = slug=>sized(`img/phone/close/${slug}.webp`,`<img src="img/close/${slug}.webp" alt="Close-up digital picture of ${closeUps[slug][1]}" width="1240" height="1240" loading="lazy">`);
const faceNote = slug=>`This is a digital picture of ${closeUps[slug][1].split(' in thread')[0]}, not a photo. We haven’t stitched samples yet. The sewn version is small, so its stitches will be simpler than this. ${link('breed/'+slug,'See the '+closeUps[slug][0])}`;
const sized = (phone,img)=>`<picture><source media="(max-width:500px)" srcset="${phone}">${img}</picture>`;
const tile = (slug,lazy=true)=>photo(`img/tiles/${slug}.webp?v=20270102c`,'','',lazy);
const back = (href,label)=>`<a class="back" href="#${href}">${icon('arrow')} ${label}</a>`;
const title = (h,sub='')=>`<div class="title"><h1>${h}</h1>${sub?`<p>${sub}</p>`:''}</div>`;

// The email form appears once config.js has a form address. Adding ?preview=signup
// to the page address shows it in test mode, where nothing is sent.
const testing = !site.signup.action && new URLSearchParams(location.search).get('preview')==='signup';
const signupOn = Boolean(site.signup.action) || testing;
$$('[data-signup]').forEach(el=>el.hidden=!signupOn);

// ---------- A design and its link ----------
// #cap/lab/navy/2?place=side&flip=1&name=Biscuit&with=cat-tabby.0
const blank = {type:'cap',slug:'golden',col:'navy',tone:0,place:'',flip:false,name:'',second:'',tone2:0};
let design = {...blank}, view='front', lastSearch='';
const cleanName = s=>s.normalize('NFC').replace(/[^\p{L}\p{M}\p{N} .&'’-]/gu,'').replace(/\s+/g,' ').slice(0,NAME_MAX);
function readDesign(type,parts,query){
  const q=new URLSearchParams(query);
  const [slug,col,tone]=parts;
  const [second,tone2]=(q.get('with')||'').split('.');
  const known=breeds.some(b=>b.slug===second), pick=breedBy(slug).slug, coat=toneFor(pick,tone);
  return {type, slug:pick, col:colorsFor(type).includes(col)?col:Object.hasOwn(dyes,col)?'natural':wear(type,pick,coat,'navy'), tone:coat,
    place:Object.hasOwn(product[type].places,q.get('place'))?q.get('place'):Object.keys(product[type].places)[0],
    flip:q.get('flip')==='1', name:cleanName(q.get('name')||'').trim(), second:known?second:'', tone2:known?toneFor(second,tone2):0};
}
function designHash(d){
  const q=new URLSearchParams();
  if(d.place&&d.place!==Object.keys(product[d.type].places)[0])q.set('place',d.place);
  if(d.flip)q.set('flip','1');
  if(d.name.trim())q.set('name',d.name.trim());
  if(d.second)q.set('with',d.second+'.'+d.tone2);
  const extra=q.toString();
  return '#'+[d.type,d.slug,d.col,d.tone].join('/')+(extra?'?'+extra:'');
}
function describe(d){
  const one=(s,t)=>`${breedBy(s).name} (${coats[s][t].toLowerCase()})`;
  return `${colorName(d.type,d.col)} ${product[d.type].short} with ${one(d.slug,d.tone)}${d.second?' and '+one(d.second,d.tone2):''}${d.name.trim()?`, “${d.name.trim()}” ${product[d.type].printed?'printed':'stitched'} below`:''}`;
}

// Draws the emblem, second pet and name on the product picture.
function garment(d,mode='',inner=false,first=false){
  const p=product[d.type], label=inner?'':`role="img" aria-label="${esc(describe(d))}, digital mockup"`;
  if(d.type==='set')return `<div ${label} class="sample duo ${mode}">${garment({...d,type:'cap',place:''},mode,true,first)}${garment({...d,type:'bandana',place:''},mode,true,first)}</div>`;
  const dark=isDark(d.type,d.col), close=mode==='close', worn=mode==='worn', name=d.name.trim();
  const key=Object.hasOwn(p.places,d.place)?d.place:Object.keys(p.places)[0];
  let [x,y,w]=worn?p.worn:d.col!=='natural'&&p.dark?p.dark[key]:p.places[key].slice(1);
  if(name&&p.raise)y-=p.raise;
  // Socks carry one emblem each, so a second pet goes on the second sock.
  const socks=d.type==='socks', two=d.second&&!socks;
  const size=two?w*(p.pair||.92):w;
  const zoom=!close?1:socks?2.1:Math.max(1,Math.min(4.6,(two?46:58)/(two?size*2:size))*(inner?.8:1));
  const sew=(slug,tone)=>`<img src="${artURL(slug,headOn(d.type,slug,tone)?tone+'-head':tone,close||worn||size>16)}" alt="" ${!mode&&!first?'loading="lazy"':''}>`;
  const stitch=(pets,dx=0,dy=0)=>`<div class="stitching ${d.flip?'flip':''} ${(worn?d.type==='polo':dark)?'on-dark':''}" style="--dx:${dx};--dy:${dy}"><div class="pets">${pets}</div>${name?`<span class="pet-name">${esc(name)}</span>`:''}</div>`;
  const file=`${d.type}-${worn?'life':d.col}.webp?v=20270102c`, picture=photo(`img/studio/${file}`,'','fabric',!mode&&!first);
  const fabric=mode?picture:sized(`img/phone/${file}`,first?picture.replace('<img','<img fetchpriority="high"'):picture);
  const one=sew(d.slug,d.tone), other=d.second?sew(d.second,d.tone2):'';
  return `<div ${label} class="sample ${d.type} ${mode} ${p.printed?'printed':''}" style="--x:${x}%;--y:${y}%;--w:${size};--zoom:${zoom};--dye:${colorHex(d.type,d.col)}">
    ${d.type==='sticker'?'<div class="fabric"></div>':fabric}
    ${socks?stitch(one,-10,-1.5)+stitch(other||one,10,1.5):stitch(one+other)}
  </div>`;
}

// ---------- Shared pieces ----------
function menuOptions(selected){
  return ['Dog','Cat','Pattern'].map(group=>`<optgroup label="${group==='Pattern'?'Cat coat patterns':group+'s'}">${breeds.filter(b=>(b.pattern?'Pattern':pet(b.slug))===group).sort((a,b)=>a.name.localeCompare(b.name)).map(b=>`<option value="${b.slug}" ${b.slug===selected?'selected':''}>${b.name}</option>`).join('')}</optgroup>`).join('');
}
function breedTile(b){
  return `<a class="breed-tile" href="#breed/${b.slug}" aria-label="${b.name}">${tile(b.slug)}
    <span>${b.slug==='corgi'?'<span class="short">Corgi</span><span class="full">Pembroke Welsh Corgi</span>':b.name}</span></a>`;
}
function tonePicker(slug,tone,which){
  return `<div class="tones" role="group" aria-label="${breedBy(slug).name} coat">${coatOrder(slug).map(i=>`<button data-tone="${i}" data-which="${which}" aria-pressed="${tone===i}">${photo(artURL(slug,i),'')}<span>${coats[slug][i]}</span></button>`).join('')}</div>`;
}
function swatches(type,col,list=colorsFor(type)){
  return `<div class="swatches" role="group" aria-label="${product[type].title} color">${list.map(c=>`<button style="--dye:${colorHex(type,c)}" aria-pressed="${c===col}" data-color="${c}" title="${colorName(type,c)}" aria-label="${colorName(type,c)}"></button>`).join('')}</div>`;
}
// Cards show a few choices and count the rest. The chosen one is always among them.
const few=(list,chosen,count)=>list.slice(0,count).includes(chosen)?list.slice(0,count):[...list.slice(0,count-1),chosen];
const others=(total,shown,href,what)=>total>shown?`<a class="others" href="${href}" aria-label="See all ${total} ${what}">+${total-shown}</a>`:'';
function coatIcons(slug,tone,href){
  const list=few(coatOrder(slug),tone,3);
  return `<div class="coat-icons" role="group" aria-label="${breedBy(slug).name} coat">${list.map(i=>`<button data-coat="${i}" title="${coats[slug][i]}" aria-label="${coats[slug][i]}" aria-pressed="${tone===i}">${photo(artURL(slug,i),'')}</button>`).join('')}${others(coats[slug].length,list.length,href,'coats')}</div>`;
}
function card(type,slug,col,tone=firstTone(slug),first=false){
  col=wear(type,slug,tone,col);
  const d={...blank,type,slug,col,tone}, href=designHash(d);
  const list=few(['natural','navy','forest','wine'],col,4);
  return `<article class="product-card" data-type="${type}" data-slug="${slug}" data-selected="${tone}">
    <a href="${href}"><div class="still">${garment(d,'',false,first)}<small>Mockup</small></div><h3>${product[type].title}</h3></a>
    <p class="breed-caption">${breedBy(slug).name}, <span data-coat-label aria-live="polite">${coats[slug][tone].toLowerCase()}</span></p>
    <div class="card-foot">
      ${coatIcons(slug,tone,href)}
      <div class="card-colors">${swatches(type,col,list)}${others(colorsFor(type).length,list.length,href,'colors')}</div>
    </div>
  </article>`;
}
const drawnNames=new Set(breeds.map(b=>b.name));
const pending=["Bedlington Terrier","Brussels Griffon","Cockapoo","Greyhound","Italian Greyhound","Mudi","Nova Scotia Duck Tolling Retriever","Otterhound","Puli","Samoyed","Schipperke","Wirehaired Pointing Griffon"].filter(n=>!drawnNames.has(n));
const nickname={'Nova Scotia Duck Tolling Retriever':'toller'};

const EMAIL='hello@coatandtail.com';
const mail=(subject,text=EMAIL,attr='')=>`<a class="mail" ${attr} href="mailto:${EMAIL}?subject=${encodeURIComponent('Coat & Tail: '+subject)}">${text}</a>`;
// The breed and coat go in the subject, so nobody has to type them.
const askFor=(slug,tone)=>{const b=breedBy(slug);return `Want this breed first? ${mail(b.name+(coats[slug].length>1?', '+coats[slug][tone].toLowerCase():''),'Email us')} at ${EMAIL}.`;};
function signup(kind='notify',breed=''){
  const ask=kind==='request';
  if(!signupOn)return `<div class="signup-off"><p>${ask?`<strong>Email us the breed or mix you’d like.</strong> Write to ${mail(breed?'please add the '+breed:'a breed request')}. A photo helps if your pet is one of a kind.`:`<strong>We’re not taking orders yet.</strong> Missing your breed, or have a question? Write to ${mail('a breed request')}.`}</p></div>`;
  return `<form class="signup-form" data-kind="${kind}" novalidate>
    ${testing?'<p class="test-note">Test mode. Nothing you type is sent.</p>':''}
    <label for="signup-email">Email address</label>
    <input id="signup-email" name="email" type="email" autocomplete="email" required>
    <label for="signup-breed">${ask?'Breed or mix to add':'Your dog or cat’s breed <span>(optional)</span>'}</label>
    <input id="signup-breed" name="breed" maxlength="80" list="breed-names" value="${esc(breed)}" ${ask?'required':''}>
    <datalist id="breed-names">${breeds.map(b=>`<option value="${b.name}">`).join('')}</datalist>
    <button class="cta" type="submit">${ask?'Send my request':'Notify me'}</button>
    <p class="form-status" role="status"></p>
    <p class="fine">We’ll only write about Coat &amp; Tail. Unsubscribe any time. <a href="#privacy">Privacy</a></p>
  </form>`;
}

// ---------- Pages ----------
function home(){
  const row=(label,list)=>`<section class="breed-bar">
    <div class="bar-heading"><h3>${label}</h3><a href="/collections/${label.toLowerCase()}" class="more">View all ${icon('arrow')}</a></div>
    <div class="rail">
      <button aria-label="Previous ${label}" data-shift="-1">${icon('down')}</button>
      <div class="strip">${list.map(breedTile).join('')}</div>
      <button aria-label="Next ${label}" data-shift="1">${icon('down')}</button>
    </div>
  </section>`;
  const sample={...blank,type:'crew',slug:'corgi',col:'forest',place:'center',second:'cat-tuxedo',name:'Olive & Gus'};
  return `<section class="hero">
    ${sized('img/phone/hero.webp?v=20270102c',`<img src="img/hero.webp" alt="Concept picture: a golden retriever nose to nose with a woman in a natural cap with a golden retriever emblem" fetchpriority="high">`)}
    <div class="hero-copy">
      <h1>One wardrobe.<br><em>Every breed.</em></h1>
      <p>Your dog or cat, embroidered small on caps, beanies, polos, hoodies and more. Coming soon.</p>
      <div class="hero-actions">${link('breeds','Find your breed','cta light')}${signupOn?'<a class="hero-link" href="#notify">Notify me</a>':''}</div>
    </div>
  </section>
  <h2 class="pick-title">Find your <em>breed.</em></h2>
  ${row('Dogs',breeds.filter(b=>pet(b.slug)==='Dog'))}
  ${row('Cats',breeds.filter(b=>pet(b.slug)==='Cat'))}
  <section class="yours">
    <div class="yours-picture">${garment(sample,'close').replaceAll('<img ','<img loading="lazy" ')}</div>
    <div class="feature-copy">
      <h2>Make it <em>yours.</em></h2>
      <p>Match their coat. Put a second pet beside the first. Add a name. Try it on any of our ${range.length} pieces, in more than 25 colors.</p>
      <a class="cta light" href="${designHash(sample)}">Start with this one ${icon('arrow')}</a>
    </div>
  </section>
  <section class="yours stitches">
    <div class="feature-copy">
      <h2>Look <em>closer.</em></h2>
      <p>The stitches follow the coat. Dark tones go down first and lighter hairs cross over them, so the color shifts the way fur does. The eyes and nose are sewn last.</p>
      <div class="faces" role="group" aria-label="Choose a face to look at">${Object.entries(closeUps).map(([slug,[name]],i)=>`<button type="button" data-face="${slug}" aria-pressed="${!i}" aria-label="${name}" title="${name}"><img src="img/close/${slug}-small.webp" alt="" width="160" height="160" loading="lazy"></button>`).join('')}</div>
      <p class="fine" id="face-note" aria-live="polite">${faceNote(Object.keys(closeUps)[0])}</p>
    </div>
    <div class="yours-picture" id="face">${facePicture(Object.keys(closeUps)[0])}</div>
  </section>
  <section class="collection wrap">
    <div class="group-head"><h2>The <em>collection.</em></h2></div>
    <div class="product-grid">${card('cap','frenchie','natural')}${card('beanie','cat-tabby','navy')}${card('polo','corgi','forest')}${card('hoodie','schnauzer','navy')}${card('crew','cat-siamese','wine')}${card('tee','lab','sky')}</div>
    <div class="all-pieces"><a class="cta" href="#shop">See all ${range.length} pieces ${icon('arrow')}</a></div>
  </section>
  ${notifyBand()}
  <section class="questions wrap"><h2>Good to <em>know.</em></h2><div>${faqRows(faq.slice(0,4))}${link('faq','All questions')}</div></section>`;
}
function notifyBand(){
  return `<section class="notify"><div class="notify-copy"><h2>Be there on <em>day one.</em></h2><p>${signupOn?'We’ll email you when the shop opens.':'Pick your breed and your piece now. We’ll have more to share when the shop opens.'}</p></div>${signup()}</section>`;
}
function collection(slug='',tone=firstTone(slug)){
  const b=breeds.find(x=>x.slug===slug), mix=['frenchie','cat-mainecoon','corgi','schnauzer','cat-siamese','shiba','dachshund','golden','cat-bengal','basset','cat-tuxedo','beagle','husky','lab'], cols=['forest','wine','natural','navy','rose','sage','gray','natural','natural','khaki','natural','denim','natural','natural'];
  return `<section class="browse wrap">
    ${b?back('breeds','All breeds'):''}
    ${b?`<div class="group-head">${photo(artURL(b.slug,tone),"","",false)}<h1>${b.name}</h1>${b.pattern?'<p>Cat coat pattern</p>':''}</div>`:title('The <em>collection.</em>',`${range.length} pieces, more than 25 colors, any breed in the library.`)}
    <div class="switch-dog"><label for="wardrobe">${b?'Change breed':'See it with'}</label>
    <div class="select-wrap"><select id="wardrobe"><option value="">${b?'All breeds':'Choose your breed'}</option>${menuOptions(slug)}</select>${icon('down')}</div></div>
    ${b?`<div id="shared-tones">${tonePicker(b.slug,tone,'all')}</div>`:''}
    <div class="product-grid">${range.map((t,i)=>card(t,b?.slug||mix[i],cols[i],b?tone:undefined,i===0)).join('')}</div>
    ${b?`<p class="ask centered">${askFor(b.slug,tone)}</p>`:''}
    <div class="request-row">Can’t find your breed or mix? ${link('request','Request a breed')}</div>
  </section>`;
}
function browse(group='breeds'){
  return `<section class="browse wrap" data-group="${group}">
    ${title(group==='cats'?'The <em>cats.</em>':group==='dogs'?'The <em>dogs.</em>':'Find your <em>breed.</em>')}
    <nav class="catalog-tabs" aria-label="Species">${[['breeds','All'],['dogs','Dogs'],['cats','Cats']].map(([k,l])=>`<a href="#${k}" aria-current="${group===k?'page':'false'}">${l}</a>`).join('')}</nav>
    <label class="searchbox">${icon('magnify')}<input id="search" autocomplete="off" type="search" aria-label="Search breeds" placeholder="${group==='cats'?'Try Siamese, tabby or tortie':'Search by breed or nickname'}" maxlength="70"></label>
    <p id="results" class="centered" role="status"></p>
    <div id="patterns"></div><div class="library" id="illustrated"></div>
    <div id="future"></div>
    <div class="request-row">Can’t find your breed or mix? ${link('request','Request a breed')}</div>
  </section>`;
}
function filter(){
  lastSearch=$('#search').value.trim();
  const key=normalize(lastSearch), group=$('[data-group]').dataset.group;
  const hit=s=>!lastSearch||(key&&normalize(s).includes(key));
  const matches=breeds.filter(b=>(group==='breeds'||pet(b.slug).toLowerCase()+'s'===group)&&[b.name,b.aliases,pet(b.slug)+'s'].some(hit));
  const regular=matches.filter(b=>!b.pattern),patterns=matches.filter(b=>b.pattern);
  $('#illustrated').innerHTML=regular.map(breedTile).join('');
  $('#illustrated').hidden=!regular.length;
  $('#patterns').innerHTML=patterns.length?`<h2>Cat coat patterns</h2><div class="library">${patterns.map(breedTile).join('')}</div>${regular.length?'<h2>Breeds</h2>':''}`:'';
  const future=group==='cats'?[]:pending.filter(n=>hit(n+' '+(nickname[n]||'')));
  $('#future').innerHTML=future.length?`<h2>Still to come</h2><p>These breeds are on our list but don’t have an emblem yet.</p><div class="pending">${future.map(n=>link('request/'+encodeURIComponent(n),n)).join('')}</div>`:'';
  $('#results').textContent=matches.length+future.length?'':'We don’t have that one yet. You can request it below.';
}

const faq=[
  ['Can I order now?','Not yet. You can try any breed on any piece now, and copy a link to a design you like.'],
  ['What if my breed isn’t here?',`Tell us through a <a href="#request">breed request</a>. The most requested breeds come first, and each new emblem joins the library for everyone.`],
  ['Can I add my pet’s name or a second pet?',`Yes. Open any piece to add a name of up to ${NAME_MAX} characters, or put two pets side by side. Names and pairs may change once we’ve stitched samples.`],
  ['Will the finished piece look like the picture?','The pictures are digital mockups. Thread colors, size and fine details may change when we stitch real samples.'],
  ['Will every color be available?','We’re showing every color we’d like to offer. The final list for each piece depends on the fabrics we approve, so some colors may change or come later.'],
  ['What will it cost?','We’ll post prices when the shop opens, after we’ve approved samples.'],
  ['What sizes will you have?','The cap is planned as one adjustable size. We’ll post measurements for clothing, socks and the pet bandana before the shop opens.'],
  ['Is everything embroidered?','Everything made of fabric is planned with an embroidered emblem. The mug and the sticker are printed with a picture of it.'],
  ['How would shipping and returns work?','See <a href="#shipping">shipping and returns</a> for what’s planned.']
];
const faqRows=rows=>rows.map(([q,a])=>`<details name="answers"><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('');

function editorial(route,arg){
  if(route==='faq')return `<section class="reading">${title('Good to <em>know.</em>')}${faqRows(faq)}</section>`;
  if(route==='notify')return `<section class="reading">${title('Be there on <em>day one.</em>',signupOn?'We’ll email you when the shop opens.':'')}${signup()}</section>`;
  if(route==='shipping')return `<section class="reading">${title('Shipping &amp; <em>returns.</em>')}
    <p>We’re not taking orders yet. This is what we’re planning, and we’ll confirm it before the shop opens.</p>
    <h2>Shipping</h2><p>Free standard U.S. shipping on orders of $40 or more before tax. Each piece is made after you order it, so we estimate 7 to 16 business days to make and deliver.</p>
    <h2>Returns</h2><p>We’ll post the full return and exchange policy before we take a single order.</p></section>`;
  if(route==='privacy')return `<section class="reading">${title('Privacy')}
    <p>This site doesn’t use cookies, ads or visitor tracking. The designs you try stay in your browser and in the page address.</p>
    <p>The site is hosted on GitHub Pages, which may log visitors’ IP addresses for security.</p>
    ${signupOn?'<h2>If you join the email list</h2><p>We keep the email address and breed you give us with our email service, and use them only to write to you about Coat &amp; Tail. Every email has an unsubscribe link. We don’t sell or share your address.</p>':'<p>There’s no email list yet. We’ll update this page before we start one.</p>'}
    <h2>If you email us</h2><p>We use your message and address to answer you. We won’t add you to a mailing list or share your address.</p></section>`;
  if(route==='story')return `<section class="feature story">
    <div class="scene story-emblems" aria-hidden="true">${['corgi-0','cat-mainecoon-0','dachshund-0','basset-0','cat-siamese-0','frenchie-10','borzoi-0','cat-tuxedo-0','shiba-0'].map(s=>`<img src="img/coats/${s}.webp" alt="">`).join('')}</div>
    <div class="feature-copy">
      <h1>You’d know them <em>anywhere.</em></h1>
      <p>You know your pet from across the room. It’s the sweep of a tail, the angle of an ear, the way those long legs fold.</p>
      <p>Coat &amp; Tail began with a question: what if the little logo on your favorite sweatshirt were the animal you’d recognize anywhere?</p>
      <p>So we’re building a library of them, breed by breed and coat by coat. There are ${breeds.length} so far.</p>
      ${link('breeds','See the emblems')}
    </div>
  </section>`;
  return `<section class="reading request">${back('breeds','All breeds')}${title('Request a <em>breed.</em>')}
    <p>Tell us which breed or mix to add next. We start with the ones people ask for most, and every new emblem joins the library for everyone.</p>
    ${signup('request',arg||(lastSearch&&!breeds.some(b=>normalize(b.name)===normalize(lastSearch))?lastSearch:''))}
  </section>`;
}

// ---------- Design page ----------
function detail(){
  const d=design,p=product[d.type];
  const choice=(name,opts,current)=>`<div class="segmented" role="group" aria-label="${name}">${opts.map(([v,l])=>`<button data-set="${name}" data-value="${v}" aria-pressed="${String(current)===String(v)}">${l}</button>`).join('')}</div>`;
  return `<section class="detail wrap">
    <a class="back" id="back" href="#breed/${d.slug}">${icon('arrow')} <span>${breedBy(d.slug).name}</span></a>
    <div class="detail-grid">
      <div class="media">
        <div class="frame"></div>
        <div class="views" role="group" aria-label="Picture">${[['front','Front'],['close','Close-up'],...(p.worn?[['worn','Worn']]:[])].map(([v,l])=>`<button data-view="${v}" aria-pressed="${view===v}">${l}</button>`).join('')}</div>
        <p class="fine centered" id="image-note"></p>
      </div>
      <div class="choices">
        <h1>${p.title}</h1>
        <p>${p.copy}</p>
        <div class="pick"><label for="piece">Piece</label></div>
        <div class="select-wrap"><select id="piece">${range.map(t=>`<option value="${t}" ${t===d.type?'selected':''}>${product[t].menu}</option>`).join('')}</select>${icon('down')}</div>
        <div class="pick"><h2>Color</h2><span data-color-label>${colorName(d.type,d.col)}</span></div>
        ${swatches(d.type,d.col)}
        <div class="pick"><label for="emblem">Your pet</label>${link('request','Request a breed')}</div>
        <div class="select-wrap"><select id="emblem">${menuOptions(d.slug)}</select>${icon('down')}</div>
        <div id="tones">${tonePicker(d.slug,d.tone,'first')}</div>
        <div class="pick"><label for="second">Second pet</label></div>
        <div class="select-wrap"><select id="second"><option value="">None</option>${menuOptions(d.second)}</select>${icon('down')}</div>
        <div id="tones2">${d.second?tonePicker(d.second,d.tone2,'second'):''}</div>
        <div class="pick"><label for="pet-name">Name</label><span id="name-left"></span></div>
        <input class="text" id="pet-name" maxlength="${NAME_MAX}" autocomplete="off" spellcheck="false" placeholder="No name" value="${esc(d.name)}">
        <div class="${Object.keys(p.places).length>1?'pair-row':''}">
          ${Object.keys(p.places).length>1?`<div><div class="pick"><h2>Placement</h2></div>${choice('place',Object.entries(p.places).map(([k,v])=>[k,v[0]]),d.place)}</div>`:''}
          <div><div class="pick"><h2>Pose</h2></div>${choice('flip',[['false','As shown'],['true','Flipped']],d.flip)}</div>
        </div>
        <p id="summary" class="summary" aria-live="polite"></p>
        ${signupOn?`<a class="cta wide-cta" href="#notify">Notify me when it’s ready ${icon('arrow')}</a>`:''}
        <button class="${signupOn?'line copy':'cta wide-cta'}" id="copy">Copy a link to this design</button>
        <p class="fine" id="copy-status" role="status">${signupOn?'':'Not for sale yet. The link brings this design back.'}</p>
        <p class="ask" id="ask"></p>
      </div>
    </div>
  </section>`;
}
// Until the shopper picks a garment color, it follows the coat, so a dark dog never lands on a dark hat.
let startColor='navy', pickedColor=false;
const pressColor=(holder,col)=>$$('[data-color]',holder).forEach(el=>el.setAttribute('aria-pressed',el.dataset.color===col));
function fitColor(){
  if(pickedColor)return;
  design.col=wear(design.type,design.slug,design.tone,startColor);
  pressColor($('.choices'),design.col);
  $('[data-color-label]').textContent=colorName(design.type,design.col);
}
function showMedia(){
  const d=design,p=product[d.type];
  history.replaceState(null,'',location.search+designHash(d));
  $('.frame').innerHTML=garment(view==='worn'?{...d,col:d.type==='cap'?'natural':'navy'}:d,view==='front'?'front':view);
  $('#image-note').textContent=view==='worn'?`Concept picture on the ${d.type==='cap'?'natural cap':'navy polo'}.`:p.printed?`Digital mockup. The ${p.short} is printed, not stitched.`:view==='close'?'Digital close-up, not real stitching yet.':`Digital mockup. ${headOn(d.type,d.slug,d.tone)?'Hats show the head, so the face stays clear. '+(sameHead(d.type,d.slug,d.tone)?'Some coats share a head, because they differ only on the body. ':''):''}Colors and stitching may change.`;
  $('#summary').textContent=describe(d)+'.';
  $('#ask').innerHTML=askFor(d.slug,d.tone);
  $('#name-left').textContent=d.name?`${NAME_MAX-d.name.length} left`:'Optional';
  $$('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===view));
}
const press=(selector,btn)=>$$(selector).forEach(el=>el.setAttribute('aria-pressed',el===btn));

// ---------- Routing ----------
function render(){
  if(drawer.open)drawer.close();
  const [path,query='']=location.hash.slice(1).split('?');
  const [route,...parts]=path.split('/');
  const [slug,second]=parts;
  let page;
  if(route==='breeds'||route==='search')page=browse();
  else if(route==='cats'||route==='dogs')page=browse(route);
  else if(range.includes(route)){
    const last=design.col;
    design=readDesign(route,parts,query);
    pickedColor=pickedColor&&design.col===last;startColor=design.col;
    view='front';
    page=detail();
  }
  else if(route==='breed')page=collection(breedBy(slug).slug,toneFor(breedBy(slug).slug,second));
  // Links from the first version of the site: the lookbook and the catalog.
  else if(['shop','lookbook','catalog'].includes(route))page=collection();
  else if(['faq','shipping','story','request','privacy','notify'].includes(route)){
    let arg='';try{arg=decodeURIComponent(slug||'').slice(0,80);}catch{}
    page=editorial(route,arg);
  }
  else page=home();
  main.innerHTML=page;
  document.title=$('.hero')?'Coat & Tail | Embroidered dog and cat breed apparel':$('h1').textContent.replace(/\.$/,'')+' | Coat & Tail';
  if($('#search'))filter();
  if($('.frame'))showMedia();
  window.scrollTo(0,0);
  if(route==='search')$('#search').focus({preventScroll:true});
  else if(route&&route!=='home')main.focus({preventScroll:true});
}
function openMenu(){
  const items=[['shop','The collection'],['dogs','Dogs'],['cats','Cats'],['request','Request a breed'],['story','Our story'],['faq','Questions'],['shipping','Shipping &amp; returns']];
  if(signupOn)items.unshift(['notify','Notify me']);
  drawer.innerHTML=`<div class="tray-head"><h2 id="drawer-title">Coat &amp; Tail</h2><button aria-label="Close" class="icon-button" data-dismiss autofocus>${icon('close')}</button></div>
    <nav class="mobile-nav" aria-label="Menu">${items.map(([href,l])=>link(href,l,'nav-option')).join('')}</nav>`;
  if(!drawer.open)drawer.showModal();
}
function updateCard(holder){
  const type=holder.dataset.type,slug=holder.dataset.slug,tone=+holder.dataset.selected;
  const now=$('[data-color][aria-pressed=true]',holder).dataset.color;
  if(!holder.dataset.start)holder.dataset.start=now;
  const fit=holder.dataset.picked?now:wear(type,slug,tone,holder.dataset.start);
  if($(`[data-color="${fit}"]`,holder))pressColor(holder,fit);
  const d={...blank,type,slug,tone,col:$('[data-color][aria-pressed=true]',holder).dataset.color};
  if(!$(`[data-coat="${tone}"]`,holder))$('.coat-icons',holder).outerHTML=coatIcons(slug,tone,designHash(d));
  $$('a',holder).forEach(a=>a.href=designHash(d));
  $('.sample',holder).outerHTML=garment(d);
  $('[data-coat-label]',holder).textContent=coats[slug][tone].toLowerCase();
  $$('[data-coat]',holder).forEach(el=>el.setAttribute('aria-pressed',+el.dataset.coat===tone));
}
async function submitSignup(form){
  const status=$('.form-status',form),email=form.elements.email,breed=form.elements.breed,button=$('button',form);
  const say=(text,bad)=>{status.textContent=text;status.classList.toggle('bad',Boolean(bad));};
  for(const field of [email,breed])field.removeAttribute('aria-invalid');
  const wrong=[email,breed].find(f=>!f.checkValidity());
  if(wrong){
    wrong.setAttribute('aria-invalid','true');wrong.focus();
    say(wrong===email?'Enter an email address, like name@example.com.':'Tell us which breed or mix to add.',true);
    return;
  }
  if(testing){say('Test mode: this form works, but nothing was sent.');return;}
  const data=new FormData();
  data.set('fields[email]',email.value.trim());
  if(site.signup.breedField&&breed.value.trim())data.set(site.signup.breedField,breed.value.trim());
  data.set('ml-submit','1');data.set('anticsrf','true');
  button.disabled=true;say('Sending…');
  try{
    const reply=await fetch(site.signup.action,{method:'POST',body:data});
    const result=await reply.json();
    // Only say it worked when the email service says so.
    if(!reply.ok||result.success!==true)throw new Error('refused');
    form.innerHTML='<p class="form-done" tabindex="-1">You’re on the list. Watch for an email from us.</p>';
    $('.form-done',form).focus();
  }catch{
    say('That didn’t go through, so you’re not on the list yet. Please try again.',true);
    button.disabled=false;
  }
}

document.addEventListener('submit',event=>{
  if(event.target.matches('.signup-form')){event.preventDefault();submitSignup(event.target);}
});
document.addEventListener('input',event=>{
  if(event.target.matches('#search'))filter();
  if(event.target.matches('#pet-name')&&!event.isComposing){
    const clean=cleanName(event.target.value);
    if(clean!==event.target.value)event.target.value=clean;
    design.name=clean;
    showMedia();
  }
});
document.addEventListener('compositionend',event=>{
  if(event.target.matches('#pet-name'))event.target.dispatchEvent(new Event('input',{bubbles:true}));
});
document.addEventListener('keydown',event=>{
  if(event.target.matches('#search')&&event.key==='Enter'){
    const found=$$('.library a,#future a');
    if(found.length===1)found[0].click();
  }
});
document.addEventListener('change',event=>{
  const el=event.target;
  if(el.matches('#wardrobe'))location.hash=el.value?'breed/'+el.value:'shop';
  if(el.matches('#piece')){
    const second=['center','side'].includes(design.place), places=Object.keys(product[el.value].places);
    design={...design,type:el.value,place:second&&places[1]||places[0]};
    location.hash=designHash(design);
  }
  if(el.matches('#emblem')){
    design.slug=el.value;design.tone=firstTone(design.slug);
    $('#tones').innerHTML=tonePicker(design.slug,design.tone,'first');
    $('#back').href='#breed/'+design.slug;
    $('#back span').textContent=breedBy(design.slug).name;
    fitColor();
    showMedia();
  }
  if(el.matches('#second')){
    design.second=el.value;design.tone2=firstTone(design.second);
    $('#tones2').innerHTML=el.value?tonePicker(el.value,design.tone2,'second'):'';
    showMedia();
  }
});
document.addEventListener('click',event=>{
  const face=event.target.closest('[data-face]');
  if(face){
    document.querySelectorAll('[data-face]').forEach(b=>b.setAttribute('aria-pressed',b===face));
    $('#face').innerHTML=facePicture(face.dataset.face).replace(' loading="lazy"','');$('#face-note').innerHTML=faceNote(face.dataset.face);return;
  }
  if(event.target===drawer&&event.clientX>drawer.getBoundingClientRect().right){drawer.close();return;}
  const a=event.target.closest('a');
  if(a){
    if(drawer.open)drawer.close();
    if(a.hash==='#main'){event.preventDefault();main.focus();return;}
    if(a.hash&&a.hash===location.hash){event.preventDefault();render();}
    return;
  }
  const btn=event.target.closest('button');
  if(!btn||btn.disabled)return;
  const d=btn.dataset;
  if('open' in d)openMenu();
  else if('dismiss' in d)drawer.close();
  else if(d.color){
    const holder=btn.closest('.product-card,.choices');
    $$('[data-color]',holder).forEach(el=>el.setAttribute('aria-pressed',el===btn));
    if(holder.matches('.product-card')){holder.dataset.picked='1';updateCard(holder);}
    else{
      design.col=d.color;pickedColor=true;
      $('[data-color-label]').textContent=colorName(design.type,design.col);
      if(view==='worn')view='front';
      showMedia();
    }
  }
  else if(d.coat!==undefined){const holder=btn.closest('article');holder.dataset.selected=d.coat;updateCard(holder);}
  else if(d.tone!==undefined){
    press(`[data-which="${d.which}"]`,btn);
    if(d.which==='all'){
      $$('.product-card').forEach(el=>{el.dataset.selected=d.tone;updateCard(el);});
      $('.ask').innerHTML=askFor($('#wardrobe').value,+d.tone);
      $('.group-head>img').src=artURL($('#wardrobe').value,+d.tone);
      history.replaceState(null,'',`${location.search}#breed/${$('#wardrobe').value}/${d.tone}`);
    }else{
      design[d.which==='second'?'tone2':'tone']=+d.tone;
      fitColor();
      showMedia();
    }
  }
  else if(d.set){
    design[d.set]=d.set==='flip'?d.value==='true':d.value;
    press(`[data-set="${d.set}"]`,btn);
    showMedia();
  }
  else if(d.view){view=d.view;showMedia();}
  else if(btn.id==='copy'){
    const url=location.href,status=$('#copy-status');
    (navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(()=>{status.textContent='Link copied.';},()=>{status.textContent='Couldn’t copy. The page address is the link to this design.';});
  }
  else if(d.shift){
    const strip=$('.strip',btn.closest('.rail')),move=+d.shift,end=strip.scrollWidth-strip.clientWidth;
    const step=strip.firstElementChild.getBoundingClientRect().width;
    const next=move>0&&strip.scrollLeft>=end-1?0:move<0&&strip.scrollLeft<1?end:strip.scrollLeft+move*Math.max(1,Math.floor(strip.clientWidth/step))*step;
    strip.scrollTo({left:next,behavior:reduced.matches?'instant':'smooth'});
  }
});
window.addEventListener('hashchange',render);
render();
