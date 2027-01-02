// which dino is this? look at the picture, tap its name
function nameGame(pg){
 const LL=LVL(),pool=LL.names||['tri','styraco','archaeo','centro','trex','stego','brachio'],R=4;let r=0,nmT=0;
 const order=[...pool].sort(()=>Math.random()-.5);
 const round=()=>{
  const EN=E('name'),sp=order[r%order.length],opts=[sp,...pool.filter(x=>x!==sp).sort(()=>Math.random()-.5).slice(0,EN>=1?1:EN<0?3:2)].sort(()=>Math.random()-.5);
  if((EN<0&&r%2===1)||(EN===0&&r===R-1)){
   pg.innerHTML=`<div class="ad"><p class="prompt">Read the name. Find the ${CRE()}!</p><div class="nmword">${esc(SPECIES[sp].n)}</div>
    <div class="rpics">${opts.map(o=>`<button class="rp nmp" type="button" data-o="${o}" aria-label="picture"><svg viewBox="0 30 300 190">${drawDino(o)}</svg></button>`).join('')}</div>
    <div class="adf"><button class="hear ic" id="hearN" type="button" aria-label="Hear the name">🔊</button><span>${r+1} of ${R}</span></div></div>`;
   $('tip').textContent=`Can you read this name? Tap the picture that matches!`;let miss=0;
   $('hearN').onclick=()=>say(SPECIES[sp].n,.85);
   pg.querySelectorAll('.nmp').forEach(b=>b.onclick=()=>{
    if(b.dataset.o===sp){okFx(b);b.classList.add('ok');pg.querySelectorAll('.nmp').forEach(x=>x.onclick=null);say(SPECIES[sp].n,.85);r++;noteStat('nm',sp,miss===0);$('tip').textContent=`Yes! You read ${SPECIES[sp].n}! Clever boy!`;
     nmT+=miss;if(r<R)later(round,1800);else later(()=>{adapt('name',nmT);coinRain(14);if(!done.has(at)){done.add(at);addCoins(LVL().coin||3)}$('next').hidden=false;$('tip').textContent=LL.nameWin||'You know your dinos! Tap Next.'},1400)}
    else{miss++;noFx(b);$('tip').textContent=`That one is a ${SPECIES[b.dataset.o].n}. Look at the name again!`;if(miss>=2){pg.querySelector(`.nmp[data-o="${sp}"]`).classList.add('hint');say(SPECIES[sp].n,.85)}}
   });
   return}
  pg.innerHTML=`<div class="ad"><p class="prompt">Which ${CRE()} is this?</p><div class="pic" style="max-width:380px;background:#dff3f9"><svg viewBox="0 0 300 220">${drawDino(sp)}</svg></div>
   <div class="phwords">${opts.map(o=>`<button class="phw nm" type="button" data-o="${o}">${SPECIES[o].n}</button>`).join('')}</div><div class="adf"><span>${world==='ocean'?'Sea creature':world==='reptile'?'Reptile':world==='animal'||world==='ice'?'Animal':world==='lava'?'Lava':world==='bugs'?'Bug':world==='ghost'?'Ghost dino':world==='deepsea'?'Sea creature':world==='fungus'?'Fungus':world==='hyena'?'Hyena':world==='sabretooth'?'Sabre-tooth cat':world==='orangutan'?'Rainforest animal':world==='junk'?'Junk monster':world==='stinky'?'Stinky':world==='slime'?'Slime':world==='mutant'?'Mutant':world==='myth'?'Beast':(world==='monster'||world==='clash')?'Monster':world==='battle'||world==='league'?'Fighter':world==='robo'?'Robot':world==='shadow'?'Creature':'Dino'} ${r+1} of ${R}</span></div></div>`;
  $('tip').textContent=r===0?(LL.nameTip||`Which ${CRE()} is this? Tap a name to hear it. Tap it again to pick it!`):(world==='shadow'?'Look at the face, ears and size. Tap a name to hear it, and tap again to pick it.':world==='robo'?'Look at the crest, tail and beak. Tap a name to hear it, and tap again to pick it.':world==='league'?'Who is playing? Tap a name to hear it, and tap again to pick it.':world==='battle'?'Who is fighting? Tap a name to hear it, and tap again to pick it.':world==='lava'?'Look at the flames, shells, spikes and colours. Tap a name to hear it, and tap again to pick it.':world==='bugs'?'Look at the legs, wings, eyes and colours. Tap a name to hear it, and tap again to pick it.':world==='ghost'?'Look at the horns, plates, necks and wings. Tap a name to hear it, and tap again to pick it.':world==='deepsea'?'Look at the teeth, jaws, legs and eyes. Tap a name to hear it, and tap again to pick it.':world==='fungus'?'Look at the caps, spots, slime and colours. Tap a name to hear it, and tap again to pick it.':world==='hyena'?'Look at the spots, stripes, fur and ears. Tap a name to hear it, and tap again to pick it.':world==='sabretooth'?'Look at the fangs, spots, stripes and fur. Tap a name to hear it, and tap again to pick it.':world==='orangutan'?'Look at the fur, the face, the nose and the eyes. Tap a name to hear it, and tap again to pick it.':world==='junk'?'Look at the wings, claws, wheels and lids. Tap a name to hear it, and tap again to pick it.':world==='stinky'?'Look at the eyes, shells, wings and colours. Tap a name to hear it, and tap again to pick it.':world==='slime'?'Look at the eyes, drips, mouths and colours. Tap a name to hear it, and tap again to pick it.':world==='mutant'?'Look at the heads, spikes, cracks and colours. Tap a name to hear it, and tap again to pick it.':world==='myth'?'Look at the horns, wings, heads and tails. Tap a name to hear it, and tap again to pick it.':(world==='monster'||world==='clash')?'Look at the spikes, claws, wings and heads. Tap a name to hear it, and tap again to pick it.':world==='ice'?'Look at the fur, tusks and horns. Tap a name to hear it, and tap again to pick it.':world==='animal'?'Look at the ears, nose and pattern. Tap a name to hear it, and tap again to pick it.':world==='reptile'?'Look at the scales, tail and head. Tap a name to hear it, and tap again to pick it.':world==='ocean'?'Look at the fins, flippers and neck. Tap a name to hear it, and tap again to pick it.':'Look at the horns, plates and neck. Tap a name to hear it, and tap again to pick it.');
  let miss=0,sel=null;
  pg.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{
   if(sel!==b){sel=b;pg.querySelectorAll('.nm').forEach(x=>x.classList.toggle('sel',x===b));say(SPECIES[b.dataset.o].n,.85);return}
   sel=null;b.classList.remove('sel');
   if(b.dataset.o===sp){b.classList.add('ok');const rc=b.getBoundingClientRect();sparkle(rc.left+rc.width/2,rc.top+rc.height/2,14);chime([784,988,1175]);pg.querySelectorAll('[data-o]').forEach(x=>x.onclick=null);r++;noteStat('nm',sp,miss===0);
    nmT+=miss;if(r<R)later(round,1600);else later(()=>{adapt('name',nmT);coinRain(14);if(!done.has(at)){done.add(at);addCoins(LVL().coin||3)}$('next').hidden=false;$('tip').textContent=LL.nameWin||'You know your dinos! Tap Next.'},1400)}
   else{miss++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');chime([330,262],.1);if(miss>=2)pg.querySelector(`[data-o="${sp}"]`).classList.add('hint')}
  });
 };
 round();
}
// read and find: read a short sentence, tap the matching picture
const ROBJ={
 box:{top:92,d:`<rect x="-40" y="92" width="80" height="48" rx="6" fill="#a8622c"/><rect x="-44" y="86" width="88" height="12" rx="5" fill="#c4783a"/><rect x="-8" y="106" width="16" height="16" rx="3" fill="#ffcf4a"/>`},
 pot:{top:82,d:`<path d="M-16 80 H16 Q14 88 24 98 Q44 120 30 140 H-30 Q-44 120 -24 98 Q-14 88 -16 80Z" fill="#c75b3a"/><path d="M-34 114 Q0 122 34 114" stroke="#1f3a93" stroke-width="5" fill="none"/>`},
 cup:{top:88,d:`<path d="M-36 88 H36 Q34 120 0 126 Q-34 120 -36 88Z" fill="#ffcf4a"/><rect x="-4" y="124" width="8" height="10" fill="#e8a52a"/><ellipse cx="0" cy="138" rx="20" ry="4" fill="#e89a1c"/>`},
 ship:{rels:['in','by'],top:112,d:`<path d="M-62 112 Q0 172 62 112Z" fill="#8a4c1f"/><path d="M-62 112 H62" stroke="#ffcf4a" stroke-width="4"/>`}
};
const ROBJ_S={
 box:{top:92,d:`<rect x="-40" y="92" width="80" height="48" rx="6" fill="#f48fb1"/><rect x="-44" y="86" width="88" height="12" rx="5" fill="#e57aa0"/><rect x="-6" y="86" width="12" height="54" fill="#fff6f0"/>`},
 cup:{top:96,d:`<path d="M-34 96 H34 Q32 132 0 136 Q-32 132 -34 96Z" fill="#fffaf5" stroke="#f48fb1" stroke-width="3"/><path d="M34 104 Q50 108 34 124" stroke="#f48fb1" stroke-width="5" fill="none"/><ellipse cx="0" cy="138" rx="42" ry="5" fill="#f7c6d6"/>`},
 hat:{top:100,d:`<ellipse cx="0" cy="130" rx="56" ry="12" fill="#b388eb"/><path d="M-32 130 Q-34 98 0 96 Q34 98 32 130Z" fill="#b388eb"/><rect x="-33" y="116" width="66" height="9" fill="#f48fb1"/><circle cx="26" cy="112" r="7" fill="#fff6f0"/>`},
 bag:{top:96,d:`<path d="M-22 96 Q-22 74 0 74 Q22 74 22 96" stroke="#c0503a" stroke-width="5" fill="none"/><rect x="-38" y="94" width="76" height="46" rx="10" fill="#e0405a"/><rect x="-6" y="104" width="12" height="10" rx="2" fill="#ffcf4a"/>`}
};
const ROBJ_D={
 nest:{top:104,d:`<ellipse cx="0" cy="132" rx="70" ry="14" fill="#5a3a20" opacity=".35"/><path d="M-66 110 Q0 150 66 110 L62 128 Q0 160 -62 128Z" fill="#a8703a"/><path d="M-62 112 Q0 140 62 112" stroke="#7a4f2a" stroke-width="4" fill="none"/>${[-50,-30,-10,10,30,50].map((x,i)=>`<path d="M${x-12} ${120+(i%2)*6} l24 ${i%2?-8:8}" stroke="#7a4f2a" stroke-width="4" stroke-linecap="round"/>`).join('')}<ellipse cx="-30" cy="108" rx="10" ry="13" fill="#f6efdc" stroke="#c9b48a" stroke-width="2"/><ellipse cx="30" cy="108" rx="10" ry="13" fill="#f6efdc" stroke="#c9b48a" stroke-width="2"/>`},
 rock:{rels:['on','by'],top:78,d:`<ellipse cx="0" cy="136" rx="68" ry="9" fill="#3a3a48" opacity=".25"/><path d="M-60 138 Q-68 96 -26 80 Q20 70 52 92 Q70 116 60 138Z" fill="#9a9aa8"/><path d="M8 140 Q30 110 52 92 Q70 116 60 138Z" fill="#7d7d8c"/><path d="M-30 86 Q0 78 22 84" stroke="#c4c4d0" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-20 110 l14 6 M10 120 l12 -4" stroke="#6e6e7c" stroke-width="3" stroke-linecap="round"/>`},
 log:{rels:['on','by'],top:92,d:`<ellipse cx="0" cy="138" rx="70" ry="7" fill="#3a2a1a" opacity=".3"/><rect x="-66" y="92" width="132" height="46" rx="22" fill="#8a5a34"/><path d="M-56 104 H40 M-60 116 H30 M-56 128 H44" stroke="#6b4226" stroke-width="3" stroke-linecap="round"/><ellipse cx="60" cy="115" rx="12" ry="23" fill="#d8a868"/><ellipse cx="60" cy="115" rx="7" ry="14" fill="none" stroke="#a8703a" stroke-width="2.5"/><circle cx="60" cy="115" r="3" fill="#a8703a"/><path d="M-30 92 q4 -14 14 -16" stroke="#4fa257" stroke-width="4" fill="none"/>`},
 pond:{rels:['in','by'],top:112,d:`<ellipse cx="0" cy="132" rx="74" ry="20" fill="#4a8ec4"/><ellipse cx="0" cy="128" rx="60" ry="12" fill="#8fc8ec"/><ellipse cx="-42" cy="134" rx="12" ry="5" fill="#5fb85a"/><ellipse cx="44" cy="136" rx="10" ry="4" fill="#5fb85a"/><circle cx="-40" cy="132" r="3" fill="#f48fb1"/><path d="M-20 124 q10 -4 20 0 M10 130 q8 -3 16 0" stroke="#d8f0fc" stroke-width="2" fill="none"/>`}
};
const RO=()=>world==='mermaid'||world==='deepsea'?ROBJ_O:world==='elven'?ROBJ_E:world==='crystal'?ROBJ_C:world==='greece'?ROBJ_G:world==='reptile'||world==='animal'||world==='ice'||(world==='monster'||world==='clash'||world==='myth'||world==='mutant'||world==='slime'||world==='stinky'||world==='bugs'||world==='lava'||world==='ghost'||world==='junk'||world==='fungus'||world==='hyena'||world==='sabretooth'||world==='orangutan')||world==='battle'||world==='league'||world==='robo'||world==='shadow'?ROBJ_D:world==='spooky'?ROBJ_H:world==='sissi'?ROBJ_S:world==='dino'?ROBJ_D:world==='ocean'?ROBJ_O:ROBJ,PET=()=>world==='mermaid'?{id:'seahorseS',n:'Bubbles',w:50,h:68}:world==='elven'?{id:'foxS',n:'Frost',w:80,h:66}:world==='shadow'?{id:'skulkS',n:'Skulk',w:76,h:60}:world==='crystal'?{id:'moleS',n:'Moonbeam',w:76,h:62}:world==='robo'?{id:'sparkyS',n:'Sparky',w:100,h:62}:world==='lava'?{id:'sparkS',n:'Spark',w:100,h:76}:world==='bugs'?{id:'dotS',n:'Dot',w:100,h:76}:world==='ghost'?{id:'booS',n:'Boo',w:100,h:76}:world==='deepsea'?{id:'dsglimS',n:'Glim',w:100,h:85}:world==='fungus'?{id:'fgpipS',n:'Pip',w:100,h:85}:world==='hyena'?{id:'dustyS',n:'Dusty',w:100,h:85}:world==='sabretooth'?{id:'sbpebbleS',n:'Pebble',w:100,h:85}:world==='orangutan'?{id:'ogpeepS',n:'Peep',w:100,h:85}:world==='junk'?{id:'tinnyS',n:'Tinny',w:100,h:85}:world==='stinky'?{id:'rollyS',n:'Rolly',w:100,h:76}:world==='slime'?{id:'splodgeS',n:'Splodge',w:100,h:76}:world==='mutant'?{id:'zaprS',n:'Zap',w:100,h:76}:world==='myth'?{id:'mbabyS',n:'Baby Minotaur',w:84,h:100}:(world==='monster'||world==='clash')?{id:'rumbS',n:'Rumble',w:90,h:76}:world==='ice'?{id:'calfS',n:'Fuzz',w:96,h:66}:world==='animal'?{id:'tinyS',n:'Tiny',w:96,h:66}:world==='greece'?{id:'owlS',n:'Hoot',w:60,h:66}:world==='reptile'?(LVL()&&LVL().pet||{id:'wiggleS',n:'Wiggle',w:104,h:58}):world==='snow'?{id:'pineS',n:'Pine',w:84,h:84}:world==='rose'?{id:'rosefireflyS',n:'Firefly',w:90,h:84}:world==='starsky'?{id:'sparkyS',n:'Sparky',w:100,h:62}:world==='goldsilver'?{id:'glimS',n:'Glimmer',w:70,h:70}:world==='bobbin'?{id:'thimS',n:'Tim',w:56,h:50}:world==='spooky'?{id:'batS',n:'Squeak',w:84,h:56}:world==='sissi'?{id:'dogS',n:'Fluff',w:62,h:62}:world==='ocean'?(LVL()&&LVL().pet||{id:'pipS',n:'Pip',w:100,h:62}):world==='dino'?(LVL()&&LVL().pet||{id:'archieS',n:'Archie',w:104,h:48}):{id:'catS',n:'Max',w:60,h:70};
function rscene(o,rel){
 const O=roPic(RO(),o),ox=rel==='by'?72:100,obj=`<g transform="translate(${ox} 0)">${O.d}</g>`;
 const p=PET(),cat=rel==='in'?`<use href="#${p.id}" x="70" y="${O.top-p.h*.58}" width="${p.w}" height="${p.h}"/>`:rel==='on'?`<use href="#${p.id}" x="70" y="${O.top-p.h+4}" width="${p.w}" height="${p.h}"/>`:`<use href="#${p.id}" x="${200-p.w-4}" y="${140-p.h}" width="${p.w}" height="${p.h}"/>`;
 const sis=world==='sissi',dn=world==='dino'||world==='reptile'||world==='animal'||world==='ice'||(world==='monster'||world==='clash'||world==='myth'||world==='mutant'||world==='slime'||world==='stinky'||world==='bugs'||world==='lava'||world==='ghost'||world==='junk'||world==='fungus'||world==='hyena'||world==='sabretooth'||world==='orangutan')||world==='battle'||world==='league'||world==='battle'||world==='robo'||world==='shadow',oc=world==='ocean'||world==='mermaid'||world==='deepsea',hw=world==='spooky',gk=world==='greece',cv=world==='crystal',ev=world==='elven';return `<rect width="200" height="160" fill="${ev?'#e2f2dc':cv?'#d8d0f4':gk?'#cfe8fa':hw?'#d8c8f0':oc?'#bfe6f7':o==='ship'?'#9fdcf5':sis?'#fbe3ec':dn?'#dff3f9':'#f6dca8'}"/><rect y="138" width="200" height="22" fill="${ev?'#7aa860':cv?'#6a5a8a':gk?'#e8dcc0':hw?'#7a5a8a':oc?'#f3e2b0':o==='ship'?'#3d86c6':sis?'#c98a4a':dn?'#8fc87a':'#e3a45a'}"/>`+(rel==='in'?cat+obj:obj+cat);
}
function readGame(pg){
 const LL=LVL(),R=4,objs=Object.keys(RO()),rels=['in','on','by'],PN=PET().n,ER=E('read'),NP=ER>=1?2:ER<0?4:3;let r=0,tmR=0;
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const round=()=>{
  const o=pick(objs),rel=rel0(o);
  function rel0(o){return pick(RO()[o].rels||rels)}
  const opts=[[o,rel]],okR=c=>(RO()[c[0]].rels||rels).includes(c[1]);
  // wrong pictures: the same thing in another place, or another thing in the same place.
  // Some things allow only one such picture (a column, rock or toadstool can only be "on" or "by"),
  // so then add another thing in another place too, rather than looping forever.
  const near=[...rels.filter(x=>x!==rel&&!(o==='ship'&&x==='on')).map(x=>[o,x]),...objs.filter(x=>x!==o).map(x=>[x,rel])].filter(okR);
  if(near.length<NP-1){
   near.forEach(c=>opts.push(c));
   const far=[];objs.filter(x=>x!==o).forEach(x=>(RO()[x].rels||rels).forEach(y=>{if(y!==rel)far.push([x,y])}));
   while(opts.length<NP&&far.length)opts.push(far.splice(Math.floor(Math.random()*far.length),1)[0]);
  } else while(opts.length<NP){const c=Math.random()<.5?[o,pick(rels.filter(x=>!(o==='ship'&&x==='on')))]:[pick(objs.filter(x=>x!==o)),rel];if(okR(c)&&!opts.some(p=>p[0]===c[0]&&p[1]===c[1]))opts.push(c)}
  opts.sort(()=>Math.random()-.5);
  pg.innerHTML=`<div class="ad"><p class="text" style="text-align:center">${PN} is ${rel} the ${o}.</p>
   <div class="rpics${opts.length>3?' r4':''}">${opts.map(([a,b])=>`<button class="rp" type="button" data-o="${a}" data-r="${b}"><svg viewBox="0 0 200 160">${rscene(a,b)}</svg></button>`).join('')}</div>
   <div class="adf"><span>Picture ${r+1} of ${R}</span></div></div>`;
  $('tip').textContent=r===0?(LL.readTip||'Read the words, then tap the picture that matches!'):`Read carefully. Is ${PN} in it, on it, or by it?`;
  let miss=0;
  pg.querySelectorAll('.rp').forEach(b=>b.onclick=()=>{
   if(b.dataset.o===o&&b.dataset.r===rel){
    b.classList.add('ok');const rc=b.getBoundingClientRect();sparkle(rc.left+rc.width/2,rc.top+rc.height/2,14);chime([784,988,1175]);
    $('tip').textContent='Yes! You read that perfectly!';pg.querySelectorAll('.rp').forEach(x=>x.onclick=null);r++;tmR+=Math.min(miss,2);noteStat('rd',0,miss===0);noteStat('lit','sentences',miss===0);
    if(r<R)later(round,1400);
    else later(()=>{adapt('read',tmR);coinRain(14);if(!done.has(at)){done.add(at);addCoins(LVL().coin||3)}$('next').hidden=false;$('tip').textContent=LL.readWin||'Super reading! Tap Next.'},1200);
   } else {
    miss++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');chime([330,262],.1);
    $('tip').textContent=`Look again. Where is ${PN}? The words say "${rel} the ${o}".`;
    if(miss>=2)pg.querySelector(`.rp[data-o="${o}"][data-r="${rel}"]`).classList.add('hint');
   }
  });
 };
 round();
}

// phonics lesson: learn a sound pattern, then listen and find the word
function phonGame(pg){
 if(LVL().phon&&LVL().phon.cvc)return phonCvc(pg,LVL().phon);
 const LL=LVL(),P0=phonPick(LL.phon),SPL=P0.pat.includes('_'),P=SPL?Object.assign({},P0,{pat:P0.pat.replace('_','-')}):P0,mark=w=>SPL?esc(w).replace(new RegExp('('+P0.pat[0]+')([^aeiou]+)(e)','i'),(m,a,b,c)=>`<span class="ph">${a}</span>${b}<span class="ph">${c}</span>`):esc(w).replace(new RegExp(P.pat,'i'),m=>`<span class="ph">${m}</span>`);
 pg.innerHTML=`<div class="ad"><p class="prompt">${GN()}'s sound lesson</p><div class="phbig">${P.pat}</div><p class="phrule">${P.rule}</p>
  <div class="phwords">${P.words.map(w=>RON()?`<button class="phw" type="button" data-w="${w}">${mark(w)}</button>`:`<span class="phc"><button class="phw" type="button" data-w="${w}">${mark(w)}</button><button class="iknow${kwHas(w)?' on':''}" type="button" data-k="${esc(w)}">${kwHas(w)?'✓ I know it':'⭐ I know it'}</button></span>`).join('')}</div>
  <div class="pbtns"><button class="hear ic" id="phs" type="button" aria-label="Hear the sound">🔊</button><button class="big ic" id="phgo" type="button" aria-label="Next">➜</button></div></div>`;
 $('tip').textContent=RON()?`Today's sound is ${P.pat}! Tap each word to hear it, then tap the arrow.`:`Today's sound is ${P.pat}! Tap each word to hear it. If you already know a word, tap "I know it".`;
 // Livia: "I know it" under each lesson word (tap again to take it back). It stops the word coming back as a tricky word or a spelling challenge.
 pg.querySelectorAll('.iknow').forEach(b=>b.onclick=()=>{const w=b.dataset.k;if(kwHas(w)){kwUnmark(w);keep();b.classList.remove('on');b.textContent='⭐ I know it';return}
  kwMark(w,'sound');b.classList.add('on');b.textContent='✓ I know it';okFx(b);chime([784,988,1175]);$('tip').textContent=`Great, you know ${w}!`;say(`Great! You know ${w}!`,.85)});
 $('phs').onclick=()=>say(P.sound,.8);
 later(()=>say(P.rule,.9,false,true),300);
 pg.querySelectorAll('.phw').forEach(b=>b.onclick=()=>{say(b.dataset.w,.75);b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')});
 let r=0,tmiss=0;
 $('phgo').onclick=()=>{chime([784,988]);round()};
 function round(){
  const [w,...d]=P.check[r],opts=[w,...d.slice(0,E('snd')>=1?1:d.length)].sort(()=>Math.random()-.5);
  pg.innerHTML=`<div class="ad"><p class="prompt">Listen, then tap the word you hear.</p><button class="hear ic" id="phh" type="button" aria-label="Hear the word">🔊</button>
   <div class="phwords">${opts.map(o=>`<button class="phw" type="button" data-o="${o}">${esc(o)}</button>`).join('')}</div>
   <div class="adf"><span>Word ${r+1} of ${P.check.length}</span></div></div>`;
  $('tip').textContent=`Listen carefully for the ${P.pat} sound!`;
  const hear=()=>say(w,.75,true),hearQ=()=>say(w,.75,true,true);$('phh').onclick=hear;later(hearQ,700);
  let miss=0;
  pg.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{
   if(b.dataset.o===w){
    tmiss+=Math.min(miss,1);b.classList.add('ok');b.innerHTML=mark(w);const rc=b.getBoundingClientRect();sparkle(rc.left+rc.width/2,rc.top+rc.height/2,12);chime([784,988,1175]);
    pg.querySelectorAll('[data-o]').forEach(x=>x.onclick=null);r++;noteWord(w,miss>0);noteSnd(P.pat,w,miss===0);$('tip').textContent=`Yes! ${w} has the ${P.pat} sound!`;
    if(r<P.check.length)later(round,1400);
    else later(()=>phonDone(P,tmiss),1200);
   } else {
    miss++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');chime([330,262],.1);
    $('tip').textContent=`Not that one. Listen again for ${P.pat}.`;later(hearQ,300);
    if(miss>=2)pg.querySelector(`[data-o="${w}"]`).classList.add('hint');
   }
  });
 }
}

const ITEM_FISH={n:'fish',pet:'Max',vb:'0 0 60 36',svg:'<path d="M8 18 Q26 0 46 18 Q26 36 8 18Z" fill="#ffb74d"/><path d="M44 18 L58 6 L58 30Z" fill="#ff8a65"/><circle cx="18" cy="15" r="3" fill="#1c1830"/>',
 add:(a,b)=>`${a} fish ${a===1?'is':'are'} swimming. ${b} more jump in. How many fish now?`,sub:(a,b)=>`There are ${a} fish. Max eats ${b}. How many are left?`};
const ITEM_CAKE={n:'cakes',pet:'Fluff',vb:'0 0 60 52',svg:'<path d="M12 26 H48 L42 48 H18Z" fill="#f48fb1"/><path d="M18 30 V46 M26 30 V48 M34 30 V48 M42 30 V46" stroke="#e57aa0" stroke-width="2"/><path d="M9 27 Q12 8 30 10 Q48 8 51 27Z" fill="#fff6f0"/><circle cx="30" cy="8" r="5" fill="#e0405a"/>',
 add:(a,b)=>`${a} ${a===1?'cake is':'cakes are'} on the plate. ${b} more come out of the oven. How many cakes now?`,sub:(a,b)=>`There are ${a} cakes. Fluff the dog eats ${b}. How many are left?`};
// adding and taking away with fish
let gLock=0,gWrong=0,gLastW=0;
const GUARDED=['count','add','hop','pop','potion','read','name','phon','build','spell','wbuild'];
function guardGame(pg,kind){
 pg.__kind=kind;gWrong=0;gLock=0;pg.classList.remove('glock');if(pg.__guarded)return;pg.__guarded=1;
 new MutationObserver(ms=>{if(!GUARDED.includes(pg.__kind))return;for(const m of ms){const t=m.target;if(m.attributeName==='class'&&t.classList&&t.classList.contains('no')&&!/\bno\b/.test(m.oldValue||'')){const now=Date.now();if(now-gLastW>9000)gWrong=0;gWrong++;gLastW=now;const ms_=gWrong>=3?3200:gWrong===2?2000:1100;gLock=now+ms_;pg.classList.add('glock');clearTimeout(pg.__gl);pg.__gl=setTimeout(()=>pg.classList.remove('glock'),ms_);if(gWrong===3)later(()=>say('Slow down. Look carefully, then choose.',.85,false,true),400);break}}}).observe(pg,{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
 const block=e=>{if(GUARDED.includes(pg.__kind)&&Date.now()<gLock&&!e.target.closest('.hear,#hearq,#hearT')){e.stopPropagation();e.preventDefault()}};
 pg.addEventListener('click',block,true);pg.addEventListener('pointerdown',block,true);
}
const effortCoins=tm=>Math.max(1,(LVL().coin||3)-Math.floor((tm||0)/2));
function addGame(pg){
 const LL=LVL(),R=LL.addN||4,EM=E('math'),MX0=LL.addMax||10,MX=EM>0?Math.max(6,MX0-EM*4):EM<0?Math.min(RON()?12:20,MX0-EM*4):MX0;let r=0,tm=0;
 const fish=g=>`<svg class="fish${g?' gone':''}" viewBox="${(LL.item||ITEM_FISH).vb}" aria-hidden="true">${itArt(LL.item||ITEM_FISH)}</svg>`;
 const round=()=>{
  const sub=LL.addSub!==false&&r%2===1,rnd=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));let a,b,ans;
  const LO0=LL.addMin||3,LO=EM>0?Math.max(1,LO0-EM*3):EM<0?Math.min(MX-3,LO0+2):LO0;
  if(sub){a=rnd(Math.max(LO+2,5),MX);b=rnd(1,Math.min(5,a-2));ans=a-b}else{b=rnd(1,Math.min(5,MX-LO));a=rnd(LO,MX-b);ans=a+b}
  // Ronan: sums in the teens (easier again if he is finding them hard)
  if(RON()&&EM<2){if(sub){a=rnd(11,19);b=rnd(1,Math.min(6,a-8));ans=a-b}else{if(Math.random()<.35){a=rnd(6,9);b=rnd(11-a,Math.min(6,15-a))}else{a=rnd(10,15);b=rnd(1,Math.min(5,19-a))}ans=a+b}}
  const opts=new Set([ans]);while(opts.size<3){const o=ans+[-2,-1,1,2][Math.floor(Math.random()*4)];if(o>=0&&o<=20)opts.add(o)}
  const IT=LL.item||ITEM_FISH,q=sub?IT.sub(a,b):IT.add(a,b);
  const eq=v=>`${a} ${sub?'−':'+'} ${b} = ${v}`;
  pg.innerHTML=`<div class="ad"><p class="prompt">${q}</p>
   <div class="pond">${sub?(a>10?`<div class="grp big"><span class="bign">${a}</span>${fish()}</div><span class="sign">−</span><div class="grp">${fish(true).repeat(b)}</div>`:`<div class="grp">${Array.from({length:a},(_,i)=>fish(i>=a-b)).join('')}</div>`):`${a>(EM>0||LL.noBig?10:6)?`<div class="grp big"><span class="bign">${a}</span>${fish()}</div>`:`<div class="grp">${fish().repeat(a)}</div>`}<span class="sign">+</span><div class="grp">${fish().repeat(b)}</div>`}</div>
   <div class="eq" id="eq">${eq('?')}</div>
   <div class="ans">${[...opts].sort(()=>Math.random()-.5).map(o=>`<button class="stone" type="button" data-a="${o}">${o}</button>`).join('')}</div>
   <div class="adf"><button class="hear ic" id="hearq" type="button" aria-label="Hear it">🔊</button><span>Sum ${r+1} of ${R}</span></div></div>`;
  $('hearq').onclick=()=>say(q,.85);later(()=>say(q,.9,false,true),300);
  $('tip').textContent=sub&&a>10?`Start at ${a} and count back ${b}!`:!sub&&a>(EM>0||LL.noBig?10:6)?`Start at ${a} and count on ${b} more!`:r===0?LL.addTip:sub?(IT.subTip||`${IT.pet} ate the faded ${IT.n}. Count the ones that are left!`):`Count all the ${IT.n} together!`;
  let miss=0;
  pg.querySelectorAll('[data-a]').forEach(bt=>bt.onclick=()=>{
   if(+bt.dataset.a===ans){
    bt.classList.add('ok');$('eq').textContent=eq(ans);const rc=bt.getBoundingClientRect();sparkle(rc.left+rc.width/2,rc.top+rc.height/2,14);chime([784,988,1175]);
    noteStat('mth',sub?'sub':'add',miss===0);$('tip').textContent=`Yes! ${eq(ans)}. Clever ${KID()}!`;pg.querySelectorAll('[data-a]').forEach(x=>x.onclick=null);r++;
    if(r<R)later(round,1500);
    else later(()=>{adapt('math',tm);coinRain(14);if(!done.has(at)){done.add(at);addCoins(effortCoins(tm))}$('next').hidden=false;$('tip').textContent=tm>=4?'You did it! Next time, count carefully before you tap to win more coins.':LL.addWin},1200);
   } else {
    miss++;tm++;bt.classList.remove('no');void bt.offsetWidth;bt.classList.add('no');chime([330,262],.1);
    $('tip').textContent='Not quite. Touch each one and count them one by one!';
    if(miss===(EM>0?1:2)){const big=pg.querySelector('.bign'),fs=[...pg.querySelectorAll('.pond .fish:not(.gone)')].filter(f=>!f.closest('.big'));const start=big?a:0,seq=fs.map((_,i)=>start+i+1);$('tip').textContent=big?`Let's count on together from ${a}!`:`Let's count them together!`;say((big?`${a}... `:'')+seq.join(', ')+'.',.8,false,false);fs.forEach((f,i)=>later(()=>{f.classList.add('cnt');later(()=>f.classList.remove('cnt'),500)},700+i*620));later(()=>{const h=pg.querySelector(`[data-a="${ans}"]`);if(h)h.classList.add('hint')},900+fs.length*620)}
   }
  });
 };
 round();
}

// ---------- extra game styles, rotated into levels for variety ----------
const gWin=(msg,k,tm)=>later(()=>{if(k)adapt(k,tm);coinRain(14);if(!done.has(at)){done.add(at);addCoins(effortCoins(tm))}$('next').hidden=false;$('tip').textContent=msg},1100);
const shuf=a=>[...a].sort(()=>Math.random()-.5),rndi=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
const okFx=el=>{const rc=el.getBoundingClientRect();sparkle(rc.left+rc.width/2,rc.top+rc.height/2,12);chime([784,988,1175])};
const noFx=el=>{el.classList.remove('no');void el.offsetWidth;el.classList.add('no');chime([330,262],.1)};
// sentence builder: tap the words in order to describe the picture
function buildGame(pg){
 const LL=LVL(),R=3,objs=Object.keys(RO()),PN=PET().n;let r=0,tm=0;
 const round=()=>{
  const o=objs[rndi(0,objs.length-1)],rl=RO()[o].rels||['in','on','by'],rel=rl[rndi(0,rl.length-1)],words=[PN,'is',rel,'the',o+'.'];let k=0,miss=0;
  pg.innerHTML=`<div class="ad"><p class="prompt">Make the sentence!</p><div class="pic bpic"><svg viewBox="0 0 200 160">${rscene(o,rel)}</svg></div>
   <div class="bline">${words.map((w,i)=>`<span class="bslot" data-i="${i}"></span>`).join('')}</div>
   <div class="phwords">${shuf(words.map((w,i)=>i)).map(i=>`<button class="phw bw" type="button" data-i="${i}">${esc(words[i])}</button>`).join('')}${E('read')<0?`<button class="phw bw" type="button" data-i="-1">${esc(['in','on','by','under','next'].find(x=>x!==rel&&!words.includes(x)))}</button>`:''}</div>
   <div class="adf"><span>Sentence ${r+1} of ${R}</span></div></div>`;
  $('tip').textContent=r===0?`Look at the picture. Tap the words in order to make a sentence about ${PN}!`:`Where is ${PN}? Build the sentence!`;
  if(E('read')>=1)later(()=>{[0,1].forEach(j=>{const b=pg.querySelector(`.bw[data-i="${j}"]`);if(b&&k===j)b.click()})},E('read')>=2?600:900);
  pg.querySelectorAll('.bw').forEach(b=>b.onclick=()=>{
   const i=+b.dataset.i;
   if(i===k){b.classList.add('used');b.onclick=null;const sl=pg.querySelector(`.bslot[data-i="${k}"]`);sl.textContent=words[k];sl.classList.add('f');chime([523+k*90],.15);k++;
    if(k===words.length){okFx(pg.querySelector('.bline'));say(words.join(' '),.85);r++;$('tip').textContent='You made a sentence! Super reading!';if(r<R)later(round,2000);else gWin(LL.readWin||'Super reading! Tap Next.','read',tm)}
    else miss=0}
   else{miss++;tm++;noFx(b);$('tip').textContent=k===0?`Sentences start with a capital letter. Who is the sentence about?`:`Which word comes after "${words[k-1]}"?`;if(miss>=2)pg.querySelector(`.bw[data-i="${k}"]`).classList.add('hint')}
  });
 };
 round();
}
// bubble pop: listen to the word, pop the right bubble
const CVCW=['cat','hat','mat','bat','sat','dog','log','fog','hog','sun','run','fun','bun','bug','hug','mug','rug','big','dig','pig','wig','hop','top','mop','pot','red','bed','fed','ten','hen','pen','pet','net','wet','jet','cup','pup','fan','van','can','man','map','tap','cap','sit','hit','pin','tin','fin','rat'];
function popGame(pg){
 if(LVL().phon&&LVL().phon.cvc)return blendGame(pg,{R:4,win:LVL().readWin});
 const LL=LVL(),R=LL.review&&LL.phon?Math.max(3,Math.min(6,LL.phon.check.length)):5;let r=0,tm=0;
 const P=LL.phon,sets=P?shuf([...(P.check||[]).map(c=>c.slice()),...P.words.map(w=>[w,...shuf(P.words.filter(x=>x!==w)).slice(0,2)])]):null;
 const mk=()=>{if(sets)return sets[r%sets.length];const t=CVCW[rndi(0,CVCW.length-1)],rime=CVCW.filter(w=>w!==t&&w.slice(1)===t.slice(1)),head=CVCW.filter(w=>w!==t&&w[0]===t[0]&&!rime.includes(w)),rest=CVCW.filter(w=>w!==t);
  const o=[t];[rime,head,rest,rest].forEach(a=>{const c=shuf(a).find(w=>!o.includes(w));if(c&&o.length<4)o.push(c)});return o};
 const ER=E('read');
 const round=()=>{
  let set=mk();if(!LL.review){if(ER>=1)set=set.slice(0,2);else if(ER<0){const pool=RON()?CVCW:(typeof livWords==='function'?livWords():CVCW);const ex=shuf(pool.filter(w=>!set.includes(w)&&Math.abs(w.length-set[0].length)<=1)).slice(0,ER<=-2?2:1);set=[...set,...ex]}}
  const t=set[0];let miss=0;
  pg.innerHTML=`<div class="ad"><p class="prompt">Pop the word you hear!</p><div class="bubbles">${shuf(set).map(w=>`<button class="bub" type="button" data-w="${w}">${esc(w)}</button>`).join('')}</div>
   <div class="adf"><button class="hear ic" id="hearw" type="button" aria-label="Hear it again">🔊</button><span>Bubble ${r+1} of ${R}</span></div></div>`;
  $('tip').textContent=r===0?'Listen carefully, then pop the bubble with that word!':'Listen... which word is it?';
  $('hearw').onclick=()=>say(t,.7,true);later(()=>say(t,.7,true,true),r===0?2600:400);
  pg.querySelectorAll('.bub').forEach(b=>b.onclick=()=>{
   if(b.dataset.w===t){noteWord(t,miss>0);noteStat('lit',LL.review?'review':'words',miss===0);okFx(b);b.classList.add('popd');pg.querySelectorAll('.bub').forEach(x=>x.onclick=null);r++;$('tip').textContent=`Pop! That says ${t}!`;if(r<R)later(round,1300);else gWin(LL.readWin||'Super reading! Tap Next.','read',tm)}
   else{miss++;tm++;noFx(b);$('tip').textContent=`That one says ${b.dataset.w}. Listen again!`;say(t,.7,true,true);if(miss>=2)pg.querySelector(`.bub[data-w="${t}"]`).classList.add('hint')}
  });
 };
 round();
}
// number line hop: start on a number and hop forwards or backwards
function hopGame(pg){
 const LL=LVL(),EM=E('math'),MX=Math.max(8,Math.min(RON()?12:20,(LL.addMax||10)-(EM>0?3:0)+(EM<0?-EM*3:0))),R=3,W=WORLDS[world];let r=0,tm=0;
 const round=()=>{
  const back=r!==1,b=rndi(2,EM>0?3:4),a=back?rndi(b+1,MX):rndi(1,MX-b),end=back?a-b:a+b,lo=Math.max(0,Math.min(Math.min(a,end)-rndi(0,2),MX-9)),nums=[...Array(10)].map((_,i)=>lo+i);
  let pos=a,h=0,miss=0;
  pg.innerHTML=`<div class="ad"><p class="prompt">Start at ${a}. Hop ${back?'back':'forward'} ${b}!</p>
   <div class="hline">${nums.map(n=>`<button class="hn${n===a?' st':''}" type="button" data-n="${n}">${n}</button>`).join('')}<div class="hopper" id="hopper"><svg viewBox="${W.gvb||'80 30 140 140'}"><use href="#${W.guide}" width="${W.gvb?200:300}" height="${W.gvb?170:470}"/></svg></div></div>
   <div class="eq" id="eq">${a} ${back?'−':'+'} ${b} = ?</div><div class="adf"><span>Hop ${r+1} of ${R}</span></div></div>`;
  const place=()=>{const el=pg.querySelector(`.hn[data-n="${pos}"]`),L=pg.querySelector('.hline').getBoundingClientRect(),e=el.getBoundingClientRect(),hp=$('hopper');hp.style.left=(e.left-L.left+e.width/2)+'px';hp.classList.remove('jump');void hp.offsetWidth;hp.classList.add('jump')};
  requestAnimationFrame(place);
  $('tip').textContent=back?`Tap the numbers to hop back one at a time. Count ${b} hops!`:`Tap the numbers to hop forward one at a time. Count ${b} hops!`;
  pg.querySelectorAll('.hn').forEach(bt=>bt.onclick=()=>{
   const n=+bt.dataset.n,want=back?pos-1:pos+1;
   if(h<b&&n===want){pos=n;h++;miss=0;bt.classList.add('vis');place();chime([523+h*110],.15);say(h===b?String(n):`${n}.`,.9);pg.querySelectorAll('.hint').forEach(x=>x.classList.remove('hint'));
    if(h===b){$('eq').textContent=`${a} ${back?'−':'+'} ${b} = ${end}`;okFx(bt);$('tip').textContent=`You landed on ${end}! ${a} ${back?'take away':'plus'} ${b} is ${end}.`;r++;if(r<R)later(round,2200);else gWin(LL.addWin||'Great hopping! Tap Next.','math',tm)}
    else $('tip').textContent=`Hop ${h}! Keep going.`}
   else if(h<b){miss++;tm++;noFx(bt);$('tip').textContent=back?`Hop back just one. What number comes before ${pos}?`:`Hop forward just one. What number comes after ${pos}?`;if(miss>=2)pg.querySelector(`.hn[data-n="${want}"]`).classList.add('hint')}
  });
 };
 round();
}
// memory match: turn over two cards to find a pair
function memGame(pg,mode){
 const LL=LVL(),EM=E('math'),MX=Math.max(6,Math.min(20,(LL.addMax||10)-(EM>0?3:0)));let tm=0;
 let pairs=[];
 if(mode==='dino'){const pool=shuf(LL.names||['trex','tri','stego','brachio']).slice(0,4);pairs=pool.map(sp=>[{k:sp,h:`<svg viewBox="0 30 300 190">${drawDino(sp)}</svg>`},{k:sp,h:`<span class="mn">${SPECIES[sp].n}</span>`,say:SPECIES[sp].n}])}
 else{const used=new Set();while(pairs.length<4){const sub=pairs.length%2===1&&LL.addSub!==false,a=rndi(2,MX-1),b=rndi(1,Math.min(5,sub?a-1:MX-a));if(b<1)continue;const ans=sub?a-b:a+b;if(used.has(ans)||ans>20)continue;used.add(ans);pairs.push([{k:ans,h:`<span>${a} ${sub?'−':'+'} ${b}</span>`,say:`${a} ${sub?'take away':'plus'} ${b}`},{k:ans,h:`<span>${ans}</span>`,say:String(ans)}])}}
 const cards=shuf(pairs.flat());let open=[],found=0,lock=false;
 pg.innerHTML=`<div class="ad"><p class="prompt">${mode==='dino'?`Match each ${CRE()} to its name!`:'Match each sum to its answer!'}</p><div class="mgrid">${cards.map((c,i)=>`<button class="mc" type="button" data-i="${i}">${c.h}</button>`).join('')}</div><div class="adf"><span id="mleft">4 pairs to find</span></div></div>`;
 $('tip').textContent=mode==='dino'?`Tap two cards to turn them over. Can you find a ${CRE()} and its name?`:'Tap two cards to turn them over. Find a sum and its answer!';
 pg.querySelectorAll('.mc').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.i,c=cards[i];if(lock||b.classList.contains('up')||b.classList.contains('ok'))return;
  b.classList.add('up');chime([660],.08);if(c.say)say(c.say,.85);open.push(b);
  if(open.length===2){const [x,y]=open,cx=cards[+x.dataset.i],cy=cards[+y.dataset.i];lock=true;
   if(cx.k===cy.k){later(()=>{x.classList.add('ok');y.classList.add('ok');okFx(y);found++;open=[];lock=false;$('mleft').textContent=found<4?`${4-found} ${4-found===1?'pair':'pairs'} to find`:'All pairs found!';$('tip').textContent=found<4?'A pair! Keep going.':'You found them all!';if(found===4)gWin(mode==='dino'?(LL.nameWin||'You know your dinos!'):(LL.addWin||'Great matching! Tap Next.'),mode==='dino'?'name':'math',Math.max(0,tm-4))},500)}
   else{tm++;later(()=>{x.classList.remove('up');y.classList.remove('up');open=[];lock=false;$('tip').textContent='Not a pair. Try to remember where they are!'},1300)}}
 });
}

// potion maker: mix two potions, sums make a rainbow
const POTC=['#ff6aa8','#5ab8ff','#7ae06a','#ffcf4a','#b388eb','#ff9a5a'];
const flask=(c,label,id)=>`<g ${id?`id="${id}" class="pl"`:''}><rect x="-9" y="-58" width="18" height="22" rx="3" fill="#e8f4ff" stroke="#9ab" stroke-width="2"/><rect x="-11" y="-62" width="22" height="7" rx="3" fill="#a8703a"/><circle cx="0" cy="-8" r="34" fill="#e8f4ff" stroke="#9ab" stroke-width="3"/><path d="M-31 -2 A32 32 0 0 0 31 -2 Q16 -10 0 -2 Q-16 6 -31 -2Z" fill="${c}"/><circle cx="-12" cy="-22" r="6" fill="#fff" opacity=".8"/><text x="0" y="8" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="24" fill="#2a1240">${label}</text></g>`;
function potionGame(pg){
 const LL=LVL(),EM=E('math'),lo=Math.max(1,(LL.addMin||4)-(EM<0?3:0)),hi=Math.max(lo+4,Math.min(20,(LL.addMax||12)-(EM>0?4:0)+(EM<0?0:0))),R=3;let r=0,tm=0;
 const round=()=>{
  const miss=r===2,sum=rndi(Math.max(lo,5),hi),a=rndi(2,sum-2),b=sum-a,ans=miss?b:sum,c1=POTC[rndi(0,2)],c2=POTC[rndi(3,5)];
  const opts=shuf([...new Set([ans,ans+1,Math.max(0,ans-1),ans+2,Math.max(0,ans-2)])].filter(x=>x>=0)).slice(0,3);if(!opts.includes(ans))opts[0]=ans;
  let tries=0;
  pg.innerHTML=`<div class="ad"><p class="prompt">${miss?`Make ${sum}! You have ${a}. Which potion do you need?`:`Mix the potions! ${a} + ${b} = ?`}</p>
   <svg class="potsc" id="potsc" viewBox="0 0 400 270" aria-hidden="true">
    <g class="rbw" fill="none" stroke-width="9" stroke-linecap="round">${['#ff5a6a','#ff9f2e','#ffe14a','#6ad06a','#5ab8ff','#9a6aff'].map((c,i)=>`<path class="rb" d="M${80+i*9} 170 A${120-i*9} ${120-i*9} 0 0 1 ${320-i*9} 170" stroke="${c}" style="animation-delay:${i*.08}s"/>`).join('')}</g>
    <g transform="translate(200 210)"><ellipse cx="0" cy="-18" rx="70" ry="13" fill="#2a2a3a"/><path d="M-66 -18 Q-74 46 -20 50 H20 Q74 46 66 -18Z" fill="#2a2a3a"/><ellipse id="liq" cx="0" cy="-18" rx="60" ry="9" fill="#5a4a6a"/>${[-30,-8,14,34].map(x=>`<circle class="bb" cx="${x}" cy="-24" r="${6+Math.abs(x)%5}" fill="#fff" opacity=".8"/>`).join('')}<path d="M-50 50 l-8 10 M50 50 l8 10" stroke="#2a2a3a" stroke-width="7" stroke-linecap="round"/></g>
    <g transform="translate(90 120)">${flask(c1,a,'pL')}</g>
    <g transform="translate(310 120)">${flask(c2,miss?'?':b,'pR')}</g>
    <g class="drip"><path d="M150 150 q4 14 0 24" stroke="${c1}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M250 150 q-4 14 0 24" stroke="${c2}" stroke-width="7" stroke-linecap="round" fill="none"/></g>
   </svg>
   <div class="pobs">${opts.map((n,i)=>`<button class="pob" type="button" data-a="${n}"><svg viewBox="-40 -66 80 112">${flask(miss?c2:POTC[(i+2)%6],n)}</svg></button>`).join('')}</div>
   <div class="adf"><span>Potion ${r+1} of ${R}</span></div></div>`;
  $('tip').textContent=r===0?`${GN()} needs your help to make a magic potion! ${a} plus ${b}. Tap the potion with the answer.`:miss?`Count on from ${a} until you get to ${sum}. How many did you count?`:`Mix ${a} and ${b}! Count on from the bigger number.`;
  pg.querySelectorAll('.pob').forEach(bt=>bt.onclick=()=>{
   const n=+bt.dataset.a;
   if(n===ans){pg.querySelectorAll('.pob').forEach(x=>x.onclick=null);bt.style.visibility='hidden';
    if(miss){const t=$('pR').querySelector('text');if(t)t.textContent=b}
    const sc=$('potsc');chime([660,880],.12);$('pL').classList.add('pourL');$('pR').classList.add('pourR');
    later(()=>{sc.classList.add('mix');chime([523,659,784],.1)},700);
    later(()=>{const lq=$('liq');lq.style.fill=POTC[rndi(0,5)];sc.classList.add('boil');$('pL').classList.remove('pourL');$('pR').classList.remove('pourR');sc.classList.remove('mix')},1300);
    later(()=>{sc.classList.add('rain');okFx(sc);chime([784,988,1175,1568]);$('tip').textContent=`Magic! ${a} plus ${b} makes ${sum}!`;say(`${a} plus ${b} makes ${sum}!`,.9)},1900);
    r++;if(r<R)later(round,4200);else later(()=>gWin(LL.addWin||'Magic potions! Tap Next.','math',tm),3200)}
   else{tries++;tm++;noFx(bt);$('tip').textContent=miss?`Not quite. Start at ${a} and count on until you reach ${sum}.`:`Not quite! Start at ${Math.max(a,b)} and count on ${Math.min(a,b)} more.`;if(tries>=2)pg.querySelector(`.pob[data-a="${ans}"]`).classList.add('hint')}
  });
 };
 round();
}
// ---------- homophones: words that sound the same ----------
const HOMO=[
 {w:['deer','dear'],p:['🦌','💌'],m:['an animal with antlers','a kind word for someone you love, like in a letter']},
 {w:['sun','son'],p:['☀️','👦'],m:['the big bright star in the sky','a boy in a family']},
 {w:['sea','see'],p:['🌊','👀'],m:['lots and lots of salty water','what you do with your eyes']},
 {w:['pear','pair'],p:['🍐','🧦'],m:['a juicy fruit','two things that go together']},
 {w:['knight','night'],p:['🛡️','🌙'],m:['a brave helper of the king, with a sword and shield','when it is dark and we go to sleep']},
 {w:['bee','be'],p:['🐝','😊'],m:['a buzzy insect that makes honey','a small word for how you are, like kind or happy']},
 {w:['hear','here'],p:['👂','📍'],m:['what you do with your ears','this place, right where we are']},
 {w:['blue','blew'],p:['🔵','💨'],m:['the colour of the sky','what the wind did']},
 {w:['tail','tale'],p:['🐒','📖'],m:['the long part at the back of an animal','a story']},
 {w:['eight','ate'],p:['8️⃣','🍽️'],m:['the number 8','what you did when you had your dinner']},
 {w:['hare','hair'],p:['🐇','💇‍♀️'],m:['an animal like a big rabbit','what grows on your head']},
 {w:['won','one'],p:['🏆','1️⃣'],m:['what you did when you came first','the number 1']}
];
function homoGame(pg){
 const H=save.homo=save.homo||{n:0,seen:{}};H.n++;keep();const ER=E('read');let tm=0;
 const key=it=>it.w.join('/');const seen=it=>H.seen[key(it)]||0;
 const pairs=shuf([...HOMO]).sort((a,b)=>seen(a)-seen(b)).slice(0,2);
 // No fill-the-gap sentences (Kat, Jan 1 2027): each word is matched to its picture, or to what it means.
 const plan=[];
 const addPair=it=>{if(seen(it)<2)plan.push({t:'teach',it});plan.push({t:'pic',it,k:0});plan.push({t:'mean',it,k:1});H.seen[key(it)]=seen(it)+1};
 if(H.n===1)plan.push({t:'intro'});
 addPair(pairs[0]);addPair(pairs[1]);
 keep();let step=0;
 const big=(e,cls='')=>`<span class="hme ${cls}">${e}</span>`;
 const wordCard=(it,i)=>`<div class="hmw"><button class="hmpic" type="button" data-say="${i}">${big(it.p[i])}</button><b>${esc(it.w[i])}</b><small>${esc(it.m[i])}</small></div>`;
 const next=()=>{step++;if(step<plan.length)show();else{gWin(`You know your sound-alike words, ${KID()}!`,'read',tm)}};
 const show=()=>{const s=plan[step],it=s.it;
  if(s.t==='intro'){
   pg.innerHTML=`<div class="ad hm"><p class="prompt">Sound-alike words!</p><div class="hmcard"><p>Some words <b>sound the same</b>, but they are <b>spelled differently</b> and <b>mean different things</b>. They are called <b>homophones</b>.</p><div class="hmrow">${wordCard(HOMO[0],0)}${wordCard(HOMO[0],1)}</div></div><div class="pbtns"><button class="big" id="hmgo" type="button">Let's try! ➜</button></div></div>`;
   $('tip').textContent='Tap each picture to hear the word. They sound exactly the same!';
   later(()=>say('Some words sound the same, but they are spelled differently, and mean different things. They are called homophones! Deer, the animal. And dear, like in a letter.',.85),300);
   pg.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>say(HOMO[0].w[+b.dataset.say],.8));$('hmgo').onclick=next;return}
  if(s.t==='teach'){
   const three=it.w.length===3;
   pg.innerHTML=`<div class="ad hm"><p class="prompt">${three?'Three words that sound the same!':`${esc(it.w[0])} and ${esc(it.w[1])} sound the same!`}</p><div class="hmcard"><div class="hmrow">${it.w.map((_,i)=>wordCard(it,i)).join('')}</div></div><div class="pbtns"><button class="big" id="hmgo" type="button">Got it! ➜</button></div></div>`;
   $('tip').textContent=three?'There, their and they\'re all sound the same. Look at what each one means!':'They sound the same, but look at the spelling and the meaning!';
   later(()=>say(three?'There, their, and they\'re all sound the same. There means a place. Their means it belongs to them. They\'re means they are.':`${it.w[0]}, ${it.m[0]}. And ${it.w[1]}, ${it.m[1]}.`,.85),300);
   pg.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>say(it.w[+b.dataset.say],.8));$('hmgo').onclick=next;return}
  const k=s.k,ans=it.w[k],mean=s.t==='mean';let miss=0;
  const opts=shuf([...it.w]);
  pg.innerHTML=`<div class="ad hm"><p class="prompt">${mean?'Which spelling means this?':'Which word matches the picture?'}</p><div class="hmq">${big(it.p[k],'hmbig')}${mean?`<p class="hms">${esc(it.m[k])}</p>`:''}</div><div class="ans">${opts.map(o=>`<button class="stone hmb" type="button" data-a="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="adf"><button class="hear ic" id="hmhear" type="button" aria-label="Hear it">🔊</button></div></div>`;
  const readQ=()=>say(mean?`Which spelling means ${it.m[k]}?`:ans,.85);$('hmhear').onclick=readQ;
  $('tip').textContent=mean?`They sound the same! Which spelling means ${it.m[k]}?`:'They all sound the same! Which spelling goes with the picture?';
  later(readQ,300);
  pg.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const v=b.dataset.a;
   if(v===ans){b.classList.add('ok');const r=b.getBoundingClientRect();sparkle(r.left+r.width/2,r.top+r.height/2,12);chime([784,988,1175]);noteStat('lit','homo',miss===0);
    $('tip').textContent=`Yes! ${ans}: ${it.m[k]}.`;say(`Yes! ${ans}. ${it.m[k]}.`,.9);pg.querySelectorAll('[data-a]').forEach(x=>x.onclick=null);later(next,2200)}
   else{miss++;tm++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');chime([330,262],.1);const j=it.w.indexOf(v);
    $('tip').textContent=`That spelling means ${it.m[j]}. Look again!`;say(`${v} means ${it.m[j]}. Try again!`,.9);
    if(miss>=(ER>0?1:2)){const h=pg.querySelector(`[data-a="${CSS.escape(ans)}"]`);if(h)h.classList.add('hint')}}})};
 show();
}
// ---------- Telling the time (Livia): o'clock -> half past -> quarter past/to -> five minutes ----------
const CLK_LV=["o'clock",'half past','quarter past and quarter to','five-minute times'];
function clockSvg(h,m,cls=''){
 const ha=((h%12)+m/60)*30,ma=m*6;let nums='',ticks='';
 for(let i=1;i<=12;i++){const a=i*Math.PI/6;nums+=`<text x="${(100+Math.sin(a)*70).toFixed(1)}" y="${(100-Math.cos(a)*70+8).toFixed(1)}">${i}</text>`}
 for(let i=0;i<60;i++){const a=i*Math.PI/30,r1=i%5?87:82;ticks+=`<line x1="${(100+Math.sin(a)*r1).toFixed(1)}" y1="${(100-Math.cos(a)*r1).toFixed(1)}" x2="${(100+Math.sin(a)*91).toFixed(1)}" y2="${(100-Math.cos(a)*91).toFixed(1)}" stroke-width="${i%5?1.4:3}"/>`}
 return `<svg class="clk ${cls}" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" fill="#f7a8c8"/><circle cx="100" cy="100" r="93" fill="#fffdf6"/><g stroke="#8a6a8a" stroke-linecap="round">${ticks}</g><g text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="21" fill="#4a2a5a">${nums}</g><line x1="100" y1="100" x2="100" y2="54" stroke="#2b5fb8" stroke-width="10" stroke-linecap="round" transform="rotate(${ha.toFixed(1)} 100 100)"/><line x1="100" y1="100" x2="100" y2="22" stroke="#e24a6a" stroke-width="5.5" stroke-linecap="round" transform="rotate(${ma} 100 100)"/><circle cx="100" cy="100" r="7.5" fill="#4a2a5a"/></svg>`}
const hr12=x=>((x-1+120)%12)+1;
const tWords=(h,m)=>m===0?`${h} o'clock`:m===30?`half past ${h}`:m===15?`quarter past ${h}`:m===45?`quarter to ${hr12(h+1)}`:m<30?`${m} past ${h}`:`${60-m} to ${hr12(h+1)}`;
const tDig=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;
function clockGame(pg){
 const C=save.clk=save.clk||{lv:0,w:0,t:-1};const EM=E('math'),lv=Math.max(0,(C.lv||0)-(EM>=1?1:0));let tm=0,q=0;
 const mins=[[0],[0,30,30],[15,45,30,15,45],[5,10,20,25,35,40,50,55,15,45]][lv];
 const pick=()=>{for(let i=0;i<40;i++){const h=rndi(1,12),m=mins[rndi(0,mins.length-1)],d=Math.abs((((h%12)+m/60)*30-m*6+720)%360);if(Math.min(d,360-d)>=24)return [h,m]}return [rndi(1,12),0]};
 const near=([h,m])=>{const all=[[hr12(h+1),m],[hr12(h-1),m]];const ms=[...new Set([0,30,15,45,...mins])].filter(x=>x!==m);ms.forEach(x=>all.push([h,x]));if(m===45||m===15)all.unshift([hr12(m===45?h+1:h-1),m===45?15:45]);return all};
 const opts=t=>{const out=[t],key=x=>tWords(...x);const pool=near(t).filter(x=>lv>0||x[1]===0);for(const x of shuf(pool.slice(0,3)).concat(shuf(pool))){if(out.length>=3)break;if(!out.some(o=>key(o)===key(x)))out.push(x)}while(out.length<3){const x=[rndi(1,12),t[1]];if(!out.some(o=>key(o)===key(x)))out.push(x)}return shuf(out)};
 const types=lv>=2?shuf(['read','find','dig','read']):lv===1?shuf(['read','find','read','find']):['read','find','read','find'];
 const teach=()=>{const ex=[[3,0],[3,30],[4,15],[4,20]][lv];
  pg.innerHTML=`<div class="ad tclk"><p class="prompt">Telling the time: ${esc(CLK_LV[lv])}</p><div class="clkteach">${lv===2?clockSvg(4,15,'mid')+clockSvg(4,45,'mid'):clockSvg(...ex,'mid')}<div class="clkkey"><p><i class="hb"></i><b>Short blue hand</b> shows the <b>hour</b>.</p><p><i class="hr"></i><b>Long red hand</b> shows the <b>minutes</b>.</p><p class="clksay">${esc(lv===2?'quarter past 4 and quarter to 5':tWords(...ex))}</p></div></div><div class="pbtns"><button class="big" id="ckgo" type="button">Let's try! ➜</button></div></div>`;
  const T=["The short blue hand shows the hour. The long red hand shows the minutes. When the long hand points straight up to the 12, it is o'clock! This clock says 3 o'clock.","When the long red hand points straight down to the 6, half the hour has gone. We say half past! The short hand is halfway between two numbers. This clock says half past 3.","When the long hand points to the 3, it is quarter past. When it points to the 9, it is quarter to the next hour. These clocks say quarter past 4, and quarter to 5.","Each number is 5 minutes for the long red hand. Count in fives as it goes round: 5, 10, 15, 20! This clock says 20 past 4."][lv];
  $('tip').textContent=lv===0?'The short hand shows the hour. The long hand points to 12 for o\'clock!':lv===1?'Long hand down at the 6 means half past!':lv===2?'Long hand at 3: quarter past. Long hand at 9: quarter to!':'Count in fives around the clock for the long hand!';
  later(()=>say(T,.85),300);$('ckgo').onclick=()=>{C.t=lv;keep();round()}};
 const round=()=>{const ty=types[q],t=pick(),O=opts(t);let miss=0;const ans=tWords(...t);
  const body=ty==='find'?`<div class="clkrow">${O.map(o=>`<button class="clkb" type="button" data-a="${esc(tWords(...o))}">${clockSvg(...o)}</button>`).join('')}</div>`
   :`<div class="clkone">${clockSvg(...t,'clkbig')}</div><div class="ans">${O.map(o=>{const w=ty==='dig'?tDig(...o):tWords(...o);return `<button class="stone tword" type="button" data-a="${esc(tWords(...o))}">${esc(w)}</button>`}).join('')}</div>`;
  pg.innerHTML=`<div class="ad tclk"><p class="prompt">${ty==='find'?`Find the clock that says <b>${esc(ans)}</b>`:ty==='dig'?'Which digital time matches the clock?':'What time is it?'}</p>${body}<div class="adf"><button class="hear ic" id="ckhear" type="button" aria-label="Hear it">🔊</button><span>Clock ${q+1} of ${types.length}</span></div></div>`;
  const ask=()=>say(ty==='find'?`Find the clock that says ${ans}`:ty==='dig'?'Which digital time matches the clock?':'What time is it?',.88);$('ckhear').onclick=ask;
  $('tip').textContent=ty==='find'?'Look at where the long red hand points first, then the short blue hand.':ty==='dig'?`On a digital clock, the hour comes first, then the minutes. ${t[1]===30?'Half past is :30.':t[1]===15?'Quarter past is :15.':t[1]===45?'Quarter to is :45.':''}`:'Long red hand first: where is it pointing? Then the short blue hand.';
  later(ask,250);
  pg.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{
   if(b.dataset.a===ans){b.classList.add('ok');okFx(b);noteStat('mth','clock',miss===0);pg.querySelectorAll('[data-a]').forEach(x=>x.onclick=null);
    const msg=`Yes! It's ${ans}${ty==='dig'?', '+tDig(...t).replace(':',' ')+' on a digital clock':''}!`;$('tip').textContent=msg;say(msg,.9);q++;if(q<types.length)later(round,2000);else finish()}
   else{miss++;tm++;noFx(b);const m=t[1];
    const hint=m===0?"The long red hand points straight up to 12 for o'clock.":m===30?'Half past: the long hand points down to the 6.':m===15?'Quarter past: the long hand points to the 3.':m===45?'Quarter to: the long hand points to the 9, and the short hand is nearly at the next number.':`Count in fives to where the long hand points.`;
    $('tip').textContent=`Not quite. ${hint} Then look at the short blue hand.`;
    if(miss>=2){const h=pg.querySelector(`[data-a="${CSS.escape(ans)}"]`);if(h)h.classList.add('hint')}}})};
 const finish=()=>{let up=false;if(!DEV()){if(tm<=1)C.w=(C.w||0)+1;if(C.w>=2&&(C.lv||0)<3){C.lv=(C.lv||0)+1;C.w=0;up=true}keep()}
  gWin(up?`You can tell the time to ${CLK_LV[C.lv-1]}! Next time: ${CLK_LV[C.lv]}!`:`Super time-telling, ${KID()==='boy'?'clever boy':'clever girl'}!`,null,tm);if(up)later(()=>say(`Wow! Next time, you will learn ${CLK_LV[C.lv]}!`,.9),1300)};
 if(C.t!==lv)teach();else round();
}

// ---------- Australian coins (Livia): name them -> count them -> pay at the shop -> dollars ----------
const COINS={5:{d:19.4,t:'5c',s:'5 cents'},10:{d:23.6,t:'10c',s:'10 cents'},20:{d:28.5,t:'20c',s:'20 cents'},50:{d:31.5,t:'50c',s:'50 cents',poly:1},100:{d:25,t:'$1',s:'1 dollar',g:1},200:{d:20.5,t:'$2',s:'2 dollars',g:1}};
const COIN_LV=['naming the coins','counting coins','paying at the shop','dollars and cents'];
const mny=c=>c<100?c+'c':'$'+Math.floor(c/100)+(c%100?'.'+String(c%100).padStart(2,'0'):'');
const mnySay=c=>c<100?c+' cents':Math.floor(c/100)+(c>=200?' dollars':' dollar')+(c%100?' '+(c%100):'');
function coinSvg(v){const c=COINS[v],S=2.9,R=c.d*S/2,W=Math.ceil(R*2+4),cx=W/2;const g=c.g?['#fff0b0','#e8b840','#a87a18','#7a5410']:['#ffffff','#d6dbe2','#98a2ae','#4a5562'];
 const shape=(r,a)=>c.poly?`<path ${a} d="${[...Array(12)].map((_,i)=>{const t=i*Math.PI/6+Math.PI/12;return (i?'L':'M')+(cx+Math.sin(t)*r).toFixed(1)+' '+(cx-Math.cos(t)*r).toFixed(1)}).join(' ')}Z"/>`:`<circle ${a} cx="${cx}" cy="${cx}" r="${r.toFixed(1)}"/>`;
 return `<svg class="aucoin" viewBox="0 0 ${W} ${W}" width="${W}" height="${W}" aria-hidden="true"><defs><radialGradient id="cg${v}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${g[0]}"/><stop offset=".55" stop-color="${g[1]}"/><stop offset="1" stop-color="${g[2]}"/></radialGradient></defs>${shape(R,`fill="url(#cg${v})" stroke="${g[2]}" stroke-width="2"`)}${shape(R*.82,`fill="none" stroke="${g[2]}" stroke-width="1.5" stroke-dasharray="2 2.5" opacity=".7"`)}<text x="${cx}" y="${(cx+R*.28).toFixed(1)}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="${(R*(c.t.length>2?.62:.75)).toFixed(1)}" fill="${g[3]}">${c.t}</text></svg>`}
function coinGame(pg){
 const M=save.coin=save.coin||{lv:0,w:0,t:-1};const EM=E('math'),lv=Math.max(0,(M.lv||0)-(EM>=1?1:0));let tm=0,q=0;
 const ITEMS=[['🍎','apple'],['🍌','banana'],['🧁','cupcake'],['🍭','lollipop'],['🎈','balloon'],['🖍️','crayon'],['🍪','cookie'],['🧃','juice box'],['🎀','ribbon'],['🦄','unicorn sticker'],['🍓','strawberry'],['⭐','star badge']];
 const types=[['find','more','find','more'],['count','count','more','count'],['count','pay','count','pay'],['count$','pay$','count','pay$']][lv];
 const teach=()=>{const T=["These are Australian coins. The silver ones are 5, 10, 20 and 50 cents. The gold ones are 1 dollar and 2 dollars. Here's a funny thing: the 2 dollar coin is smaller than the 1 dollar coin, but it is worth more!","To count coins, start with the biggest coin, then count on. 20, then 10 more makes 30, then 5 more makes 35 cents!","At the shop, tap coins to put them in the purse until you have exactly the right amount. If you put in too much, tap a coin in the purse to take it back.","100 cents makes 1 dollar! Count the dollars first, then count on the cents. 2 dollars, and 50 cents, makes 2 dollars 50."][lv];
  pg.innerHTML=`<div class="ad tcoin"><p class="prompt">Money: ${esc(COIN_LV[lv])}</p><div class="cteach">${(lv===1?[20,10,5]:lv===3?[200,50]:[5,10,20,50,100,200]).map(v=>`<span class="cw">${coinSvg(v)}<small>${COINS[v].s}</small></span>`).join('')}</div><p class="clksay">${esc(lv===0?'The $2 coin is smaller than the $1 coin, but it is worth more!':lv===1?'20c + 10c + 5c = 35c':lv===2?'Tap coins until you have the exact price.':'$2 and 50c makes $2.50')}</p><div class="pbtns"><button class="big" id="cngo" type="button">Let's try! ➜</button></div></div>`;
  $('tip').textContent=lv===0?'Silver coins are cents. Gold coins are dollars!':lv===1?'Start with the biggest coin, then count on!':lv===2?'Pay exactly the right amount!':'100 cents makes 1 dollar!';
  pg.querySelectorAll('.cw').forEach((e,i)=>e.onclick=()=>say(e.querySelector('small').textContent,.85));
  later(()=>say(T,.85),300);$('cngo').onclick=()=>{M.t=lv;keep();round()}};
 const win=(b,msg)=>{if(b){b.classList.add('ok');okFx(b)}else chime([784,988,1175]);pg.querySelectorAll('[data-a],.cbtn,.pcoin').forEach(x=>x.onclick=null);$('tip').textContent=msg;say(msg,.9);q++;if(q<types.length)later(round,2100);else finish()};
 const opt3=(ans,cands)=>{const o=[ans];for(const c of shuf(cands))if(o.length<3&&c>0&&!o.includes(c))o.push(c);let k=5;while(o.length<3){if(!o.includes(ans+k))o.push(ans+k);k+=5}return shuf(o)};
 const round=()=>{const ty=types[q];let miss=0;const head=(p)=>`<p class="prompt">${p}</p>`,foot=`<div class="adf"><button class="hear ic" id="cnhear" type="button" aria-label="Hear it">🔊</button><span>Question ${q+1} of ${types.length}</span></div>`;
  const wrong=(b,ans,tip)=>{miss++;tm++;noFx(b);$('tip').textContent=tip;if(miss>=2&&ans!=null){const h=pg.querySelector(`[data-a="${ans}"]`);if(h)h.classList.add('hint')}};
  let ask='';
  if(ty==='find'){const all=[5,10,20,50,100,200],ans=all[rndi(0,5)],show=shuf([ans,...shuf(all.filter(v=>v!==ans)).slice(0,3)]);ask=`Tap the ${COINS[ans].s} coin`;
   pg.innerHTML=`<div class="ad tcoin">${head(`Tap the <b>${COINS[ans].s}</b> coin`)}<div class="crow">${show.map(v=>`<button class="cpick" type="button" data-a="${v}">${coinSvg(v)}</button>`).join('')}</div>${foot}</div>`;
   $('tip').textContent='Look at the number on each coin!';
   pg.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const v=+b.dataset.a;if(v===ans){noteStat('mth','coin',miss===0);win(b,`Yes! That's ${COINS[ans].s}${ans===200?'. Small, but worth the most!':ans===50?'. It has 12 sides!':'!'}`)}else wrong(b,ans,`That one is ${COINS[v].s}. Find ${COINS[ans].s}!`)})}
  else if(ty==='more'){const pairs=[[200,100],[5,50],[10,100],[20,200],[50,100],[5,20],[10,50],[200,50]],pr=shuf(pairs[rndi(0,pairs.length-1)]),ans=Math.max(...pr);ask='Which coin is worth more?';
   pg.innerHTML=`<div class="ad tcoin">${head('Which coin is worth <b>more</b>?')}<div class="crow">${pr.map(v=>`<button class="cpick" type="button" data-a="${v}">${coinSvg(v)}</button>`).join('')}</div>${foot}</div>`;
   $('tip').textContent='Careful! A bigger coin is not always worth more.';
   pg.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const v=+b.dataset.a;if(v===ans){noteStat('mth','coin',miss===0);win(b,`Yes! ${COINS[ans].s} is worth more than ${COINS[Math.min(...pr)].s}!`)}else wrong(b,ans,`${COINS[v].s} is worth less. Look at the numbers, not the size!`)})}
  else if(ty==='count'||ty==='count$'){let cs;if(ty==='count$'){cs=[...Array(rndi(1,2))].map(()=>[100,200][rndi(0,1)]);[...Array(rndi(1,2))].forEach(()=>cs.push([10,20,50][rndi(0,2)]))}else{const n=lv>=2?rndi(3,4):rndi(2,3);cs=[...Array(n)].map(()=>[5,10,10,20,20,50][rndi(0,lv>=2?5:4)])}
   cs.sort((a,b)=>b-a);const ans=cs.reduce((a,b)=>a+b,0),O=opt3(ans,[ans+5,ans-5,ans+10,ans-10,cs.length,ans+100,ans-100].filter(x=>ty==='count$'||x<100||x===ans));ask='How much money is there?';
   pg.innerHTML=`<div class="ad tcoin">${head('How much money is there?')}<div class="crow cpile">${cs.map(v=>`<span class="cpile1">${coinSvg(v)}</span>`).join('')}</div><div class="ans">${O.map(o=>`<button class="stone tword" type="button" data-a="${o}">${mny(o)}</button>`).join('')}</div>${foot}</div>`;
   $('tip').textContent='Start with the biggest coin, then count on!';
   pg.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const v=+b.dataset.a;if(v===ans){noteStat('mth','coin',miss===0);let run=0;const steps=cs.map(c=>mny(run+=c));win(b,`Yes! ${steps.join(', ')}. That's ${mnySay(ans)}!`)}else wrong(b,ans,v===cs.length?`There are ${cs.length} coins, but each coin is worth a different amount. Count on from the biggest!`:`Not quite. Start with ${COINS[cs[0]].s}, then count on.`)})}
  else{const dol=ty==='pay$',it=ITEMS[rndi(0,ITEMS.length-1)],price=dol?rndi(10,30)*10:rndi(2,19)*5,tray=dol?[10,20,50,100,200]:[5,10,20,50];let purse=[],over=false;ask=`The ${it[1]} costs ${mnySay(price)}. Put in exactly the right money.`;
   pg.innerHTML=`<div class="ad tcoin">${head(`The ${esc(it[1])} costs <b>${mny(price)}</b>`)}<div class="shop"><div class="shopit"><span class="hme">${it[0]}</span><b class="ptag">${mny(price)}</b></div><div class="purse" id="purse"><span class="pempty">Tap coins to pay</span></div></div><p class="ptot">In the purse: <b id="ptot">0c</b></p><div class="ctray">${tray.map(v=>`<button class="cbtn" type="button" data-v="${v}">${coinSvg(v)}</button>`).join('')}</div>${foot}</div>`;
   $('tip').textContent='Tap coins to put them in the purse. Make it exactly the price!';
   const draw=()=>{const P=$('purse'),tot=purse.reduce((a,b)=>a+b,0);P.innerHTML=purse.length?purse.map((v,i)=>`<button class="pcoin" type="button" data-i="${i}">${coinSvg(v)}</button>`).join(''):'<span class="pempty">Tap coins to pay</span>';$('ptot').textContent=mny(tot);
    P.querySelectorAll('.pcoin').forEach(b=>b.onclick=()=>{purse.splice(+b.dataset.i,1);chime([523]);draw()});
    if(tot===price){noteStat('mth','coin',miss===0);win(null,`Perfect! ${purse.map(mny).join(' + ')} makes ${mny(price)}. Here is your ${it[1]}!`)}
    else if(tot>price){if(!over){over=true;miss++;tm++}$('tip').textContent=`That's ${mny(tot)}, too much! Tap a coin in the purse to take it back.`;chime([330,262],.1)}
    else{over=false;$('tip').textContent=`${mny(tot)} so far. You need ${mny(price-tot)} more.`}};
   pg.querySelectorAll('.cbtn').forEach(b=>b.onclick=()=>{if(purse.length>=10)return;purse.push(+b.dataset.v);purse.sort((a,c)=>c-a);chime([880]);draw()})}
  $('cnhear').onclick=()=>say(ask,.88);later(()=>say(ask,.88),250)};
 const finish=()=>{let up=false;if(!DEV()){if(tm<=1)M.w=(M.w||0)+1;if(M.w>=2&&(M.lv||0)<3){M.lv=(M.lv||0)+1;M.w=0;up=true}keep()}
  gWin(up?`You are a money expert! Next time: ${COIN_LV[M.lv]}!`:'Super money skills!',null,tm);if(up)later(()=>say(`Next time: ${COIN_LV[M.lv]}!`,.9),1300)};
 if(M.t!==lv)teach();else round();
}

// ---------- Number bonds with a ten-frame (Ronan): how many more to make 10? ----------
function bondGame(pg){
 const EM=E('math');let r=0,tm=0;const R=cur==='p'?4:3;const B=save.bond=save.bond||{n:0};B.n++;keep();
 const noun=world==='ocean'?'shells':world==='deepsea'?'pearls':world==='ice'?'snowballs':world==='robo'?'bolts':(world==='monster'||world==='clash')?'crystals':'eggs';
 const egg=(x,y,c)=>`<g transform="translate(${x} ${y})"><ellipse rx="14" ry="17" fill="${c[0]}" stroke="${c[1]}" stroke-width="2.5"/><circle cx="-5" cy="-5" r="3" fill="${c[1]}" opacity=".5"/><circle cx="5" cy="4" r="2.4" fill="${c[1]}" opacity=".5"/><ellipse cx="-5" cy="-9" rx="4" ry="2.4" fill="#fff" opacity=".7"/></g>`;
 const A=['#fff3d6','#b88a3e'],Bc=['#ffd24a','#d08a10'];
 const frame=(n,T,fill)=>{const fr=T===20?2:1,per=T===5?5:10,rows=T===5?1:2,W=fr*5*46+(fr-1)*20+10,H=rows*46+10;let g=`<svg class="tenf" viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
  for(let f=0;f<fr;f++){const ox=5+f*(5*46+20);g+=`<rect x="${ox}" y="5" width="${5*46}" height="${rows*46}" rx="8" fill="#f4e6c8" stroke="#8a5a2a" stroke-width="3"/>`;
   for(let i=0;i<per;i++){const k=f*per+i,cx=ox+23+(i%5)*46,cy=5+23+Math.floor(i/5)*46;g+=`<rect x="${cx-21}" y="${cy-21}" width="42" height="42" rx="6" fill="#fffaf0" stroke="#d6b88a" stroke-width="1.5" stroke-dasharray="${k<n?'0':'4 3'}"/>`;
    if(k<n)g+=egg(cx,cy,A);else if(fill)g+=`<g class="bfill" style="animation-delay:${(k-n)*.18}s">${egg(cx,cy,Bc)}</g>`}}
  return g+'</svg>'};
 const round=()=>{const T=EM>=1?5:(EM<0&&r%2===1)?20:10,n=T===5?rndi(1,4):T===10?rndi(1,9):rndi(11,18),ans=T-n;let miss=0;
  const O=[ans];for(const c of shuf([ans-1,ans+1,ans-2,ans+2,n]))if(O.length<3&&c>=0&&c<=T&&!O.includes(c))O.push(c);O.sort(()=>Math.random()-.5);
  const draw=fill=>`<div class="ad bond"><p class="prompt">There ${n===1?'is':'are'} <b>${n}</b> ${n===1?noun.slice(0,-1):noun}. How many more to make <b>${T}</b>?</p><div class="bfr">${frame(n,T,fill)}</div><p class="beq" id="beq">${n} + <span class="bnq">?</span> = ${T}</p><div class="ans">${O.map(o=>`<button class="stone" type="button" data-a="${o}">${o}</button>`).join('')}</div><div class="adf"><button class="hear ic" id="bdhear" type="button" aria-label="Hear it">🔊</button><span>Box ${r+1} of ${R}</span></div></div>`;
  pg.innerHTML=draw(false);
  const ask=()=>say(`There ${n===1?'is':'are'} ${n} ${n===1?noun.slice(0,-1):noun}. How many more to make ${T}?`,.85);$('bdhear').onclick=ask;later(ask,250);
  $('tip').textContent=r===0&&B.n<=2?`A full box holds ${T}. Count the empty spaces to find how many more!`:'Count the empty spaces!';
  pg.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const v=+b.dataset.a;
   if(v===ans){okFx(b);noteStat('mth','bond',miss===0);pg.querySelectorAll('[data-a]').forEach(x=>x.onclick=null);
    pg.querySelector('.bfr').innerHTML=frame(n,T,true);const q=pg.querySelector('.bnq');q.textContent=ans;q.classList.add('ok');b.classList.add('ok');
    const msg=`Yes! ${n} and ${ans} make ${T}!`;$('tip').textContent=msg;say(`Yes! ${n} plus ${ans} makes ${T}!`,.9);r++;if(r<R)later(round,2400);else gWin(`You are a number bond champion, ${KID()==='girl'?'clever girl':'clever boy'}!`,'math',tm)}
   else{miss++;tm++;noFx(b);$('tip').textContent=v===n?`${n} is how many ${noun} are in the box. How many EMPTY spaces are there?`:`Not quite. Point at each empty space and count them!`;
    if(miss>=2){const h=pg.querySelector(`[data-a="${ans}"]`);if(h)h.classList.add('hint')}}})};
 round();
}

// play time: minutes counted only while the child is tapping
let lastAct=Date.now();['pointerdown','keydown'].forEach(e=>document.addEventListener(e,()=>{lastAct=Date.now()},{passive:true}));
setInterval(()=>{try{if(document.hidden||!save||!who||DEV())return;const pl=$('players');if(pl&&!pl.hidden)return;if(Date.now()-lastAct>120000)return;const s=ST();s.min=s.min||{};const d=today();s.min[d]=(s.min[d]||0)+1;keep()}catch(e){}},60000);
const ALT={add:['add','hop','memory','potion'],read:['read','build','pop'],name:['name','dmatch']};
// ---------- Ronan's phonics ladder (NSW Kindergarten order, then the vowel sounds) ----------
// It starts at the beginning: sounding out three-letter words made from the first letters (s a t p i n),
// adding a few letters at each stage (cvc:1, nw = the new letters). Then ck, ll, ss ... and the vowel sounds.
// Each time Ronan plays a level, the current stage is taught at the start. Two good lessons move him up.
// Progress is saved in save.rph2 (save.rph was the older, shorter ladder that started at ck).
const RPH=[
 {pat:"s a t p i n",cvc:1,nw:["s", "a", "t", "p", "i", "n"],sound:"s, a, t, p, i, n",say:"s, a, t, p, i and n",rule:"Our first sounds: s, a, t, p, i and n! Tap each one to hear it.",words:["tap", "pan", "pin", "tin", "nap", "sit"]},
 {pat:"m d",cvc:1,nw:["m", "d"],sound:"m, d",say:"m and d",rule:"New sounds: m and d! Tap each one to hear it.",words:["map", "man", "mad", "dad", "sad"]},
 {pat:"g o",cvc:1,nw:["g", "o"],sound:"g, o",say:"g and o",rule:"New sounds: g and o! Tap each one to hear it.",words:["dog", "pig", "pot", "mop", "dig"]},
 {pat:"c k",cvc:1,nw:["c", "k"],sound:"c, k",say:"c and k",rule:"New sounds: c and k! They both say the same sound. Tap each one to hear it.",words:["cat", "cap", "kid", "kit", "cop"]},
 {pat:"e u r",cvc:1,nw:["e", "u", "r"],sound:"e, u, r",say:"e, u and r",rule:"New sounds: e, u and r! Tap each one to hear it.",words:["red", "pen", "ten", "sun", "run", "cup", "nut", "rat"]},
 {pat:"h b f l",cvc:1,nw:["h", "b", "f", "l"],sound:"h, b, f, l",say:"h, b, f and l",rule:"New sounds: h, b, f and l! Tap each one to hear it.",words:["hat", "hen", "bed", "bus", "bat", "log", "leg", "bug", "lip"]},
 {pat:"j v w x y z",cvc:1,nw:["j", "v", "w", "x", "y", "z"],sound:"j, v, w, x, y, z",say:"j, v, w, x, y and z",rule:"The last letters: j, v, w, x, y and z! Tap each one to hear it.",words:["jet", "jam", "van", "web", "fox", "box", "six", "yak", "zip", "wet"]},
 {pat:'ck',sound:'ck, as in duck',rule:'c and k together make one sound: ck! Like at the end of duck.',words:['duck','sock','back','kick'],check:[['duck','dug','dot'],['sock','sob','sun'],['kick','kid','kit']]},
 {pat:'ll',sound:'ll, as in bell',rule:'Two l\'s together still say l. Like at the end of bell.',words:['bell','doll','hill','tell'],check:[['bell','bed','beg'],['doll','dog','dot'],['hill','hit','him']]},
 {pat:'ss',sound:'ss, as in hiss',rule:'Two s\'s together still say sss, like a snake! Like in hiss.',words:['hiss','kiss','mess','boss'],check:[['hiss','hit','hip'],['kiss','kit','kid'],['mess','men','met']]},
 {pat:'ff',sound:'ff, as in puff',rule:'Two f\'s together still say fff. Like in puff.',words:['puff','huff','off','cuff'],check:[['puff','pup','pun'],['off','on','of'],['huff','hut','hum']]},
 {pat:'zz',sound:'zz, as in buzz',rule:'Two z\'s together still say zzz, like a bee! Like in buzz.',words:['buzz','fizz','jazz','fuzz'],check:[['buzz','bus','bun'],['fizz','fig','fit'],['jazz','jam','jab']]},
 {pat:'sh',sound:'sh, as in ship',rule:'s and h together say sh! Put your finger on your lips: shhh! Like in ship and fish.',words:['ship','fish','shop','dish'],check:[['ship','sip','hip'],['fish','fit','fin'],['shop','sop','hop']]},
 {pat:'ch',sound:'ch, as in chip',rule:'c and h together say ch, like a choo-choo train! Like in chip and much.',words:['chip','chop','much','chin'],check:[['chip','hip','sip'],['chop','hop','cop'],['chin','tin','pin']]},
 {pat:'th',sound:'th, as in moth',rule:'t and h together say th. Poke out your tongue a little bit! Like in this and moth.',words:['this','that','moth','bath'],check:[['this','his','tis'],['moth','mop','mob'],['bath','bat','bad']]},
 {pat:'ng',sound:'ng, as in king',rule:'n and g together say ng, like a ringing bell! Like at the end of king.',words:['king','ring','sing','long'],check:[['king','kin','kit'],['ring','rig','rim'],['long','log','lot']]},
 {pat:'wh',sound:'wh, as in when',rule:'w and h together say w, like the wind! Like in when and whip.',words:['when','whip','which','whiz'],check:[['when','hen','ten'],['whip','hip','ship'],['which','witch','rich']]},
 {pat:'qu',sound:'qu, as in quack',rule:'q and u are best friends. Together they say kw! Like a duck: quack!',words:['quack','quiz','quit','quick'],check:[['quack','back','pack'],['quiz','fizz','buzz'],['quick','kick','sick']]},
 {pat:'ai',sound:'ai, as in rain',rule:'a and i together say ay! Like in rain and tail.',words:['rain','tail','sail','wait'],check:[['rain','ran','ram'],['tail','tap','tan'],['sail','sat','sap']]},
 {pat:'ee',sound:'ee, as in bee',rule:'Two e\'s together say ee! Like a bee: bzzz! Like in see and tree.',words:['bee','see','tree','feet'],check:[['feet','fit','fat'],['tree','try','tray'],['see','sea','sun']]},
 {pat:'igh',sound:'igh, as in night',rule:'i, g and h together say eye! The g and h are quiet. Like in night and light.',words:['night','light','high','might'],check:[['night','nit','net'],['light','lit','let'],['high','hug','hog']]},
 {pat:'oa',sound:'oa, as in boat',rule:'o and a together say oh! Like in boat and goat.',words:['boat','goat','coat','road'],check:[['boat','bot','bat'],['goat','got','gut'],['road','rod','red']]},
 {pat:'oo',sound:'oo, as in moon',rule:'Two o\'s together say oo! Like in moon and zoo.',words:['moon','zoo','food','boot'],check:[['moon','man','men'],['boot','bat','but'],['food','fed','fad']]},
 {pat:'ar',sound:'ar, as in car',rule:'a and r together say ar, like a pirate! Arrr! Like in car and star.',words:['car','star','park','shark'],check:[['car','cat','cap'],['star','stop','step'],['park','pack','peck']]},
 {pat:'or',sound:'or, as in fork',rule:'o and r together say or! Like in fork and horn.',words:['fork','horn','corn','storm'],check:[['fork','fox','fog'],['horn','hen','hot'],['corn','cot','can']]},
 {pat:'ur',sound:'ur, as in fur',rule:'u and r together say er! Like in fur and burn.',words:['fur','burn','turn','hurt'],check:[['fur','fun','fan'],['turn','tin','ten'],['hurt','hut','hat']]},
 {pat:'ow',sound:'ow, as in cow',rule:'o and w together say ow, like when you bump your knee! Like in cow and down.',words:['cow','now','down','town'],check:[['cow','cot','cat'],['down','den','dog'],['town','tin','ten']]},
 {pat:'oi',sound:'oi, as in coin',rule:'o and i together say oy! Like in coin and oil.',words:['coin','oil','boil','join'],check:[['coin','can','con'],['boil','bell','bill'],['join','jam','jet']]}
];
const rphStep=()=>Math.min(((save.rph2||{}).s)||0,RPH.length-1);
// ---------- Sounds level (Jan 2027): a grown-up can say where a child is with sounds ----------
// SNDLV: [id, label, step on the creature-world ladder (RPH pat), princess-world stages to skip]. Picking one (not Auto)
// moves the child to that step of the creature-world ladder once, and from then on the princess-world sound lessons swap a
// sound from the skipped stages for the next sound the child hasn't nailed yet. Auto changes nothing.
const SNDLV=[['auto','Auto (leave it as it is)',null,0],['start','Just starting: first letters s, a, t, p','s a t p i n',0],['letters','Knows all the letters: ck, sh, ch next','ck',0],['digraphs','Knows sh, ch, th: ai, ee, igh next','ai',1],['vowels','Knows ai, ee, igh: ar, or, ow next','ar',2],['most','Knows most sounds: harder spellings next','oi',3]];
const PSTAGE=[['ck','ll','ss','ff','zz','sh','ch','th','ng','wh','qu','nk'],['ai','ay','a_e','ee','ea','igh','ie','i_e','y','oa','o_e','oo','ew','ue'],['ar','or','ore','aw','ur','er','ir','ow','ou','oi','oy','air','are','ear','ire'],['kn','wr','le','all','ce','ge','dge','tch','ui','wa','ey','mb','tion','wor','ture','ph']];
const sndLv=()=>SNDLV.find(x=>x[0]===((save.set||{}).sndLv||'auto'))||SNDLV[0];
function sndPlace(id){const L=SNDLV.find(x=>x[0]===id);if(!L||!L[2])return;const i=RPH.findIndex(Q=>Q.pat===L[2]);if(i>=0)save.rph2={s:i,w:0}}
function phonPick(P){const k=sndLv()[3];if(!k||!P||P.cvc||RON())return P;const stOf=p=>PSTAGE.findIndex(a=>a.includes(p));const st=stOf(P.pat);if(st<0||st>=k)return P;
 const pool={};LIV_W.forEach(w=>((WORLDS[w]||{}).levels||[]).forEach(l=>{const q=l.phon;if(q&&q.pat&&!q.cvc&&q.check&&q.words&&!pool[q.pat])pool[q.pat]=q}));
 const snd=(ST().snd)||{},nailed=p=>{const v=snd[p];return v&&v[0]+v[1]>=3&&v[0]/(v[0]+v[1])>=.85};
 const next=PSTAGE.slice(k).flat().find(p=>pool[p]&&!nailed(p));return next?pool[next]:P}
// pictures for the three-letter words, an example word for each letter, and how each letter sounds when tapped
const WPIC={"duck": "🦆","sock": "🧦","back": "🔙","kick": "🦵","bell": "🔔","doll": "🪆","hill": "⛰️","tell": "🗣️","hiss": "🐍","kiss": "😘","mess": "🧹","boss": "👑","puff": "💨","huff": "😤","off": "📴","cuff": "⌚","buzz": "🐝","fizz": "🥤","jazz": "🎷","fuzz": "🧸","ship": "🚢","shop": "🏪","dish": "🍽️","chip": "🍟","chop": "🪓","much": "➕","chin": "🙂","this": "👉","that": "👈","moth": "🦋","bath": "🛁","king": "🤴","ring": "💍","sing": "🎤","long": "📏","when": "⏰","whip": "🍨","which": "❓","whiz": "⚡","quack": "🦆","quiz": "❓","quit": "🛑","quick": "⚡","rain": "🌧️","tail": "🦊","sail": "⛵","wait": "⏳","bee": "🐝","see": "👀","tree": "🌳","feet": "🦶","night": "🌙","light": "💡","high": "🔝","might": "💪","boat": "⛵","goat": "🐐","coat": "🧥","road": "🛣️","moon": "🌙","zoo": "🦁","food": "🍕","boot": "👢","car": "🚗","star": "⭐","park": "🛝","shark": "🦈","fork": "🍴","horn": "📯","corn": "🌽","storm": "⛈️","fur": "🐻","burn": "🔥","turn": "🔄","hurt": "🩹","cow": "🐄","now": "⏱️","down": "⬇️","town": "🏘️","coin": "🪙","oil": "🛢️","boil": "♨️","join": "🤝", "tap": "🚰", "pan": "🍳", "pin": "📌", "tin": "🥫", "nap": "😴", "sit": "🪑", "map": "🗺️", "man": "👨", "mad": "😠", "dad": "👨‍👧", "sad": "😢", "dog": "🐶", "pig": "🐷", "pot": "🍲", "mop": "🧹", "dig": "⛏️", "cat": "🐱", "cap": "🧢", "kid": "🧒", "kit": "🧰", "cop": "👮", "red": "🔴", "pen": "🖊️", "ten": "🔟", "sun": "☀️", "run": "🏃", "cup": "☕", "nut": "🥜", "rat": "🐀", "hat": "🎩", "hen": "🐔", "bed": "🛏️", "bus": "🚌", "bat": "🦇", "log": "🪵", "leg": "🦵", "bug": "🐛", "lip": "👄", "jet": "✈️", "jam": "🍓", "van": "🚐", "web": "🕸️", "fox": "🦊", "box": "📦", "six": "6️⃣", "yak": "🐃", "zip": "🤐", "wet": "💦", "ant": "🐜", "insect": "🐞", "net": "🥅", "gift": "🎁", "octopus": "🐙", "kite": "🪁", "egg": "🥚", "umbrella": "☂️", "fish": "🐟", "yes": "✅"};
const LEX={"s": "sun", "a": "ant", "t": "ten", "p": "pig", "i": "insect", "n": "net", "m": "map", "d": "dog", "g": "gift", "o": "octopus", "c": "cat", "k": "kite", "e": "egg", "u": "umbrella", "r": "rat", "h": "hat", "b": "bat", "f": "fish", "l": "leg", "j": "jet", "v": "van", "w": "web", "x": "box", "y": "yak", "z": "zip"};
const LSND={"s": "sss", "a": "a", "t": "t", "p": "p", "i": "i", "n": "nnn", "m": "mmm", "d": "d", "g": "g", "o": "o", "c": "c", "k": "k", "e": "e", "u": "u", "r": "rrr", "h": "h", "b": "b", "f": "fff", "l": "lll", "j": "j", "v": "vvv", "w": "w", "x": "ks", "y": "y", "z": "zzz"};
const lsay=l=>LSND[l]&&LSND[l].length>1?LSND[l]:`${l}, as in ${LEX[l]}`;
// the lesson's end: coins, and two good lessons (one mistake or fewer) move Ronan up the ladder
function phonDone(P,tmiss){adapt('snd',tmiss);coinRain(12);if(!done.has(at)){done.add(at);addCoins(LVL().coin||3)}$('next').hidden=false;let up=false;if(RON()){const R=save.rph2=save.rph2||{s:0,w:0};if(RPH[R.s||0]===P){if(tmiss<=1)R.w=(R.w||0)+1;if(R.w>=2&&(R.s||0)<RPH.length-1){R.s=(R.s||0)+1;R.w=0;up=true}}keep()}const N=up&&RPH[save.rph2.s];$('tip').textContent=up?(N.cvc?`You can read words with ${P.say}! Next time you will learn NEW sounds: ${N.say}!`:`You know the ${P.pat} sound! Next time you will learn a NEW sound: ${N.pat}!`):(P.cvc?`Super sounding out! Look out for words like ${P.words[0]} in the story. Tap Next to start.`:`You know the ${P.pat} sound now! Look out for it in the story. Tap Next to start.`);if(up)say(N.cvc?`Well done! Next time, new sounds: ${N.say}!`:`Well done! Next time, a new sound: ${N.sound}!`,.9)}
// three-letter word lesson: meet the new letters (with a picture each), then sound out three words
function phonCvc(pg,P){
 pg.innerHTML=`<div class="ad"><p class="prompt">${GN()}'s sound lesson</p><p class="phrule">${P.rule}</p>
  <div class="phwords">${P.nw.map(l=>`<button class="phw lw" type="button" data-l="${l}"><span class="wpic">${WPIC[LEX[l]]||''}</span><span class="lbigl">${esc(l)}</span></button>`).join('')}</div>
  <div class="pbtns"><button class="hear ic" id="phs" type="button" aria-label="Hear the sounds">🔊</button><button class="big ic" id="phgo" type="button" aria-label="Next">➜</button></div></div>`;
 $('tip').textContent=`New sounds: ${P.nw.join(', ')}! Tap each letter to hear its sound, then tap the arrow.`;
 $('phs').onclick=()=>say(P.nw.map(lsay).join('. '),.8);
 later(()=>say(P.rule,.9,false,true),300);
 pg.querySelectorAll('.phw').forEach(b=>b.onclick=()=>{say(lsay(b.dataset.l),.75);b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')});
 $('phgo').onclick=()=>{chime([784,988]);blendGame(pg,{R:3,lesson:P})};
}
// Sound it out: tap each letter of a three-letter word to hear its sound, tap Blend, then pick the matching picture.
// o.lesson: words from that stage (the end of a sound lesson). Otherwise a mix of the words learned so far.
function blendGame(pg,o){
 const k=rphStep(),R=o.R||4,stages=RPH.slice(0,k+1).filter(Q=>Q.cvc),pool=(stages.length?stages:[RPH[0]]).flatMap(Q=>Q.words.map(w=>[w,Q]));
 const cur=o.lesson||stages[stages.length-1]||RPH[0];let r=0,tm=0,tmiss=0;const used=[];
 const round=()=>{
  const mine=likeFirst(shuf(cur.words.filter(w=>!used.includes(w)))),w=(o.lesson||Math.random()<.6?mine[0]:likeFirst(shuf(pool.map(x=>x[0]).filter(x=>!used.includes(x))))[0])||cur.words[0],Q=(pool.find(x=>x[0]===w)||[w,cur])[1];used.push(w);
  const shares=x=>[...x].filter((c,i)=>w[i]===c).length;
  const ES=E('snd'),others=shuf(pool.map(x=>x[0]).filter(x=>x!==w)).sort((a,b)=>shares(b)-shares(a)).slice(0,ES>=1?1:ES<0?3:2),opts=shuf([w,...others]);
  let miss=0,blends=0,tapped=new Set();
  pg.innerHTML=`<div class="ad snd"><p class="prompt">Sound it out!</p>
   <div class="ltiles" id="ltiles">${[...w].map((c,i)=>`<button class="ltile" type="button" data-i="${i}">${esc(c)}</button>`).join('')}</div>
   <div class="pbtns"><button class="big" id="blend" type="button">Blend it! 🔗</button></div>
   <div class="ans bpics" id="bpics" hidden>${opts.map(x=>`<button class="bpic" type="button" data-w="${x}" aria-label="picture">${WPIC[x]||esc(x)}</button>`).join('')}</div>
   <div class="adf"><span>Word ${r+1} of ${R}</span></div></div>`;
  $('tip').textContent=r===0?'Tap each letter and say its sound. Then tap Blend it!':'Tap each letter, say the sounds, then blend them together!';
  if(r===0)later(()=>say('Tap each letter and say its sound. Then tap blend it!',.9,false,true),300);
  pg.querySelectorAll('.ltile').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;tapped.add(i);b.classList.add('on');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');say(LSND[w[i]]||w[i],.75)});
  $('blend').onclick=()=>{blends++;$('ltiles').classList.add('joined');pg.querySelectorAll('.ltile').forEach(t=>t.classList.add('on'));
   say(`${[...w].map(c=>LSND[c]||c).join('... ')}...${blends>1?' '+w+'!':' What word is it?'}`,.7);
   $('bpics').hidden=false;$('tip').textContent=blends>1?`${[...w].join('-')}... ${w}! Which picture is ${w}?`:`${[...w].join('-')}... What word is it? Tap the picture!`;$('blend').textContent='Blend again 🔗'};
  pg.querySelectorAll('.bpic').forEach(b=>b.onclick=()=>{const v=b.dataset.w;
   if(v===w){tmiss+=Math.min(miss,1);b.classList.add('ok');okFx(b);noteWord(w,miss>0);noteSnd(Q.pat,w,miss===0);pg.querySelectorAll('.bpic,.ltile').forEach(x=>x.onclick=null);$('blend').onclick=null;r++;
    $('tip').textContent=`Yes! ${[...w].join('-')}, ${w}! You read it!`;say(`Yes! ${w}!`,.85);
    if(r<R)later(round,1900);else if(o.lesson)later(()=>phonDone(o.lesson,tmiss),1600);else later(()=>gWin(o.win||`Super sounding out, ${KID()==='girl'?'clever girl':'clever boy'}!`,'snd',tm),1400)}
   else{miss++;tm++;noFx(b);$('tip').textContent=`That picture is ${v}. Sound it out again: ${[...w].join('-')}.`;say(`That's ${v}. Tap blend again and listen.`,.85);
    if(miss>=2){pg.querySelector(`.bpic[data-w="${w}"]`).classList.add('hint');say(`${[...w].map(c=>LSND[c]||c).join('... ')}... ${w}!`,.7)}}});
 };
 round();
}
// Build the word (Ronan): hear a word, then tap its sounds in order to build it. Tiles are sounds (d, o, g or sh, i, p),
// so the later stages work too. Words come from the phonics ladder up to where Ronan is, mostly from his current stage.
const GRAPH=['igh','ck','ll','ss','ff','zz','sh','ch','th','ng','wh','qu','ai','ee','oa','oo','ar','or','ur','ow','oi'];
const GSND={ck:'k',ll:'lll',ss:'sss',ff:'fff',zz:'zzz',sh:'shhh',ch:'ch',th:'th',ng:'ng',wh:'w',qu:'kw',ai:'ay',ee:'ee',igh:'eye',oa:'oh',oo:'oo',ar:'ar',or:'or',ur:'er',ow:'ow',oi:'oy'};
const gsplit=w=>{const o=[];let i=0;while(i<w.length){const g=GRAPH.find(x=>w.startsWith(x,i));if(g){o.push(g);i+=g.length}else{o.push(w[i]);i++}}return o};
const gsay=g=>GSND[g]||LSND[g]||g;
const SAME=[['c','k','ck','qu'],['s','ss'],['l','ll'],['f','ff'],['z','zz','s'],['w','wh'],['x','ks']];
function wordBuildGame(pg,o={}){
 const k=rphStep(),R=o.R||4,learned=RPH.slice(0,k+1),cur=RPH[k];let r=0,tm=0;const used=[];
 const pool=learned.flatMap(Q=>Q.words.map(w=>[w,Q]));
 const known=[...new Set([...learned.flatMap(Q=>Q.nw||[]),...learned.filter(Q=>!Q.cvc).map(Q=>Q.pat)])];
 const round=()=>{
  const mine=likeFirst(shuf(cur.words.filter(w=>!used.includes(w)))),rest=likeFirst(shuf(pool.map(x=>x[0]).filter(x=>!used.includes(x))));
  const w=(Math.random()<.65?mine[0]:rest[0])||mine[0]||cur.words[r%cur.words.length],Q=(pool.find(x=>x[0]===w)||[w,cur])[1];used.push(w);
  const G=gsplit(w),alike=g=>SAME.some(S=>S.includes(g)&&S.some(x=>G.includes(x))),extra=shuf(known.filter(g=>!G.includes(g)&&!alike(g))).slice(0,Math.max(0,(G.length>3?1:2)+(E('snd')<0?1:0)-(E('snd')>=1?1:0)));
  const tiles=shuf([...G,...extra]),pic=WPIC[w]||'',card=(typeof pics!=='undefined'&&pics[w])||'';let at2=0,miss=0,mt=0;
  pg.innerHTML=`<div class="sp wb"><div class="spl"><div class="pic">${card?`<svg viewBox="0 0 200 150">${card}</svg>`:pic?`<svg viewBox="0 0 200 150"><text x="100" y="80" font-size="92" text-anchor="middle" dominant-baseline="central">${pic}</text></svg>`:`<p class="prompt" style="font-size:40px">🔊</p>`}</div><button class="hear ic" id="wbh" type="button" aria-label="Hear the word">🔊</button><p class="prompt">Build the word!</p></div>
   <div><div class="slots">${G.map((_,i)=>`<button class="sl" type="button" data-i="${i}" aria-label="Sound ${i+1}"></button>`).join('')}</div>
   <div class="tiles">${tiles.map((g,i)=>`<button class="stone tile" type="button" data-t="${i}" data-g="${esc(g)}">${esc(g)}</button>`).join('')}</div>
   <div class="adf"><span>Word ${r+1} of ${R}</span></div></div></div>`;
  const slots=[...pg.querySelectorAll('.sl')],tl=[...pg.querySelectorAll('.tile')];
  const stretch=()=>G.map(gsay).join('... ');
  const hear=()=>say(`${w}. ${stretch()}. ${w}!`,.7);$('wbh').onclick=hear;
  $('tip').textContent=r===0?`Listen: ${w}. Say it slowly: ${G.join('-')}. Tap the sounds in order!`:`Listen: ${w}. Which sound comes first?`;
  later(()=>say(r===0?`Let's build the word ${w}. Say it slowly. ${stretch()}. Tap the first sound.`:`Build the word ${w}. ${stretch()}.`,.75,false,true),300);
  tl.forEach(t=>t.onclick=()=>{if(t.classList.contains('used'))return;const g=t.dataset.g;
   if(g===G[at2]){t.classList.add('used');slots[at2].textContent=g;slots[at2].classList.add('f','ok');chime([880+at2*110],.1);say(gsay(g),.75);pg.querySelectorAll('.hint').forEach(x=>x.classList.remove('hint'));at2++;miss=0;
    if(at2>=G.length){tl.forEach(x=>x.onclick=null);tm+=Math.min(mt,2);noteWord(w,mt>0);noteSnd(Q.pat,w,mt===0);
     const rc=pg.querySelector('.slots').getBoundingClientRect();sparkle(rc.left+rc.width/2,rc.top+rc.height/2,18);chime([784,988,1175,1568]);
     $('tip').textContent=`${G.join('-')}... ${w}! You built it!`;later(()=>say(`${stretch()}... ${w}! You built it!`,.75),500);r++;
     if(r<R)later(round,2600);else later(()=>gWin(o.win||`You can build words, ${KID()==='girl'?'clever girl':'clever boy'}!`,'snd',tm),2200)}
    else $('tip').textContent=`Yes, ${g}! What sound comes next? ${G.slice(0,at2).join('-')}...`}
   else{miss++;mt++;noFx(t);say(`That says ${gsay(g)}. Listen: ${stretch()}.`,.75);$('tip').textContent=at2===0?`That one says ${g}. Listen to the start of ${w}.`:`That one says ${g}. What comes after ${G.slice(0,at2).join('-')}?`;
    if(miss>=2){const h=tl.find(x=>!x.classList.contains('used')&&x.dataset.g===G[at2]);if(h)h.classList.add('hint')}}});
 };
 round();
}
function vary(P){if(cur==='p')return P;if(RON()&&!P.some(p=>p.game==='phon'||p.game==='pickteam')){LVL().phon=RPH[rphStep()];P=[{game:'phon'},...P]}if(RON()&&P.some(p=>p.game==='pickteam')&&!P.some(p=>p.game==='phon')){LVL().phon=RPH[rphStep()];const i=P.findIndex(p=>p.game==='pickteam');P=[...P.slice(0,i+1),{game:'phon'},...P.slice(i+1)]}if(!P.some(p=>p.game==='heart')){const gi=P.findIndex(p=>p.game);P=gi>=0?[...P.slice(0,gi+1),{game:'heart'},...P.slice(gi+1)]:[...P,{game:'heart'}];if(RON()&&P.filter(p=>p.t&&p.a&&!p.game&&!p.fact).length>=2)P=[...P,{game:'recall'}]}if(RON()&&!P.some(p=>p.game==='hball')){const hi=P.findIndex(p=>p.game==='heart');if(hi>=0)P=[...P.slice(0,hi+1),{game:'hball'},...P.slice(hi+1)]}if(!RON()&&!P.some(p=>p.game==='read')){const i=P.findIndex(p=>p.game==='spell');if(i>=0)P=[...P.slice(0,i+1),{game:'read'},...P.slice(i+1)]}if(!RON()&&!P.some(p=>p.game==='homo')&&(cur%2===1||!(save.homo&&save.homo.n))){const i=P.findIndex(p=>p.game==='read');if(i>=0)P=[...P.slice(0,i+1),{game:'homo'},...P.slice(i+1)]}if(!RON()&&cur%2===0&&!P.some(p=>p.game==='clock'||p.game==='money')){save.lmx=(save.lmx||0)+1;const g=save.lmx%2?'clock':'money';let i=P.findIndex(p=>p.game==='read');if(i<0)P.forEach((p,j)=>{if(p.game)i=j});P=i>=0?[...P.slice(0,i+1),{game:g},...P.slice(i+1)]:[...P,{game:g}]}if(RON()&&cur%2===1&&!LVL().gold&&world!=='clash'&&!P.some(p=>p.game==='bond')){let i=P.findIndex(p=>p.game==='add'||p.game==='count');if(i<0)i=P.findIndex(p=>p.game==='heart');P=i>=0?[...P.slice(0,i+1),{game:'bond'},...P.slice(i+1)]:[...P,{game:'bond'}]}if(RON()&&!P.some(p=>p.game==='wbuild')){let i=P.findIndex(p=>p.game==='add'||p.game==='count');if(i<0)i=P.findIndex(p=>p.game==='hball'||p.game==='heart');P=i>=0?[...P.slice(0,i+1),{game:'wbuild'},...P.slice(i+1)]:[...P,{game:'wbuild'}]}save.plays=save.plays||{};const key=world+cur,n=save.plays[key]=(save.plays[key]||0)+1;keep();let s=0;return P.map(p=>{const A=p.game&&ALT[p.game];if(!A)return p;let g=A[(n+cur+s++)%A.length];if(RON()&&(g==='read'||g==='build')&&RPH[rphStep()].cvc)g='pop';return Object.assign({},p,{game:g})})}

// Bobbin: a cheeky cotton reel who chatters in the dress-up room and design studio
(function(){
 const LINES=['Ooh! Are you sure about that one?','Have you tried pink? Everything is better in pink!','I could help! Actually, I can\'t. I\'m a cotton reel.','That is very sparkly. Maybe TOO sparkly? Just kidding!','Wings AND a crown? So fancy!','Hello again! Did you miss me?','Is it my turn to dress up yet?','Can I try on the shoes? No? Okay...','Ooh, do a twirl! Twirl!','I\'m just going to sit here and watch. Quietly. Very quietly.','Hmm, I would have picked the other one. But you\'re the boss!','Psst! Purple goes with everything. Trust me, I\'m a cotton reel.','Achoo! Sorry. Too much glitter.','You look amazing! I look... like a cotton reel.'];
 const TICKLE=['Hee hee! That tickles!','Wheee! Spin me again!','Boing! I\'m a bouncy bobbin!','You found me! Now I\'ll find YOU a ribbon!','Ooh, do it again!','I\'m dizzy! Which way is the wardrobe?'];
 const BYE=['Fine! I\'ll be quiet... for now!','Okay, okay! Bye! I\'ll be back!','Hmph! I was only trying to help!'];
 let acts=0,next=2,hideT=0,quietUntil=0,last=-1,idleT=0,gone=false;try{sessionStorage.removeItem('lw.nobob')}catch(e){}
 const box=()=>document.getElementById('bobbin');
 const active=()=>typeof who!=='undefined'&&who!=='ronan'&&(!$('room').hidden||!$('studio').hidden);
 const pop=(txt)=>{if(gone&&Date.now()<quietUntil)return;gone=false;if(!active()||Date.now()<quietUntil)return;let i;do{i=Math.floor(Math.random()*LINES.length)}while(i===last&&LINES.length>1);last=i;const t=txt||LINES[i];$('bbSay').textContent=t;box().classList.add('up');try{say(t,.95,false,true)}catch(e){}clearTimeout(hideT);hideT=setTimeout(()=>box().classList.remove('up'),6000)};
 const arm=()=>{clearTimeout(idleT);idleT=setTimeout(()=>{if(active())pop()},9000)};
 document.addEventListener('click',e=>{
  if(!active()){box()&&box().classList.remove('up');return}
  if(e.target.closest('#bbX')){gone=true;quietUntil=Date.now()+120000;try{speechSynthesis.cancel()}catch(err){}clearTimeout(hideT);clearTimeout(idleT);box().classList.remove('up');return}
  if(e.target.closest('#bobbin')){const t=TICKLE[Math.floor(Math.random()*TICKLE.length)];$('bbSay').textContent=t;try{say(t,.95)}catch(err){}const bt=$('bbBtn');if(bt){bt.classList.remove('spin');void bt.offsetWidth;bt.classList.add('spin')}clearTimeout(hideT);hideT=setTimeout(()=>box().classList.remove('up'),5000);return}
  if(e.target.closest('#room,#studio')){acts++;if(acts>=next&&!box().classList.contains('up')){acts=0;next=2+Math.floor(Math.random()*2);setTimeout(()=>pop(),700)}arm()}
 },true);
 setInterval(()=>{if(!active()&&box())box().classList.remove('up')},800);
})();
let PID=0;function later(fn,ms){const p=PID;return setTimeout(()=>{if(p===PID)fn()},ms)}
let cur=0,pages=L1P,world='egypt';
const PRAC={title:'',pages:[],coin:2};
const LVL=()=>cur==='p'?PRAC:WORLDS[world].levels[cur];
const KID=()=>who==='ronan'?'boy':CUSTOM()?((PME()||{}).kid||'girl'):'girl';
const GN=()=>world==='mermaid'?'Coral':world==='elven'?'Princess Elowen':world==='shadow'?'Bram':world==='crystal'?'Opal':world==='robo'?'Bolt':world==='greece'?'Athena':world==='snow'?'Princess Clara':world==='rose'?'Princess Rosalind':world==='starsky'?'Bolt':world==='goldsilver'?(GSARG()?'Princess Argenta':'Princess Aurelia'):world==='bobbin'?'Bobbin':world==='spooky'?'Willow':world==='sissi'?'Empress Sissi':world==='dino'?'Rex':world==='ocean'?'Shelly':world==='reptile'?'Ziggy':world==='animal'?'Bongo':world==='ice'?'Woolly':world==='lava'?'Captain Ash':world==='bugs'?'Pippa':world==='ghost'?'Luna':world==='deepsea'?'Captain Marina':world==='fungus'?'Ranger Fern':world==='hyena'?'Ranger Kofi':world==='sabretooth'?'Tala':world==='orangutan'?'Dr Sari':world==='junk'?'Captain Cog':world==='stinky'?'Wally':world==='slime'?'Mo':world==='mutant'?'Dr Nova':world==='myth'?'Theo':(world==='monster'||world==='clash')?'Captain Kai':world==='battle'||world==='league'?'Ref Rex':'Cleopatra';
const RON=()=>world==='dino'||world==='ocean'||world==='deepsea'||world==='reptile'||world==='animal'||world==='ice'||(world==='monster'||world==='clash'||world==='myth'||world==='mutant'||world==='slime'||world==='stinky'||world==='bugs'||world==='lava'||world==='ghost'||world==='junk'||world==='fungus'||world==='hyena'||world==='sabretooth'||world==='orangutan')||world==='battle'||world==='league'||world==='robo'||world==='shadow',CRE=()=>world==='shadow'?'creature':world==='robo'?'robot flyer':world==='ocean'?'sea creature':world==='reptile'?'reptile':world==='animal'||world==='ice'?'animal':world==='lava'?'lava monster':world==='bugs'?'bug':world==='ghost'?'ghost dino':world==='deepsea'?'sea creature':world==='fungus'?'fungus monster':world==='hyena'?'hyena':world==='sabretooth'?'sabre-tooth cat':world==='orangutan'?'rainforest animal':world==='junk'?'junk monster':world==='stinky'?'stinky monster':world==='slime'?'slime monster':world==='mutant'?'mutant rex':world==='myth'?'beast':(world==='monster'||world==='clash')?'monster':world==='battle'?'creature':world==='league'?'dino':'dino';
const wkey=()=>world==='mermaid'?'mm':world==='elven'?'el':world==='shadow'?'ml':world==='crystal'?'cl':world==='robo'?'bl':world==='greece'?'gl':world==='snow'?'sqw':world==='rose'?'rsw':world==='starsky'?'ssw':world==='goldsilver'?'gsw':world==='bobbin'?'bbw':world==='spooky'?'hl':world==='sissi'?'sl':world==='dino'?'dl':world==='ocean'?'ol':world==='reptile'?'rl':world==='animal'?'al':world==='ice'?'il':world==='lava'?'lvk':world==='bugs'?'bgk':world==='ghost'?'ghk':world==='deepsea'?'dsk':world==='fungus'?'fgk':world==='hyena'?'hyk':world==='sabretooth'?'sbk':world==='orangutan'?'ogk':world==='junk'?'jnk':world==='stinky'?'swk':world==='slime'?'slm':world==='mutant'?'mzl':world==='myth'?'myl':world==='clash'?'mcl':world==='monster'?'msl':world==='battle'?'xl':world==='league'?'lgl':'lv',wlv=()=>save[wkey()]||0;
let at=0;var done=new Set();
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// only longer words (2+ syllables) and names can be tapped; short words she reads herself
const always=new Set(['nile','royal','said','says','was','were','what','where','who','one','once','come','some','their','there','water','people','great','laugh','could','would','should','again','many','any','eyes','does','done','gone','buries','pushes','knocks','roses','horses','something','happening']);
function syl(w){w=w.toLowerCase();if(w.length<=3)return 1;w=w.replace(/([^aeiouytd])ed$/,'$1').replace(/(?:[^laeiouy]es|[^laeiouy]e)$/,'').replace(/^y/,'').replace(/qu/g,'q');return (w.match(/[aeiouy]+/g)||[]).length}
const hl=tok=>{const P=LVL().phon,e=esc(tok);return P&&!(P.skip&&new RegExp(P.skip,'i').test(tok))?e.replace(new RegExp(P.pat,'i'),m=>`<span class="ph">${m}</span>`):e};
const words=t=>t.split(' ').map(tok=>{const w=tok.replace(/[^A-Za-z']/g,'');if(/^(livia|ronan)('s)?$/i.test(w))return `<span>${esc(tok)}</span>`;if(w&&w!=='a'&&w!=='I'&&hwList().includes(w.toLowerCase())&&hwSeen(w.toLowerCase()))return `<span class="w hw" data-w="${esc(w)}">${hl(tok)}</span>`;return (syl(w)>=2||always.has(w.toLowerCase())||(RON()&&w.length>=4)||(((save.set&&save.set.tapAll)||(save.ease&&save.ease.read>=1))&&w))?`<span class="w tricky" data-w="${esc(w)}">${hl(tok)}</span>`:`<span>${hl(tok)}</span>`}).join(' ');

const STARP='M50 4 L62 38 L97 38 L68 59 L79 94 L50 73 L21 94 L32 59 L3 38 L38 38Z';
function pieceSvg(st,n,empty){
 if(st==='lvcoin'){const I=PROPIMG.lava_coin;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#c89a20" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#4a2a0a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='ghcoin'){const I=PROPIMG.ghost_coin;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#8a9ab8" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#1a2a4a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='jkcoin'){const I=PROPIMG.junk_coin;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#b8924a" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#4a2a0a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='fgcoin'){const I=PROPIMG.fungus_coin;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#b8924a" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#4a2a0a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='hycoin'){const I=PROPIMG.hyena_coin;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#b8924a" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#4a2a0a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='sbcoin'){const I=PROPIMG.sabre_coin;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#b8924a" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#4a2a0a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='ogcoin'){const I=PROPIMG.og_coin;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#b8924a" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#4a2a0a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='dscoin'){const I=PROPIMG.deep_coin;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#4a8ac8" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#0a2a5a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='bgcoin'){const I=PROPIMG.bug_coin;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#c89a20" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#4a2a0a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='stcoin'){const I=PROPIMG.poo_coin;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#c89a20" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#4a2a0a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='slcoin'){const I=PROPIMG.slime_coin;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#6ad830" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#1a4a0a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='mzcoin'){const I=PROPIMG.mut_coin;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#3ad86a" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#0a3a1a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='mcoin'){const I=PROPIMG.myth_coin;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#d8a040" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#5a3a00" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='crystal'){const I=PROPIMG.kaiju_bolt;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8 L84 34 L72 92 L28 92 L16 34Z" fill="none" stroke="#f0a050" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${I?I.u:''}" x="4" y="4" width="92" height="92"/><text x="50" y="64" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#5a1a00" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></svg>`}
 if(st==='button'){const c=['#ff8ab8','#4a9ae8','#ffcf4a','#3fb06a','#a86ae0','#ff8a1c'][n%6];return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#ff9ac4" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="${c}" stroke="#2a1240" stroke-width="3"/><circle cx="50" cy="50" r="34" fill="#fff" opacity=".85"/><g fill="${c}" opacity=".5"><circle cx="30" cy="30" r="5"/><circle cx="70" cy="30" r="5"/><circle cx="30" cy="70" r="5"/><circle cx="70" cy="70" r="5"/></g><text x="50" y="61" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#2a1240">${n}</text></svg>`}
 if(st==='snow'){const num0=(y,c)=>`<text x="50" y="${y}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="${c}">${n}</text>`;return empty?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="40" fill="none" stroke="#9ab8d8" stroke-width="4" stroke-dasharray="8 7"/></svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="42" fill="#f4f9ff" stroke="#8ab0d8" stroke-width="4"/><path d="M24 40 q8 -16 24 -18" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="70" cy="70" r="6" fill="#dce8f6"/>${num0(62,'#24486e')}</svg>`}
 const num=(y,c)=>`<text x="50" y="${y}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="${c}">${n}</text>`;
 const dash=d=>`<svg viewBox="0 0 100 ${st==='pins'?130:100}" aria-hidden="true"><path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 6" stroke-linejoin="round" opacity=".85"/></svg>`;
 const CIRC='M50 6 A44 44 0 1 1 49.9 6Z';
 if(st==='pins')return empty?dash(STARP):`<svg viewBox="0 0 100 130" aria-hidden="true"><path d="M50 82 V124" stroke="#a9b6d6" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="124" r="5" fill="#a9b6d6"/><path d="${STARP}" fill="#ffffff" stroke="#9fb0d8" stroke-width="4" stroke-linejoin="round"/><path d="M50 14 L57 38 L50 34Z M86 41 L64 54 L66 46Z" fill="#e8eeff"/><circle cx="34" cy="30" r="3" fill="#fff"/>${num(66,'#6b2a48')}</svg>`;
 if(st==='clock')return empty?dash(CIRC):`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" fill="#ffcf4a"/><circle cx="50" cy="50" r="38" fill="#fffaf0"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<path d="M${50+Math.cos(a)*31} ${50+Math.sin(a)*31} L${50+Math.cos(a)*36} ${50+Math.sin(a)*36}" stroke="#b08a3a" stroke-width="${i%3?2:4}"/>`}).join('')}<path d="M50 50 L50 22" stroke="#e7d6b0" stroke-width="4" stroke-linecap="round"/>${num(61,'#3b1f4a')}</svg>`;
 if(st==='shoe')return empty?dash('M24 14 Q20 92 50 92 Q80 92 76 14'):`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M24 14 Q20 92 50 92 Q80 92 76 14" fill="none" stroke="#7d8798" stroke-width="18" stroke-linecap="round"/><path d="M24 14 Q20 92 50 92 Q80 92 76 14" fill="none" stroke="#b6bfcc" stroke-width="8" stroke-linecap="round"/><g fill="#5a6272">${[[22,30],[24,52],[34,76],[78,30],[76,52],[66,76]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g><circle cx="50" cy="46" r="20" fill="#fffaf0"/>${num(57,'#3b1f4a')}</svg>`;
 if(st==='gem')return empty?dash('M50 6 L84 34 L50 94 L16 34Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4 L86 34 L50 96 L14 34Z" fill="#b8a8f0" stroke="#fff" stroke-width="3"/><path d="M14 34 H86 M50 4 L34 34 L50 96 L66 34Z" stroke="#e8e0ff" stroke-width="2" fill="none"/><circle cx="50" cy="46" r="19" fill="#fff" opacity=".92"/>${num(55,'#3a2a8a')}</svg>`;
 if(st==='gear')return empty?dash('M50 6 A44 44 0 1 1 49.9 6Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#8a9ab0">${[0,1,2,3,4,5,6,7].map(i=>`<rect x="44" y="2" width="12" height="20" rx="3" transform="rotate(${i*45} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="36" fill="#aab8cc" stroke="#5a6a80" stroke-width="3"/><circle cx="50" cy="50" r="22" fill="#eef4fa"/>${num(59,'#14243a')}</svg>`;
 if(st==='banana')return empty?dash('M20 30 Q40 90 90 80 Q60 70 40 20Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 22 Q24 92 92 82 Q90 72 82 72 Q40 74 30 20Z" fill="#ffe14a" stroke="#d8a82a" stroke-width="3"/><path d="M14 22 l-4 -8 l12 0Z" fill="#7a5a2a"/><circle cx="48" cy="58" r="19" fill="#fffbe6"/>${num(66,'#6a4a00')}</svg>`;
 if(st==='coin')return empty?dash('M50 6 A44 44 0 1 1 49.9 6Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#ffd34a" stroke="#c8941a" stroke-width="4"/><circle cx="50" cy="50" r="34" fill="none" stroke="#e8b84a" stroke-width="3"/><path d="M30 30 q6 -8 14 -2" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/><circle cx="50" cy="52" r="22" fill="#fff8e0"/>${num(61,'#6a4a00')}</svg>`;
 if(st==='potion')return empty?dash('M40 8 H60 V30 Q90 44 88 70 Q84 94 50 94 Q16 94 12 70 Q10 44 40 30Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="40" y="6" width="20" height="26" rx="3" fill="#e8f4ff" stroke="#9ab" stroke-width="2"/><rect x="38" y="2" width="24" height="8" rx="3" fill="#a8703a"/><circle cx="50" cy="62" r="34" fill="#e8f4ff" stroke="#9ab" stroke-width="3"/><path d="M18 68 A32 32 0 0 0 82 68 Q66 60 50 68 Q34 76 18 68Z" fill="#b388eb"/><circle cx="50" cy="62" r="20" fill="#fff" opacity=".9"/>${num(71,'#3a1a5a')}</svg>`;
 if(st==='bat')return empty?dash('M50 30 Q30 10 4 18 Q14 40 10 60 Q30 54 50 76 Q70 54 90 60 Q86 40 96 18 Q70 10 50 30Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 40 Q30 14 2 22 Q12 34 8 48 Q24 46 28 60 Q40 54 50 66Z" fill="#5a2a8a"/><path d="M50 40 Q70 14 98 22 Q88 34 92 48 Q76 46 72 60 Q60 54 50 66Z" fill="#46207a"/><path d="M38 30 L40 16 L48 28Z M62 30 L60 16 L52 28Z" fill="#6a34a0"/><circle cx="50" cy="52" r="22" fill="#f4eefc"/>${num(61,'#3a1a5a')}</svg>`;
 if(st==='candle')return empty?dash('M34 30 H66 V94 H34Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="18" rx="16" ry="20" fill="#ffe97a" opacity=".35"/><path d="M50 4 Q60 18 50 28 Q40 18 50 4Z" fill="#ffb84a"/><rect x="28" y="30" width="44" height="64" rx="6" fill="#f4eefc" stroke="#b388eb" stroke-width="3"/><path d="M28 40 q6 10 12 0 q6 12 12 0" fill="#e8dcf6"/><circle cx="50" cy="64" r="18" fill="#fff"/>${num(73,'#4a2a7a')}</svg>`;
 if(st==='pumpkin')return empty?dash('M50 20 Q90 18 92 58 Q90 94 50 94 Q10 94 8 58 Q10 18 50 20Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 22 Q50 8 60 4" stroke="#3f8a46" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="58" rx="24" ry="36" fill="#ff8a1c"/><ellipse cx="68" cy="58" rx="24" ry="36" fill="#ff8a1c"/><ellipse cx="50" cy="58" rx="24" ry="38" fill="#ffa03a"/><circle cx="50" cy="58" r="21" fill="#fff4e0"/>${num(67,'#7a3a00')}</svg>`;
 if(st==='pearl')return empty?dash('M50 6 A44 44 0 1 1 49.9 6Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 70 Q50 100 92 70 Q90 94 50 96 Q10 94 8 70Z" fill="#8a7aa8"/><circle cx="50" cy="46" r="36" fill="#fdf8ff" stroke="#d8c8e8" stroke-width="4"/><circle cx="36" cy="32" r="8" fill="#fff"/>${num(60,'#3a2a5a')}</svg>`;
 if(st==='glow')return empty?dash('M50 6 A44 44 0 1 1 49.9 6Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#ffe97a" opacity=".3"/><circle cx="50" cy="50" r="36" fill="#fff6b0" stroke="#e8c84a" stroke-width="4"/>${num(64,'#3a2a0a')}</svg>`;
 if(st==='bubble')return empty?dash('M50 6 A44 44 0 1 1 49.9 6Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#d6f2ff" stroke="#7cc0ea" stroke-width="4"/><circle cx="32" cy="30" r="9" fill="#fff"/><circle cx="50" cy="54" r="20" fill="#fff" opacity=".85"/>${num(63,'#1d3f6a')}</svg>`;
 if(st==='star')return empty?dash('M50 6 L61 38 L95 38 L67 58 L78 92 L50 72 L22 92 L33 58 L5 38 L39 38Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4 L62 37 L97 37 L68 58 L80 94 L50 72 L20 94 L32 58 L3 37 L38 37Z" fill="#ff9a5a" stroke="#d86a2a" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="54" r="19" fill="#fff3e8"/>${num(63,'#7a3a1a')}</svg>`;
 if(st==='shell')return empty?dash('M50 90 L12 40 Q30 8 50 8 Q70 8 88 40Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 92 L10 40 Q28 6 50 6 Q72 6 90 40Z" fill="#f7c8b8" stroke="#d98a7a" stroke-width="3"/><path d="M50 90 L30 14 M50 90 L50 6 M50 90 L70 14" stroke="#e8a898" stroke-width="3"/><circle cx="50" cy="44" r="20" fill="#fff5f0"/>${num(54,'#7a3a2a')}</svg>`;
 if(st==='rock')return empty?dash('M14 80 Q6 50 30 30 Q54 12 78 28 Q96 46 88 80Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 84 Q4 50 30 28 Q54 10 80 26 Q98 46 90 84Z" fill="#9a9aa8" stroke="#6e6e7c" stroke-width="3"/><path d="M30 34 Q50 22 68 28" stroke="#c4c4d0" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="52" cy="58" r="21" fill="#f2f2f6"/>${num(68,'#2a2a38')}</svg>`;
 if(st==='tree')return empty?dash(CIRC):`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="43" y="60" width="14" height="36" rx="4" fill="#7a4f2a"/><circle cx="50" cy="42" r="38" fill="#4fa257"/><circle cx="34" cy="52" r="20" fill="#3f8a46"/><circle cx="50" cy="40" r="20" fill="#effbe6"/>${num(51,'#1f3d24')}</svg>`;
 if(st==='leaf')return empty?dash('M50 6 Q90 30 80 70 Q66 94 50 94 Q34 94 20 70 Q10 30 50 6Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 6 Q90 30 80 70 Q66 94 50 94 Q34 94 20 70 Q10 30 50 6Z" fill="#5fb85a" stroke="#3f8a46" stroke-width="3"/><path d="M50 14 V90" stroke="#3f8a46" stroke-width="3"/><circle cx="50" cy="56" r="20" fill="#effbe6"/>${num(66,'#1f3d24')}</svg>`;
 if(st==='track')return empty?dash(CIRC):`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#c9965a"/><g fill="#5a3a20"><ellipse cx="50" cy="66" rx="19" ry="20"/><ellipse cx="50" cy="26" rx="7" ry="16"/><ellipse cx="28" cy="36" rx="7" ry="15" transform="rotate(-32 28 36)"/><ellipse cx="72" cy="36" rx="7" ry="15" transform="rotate(32 72 36)"/></g>${num(76,'#fff6e0')}</svg>`;
 if(st==='egg')return empty?dash('M50 6 Q86 8 88 56 Q88 94 50 94 Q12 94 12 56 Q14 8 50 6Z'):`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 6 Q86 8 88 56 Q88 94 50 94 Q12 94 12 56 Q14 8 50 6Z" fill="#f6efdc" stroke="#c9b48a" stroke-width="3"/><g fill="#8fcf72"><circle cx="30" cy="34" r="6"/><circle cx="72" cy="30" r="5"/><circle cx="74" cy="74" r="6"/><circle cx="24" cy="72" r="4"/></g>${num(64,'#1f3d24')}</svg>`;
 if(st==='flower')return empty?dash(CIRC):`<svg viewBox="0 0 100 100" aria-hidden="true">${[0,72,144,216,288].map(a=>`<ellipse cx="50" cy="22" rx="17" ry="22" fill="#f48fb1" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="24" fill="#ffe27a"/>${num(61,'#6b2a48')}</svg>`;
 return '';
}
const pinSvg=(n,empty)=>pieceSvg('pins',n,empty);
// Sum pieces: use Kat's painting where one fits (Jan 2027); the others stay drawn
const ITPIC={'ghost coins':'ghost_coin','ladybird coins':'bug_coin','flame coins':'lava_coin','poo coins':'poo_coin','paw coins':'hyena_coin','junk coins':'junk_coin','slime blobs':'slime_coin','fang coins':'sabre_coin','mushroom coins':'fungus_coin','snowballs':'prop_snowball','pearls':'deep_pearl','gems':'prop_diamond','coins|Pip':'prop_goldcoin','coins|Baby Minotaur':'myth_coin','crystals|Zap':'mut_coin','crystals|Rumble':'kaiju_crystal','berries|Bumpy':'prop_berries','apples':'greece_apple','fish':'mermaid_small_fish','bones':'ghost_bone','bananas':'kaiju_bananas','cakes':'fur_cake'};
function itArt(it){const k=ITPIC[it.n+'|'+it.pet]||ITPIC[it.n],I=k&&typeof PROPIMG!=='undefined'&&PROPIMG[k];if(!I)return it.svg;const [x,y,w,h]=String(it.vb).trim().split(/\s+/).map(Number);let W=w,H=W*I.r;if(H>h){H=h;W=H/I.r}return `<image href="${I.u}" x="${(x+(w-W)/2).toFixed(1)}" y="${(y+(h-H)/2).toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}"/>`}
// Read and Find: Kat's paintings for the things the pet sits in, on or by, where one fits (Jan 2027); the rest stay drawn
const ROPIC={cauldron:['prop_cauldron',90,.3],pumpkin:['prop_pumpkin',80,.1],cart:['prop_minecart',110,.3],log:['prop_log',140,.1]},ROPC={};
function roPic(S,k){const O=S[k];let m=ROPIC[k];if(k==='rock'&&S===ROBJ_D)m=['prop_rock',120,.14];const I=m&&typeof PROPIMG!=='undefined'&&PROPIMG[m[0]];if(!I)return O;const ck=m[0]+k;if(ROPC[ck])return ROPC[ck];const w=m[1],h=w*I.r;return ROPC[ck]=Object.assign({},O,{top:Math.round(140-h+h*m[2]),d:`<image href="${I.u}" x="${-w/2}" y="${(140-h).toFixed(1)}" width="${w}" height="${h.toFixed(1)}"/>`})}
