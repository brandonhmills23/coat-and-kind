'use strict';

const breeds = [
  ['golden','Golden Retriever','goldie goldy golden retriever goldens'],
  ['frenchie','French Bulldog','frenchie frenchy bouledogue francais frenchies'],
  ['dachshund','Dachshund','doxie doxen sausage dog weiner wiener hotdog dashund miniature dachshund teckel doxies'],
  ['corgi','Pembroke Welsh Corgi','pembroke corgi corgis welsh corgi'],
  ['goldendoodle','Goldendoodle','golden doodle goldenpoo groodle goldendoodles'],
  ['basset','Basset Hound','bassett hound bassets'],
  ['shiba','Shiba Inu','shibe shibas shiba inu'],
  ['whippet','Whippet','whip whippets sighthound'],
  ['borzoi','Borzoi','russian wolfhound borzois borzoys sighthound'],
  ['xolo','Xoloitzcuintli','xolo mexican hairless xoloitzcuintle xolos']
  ,...additions
].map(([slug,name,aliases])=>({slug,name,aliases}));
for(const [slug,name,tones,pattern] of cats){
  coats[slug]=tones;
  breeds.push({slug,name,pattern,aliases:'cat kitten feline '+(pattern?'domestic shorthair mixed coat pattern ':'')+({'Tabby':'orange ginger tabbies','Tortoiseshell':'tortie','Piebald':'cow cat bicolor','Tuxedo':'black white','Maine Coon':'mainecoon','Sphynx':'hairless sphinx'}[name]||'')});
}
const pet=slug=>slug.startsWith('cat-')?'Cat':'Dog';
function menuOptions(selected){
  return ['Dog','Cat','Pattern'].map(group=>`<optgroup label="${group==='Pattern'?'Cat coat patterns':group+'s'}">${breeds.filter(b=>(b.pattern?'Pattern':pet(b.slug))===group).sort((a,b)=>a.name.localeCompare(b.name)).map(b=>`<option value="${b.slug}" ${b.slug===selected?'selected':''}>${b.name}</option>`).join('')}</optgroup>`).join('');
}
const product = {
  cap: {title:'The Washed Cap', price:44, light:'Natural', fit:'One size, adjustable', copy:'A relaxed crown and curved brim, with a tiny breed emblem centered above the bill.'},
  polo: {title:'The Piqué Polo', price:68, light:'White', fit:'S to 2XL', copy:'A classic collared polo with a single embroidered breed emblem just over the heart.'}
};
const extensions=[
 ['beanie','Cuffed Beanie',38,'Oat','A folded ribbed cuff frames the emblem. Try the forest version for a darker knit.','Forest'],
 ['socks','Crew Socks',24,'Ivory','A matching pair with forest stripes and a printed emblem below each cuff.'],
 ['crew','Crewneck',74,'Oat','A quiet chest emblem on a relaxed sweatshirt.','Navy'],
 ['zip','Quarter-Zip',118,'Oat','A stand collar and a single emblem beside the zip. An unbranded base is still under review.'],
 ['tee','Everyday Tee',38,'Ivory','A short-sleeved tee with a printed emblem over the heart.'],
 ['hoodie','Hoodie',88,'Sand','A warm pullover with the emblem tucked above the pouch pocket.'],
 ['tote','Canvas Tote',30,'Natural','Long handles and a larger drawing centered on the canvas.'],
 ['pants','Pajama Pants',68,'Sage','A drawstring waist and a single printed emblem on the upper leg.'],
 ['bandana','Pet Bandana',32,'Oat','A matching piece for your pet. On hold for sizing and safety review.'],
 ['set','Matching Set',72,'Natural','A washed cap for you and a matching bandana for your pet. Pending fit and safety review.'],
 ['mug','Morning Mug',24,'Ivory','A single breed drawing on a simple ceramic mug.'],
 ['sticker','Breed Sticker',9,'White','A white-bordered cutout of the original illustration. An add-on concept only.']
];
for(const [id,name,price,light,copy,dark] of extensions)product[id]={title:'The '+name,price,light,copy,dark,concept:true};
const range=Object.keys(product);
const sizes = ['S','M','L','XL','2XL'];
const $ = (s,ctx=document)=>ctx.querySelector(s);
const $$ = (s,ctx=document)=>Array.from(ctx.querySelectorAll(s));
const main = $('#main'), drawer = $('#drawer');
const breedBy = slug => breeds.find(b=>b.slug===slug) || breeds[0];
const dyes={natural:['Natural','#e7d9bf'],navy:['Navy','#28354b'],forest:['Forest','#294838'],sage:['Sage','#89947b'],wine:['Burgundy','#7d3543'],blue:['Coastal blue','#7e9bb4']};
const colorName=(type,col)=>col==='natural'?product[type].light:dyes[col][0];
const spots={cap:[50,32,12],polo:[61.5,29.5,3.7],beanie:[51,66,17],socks:[49,31,9],crew:[64,34,6.6],tee:[63,34,7],hoodie:[65,39,7],tote:[51,63,24],zip:[66,36,6.7],pants:[62,31,8],bandana:[47,48,18],mug:[44,48,25],sticker:[50,50,65]};
const artURL=(slug,tone)=>'img/coats/'+slug+'-'+tone+'.webp';
let activeCoat=0;
function displayItem(type,slug,col,tone=0,zoom=false,life=false){
  const alt=breedBy(slug).name+', '+coats[slug][tone]+' · '+colorName(type,col)+' '+product[type].title.slice(4)+' mockup';
  if(type==='set')return `<div class="duo">${displayItem('cap',slug,col,tone)}${displayItem('bandana',slug,col,tone)}</div>`;
  let [x,y,w]=life?(type==='cap'?[44.45,17.6,14.4]:[63.6,47.9,8]):spots[type];
  if(type==='beanie'&&col!=='natural'){x=49;y=65;}
  const dark=['forest','navy','wine'].includes(col);
  const emblem=(cx,cy)=>`<img class="sewn" style="left:${cx}%;top:${cy}%;width:${w}%;height:${life?w*.663:w}%" src="${artURL(slug,tone)}" alt="">`;
  return `<div role="img" aria-label="${alt}" class="sample ${type} ${dark?'edged':''} ${zoom?'zoom':''} ${life?'worn':''}" style="--dye:${type==='sticker'&&col==='natural'?'#fff':dyes[col][1]}">
    ${type==='sticker'?'':photo('img/studio/'+type+'-'+(life?'life':col)+'.webp','','fabric')}
    ${type==='sticker'?`<span class="cutline" style="mask-image:url(img/coats/${slug}-cut.png)"></span>`:''}${emblem(x,y)}${type==='socks'?emblem(69,34):''}</div>`;
}
function picker(slug,tone){
  return `<div class="tones" role="group" aria-label="${pet(slug)} color">${coats[slug].map((label,i)=>`<button data-tone="${i}" aria-pressed="${tone===i}">${photo(artURL(slug,i),'')}<span>${label}</span></button>`).join('')}</div>`;
}
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const link = (href,label,kind='more')=>`<a href="#${href}" class="${kind}">${label} ${icon('arrow')}</a>`;
const photo = (url,alt,cls='',lazy=true)=>`<img class="${cls}" src="${url}" alt="${alt}" ${lazy?'loading="lazy"':''}>`;
const back = (href,title)=>`<a class="back" href="#${href}">${icon('arrow')} ${title}</a>`;
const title = (label,h)=>`<div class="title"><div class="label">${label}</div><h1>${h}</h1></div>`;
const normalize = s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let bag=[], chosen='golden', currentType='cap', activeColor='natural', activeSize='', view=0, lastSearch='';

function breedTile(b) {
  return `<a class="breed-tile" href="#breed/${b.slug}" aria-label="${b.name}">
    ${photo('img/'+b.slug+'.png','',b.slug,false)}
    <span>${b.slug==='corgi'?'<span class="short">Corgi</span><span class="full">Pembroke Welsh Corgi</span>':b.name}</span>
  </a>`;
}

function card(type,slug,col='natural',tone=0){
  const p=product[type], b=breedBy(slug);
  return `<article class="product-card" data-type="${type}" data-slug="${slug}" data-selected="${tone}">
    <a href="#${type}/${slug}/${col}/${tone}">
      <div class="still">${displayItem(type,slug,col,tone)}<small>${p.concept?'Concept':'Pilot'} mockup</small></div>
      <div class="name-price"><h3>${p.title}</h3><span>$${p.price}</span></div>
    </a>
    <div class="card-foot">
      <p class="breed-caption">${b.name}</p>
      <div class="variant-row">
        <div>${pet(slug)} color<span data-coat-label aria-live="polite">${coats[slug][tone]}</span></div>
        <div class="coat-icons" role="group" aria-label="${b.name} coat color">${coats[slug].map((name,i)=>`<button data-coat="${i}" title="${name}" aria-label="${name}" aria-pressed="${tone===i}">${photo(artURL(slug,i),'')}</button>`).join('')}</div>
      </div>
      <div class="variant-row">
        <div>${type==='sticker'?'Border':'Product'} color<span data-color-label aria-live="polite">${colorName(type,col)}</span></div>
        ${swatches(type,col)}
      </div>
    </div>
  </article>`;
}

function swatches(type,col){
  return `<div class="swatches" role="group" aria-label="${product[type].title} color">${Object.keys(dyes).map(c=>`<button style="--dye:${c==='natural'&&['polo','sticker'].includes(type)?'#fff':dyes[c][1]}" aria-pressed="${c===col}" data-color="${c}" title="${colorName(type,c)}" aria-label="${colorName(type,c)}"></button>`).join('')}</div>`;
}

function studio(){
  return `<section class="pitch">
    <div class="pitch-top"><strong class="wordmark">Coat & Kind</strong><span class="label">Concept preview · Working name · All images are mockups</span></div>
    <div class="pitch-intro">
      <div><h1>One wardrobe.<br><em>Every breed.</em></h1>
      <p>What if the little emblem on your favorite cap looked like your cat or dog?</p>
      <p>Choose a silhouette, match the coat, then carry that emblem across a wardrobe of everyday pieces.</p></div>
      <div class="pair">${displayItem('beanie','cat-mainecoon','forest',2)}${displayItem('cap','golden','natural',0)}</div>
    </div>
    <div class="pitch-stats">${[['30','Dog breeds & mixes'],['45','Cat breed studies'],['5','Cat coat patterns'],['14','Product concepts']].map(([n,t])=>`<div><strong>${n}</strong>${t}</div>`).join('')}</div>
    <div class="pitch-demo"><div><h2>One drawing,<br><em>three coats.</em></h2><p>Start with a Maine Coon. Change the coat without changing the beanie, or pick a new knit color independently.</p>${link('lookbook/cat-mainecoon','Try the full wardrobe')}</div>
    <div class="pitch-cats">${coats['cat-mainecoon'].map((n,i)=>`<a href="#beanie/cat-mainecoon/forest/${i}">${photo(artURL('cat-mainecoon',i),n+' Maine Coon')}<span>${n}</span></a>`).join('')}</div></div>
    <div class="pitch-end"><div><h3>The launch plan</h3><p>Start online with made-to-order caps and polos, without stocking inventory. Add illustrations before expanding the product line.</p></div>
    <div><h3>What still needs proof</h3><p>Test recognition at actual stitch size, wash durability and willingness to pay. Measure what it costs to win an order before scaling.</p></div></div>
    <div class="pitch-bottom">Prelaunch · No orders or physical samples represented. Counts describe the design library, not sales or available inventory.</div>
  </section>
  <section class="collection wrap"><div class="group-head"><div class="label">Interactive product demo</div><h2>Make it <em>theirs.</em></h2><p>Choose a miniature pet, then a product color.</p></div>
  <div class="product-grid full-range editorial-grid">${card('beanie','cat-mainecoon','forest',2)}${card('cap','lab','wine',1)}${card('polo','cat-tuxedo')}${card('socks','corgi')}</div>
  <nav class="catalog-tabs">${link('cats','Explore cats')}${link('dogs','Explore dogs')}${link('lookbook','Open lookbook')}</nav></section>`;
}
function home(){
  return `<section class="hero">
    <img src="img/hero.webp" alt="A dog and companion in the Coat & Kind collection preview" fetchpriority="high">
    <div class="hero-copy">
      <h1>One wardrobe.<br><em>Every breed.</em></h1>
      <p>Choose your breed, match their coat,<br>then pick your color.</p>
      ${link('lookbook','Explore the lookbook','cta light')}
    </div>
  </section>
  <section class="breed-bar">
    <div class="bar-heading"><h2>Shop by breed</h2>${link('breeds','View all breeds')}</div>
    <div class="rail">
      <button aria-label="Previous breeds" data-shift="-1">${icon('down')}</button>
      <div class="strip">${['golden','cat-mainecoon','corgi','cat-siamese','dachshund','cat-tuxedo','lab','cat-bengal','shiba','cat-ragdoll'].map(s=>breedTile(breedBy(s))).join('')}</div>
      <button aria-label="Next breeds" data-shift="1">${icon('down')}</button>
    </div>
  </section>
  <section class="collection wrap">
    <div class="group-head"><div class="label">The collection</div><h2>Everyday <em>favorites.</em></h2></div>
    <div class="product-grid full-range">${card('cap','golden','navy')}${card('polo','cat-tuxedo')}${card('beanie','cat-mainecoon','forest')}${card('socks','dachshund')}</div>
    <p class="centered">${link('catalog','Explore the full collection')}</p>
  </section>
  <section class="feature">
    <div class="scene">${photo('img/cap-life.webp','A Golden Retriever cap worn outdoors, concept image')}</div>
    <div class="feature-copy">
        <div class="label">The breed library</div>
      <h2>Missing <em>yours?</em></h2>
      <p>A long nose. A folded ear. That unmistakable curl. Tell us which breed or mix you’d like us to draw next.</p>
      ${link('request','Request a breed')}
    </div>
  </section>
  <section class="questions wrap"><h2>Before you <em>choose.</em></h2><div>${faqRows(faq.slice(0,3))}${link('faq','All questions')}</div></section>`;
}

const pending=["Australian Cattle Dog","Australian Shepherd","Basenji","Beagle","Bedlington Terrier","Bernedoodle","Bernese Mountain Dog","Border Collie","Boston Terrier","Boxer","Brussels Griffon","Cane Corso","Cavalier King Charles Spaniel","Cavapoo","Chihuahua","Cockapoo","Doberman","English Bulldog","German Shepherd","German Shorthaired Pointer","Greyhound","Italian Greyhound","Labradoodle","Labrador Retriever","Miniature Schnauzer","Mudi","Nova Scotia Duck Tolling Retriever","Otterhound","Pomeranian","Poodle","Pug","Puli","Rottweiler","Samoyed","Schipperke","Shih Tzu","Siberian Husky","Vizsla","Wirehaired Pointing Griffon","Yorkshire Terrier"].filter(n=>!breeds.some(b=>b.name===n));
const nickname={'Yorkshire Terrier':'yorkie','Australian Shepherd':'aussie','German Shepherd':'gsd','Australian Cattle Dog':'blue heeler red heeler','German Shorthaired Pointer':'gsp','Nova Scotia Duck Tolling Retriever':'toller','Bernese Mountain Dog':'berner','Labrador Retriever':'lab','Cavalier King Charles Spaniel':'cavaliers cavies'};
function lookbook(slug,tone){
  const selected=breeds.find(b=>b.slug===slug);
  const mix=['golden','cat-siamese','cat-mainecoon','dachshund','cat-ragdoll','shiba','cat-tuxedo','frenchie','cat-bengal','goldendoodle','whippet','golden','cat-tabby','cat-calico'];
  return `<section class="browse wrap">
    ${title('The lookbook','One wardrobe. <em>Every breed.</em>')}
    <div class="switch-dog"><label for="wardrobe">See all 14 pieces with</label>
    <select id="wardrobe"><option value="">Mixed selection</option>${menuOptions(slug)}</select></div>
    ${selected?picker(slug,tone):''}
    ${selected?'<p class="fine centered">Choose a coat above for all 14 pieces, or change one below.</p>':''}
    <p class="fine centered">Tap an illustration to change the coat. Tap a swatch to change the product.</p>
    <div class="product-grid full-range editorial-grid">${range.map((type,i)=>card(type,selected?.slug||mix[i],type==='beanie'?'forest':type==='cap'?'navy':'natural',selected?tone:0)).join('')}</div>
    <div class="request-row">${link('breeds','Find another breed or mix')}</div>
  </section>`;
}
function catalog(kind='all'){
  if(!range.includes(kind))kind='all';
  return `<section class="browse wrap">
    ${title('The collection',kind==='all'?'All <em>styles.</em>':product[kind].title)}
    <nav class="catalog-tabs" aria-label="Collection filters">${[['all','Shop all'],...range.map(id=>[id,product[id].title.slice(4)])].map(([id,label])=>`<a href="#catalog/${id}" aria-current="${id===kind?'page':'false'}">${label}</a>`).join('')}</nav>
    <label class="searchbox">${icon('magnify')}<input type="search" id="garmentSearch" maxlength="70" placeholder="Filter by breed or nickname" aria-label="Filter by breed"></label>
    <p class="fine centered" id="stockCount" role="status"></p>
    <div class="product-grid full-range" id="range-grid" data-kind="${kind}"></div>
    <p class="centered"><button id="more-items" class="cta">Show more styles</button></p>
    <div class="request-row">Missing a breed or mix? ${link('request','Request a breed')}</div>
  </section>`;
}
function searchCollection(append=false){
  lastSearch=$('#garmentSearch').value.trim();
  const term=normalize(lastSearch);
  const grid=$('#range-grid'),kind=grid.dataset.kind;
  if(!append)grid.innerHTML='';
  const types=kind==='all'?range:[kind];
  const list=breeds.filter(b=>[b.name,b.aliases,pet(b.slug)+'s'].some(s=>normalize(s).includes(term))).sort((a,b)=>a.name.localeCompare(b.name));
  const count=list.length*types.length;
  let html='';
  const end=Math.min(grid.children.length+28,count);
  for(let i=grid.children.length;i<end;i++){
    const t=types[i%types.length],b=list[(Math.floor(i/types.length)+i%types.length)%list.length];
    html+=card(t,b.slug,['polo','beanie'].includes(t)?'navy':'natural');
  }
  grid.insertAdjacentHTML('beforeend',html);
  $('#more-items').hidden=end>=count;
  $('#stockCount').textContent=count?count+' '+(count===1?'mockup':'mockups')+' · Proposed prices, including U.S. delivery before tax':'No designs yet. Request your pet below.';
}
function browse(group='breeds'){
  return `<section class="browse wrap" data-group="${group}">
    ${title('The breed library',group==='cats'?'The <em>cats.</em>':group==='dogs'?'The <em>dogs.</em>':'Find your <em>breed.</em>')}
    <nav class="catalog-tabs" aria-label="Species">${[['breeds','All pets'],['dogs','Dogs'],['cats','Cats']].map(([k,l])=>`<a href="#${k}" aria-current="${group===k?'page':'false'}">${l}</a>`).join('')}</nav>
    <label class="searchbox">${icon('magnify')}<input id="search" autocomplete="off" type="search" aria-label="Search breeds" placeholder="${group==='cats'?'Try Siamese, tabby or tortie':'Search by breed or nickname'}" maxlength="70"></label>
    <p id="results" class="fine centered" role="status"></p>
    <div id="patterns"></div><div class="library" id="illustrated"></div>
    <div id="future"></div>
    <div class="request-row">Can’t find your breed or mix? ${link('request','Request a breed')}</div>
  </section>`;
}
function filter(){
  lastSearch=$('#search').value.trim();
  const key=normalize(lastSearch);
  const group=$('[data-group]').dataset.group;
  const matches=breeds.filter(b=>(group==='breeds'||pet(b.slug).toLowerCase()+'s'===group)&&(!lastSearch || (key && [b.name,b.aliases,pet(b.slug)+'s'].some(s=>normalize(s).includes(key)))));
  const regular=matches.filter(b=>!b.pattern),patterns=matches.filter(b=>b.pattern);
  $('#illustrated').innerHTML=regular.map(breedTile).join('');
  $('#patterns').innerHTML=patterns.length?`<h2>Cat coat patterns</h2><div class="library">${patterns.map(breedTile).join('')}</div>${regular.length?'<h2>Breed illustrations</h2>':''}`:'';
  const future=group==='cats'?[]:pending.filter(n=>!lastSearch||(key&&normalize(n+' '+(nickname[n]||'')).includes(key)));
  $('#illustrated').hidden=!regular.length;
  $('#future').innerHTML=future.length?`<h2>Request only</h2><p>These emblems haven’t been drawn yet. Requests are closed during the preview.</p><div class="pending">${future.map(n=>link('request/'+pending.indexOf(n),n)).join('')}</div>`:'';
  $('#results').textContent=matches.length+future.length?matches.length+' illustrated'+(future.length?' · '+future.length+' request only':''):'No match yet. You can preview a request for any breed or mix.';
}

function breedPage(b){
  return `<section class="breed-page wrap">
    ${back('breeds','All breeds')}
    <div class="group-head">${photo('img/'+b.slug+'.png','',b.slug,false)}<h1>${b.name}</h1>
    <p>${b.pattern?'Cat coat pattern · ':''}Choose a style to see your emblem up close.</p>${link('lookbook/'+b.slug,'Match one coat across all 14 pieces')}</div>
    <div class="product-grid full-range">${range.map(t=>card(t,b.slug,t==='polo'?'navy':'natural')).join('')}</div>
  </section>`;
}
const faq=[
  ['Can I order now?', 'Not yet. Caps and polos are the pilot. Other designs are concepts only. Prices are proposals. All images are mockups and the bag is for preview only.'],
  ['Can I request a mix or an uncommon breed?', 'Yes, that’s the idea behind the <a href="#request">breed request</a>. A new emblem would add $99 to the item price. It would join the shared collection rather than be a one-off portrait. Requests are closed during this preview.'],
  ['When would my order arrive?', 'The estimate for existing designs is 7–16 business days in the U.S., including production and delivery. New artwork would take extra time. This is a planning estimate, not a guaranteed arrival date.'],
  ['Will the finished stitches match the preview?', 'These are digital illustrations and garment mockups. Thread colors, scale, placement and fine details may change when we test physical samples.'],
  ['How do I choose a size?', 'The cap has one adjustable size. The polo preview runs from S to 2XL. We’ll confirm measurements and fit before taking orders.'],
  ['How would returns work?', 'Return windows, exchanges and terms for new artwork are not final. We’ll post the policy before checkout opens. See <a href="#shipping">shipping and returns</a>.']
];
const faqRows=rows => rows.map(([q,a])=>`<details name="answers"><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('');

function editorial(route){
  if(route==='faq')return `<section class="reading">${title('Help','Frequently asked <em>questions.</em>')}${faqRows(faq)}</section>`;
  if(route==='shipping')return `<section class="reading">${title('Help','Shipping &amp; <em>returns.</em>')}
    <h2>U.S. delivery</h2><p>The preview prices of $44 for a cap and $68 for a polo include standard U.S. delivery, before applicable tax.</p>
    <p>Allow an estimated 7–16 business days for production and delivery of existing designs. New artwork would require additional time, to be confirmed before ordering.</p>
    <h2>Returns &amp; exchanges</h2><p>We haven’t finalized the return window or exchange terms for garments and commissioned artwork. The full policy will be available before we accept orders.</p>
    ${link('faq','More questions')}</section>`;
  if(route==='story')return `<section class="feature story">
    <div class="scene">${photo('img/polo-life.webp','Golden Retriever polo concept in a casual setting','',false)}</div>
    <div class="feature-copy"><div class="label">Our story</div>
      <h1>A familiar <em>silhouette.</em></h1>
      <p>You know your pet from across the room. It’s the sweep of a tail, the angle of an ear, the way those long legs fold.</p>
      <p>Coat & Kind began with a question: what if the little logo on a favorite shirt were the pet you’d recognize anywhere?</p>
      <p>We started with a washed cap and a piqué polo. Now you can choose the coat that looks most like your pet and see it across the wardrobe. All designs are still mockups.</p>
      ${link('breeds','Explore the drawings')}
    </div>
  </section>`;
  return `<section class="reading request">${back('breeds','All breeds')}${title('The breed library','Request a <em>breed.</em>')}
    <p>Missing your breed or mix? A new drawing would become part of our shared collection. It’s a breed emblem, not a portrait of one pet.</p>
    <div class="request-price"><div>New artwork <strong>+$99</strong></div><div>With a washed cap <span>$143</span></div><div>With a piqué polo <span>$167</span></div></div>
    <p class="fine">One item with new art, including U.S. delivery before tax. Design time would be confirmed separately.</p>
    <fieldset disabled><label>Breed or mix<input id="request-name" placeholder="Breed name"></label><label>Email address<input type="email" placeholder="Your email"></label><button class="cta">Requests closed for preview</button></fieldset>
    <p class="fine">No requests are being sent. We don’t collect your information.</p>
  </section>`;
}

function detail(type){
  const p=product[type],b=breedBy(chosen);
  return `<section class="detail wrap">
    ${back('breed/'+chosen,b.name+' collection')}
    <div class="detail-grid">
      <div class="media">
        <div class="frame ${type}"></div>
        <div class="views" role="group" aria-label="Image view">${(p.concept?['Front','Emblem']:['Front','Close-up','On model']).map((name,i)=>`<button data-view="${i}" aria-pressed="${view===i}">${name}</button>`).join('')}</div>
        <p class="fine centered" id="image-note"></p>
      </div>
      <div class="choices">
        <div class="label">${p.concept?'Design concept · Proposed price':'Pilot · Proposed price'}</div>
        <div class="name-price"><h1>${p.title}</h1><span>$${p.price}</span></div>
        <p>${p.copy}</p>
        <div class="pick"><label for="emblem">Breed</label>${link('request','Request a breed')}</div>
        <div class="select-wrap"><select id="emblem">${menuOptions(chosen)}</select>${icon('down')}</div>
        <div id="mini"></div>
        <div class="pick" id="pet-label">${pet(chosen)} color</div><span id="tone-name"></span>
        <div id="dog-options">${picker(chosen,activeCoat)}</div>
        <small>Illustrative colors only. Fabric and thread shades may vary.</small>
        <div class="pick">${type==='sticker'?'Border':'Product'} color: <span data-color-label>${colorName(type,activeColor)}</span></div>
        ${swatches(type,activeColor)}
        ${p.concept?'':'<div class="pick">Size'+(type==='cap'?': <span>'+p.fit+'</span>':'')+'</div>'}
        ${type==='polo'?`<div class="sizes" role="group" aria-label="Polo size">${sizes.map(s=>`<button data-size="${s}" aria-pressed="${activeSize===s}">${s}</button>`).join('')}</div><div role="alert" id="size-error"></div>`:''}
        <button class="cta add" data-add>Add to preview bag ${icon('arrow')}</button>
        ${p.concept?`<p class="fine">Mockup only. Specifications and delivery are unconfirmed. No orders or payments.</p>${link('catalog/'+type,'View all breeds for this style')}`:`
        <p class="fine">U.S. delivery included · Est. 7–16 business days<br>Before tax. No checkout or payments.</p>
        ${faqRows([['Size & fit',type==='polo'?faq[4][1]:'One adjustable size. Final measurements will follow sample testing.'],['Shipping & returns','Standard U.S. delivery is included. Return terms are pending. <a href="#shipping">View details</a>.']])}
        `}
      </div>
    </div>
  </section>`;
}

function showMedia(){
  history.replaceState(null,'','#'+[currentType,chosen,activeColor,activeCoat].join('/'));
  $('#mini').innerHTML=displayItem(currentType,chosen,activeColor,activeCoat);
  $('#tone-name').textContent=coats[chosen][activeCoat]+' on '+colorName(currentType,activeColor).toLowerCase();
  const b=breedBy(chosen), p=product[currentType], life=view===2;
  const onModel=currentType==='cap'?'Natural cap':'Navy polo';
  const label=life?onModel+' with '+b.name+' emblem on a model':(view===1?'Close-up of ':'')+colorName(currentType,activeColor)+' '+p.title.slice(4)+' with '+b.name+' emblem';
  $('.frame').innerHTML=displayItem(currentType,chosen,life?(currentType==='cap'?'natural':'navy'):activeColor,activeCoat,view===1,life);
  if(view===1&&p.concept)$('.frame').innerHTML=photo(artURL(chosen,activeCoat),b.name+' illustration','artwork',false);
  $('#image-note').textContent=life?onModel+' shown on model. Styling mockup only.':view===1?'Enlarged digital mockup, not a finished stitch sample.':'Digital mockup. Color and embroidery may vary.';
  if(p.concept)$('#image-note').textContent=view?'Original emblem artwork · Mockup only':'Digital mockup · Final placement may change';
  $$('[data-view]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.view===view));
}

function updateCount(){
  const count=bag.reduce((n,i)=>n+i.qty,0);
  $('#count').textContent=count;
  $('#count').dataset.empty=String(!count);
  $('[data-open="bag"]').setAttribute('aria-label',`Open shopping bag, ${count} items`);
}
function add(){
  if(!activeSize){
    $('#size-error').textContent='Choose a polo size first.';
    $('[data-size]').focus();
    return;
  }
  const existing=bag.find(i=>i.type===currentType && i.slug===chosen && i.tone===activeCoat && i.color===activeColor && i.size===activeSize);
  if(existing) existing.qty++;
  else bag.push({type:currentType,slug:chosen,tone:activeCoat,color:activeColor,size:activeSize,qty:1});
  updateCount();
  openDrawer('bag');
}
function bagBody(){
  if(!bag.length)return `<div class="empty"><p>Your bag is empty.</p>${link('breeds','Find your breed','cta')}</div>`;
  return `<div class="bag-items">${bag.map(({slug,type,color,size,qty,tone},i)=>`
    <div class="bag-row">
      <a href="#${type}/${slug}/${color}/${tone}">${displayItem(type,slug,color,tone)}</a>
      <div><div class="name-price"><h3>${product[type].title}</h3><span>$${qty*product[type].price}</span></div>
      <p>${breedBy(slug).name} · ${coats[slug][tone]}<br>${colorName(type,color)} · ${size}</p>
      <div class="quantity"><button aria-label="Decrease quantity" data-q="-1" data-index="${i}" ${qty===1?'disabled':''}>${icon('minus')}</button>
      <span>${qty}</span><button aria-label="Increase quantity" data-q="1" data-index="${i}">${icon('plus')}</button>
      <button data-q="0" data-index="${i}" class="remove">Remove</button></div>
      </div>
    </div>`).join('')}</div>
    <div class="bag-total"><div class="name-price"><h3>Subtotal</h3><span aria-live="polite">$${bag.reduce((n,i)=>n+product[i.type].price*i.qty,0)}</span></div>
    <p>Proposed prices · Before tax · U.S. delivery included<br>Concept availability and timing unconfirmed</p>
    <button class="cta" disabled>Checkout unavailable</button>
    <p class="fine">Preview only. Refreshing clears your bag.</p>
    <button class="line" data-dismiss>Continue browsing</button></div>`;
}
function openDrawer(mode){
  const isBag=mode==='bag';
  drawer.innerHTML=`<div class="tray-head"><h2 id="drawer-title">${isBag?'Preview bag':'Coat & Kind'}</h2><button aria-label="Close" class="icon-button" data-dismiss autofocus>${icon('close')}</button></div>
    ${isBag?bagBody():`<nav class="mobile-nav" aria-label="Menu">${[['cats','Cats'],['dogs','Dogs'],['breeds','Find your breed'],['lookbook','Lookbook'],['catalog','Shop all'],['studio','Investor preview'],['request','Request a breed'],['story','Our story'],['faq','FAQ'],['shipping','Shipping & returns']].map(([href,l])=>link(href,l,'nav-option')).join('')}</nav>`}`;
  if(!drawer.open) drawer.showModal();
}

function render(){
  if(drawer.open)drawer.close();
  const [route,slug,color,tone]=location.hash.slice(1).split('/');
  const b=breedBy(slug);
  let page='';
  if(route==='breeds'||route==='search')page=browse();
  else if(['cats','dogs'].includes(route))page=browse(route);
  else if(route==='studio'||!route)page=studio();
  else if(route==='catalog')page=catalog(slug);
  else if(route==='lookbook')page=lookbook(slug,['1','2'].includes(color)?+color:0);
  else if(route==='breed')page=breedPage(b);
  else if(range.includes(route)){
    chosen=b.slug;
    currentType=route;
    activeColor=Object.hasOwn(dyes,color)?color:'natural';
    activeCoat=['1','2'].includes(tone)?+tone:0;
    activeSize=product[route].concept?'Concept':route==='cap'?'One size':'';
    view=0;
    page=detail(route);
  }else if(['faq','shipping','story','request'].includes(route))page=editorial(route);
  else page=home();
  main.innerHTML=page;
  document.title='Coat & Kind | '+($('.hero')?'Embroidered caps & polos':$('h1').textContent);
  if($('#search')){ filter(); }
  if($('#garmentSearch'))searchCollection();
  if($('.frame'))showMedia();
  if($('#request-name') && lastSearch && !breeds.some(b=>normalize(b.name)===normalize(lastSearch)))$('#request-name').value=lastSearch;
  if(route==='request'&&/^\d+$/.test(slug)&&pending[slug])$('#request-name').value=pending[slug];
  window.scrollTo(0,0);
  if(route==='search')$('#search').focus({preventScroll:true});
  else if(route)main.focus({preventScroll:true});
  if('IntersectionObserver' in window&&!reduced.matches){
    const observer=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{
      if(isIntersecting){target.classList.add('enter');observer.unobserve(target);}
    }));
    $$('.scene,.product-card').forEach(el=>observer.observe(el));
  }
}
function chooseCoat(holder,tone){
  holder.dataset.selected=String(tone);
  $('[data-coat-label]',holder).textContent=coats[holder.dataset.slug][tone];
  $$('[data-coat]',holder).forEach(el=>el.setAttribute('aria-pressed',+el.dataset.coat===tone));
  chooseColor($('[data-color][aria-pressed=true]',holder));
}
function chooseColor(btn){
  const holder=btn.closest('.product-card,.choices');
  const col=btn.dataset.color;
  const type=holder.dataset.type||currentType;
  $$('[data-color]',holder).forEach(el=>el.setAttribute('aria-pressed',el===btn));
  $('[data-color-label]',holder).textContent=colorName(type,col);
  if(holder.matches('.product-card')){
    const slug=holder.dataset.slug;
    const tone=+holder.dataset.selected;
    $('a',holder).href=`#${type}/${slug}/${col}/${tone}`;
    $('.still',holder).firstElementChild.outerHTML=displayItem(type,slug,col,tone);
  }else{
    activeColor=col;
    if(view===2||product[type].concept)view=0;
    showMedia();
  }
}
document.addEventListener('input',event=>{
  if(event.target.matches('#garmentSearch'))searchCollection();
  if(event.target.matches('#search'))filter();
});
document.addEventListener('keydown',event=>{
  if(event.target.matches('#search')&&event.key==='Enter'){
    const found=$$('.library a,#future a');
    if(found.length===1)found[0].click();
  }
});
document.addEventListener('change',event=>{
  if(event.target.matches('#wardrobe'))location.hash='lookbook/'+event.target.value;
  if(event.target.matches('#emblem')){
    chosen=event.target.value;
    $('#pet-label').textContent=pet(chosen)+' color';
    activeCoat=0;
    $('#dog-options').innerHTML=picker(chosen,0);
    const a=$('.detail .back');
    a.href='#breed/'+chosen;
    a.innerHTML=icon('arrow')+' '+breedBy(chosen).name+' collection';
    showMedia();
  }
});
document.addEventListener('click',event=>{
  if(event.target===drawer && event.clientX<drawer.getBoundingClientRect().left){drawer.close();return;}
  const a=event.target.closest('a');
  if(a){
    if(drawer.open)drawer.close();
    if(a.hash==='#main'){event.preventDefault();main.focus();return;}
    if(a.hash===location.hash){event.preventDefault();render();}
    return;
  }
  const btn=event.target.closest('button');
  if(!btn||btn.disabled)return;
  const d=btn.dataset;
  if(btn.id==='more-items')searchCollection(true);
  else if(d.open)openDrawer(d.open);
  else if('dismiss' in d)drawer.close();
  else if('add' in d)add();
  else if(d.color)chooseColor(btn);
  else if(d.coat!==undefined)chooseCoat(btn.closest('article'),+d.coat);
  else if(d.tone!==undefined){
    if($('#wardrobe')){
      $$('.editorial-grid article').forEach(el=>chooseCoat(el,+d.tone));
      history.replaceState(null,'','#lookbook/'+$('#wardrobe').value+'/'+d.tone);
    }else{
      activeCoat=+d.tone;
      showMedia();
    }
    $$('[data-tone]').forEach(el=>el.setAttribute('aria-pressed',el===btn));
  }
  else if(d.size){
    activeSize=d.size;
    $$('[data-size]').forEach(el=>el.setAttribute('aria-pressed',el===btn));
    $('#size-error').textContent='';
  }else if(d.view){
    view=+d.view;showMedia();
  }else if(d.shift){
    const strip=$('.strip'), move=+d.shift, end=strip.scrollWidth-strip.clientWidth;
    const step=strip.firstElementChild.getBoundingClientRect().width;
    const next=move>0&&strip.scrollLeft>=end-1?0:move<0&&strip.scrollLeft<1?end:strip.scrollLeft+move*Math.max(1,Math.floor(strip.clientWidth/step))*step;
    strip.scrollTo({left:next,behavior:reduced.matches?'instant':'smooth'});
  }else if(d.q){
    if(+d.q===0)bag.splice(+d.index,1);
    else bag[+d.index].qty+=+d.q;
    updateCount();
    openDrawer('bag');
    const target=$(`[data-index="${d.index}"][data-q="${d.q}"]:not(:disabled)`,drawer)||$('[data-dismiss]',drawer);
    target.focus({preventScroll:true});
  }
});
window.addEventListener('hashchange',render);
render();
