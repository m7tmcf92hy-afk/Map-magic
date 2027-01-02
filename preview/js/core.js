const $=id=>document.getElementById(id);
const st=$('stars');let s='';
for(let i=0;i<60;i++){const x=Math.random()*1600,y=Math.random()*360,r=Math.random()*2.2+.6;s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" ${i%3?'':'class="twinkle" style="animation-delay:'+(Math.random()*3).toFixed(1)+'s"'}/>`}
st.innerHTML=s;

// players: each has their own saved progress (on this iPad)
let who='livia',save={};
const PIDB={db:null,q:[]};
(()=>{try{const r=indexedDB.open('magicmap',1);r.onupgradeneeded=()=>{try{r.result.createObjectStore('kv')}catch(e){}};r.onsuccess=()=>{PIDB.db=r.result;PIDB.q.splice(0).forEach(f=>f())};r.onerror=()=>{PIDB.db=false;PIDB.q.splice(0).forEach(f=>f())}}catch(e){PIDB.db=false}})();
const pidb=f=>{if(PIDB.db===null)PIDB.q.push(f);else f()};
function picsPut(n,arr,cb){pidb(()=>{let ok=true;if(PIDB.db){try{const tx=PIDB.db.transaction('kv','readwrite');tx.objectStore('kv').put(JSON.stringify(arr||[]),'pics.'+n);tx.oncomplete=()=>cb&&cb(true);tx.onerror=tx.onabort=()=>cb&&cb(false);return}catch(e){ok=false}}try{localStorage.setItem('lw.pics.'+n,JSON.stringify(arr||[]))}catch(e){ok=false}cb&&cb(ok)})}
function picsGet(n,cb){pidb(()=>{const ls=()=>{let a=[];try{a=JSON.parse(localStorage.getItem('lw.pics.'+n)||'[]')}catch(e){}return a};if(PIDB.db){try{const r=PIDB.db.transaction('kv').objectStore('kv').get('pics.'+n);r.onsuccess=()=>{let a=[];try{a=JSON.parse(r.result||'[]')}catch(e){}cb(a.length?a:ls())};r.onerror=()=>cb(ls())}catch(e){cb(ls())}}else cb(ls())})}
const picsKey=p=>(p.t||0)+'|'+p.k+'|'+(p.items||[]).length;

function load(name){
 who=name;save={coins:0,gift:false,read:false};
 try{Object.assign(save,JSON.parse(localStorage.getItem('lw.'+name)||(name==='livia'&&localStorage.getItem('livia.egypt'))||'{}'))}catch(e){}if(name==='livia')livPic();
 // one-time gift (Jan 1, 2027): 200 coins for Livia and Ronan after their coins went missing. The flag keeps it to once per save.
 if((name==='livia'||name==='ronan')&&!save.gift2027){save.coins=(save.coins||0)+200;save.gift2027=1;save.t=Date.now();try{localStorage.setItem('lw.'+name,JSON.stringify(save))}catch(e){}}
 // Jan 1, 2027: tapping Evolve again while coins were still counting down could spend coins twice and leave a minus balance. A minus balance becomes 0 (what was bought is kept).
 if(!(save.coins>=0)){save.coins=0;save.coinFix2027=1;save.t=Date.now();try{localStorage.setItem('lw.'+name,JSON.stringify(save))}catch(e){}}
 $('cnt').textContent=save.coins;
 {const it=save.items=save.items||[];if(!save.sealMig){if((save.ol||0)>=5){save.ol=(save.ol||0)+1;if(!it.includes('dino-eseal'))it.push('dino-eseal')}save.sealMig=1}if(it.includes('bt-belt')&&!it.includes('dino-refrex'))it.push('dino-refrex');if(it.includes('lg-cup')&&!it.includes('dino-champ'))it.push('dino-champ');if((save.xl||0)>=12&&!it.includes('dino-refrex'))it.push('dino-refrex');if((save.lgl||0)>=8&&!it.includes('dino-champ'))it.push('dino-champ')}
 const nm=name,old=Array.isArray(save.pics)?save.pics:[];picsGet(nm,arr=>{if(who!==nm)return;const seen=new Set(arr.map(picsKey));const all=arr.concat(old.filter(p=>!seen.has(picsKey(p))));save.pics=all;if(old.length)picsPut(nm,all,ok=>{if(ok)keep()})});
}
// Livia in the worlds wears what she wears in the dress-up room. Since Jan 2027 her treasures are placed exactly as the room places them
// (accGeo in dressup.js): shoes sit on her feet and peek out under the hem, capes have their front piece over her, and In front / Behind is kept.
function livSym(){let base='livS2';try{const d=save&&save.wear&&save.wear.dress;if(who!=='ronan'&&d&&document.getElementById('livP_'+d))base='livP_'+d;
 const A=who!=='ronan'&&save.wear&&save.wear.acc&&!Array.isArray(save.wear.acc)?save.wear.acc:{},ks=A?Object.keys(A).filter(k=>A[k]&&PARTIMG[k]&&ACC.find(a=>a.id===k)):[];
 const hr=hairNow();if(!ks.length&&!hr)return base;if(base==='livS2')base='livP_def';
 const D=base.replace('livP_',''),geo=typeof accGeo==='function';
 const key='g2|'+base+'|'+hr+'|'+ks.map(k=>[k,A[k].x,A[k].y,A[k].w,A[k].f?1:0,A[k].r||0,A[k].z||0].join(',')).join(';');let h=0;for(let i=0;i<key.length;i++)h=(h*31+key.charCodeAt(i))|0;const id='livA_'+(h>>>0).toString(36);
 if(!document.getElementById(id)){let box=document.getElementById('livAcc');if(!box){document.body.insertAdjacentHTML('beforeend','<svg id="livAcc" width="0" height="0" style="position:absolute" aria-hidden="true"><defs></defs></svg>');box=document.getElementById('livAcc')}
  const gi=(p,X,Y,u,w,hh)=>`<g transform="translate(${X} ${Y}) rotate(${p.r||0}) scale(${p.f?-1:1} 1)"><image href="${u}" x="${-w/2}" y="${-hh/2}" width="${w}" height="${hh}"/></g>`;
  const im=(k)=>{const p=A[k],a=ACC.find(x=>x.id===k),I=PARTIMG[k];
   if(geo){const g=accGeo(a,p,D);if(!g)return '';const [X,Y,w,hh,hem]=g,s=gi(p,X,Y,I.u,w,hh);return hem==null?s:`<clipPath id="${id}_c_${k}"><rect x="-80" y="${hem}" width="340" height="90"/></clipPath><g clip-path="url(#${id}_c_${k})">${s}</g>`}
   const w=p.w,hh=w*I.r,[X,Y]=accXY(a,p,D);return gi(p,X,Y,I.u,w,hh)};
  const isBack=k=>{const a=ACC.find(x=>x.id===k),q=A[k];return typeof accBack==='function'?accBack(a,q):!!a.b};
  const fronts=typeof CAPEFRONT!=='undefined'&&geo?ks.filter(k=>CAPEFRONT[k]&&!A[k].z).map(k=>{const p=A[k],g=accGeo(ACC.find(x=>x.id===k),p,D);return g?gi(p,g[0],g[1],CAPEFRONT[k],g[2],g[3]):''}).join(''):'';
  const back=ks.filter(isBack).map(im).join(''),front=ks.filter(k=>!isBack(k)).map(im).join('');
  box.querySelector('defs').insertAdjacentHTML('beforeend',`<g id="${id}">${back}<use href="#${base}" width="160" height="300"/>${hairLayer(D)}${fronts}${front}</g>`)}
 return id}catch(e){}return base}
function livPic(){}

const keep=()=>{if(!(save.coins>=0))save.coins=Math.max(0,Math.floor(+save.coins||0));save.t=Date.now();try{localStorage.setItem('lw.'+who,JSON.stringify(save,(k,v)=>k==='pics'?undefined:v))}catch(e){}cloudLater(who);livPic()};
const DEV=()=>{try{return localStorage.getItem('lw.dev')==='1'}catch(e){return false}};
const SET=()=>{save.set=Object.assign({math:'auto',spell:'auto',tapAll:false,readAloud:true},save.set||{});save.ease=Object.assign({math:0,spell:0,read:0,name:0,snd:0},save.ease||{});return save.set};
function E(k){const v=SET()[k];return v==='gentle'||v==='help'?2:v==='std'?0:v==='hard'?-1:(save.ease[k]||0)}
function adapt(k,miss,up=2){const v=SET()[k];if(v!==undefined&&v!=='auto')return;if(DEV()||(LVL()&&LVL().review))return;let e=save.ease[k]||0;save.streak=save.streak||{};const st=save.streak;
 // Each child, each skill (Kat, Jan 1 2027): harder when cruising, easier when it keeps going wrong. Never down on one slip.
 // No mistakes: two such games step up (one-slip games in between don't count and don't reset); after easing off, one such game steps back.
 // 3 or more mistakes: easier straight away. 2 mistakes: easier after two games like that in a row.
 const hk=k+'H';
 if(miss===0){st[hk]=0;st[k]=(st[k]||0)+1;if(e>0){e--;st[k]=0}else if(st[k]>=2){e=Math.max(-2,e-1);st[k]=0}}
 else if(miss>up){e=Math.min(2,e+1);st[k]=0;st[hk]=0}
 else if(miss===up){st[k]=0;st[hk]=(st[hk]||0)+1;if(st[hk]>=2){e=Math.min(2,e+1);st[hk]=0}}
 else st[hk]=0;
 save.ease[k]=e;keep()}
const EASEW=e=>({'-2':'much harder','-1':'a bit harder','0':'the normal level','1':'a bit easier','2':'much easier'})[String(e||0)];

// sounds
let ac=null;
function chime(notes,vol=.16){
 try{if(ac&&(ac.state==='interrupted'||ac.state==='closed')){try{ac.close()}catch(e){}ac=null}ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume();const t=ac.currentTime+.02;
  notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;
   g.gain.setValueAtTime(0,t+i*.09);g.gain.linearRampToValueAtTime(vol,t+i*.09+.02);g.gain.exponentialRampToValueAtTime(.001,t+i*.09+.6);
   o.connect(g).connect(ac.destination);o.start(t+i*.09);o.stop(t+i*.09+.7)})}catch(e){}
}
function sparkle(x,y,n=10){
 for(let i=0;i<n;i++){const e=document.createElement('span');e.className='spark';e.textContent=i%2?'✦':'✧';
  const a=Math.random()*Math.PI*2,d=50+Math.random()*90;e.style.left=x-12+'px';e.style.top=y-14+'px';
  e.style.setProperty('--x',Math.cos(a)*d+'px');e.style.setProperty('--y',Math.sin(a)*d+'px');
  document.body.appendChild(e);setTimeout(()=>e.remove(),950)}
}
function coinRain(n){
 for(let i=0;i<n;i++){const c=document.createElement('span');c.className='drop coin';c.textContent='★';
  c.style.left=Math.random()*95+'vw';c.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),2400)}
}
// spend coins: takes them off the save straight away (so a second tap can't spend the same coins again), then counts the number down on screen. Returns false if there aren't enough.
function spendCoins(n,ms=30){n=Math.max(0,Math.round(+n||0));const have=Math.max(0,Math.floor(+save.coins||0));if(have<n)return false;save.coins=have-n;keep();
 const s=save,to=save.coins;let shown=have;const tick=()=>{if(save!==s)return;if(shown>to&&shown>save.coins){shown--;$('cnt').textContent=shown;setTimeout(tick,ms)}else $('cnt').textContent=save.coins};tick();return true}
function addCoins(n,delay=0){
 if(cur==='p'&&typeof PRAC!=='undefined')PRAC.got=(PRAC.got||0)+n;
 let left=n;const step=()=>{if(left-->0){save.coins++;save.earned=(save.earned||0)+1;$('cnt').textContent=save.coins;const p=$('coins');p.classList.remove('pop');void p.offsetWidth;p.classList.add('pop');chime([1568,2093],.12);setTimeout(step,170)}else keep()};
 setTimeout(step,delay)
}

// voice for tap-to-hear (built-in for now; recorded voices come later)
let voice=null;const utters=[];
const NOVEL=/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|grandma|grandpa|rocko|shelley|flo\b|eddy|reed|sandy|junior|ralph|fred|kathy|hysterical|deranged|pipe|princess/i;
function voices(){try{return speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)&&!NOVEL.test(v.name))}catch(e){return[]}}
function pickVoice(){
 const vs=voices();let pref=null;try{pref=localStorage.getItem('lw.voice')}catch(e){}
 const score=v=>(/premium|enhanced|natural/i.test(v.name)?10:0)+(/en-AU/i.test(v.lang)?4:/en-GB/i.test(v.lang)?3:0)+(/karen|catherine|serena|kate|lee|samantha|libby|sonia|matilda/i.test(v.name)?3:0)+(v.localService?2:0);
 voice=vs.find(v=>v.name===pref)||vs.sort((a,b)=>score(b)-score(a))[0]||null;
}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch(e){}
function say(text,rate=.8,twice=false,queue=false){
 try{
  text=NMSWAP(String(text));
  const S=speechSynthesis;if(!voice)pickVoice();
  const raw=String(text).trim(),t0=raw.replace(/[.!?,]*$/,''),one=!/\s/.test(t0);
  const u=new SpeechSynthesisUtterance(one?(twice?`${t0}... ${t0}.`:t0+'.'):(/[.!?]$/.test(raw)?raw:raw+'.')+' ');if(voice){u.voice=voice;u.lang=voice.lang}else u.lang='en-AU';u.rate=Math.max(.8,rate);u.pitch=1;u.volume=1;
  const praise=/clever (girl|boy)|^(yes|great|well done|super|brilliant|amazing|wow)\b/i.test(raw);u.onstart=()=>{window.__praiseOn=praise};u.onend=()=>{if(window.__praiseOn===praise)window.__praiseOn=false;try{if(ac&&ac.state!=='running')ac.resume()}catch(e){}};
  utters.push(u);if(utters.length>6)utters.shift();
  const go=()=>{try{S.resume();S.speak(u)}catch(e){}};
  if(queue||(window.__praiseOn&&S.speaking&&!S.pending))go();else if(S.speaking||S.pending){S.cancel();window.__praiseOn=false;setTimeout(go,150)}else go();
 }catch(e){}
}
let lastTip='',lastAt=0,tipT=0;
function speakTip(el){
 clearTimeout(tipT);
 tipT=setTimeout(()=>{
  if(save&&save.set&&save.set.readAloud===false)return;
  if(el.closest('[hidden]'))return;
  const t=el.textContent.trim();if(!t)return;
  const now=Date.now();if(t===lastTip&&now-lastAt<6000)return;
  lastTip=t;lastAt=now;say(t,.92);
 },80);
}
let audioOn=false;
function unlockAudio(){
 if(audioOn)return;audioOn=true;
 try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();const b=ac.createBuffer(1,1,22050),src=ac.createBufferSource();src.buffer=b;src.connect(ac.destination);src.start(0)}catch(e){}
}
['touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,unlockAudio,{passive:true}));
document.addEventListener('click',e=>{const t=e.target.closest('.tip');if(!t)return;const sp=t.querySelector('span');if(sp&&sp.textContent.trim()){try{speechSynthesis.cancel()}catch(err){}say(sp.textContent,.95);t.classList.remove('talk');void t.offsetWidth;t.classList.add('talk')}});
['tip','mtip','rtip','stip','ctip','dtip'].forEach(id=>{const el=document.getElementById(id);if(el)new MutationObserver(()=>{const t=el.closest('.tip');if(t){t.classList.remove('talk');void t.offsetWidth;t.classList.add('talk')}}).observe(el,{childList:true,characterData:true,subtree:true})});
['tip','mtip','rtip','stip','ctip','say','goal','dtip'].forEach(id=>{const el=document.getElementById(id);if(el)new MutationObserver(()=>speakTip(el)).observe(el,{childList:true,characterData:true,subtree:true})});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){try{if(ac&&ac.state!=='running')ac.resume();speechSynthesis.resume()}catch(e){}}});

// welcome
document.addEventListener('pointerdown',e=>{if((!$('welcome').hidden||!$('dino').hidden)&&!e.target.closest('button')){sparkle(e.clientX,e.clientY,8);chime([1319,1760])}});
let ready=false;
function play(name){
 load(name);done=new Set();ready=false;
 document.querySelectorAll('h1.world small').forEach(e=>{if(!e.dataset.o)e.dataset.o=e.textContent;const p=CUSTOM()&&PME();e.textContent=p?p.name+"'s Learning Worlds":e.dataset.o});
 $('players').hidden=true;$('coins').hidden=false;chime([784,988,1175]);
 if(name==='livia'){
  openWorlds();return;
  $('say').textContent=save.gift?"Welcome back, Princess Livia, my darling! Shall we read about my cat Max again?":"Welcome, Princess Livia, my darling daughter! Egypt is full of secrets. Will you help me find them?";
  $('go').textContent="Let's explore!";$('welcome').hidden=false;
 } else openWorlds()
}

// ---------- extra players (other children, e.g. on another family's device) ----------
const PL=()=>{try{return JSON.parse(localStorage.getItem('lw.players')||'[]')}catch(e){return []}};
const PLsave=a=>{try{localStorage.setItem('lw.players',JSON.stringify(a))}catch(e){}};
const PME=()=>PL().find(p=>p.id===who);
const CUSTOM=()=>typeof who!=='undefined'&&who!=='livia'&&who!=='ronan';
const PAV={princess:['livS','8 6 144 160',160,300],rex:['dinoS','0 0 200 170',200,170],skulk:['skulkS','0 0 200 170',200,170],bolt:['boltS','0 0 200 170',200,170],bongo:['gorS','0 0 200 170',200,170],ziggy:['chamS','0 0 200 170',200,170]};
const hasSave=n=>{try{return !!localStorage.getItem('lw.'+n)}catch(e){return false}};
// swap Livia's and Ronan's names for the player's own name, on screen and when spoken
const NMSWAP=t=>{const p=CUSTOM()&&PME();if(!p||!t||!/Livia|Ronan/.test(t))return t;const ti=p.title?p.title+' ':'';return t.replace(/Princess Livia/g,ti+p.name).replace(/\bLivia's\b/g,p.name+"'s").replace(/\bLivia\b/g,p.name).replace(/\bRonan's\b/g,p.name+"'s").replace(/\bRonan\b/g,p.name)};
(function(){const fix=n=>{if(n.nodeType===3){if(n.parentElement&&n.parentElement.closest('#players,#prog,#plEdit,#bkup'))return;const v=NMSWAP(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}else if(n.nodeType===1&&!['players','prog','plEdit','bkup'].includes(n.id)&&!n.closest('#players,#prog,#plEdit,#bkup')){const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let x;while(x=w.nextNode()){const v=NMSWAP(x.nodeValue);if(v!==x.nodeValue)x.nodeValue=v}}};
 new MutationObserver(ms=>{if(!CUSTOM())return;for(const m of ms){if(m.type==='characterData')fix(m.target);else m.addedNodes.forEach(fix)}}).observe(document.body,{subtree:true,childList:true,characterData:true})})();
function drawPlayers(){const box=document.querySelector('#players .cards');if(!box)return;const list=PL();const showFam=hasSave('livia')||hasSave('ronan')||!list.length;
 box.querySelectorAll('[data-p="livia"],[data-p="ronan"]').forEach(b=>b.hidden=!showFam);
 box.querySelectorAll('.pc.cus').forEach(b=>b.remove());{const o=$('addPl');if(o)o.remove()}
 list.forEach(p=>{const v=PAV[p.av]||PAV.princess;box.insertAdjacentHTML('beforeend',`<div class="pc cus" data-k="${esc(p.id)}" role="button" tabindex="0"><svg viewBox="${v[1]}" aria-hidden="true"><use href="#${v[0]}" width="${v[2]}" height="${v[3]}"/></svg><span>${esc(p.name)}</span><small>All the worlds</small><button class="pced" type="button" data-ed="${esc(p.id)}" aria-label="Change ${esc(p.name)}">✏️</button></div>`)});
 box.classList.toggle('many',[...box.querySelectorAll('.pc')].filter(x=>!x.hidden).length>2);box.insertAdjacentHTML('afterend',`<button class="addpl" type="button" id="addPl">＋ Add a player</button>`);
 box.querySelectorAll('.pc.cus').forEach(b=>b.onclick=e=>{if(e.target.closest('[data-ed]'))return;play(b.dataset.k)});
 box.querySelectorAll('[data-ed]').forEach(b=>b.onclick=e=>{e.stopPropagation();editPlayer(b.dataset.ed)});
 $('addPl').onclick=()=>editPlayer(null)}
function editPlayer(id){const list=PL(),p=id?list.find(x=>x.id===id):{name:'',title:'Princess',av:'princess',kid:'girl'};let del=false;
 const o=document.createElement('div');o.id='plEdit';o.innerHTML=`<div class="ple"><h2>${id?'Change player':'Add a player'}</h2>
  <label>Name<input id="plName" maxlength="14" autocomplete="off" value="${esc(p.name)}" placeholder="Their name"></label>
  <p class="plq">In the stories, call them:</p><div class="plrow" id="plTitle">${[['Princess','Princess'],['Prince','Prince'],['','Just their name']].map(([v,l])=>`<button type="button" class="plb${p.title===v?' on':''}" data-v="${v}">${l}</button>`).join('')}</div>
  <p class="plq">Pick their picture:</p><div class="plrow plav" id="plAv">${Object.entries(PAV).map(([k,v])=>`<button type="button" class="plb${p.av===k?' on':''}" data-v="${k}"><svg viewBox="${v[1]}"><use href="#${v[0]}" width="${v[2]}" height="${v[3]}"/></svg></button>`).join('')}</div>
  <div class="plbtns">${id?'<button type="button" class="plb del" id="plDel">Remove</button>':''}<button type="button" class="plb" id="plCancel">Cancel</button><button type="button" class="plb go" id="plOk">Save</button></div></div>`;
 document.body.appendChild(o);const sel=(row,v)=>{row.querySelectorAll('.plb').forEach(b=>b.classList.toggle('on',b.dataset.v===v))};
 let title=p.title,av=p.av;
 $('plTitle').querySelectorAll('.plb').forEach(b=>b.onclick=()=>{title=b.dataset.v;sel($('plTitle'),title)});
 $('plAv').querySelectorAll('.plb').forEach(b=>b.onclick=()=>{av=b.dataset.v;sel($('plAv'),av)});
 $('plCancel').onclick=()=>o.remove();
 if(id)$('plDel').onclick=()=>{if(!del){del=true;$('plDel').textContent='Tap again to remove';return}PLsave(list.filter(x=>x.id!==id));try{localStorage.removeItem('lw.'+id)}catch(e){}o.remove();drawPlayers()};
 $('plOk').onclick=()=>{const name=$('plName').value.trim().replace(/[<>"&]/g,'');if(!name){$('plName').focus();return}
  const kid=title==='Prince'?'boy':title==='Princess'?'girl':(av==='princess'?'girl':'boy');
  if(id)Object.assign(p,{name,title,av,kid});else list.push({id:'k'+Date.now().toString(36),name,title,av,kid});PLsave(list);o.remove();chime([784,988,1175]);drawPlayers()};
 setTimeout(()=>{const i=$('plName');i&&i.focus()},100)}
function players(){PID++;
 try{speechSynthesis.cancel()}catch(e){}
 ['welcome','dino','story','map','room','studio','corner','worlds','den'].forEach(i=>$(i).hidden=true);$('coins').hidden=true;$('players').hidden=false;
 setRonAv();drawPlayers();
}
const AVS={rex:['dinoS','0 0 200 170','Rex'],skulk:['skulkS','0 0 200 170','Skulk'],bram:['bramS','0 0 200 170','Bram'],bolt:['boltS','0 0 200 170','Bolt'],bongo:['gorS','0 0 200 170','Bongo'],ziggy:['chamS','0 0 200 170','Ziggy']};
function setRonAv(){let a='rex';try{a=JSON.parse(localStorage.getItem('lw.ronan')||'{}').avatar||'rex'}catch(e){}const v=AVS[a]||AVS.rex,el=$('ronAv');if(el){el.setAttribute('viewBox',v[1]);el.innerHTML=`<use href="#${v[0]}" width="200" height="170"/>`}}
function openAvatars(){const o=document.createElement('div');o.id='avPick';o.style.cssText='position:fixed;inset:0;z-index:12;background:rgba(10,20,40,.7);display:grid;place-items:center;padding:16px';o.innerHTML=`<div style="background:#fffaf0;border-radius:24px;padding:18px;max-width:560px;width:100%;text-align:center"><h2 style="margin:0 0 10px;font:900 26px Nunito,sans-serif;color:#2a1a10">Pick your avatar</h2><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${Object.entries(AVS).map(([k,v])=>`<button type="button" data-av="${k}" style="border:4px solid ${(save.avatar||'rex')===k?'#2ec4b6':'#f0d39a'};border-radius:18px;background:#fff;padding:6px;font:800 16px Nunito,sans-serif"><svg viewBox="${v[1]}" style="width:100%;height:90px"><use href="#${v[0]}" width="200" height="170"/></svg>${v[2]}</button>`).join('')}</div></div>`;document.body.appendChild(o);o.onclick=e=>{const b=e.target.closest('[data-av]');if(b){save.avatar=b.dataset.av;keep();chime([784,988,1175]);say(`You are ${AVS[b.dataset.av][2]} now!`)}o.remove()};}
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>play(b.dataset.p));setTimeout(drawPlayers,0);
document.querySelectorAll('[data-swap]').forEach(b=>b.onclick=players);
$('go').addEventListener('click',e=>{
 const r=e.currentTarget.getBoundingClientRect();sparkle(r.left+r.width/2,r.top+r.height/2,16);chime([784,988,1175,1568]);
 if(!ready){ready=true;
  if(!save.gift){save.gift=true;coinRain(18);addCoins(5,900);
   $('say').textContent="Wonderful! Here are 5 gold coins as a welcome gift. Now, oh dear... my cat Max is missing! Will you read the story and help me find him?";}
  else $('say').textContent="Max loves it when you read about him. Off we go!";
  $('go').textContent='Open the map';
 } else openMap();
});

const TIARA='<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M10 64 L18 24 L36 44 L60 8 L84 44 L102 24 L110 64Z" fill="#ffcf4a" stroke="#e89a1c" stroke-width="4" stroke-linejoin="round"/><rect x="8" y="60" width="104" height="14" rx="7" fill="#e89a1c"/><path d="M60 30 Q50 42 60 54 Q70 42 60 30Z" fill="#f06292"/><path d="M60 54 Q46 50 44 38 Q56 42 60 54Z M60 54 Q74 50 76 38 Q64 42 60 54Z" fill="#f48fb1"/><circle cx="18" cy="24" r="5" fill="#2ec4b6"/><circle cx="102" cy="24" r="5" fill="#2ec4b6"/><circle cx="60" cy="8" r="5" fill="#2ec4b6"/><circle cx="34" cy="67" r="3" fill="#fff3a0"/><circle cx="60" cy="67" r="3" fill="#fff3a0"/><circle cx="86" cy="67" r="3" fill="#fff3a0"/></svg>';
