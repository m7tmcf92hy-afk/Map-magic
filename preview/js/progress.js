// ===== progress tracking, tricky words, cloud backup, progress page, sticker book, tracing =====
var CLOUD={db:null,ok:false,t:0,err:'',pt:{}};
function cloudPush(n){if(!CLOUD.db)return;let raw=null;try{raw=localStorage.getItem('lw.'+n)}catch(e){}if(!raw)return;let o;try{o=JSON.parse(raw)}catch(e){return}
 CLOUD.db.doc('progress/'+n).set({data:raw,t:o.t||Date.now()}).then(()=>{CLOUD.ok=true;CLOUD.t=Date.now();CLOUD.err=''}).catch(e=>{CLOUD.err=(e&&e.code)||'error'})}
function cloudLater(n){if(!CLOUD||!CLOUD.db)return;clearTimeout(CLOUD.pt[n]);CLOUD.pt[n]=setTimeout(()=>cloudPush(n),2000)}
(async()=>{try{if(!window.claude||!window.claude.use)return;const db=await window.claude.use('db');if(!db)return;CLOUD.db=db;const adopted=[];
 for(const n of ['livia','ronan']){let snap;try{snap=await db.doc('progress/'+n).get()}catch(e){CLOUD.err=(e&&e.code)||'error';continue}
  let local=null;try{local=JSON.parse(localStorage.getItem('lw.'+n)||'null')}catch(e){}
  const rem=snap.exists?snap.data():null;let remO=null;if(rem&&typeof rem.data==='string'){try{remO=JSON.parse(rem.data)}catch(e){}}
  const lt=local?(local.t||0):-1,rt=remO?(rem.t||remO.t||0):-1;
  if(remO&&(!local||rt>lt)){try{localStorage.setItem('lw.'+n,rem.data)}catch(e){}adopted.push(n);CLOUD.ok=true;CLOUD.t=Date.now()}
  else if(local&&(!remO||lt>rt)){if(!(snap.metadata&&snap.metadata.fromCache))cloudPush(n)}
  else{CLOUD.ok=true;CLOUD.t=Date.now()}}
 try{setRonAv()}catch(e){}
 if(adopted.includes(who)&&(!$('worlds').hidden||!$('map').hidden)){const onMap=!$('map').hidden;load(who);if(onMap)openMap();else openWorlds()}
}catch(e){}})();

const today=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ST=(sv=save)=>{sv.st=sv.st||{};const s=sv.st;s.snd=s.snd||{};s.mth=s.mth||{};s.nm=s.nm||{};s.days=s.days||{};s.trc=s.trc||{};s.lit=s.lit||{};sv.tw=sv.tw||{};sv.mastered=sv.mastered||[];return s};
const DAYMS=864e5,BOX=[1,3,7];
const played=()=>{const s=ST();s.days[today()]=(s.days[today()]||0)+1};
// ---------- "I know it" words (Livia, Jan 2027) ----------
// Words she taps "I know it" on, in the heart words and sound lessons. save.kw[word]={d:day marked,src:'heart'|'sound',ok:0|1}.
// ok becomes 1 once she gets the word right in a later game; a miss takes the mark off again, so a guess never sticks.
const KW=(sv=save)=>{sv.kw=sv.kw||{};return sv.kw};
const kwKey=w=>String(w||'').replace(/[^A-Za-z']/g,'');
const kwHas=w=>!!KW()[kwKey(w)];
const kwWhen=d=>{if(!d)return '';if(d===today())return 'today';if(d===today(new Date(Date.now()-DAYMS)))return 'yesterday';return new Date(d+'T12:00:00').toLocaleDateString(undefined,{day:'numeric',month:'short'})};
function kwMark(w,src){const k=kwKey(w);if(!k||DEV())return;ST();KW()[k]={d:today(),src,ok:0};const l=k.toLowerCase();
 if(save.tw[l]){delete save.tw[l];if(!save.mastered.includes(l))save.mastered.push(l)}
 if(src==='heart'&&typeof hwS==='function'){const v=hwS()[k]||[0,0,1];v[2]=1;v[3]=1;hwS()[k]=v}
 played();keep()}
function kwUnmark(w,sv=save){const k=kwKey(w);delete KW(sv)[k];const v=sv.hw&&sv.hw[k];if(v&&v[3])v[3]=0}
function kwCheck(w,ok){if(DEV())return;const K=KW(),k=Object.keys(K).find(x=>x.toLowerCase()===kwKey(w).toLowerCase());if(!k)return;if(ok)K[k].ok=1;else kwUnmark(k)}
function noteWord(w,missed){if(!w||DEV())return;kwCheck(w,!missed);w=String(w).toLowerCase().replace(/[^a-z']/g,'');if(!w)return;ST();const tw=save.tw,now=Date.now(),e=tw[w];
 if(missed)tw[w]={b:0,due:now+DAYMS*.8,miss:((e&&e.miss)||0)+1};
 else if(e&&e.due<=now){e.b++;if(e.b>=BOX.length){delete tw[w];if(!save.mastered.includes(w))save.mastered.push(w)}else e.due=now+BOX[e.b]*DAYMS*.95}
 played();keep()}
function noteSnd(pat,word,ok){if(DEV())return;const s=ST();if(!s.swFrom)s.swFrom=today();s.sd=s.sd||{};s.sd[pat]=today();
 const w=String(word||'').toLowerCase().replace(/[^a-z']/g,'');if(w){s.sw=s.sw||{};const m=s.sw[pat]=s.sw[pat]||{},v=m[w]||[0,0];v[ok?0:1]++;m[w]=v}
 noteStat('snd',pat,ok)}
function noteStat(kind,key,ok){if(DEV())return;const s=ST();if(kind==='rd'){s.rd=s.rd||[0,0];s.rd[ok?0:1]++}else{const v=s[kind][key]||[0,0];v[ok?0:1]++;s[kind][key]=v}played();keep()}
const dueWords=()=>{ST();const now=Date.now();return Object.keys(save.tw).filter(w=>save.tw[w].due<=now).sort((a,b)=>save.tw[a].due-save.tw[b].due)};
const LIV_W=['egypt','sissi','spooky','bobbin','goldsilver','starsky','snow','greece','crystal','elven','mermaid','rose'],RON_W=['dino','ocean','reptile','animal','robo','shadow','ice','battle','league','monster','myth','mutant','slime','stinky','bugs','lava','ghost','junk','deepsea','fungus','hyena','sabretooth','orangutan'];
const WKEY={snow:'sqw',rose:'rsw',starsky:'ssw',goldsilver:'gsw',bobbin:'bbw',egypt:'lv',sissi:'sl',spooky:'hl',greece:'gl',crystal:'cl',elven:'el',mermaid:'mm',dino:'dl',ocean:'ol',reptile:'rl',animal:'al',robo:'bl',shadow:'ml',ice:'il',battle:'xl',league:'lgl',monster:'msl',myth:'myl',mutant:'mzl',slime:'slm',stinky:'swk',bugs:'bgk',lava:'lvk',ghost:'ghk',junk:'jnk',deepsea:'dsk',fungus:'fgk',hyena:'hyk',sabretooth:'sbk',orangutan:'ogk'};
const livWords=()=>{const s=new Set();LIV_W.forEach(w=>(WORLDS[w]&&WORLDS[w].levels||[]).forEach(l=>{if(l.phon){(l.phon.words||[]).forEach(x=>s.add(String(x).toLowerCase()));(l.phon.check||[]).flat().forEach(x=>s.add(String(x).toLowerCase()))}}));return [...s].filter(x=>/^[a-z]+$/.test(x))};
function startReview(){const due=dueWords().slice(0,6);if(!due.length){openCorner();return}lastG='review';PRAC.coin=RON()?RON_PRAC_COIN:2;PRAC.got=0;PRAC.paid=false;
 const pool=RON()?CVCW:livWords();
 const sets=due.map(w=>{let near=shuf(pool.filter(x=>x!==w&&Math.abs(x.length-w.length)<=1&&!due.includes(x)));if(near.length<2)near=shuf(pool.filter(x=>x!==w));return [w,...near.slice(0,2)]});
 const sw=due.filter(w=>/^[a-z]+$/.test(w)).slice(0,3);
 Object.assign(PRAC,{title:'Tricky words',review:true,phon:{pat:'',words:[],check:sets},pages:RON()||!sw.length?[{game:'pop'}]:[{game:'pop'},{game:'spell'}],spell:()=>sw,
  starTip:'One more tricky word! Listen carefully.',starDone:'You got it! Brilliant!',spellNext:'All done! Tap Next.',readWin:'You remembered them! Tap Next.'});
 chime([784,988,1175]);openStory('p')}
function reviewBtn(){const b=$('toReview');if(!b)return;const n=dueWords().length;b.hidden=!n;b.querySelector('i').textContent=n>9?'9+':n;
 if(n&&save.revSaid!==today()){save.revSaid=today();keep();later(()=>{$('mtip').textContent=`Some tricky words are back! Tap the sparkly star to practise them.`},1400)}}

// ---------- tracing (Ronan) ----------
const arcP=(cx,cy,rx,ry,a0,a1)=>{const n=Math.max(6,Math.ceil(Math.abs(a1-a0)/12)),o=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180;o.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)])}return o};
const TRC={
 a:[arcP(50,61,18,21,-20,-380),[[68,40],[68,82]]],b:[[[34,8],[34,82]],arcP(50,61,16,21,180,540)],c:[arcP(52,61,18,21,-40,-320)],d:[arcP(50,61,18,21,-20,-380),[[68,8],[68,82]]],
 e:[[[32,61],[68,61],...arcP(50,61,18,21,0,-310)]],f:[[...arcP(60,22,12,14,-30,-180),[48,82]],[[36,44],[64,44]]],g:[arcP(50,61,18,21,-20,-380),[[68,40],[68,92],...arcP(54,92,14,10,0,170)]],
 h:[[[34,8],[34,82]],[[34,64],...arcP(50,58,16,16,180,360),[66,82]]],i:[[[50,44],[50,82]],[[50,27],[50,31]]],j:[[[56,44],[56,92],...arcP(44,92,12,10,0,160)],[[56,27],[56,31]]],
 k:[[[34,8],[34,82]],[[64,42],[36,64],[66,82]]],l:[[[50,8],[50,82]]],m:[[[24,42],[24,82]],[[24,56],...arcP(36,54,12,12,180,360),[48,82]],[[48,56],...arcP(60,54,12,12,180,360),[72,82]]],
 n:[[[34,42],[34,82]],[[34,60],...arcP(50,58,16,16,180,360),[66,82]]],o:[arcP(50,61,18,21,-90,-450)],p:[[[34,42],[34,104]],arcP(50,61,16,21,180,540)],q:[arcP(50,61,18,21,-20,-380),[[68,40],[68,104]]],
 r:[[[38,42],[38,82]],[[38,60],...arcP(54,58,16,14,180,300)]],s:[[...arcP(50,50,15,10,-25,-270),...arcP(50,71,16,11,-90,155)]],
 t:[[[48,14],[48,76],...arcP(58,76,10,6,180,60)],[[34,40],[64,40]]],u:[[[34,42],...arcP(50,64,16,18,180,0),[66,42]],[[66,42],[66,82]]],v:[[[30,42],[50,82],[70,42]]],
 w:[[[22,42],[36,82],[50,52],[64,82],[78,42]]],x:[[[32,42],[68,82]],[[68,42],[32,82]]],y:[[[32,42],[50,80]],[[68,42],[44,104]]],z:[[[32,42],[68,42],[32,82],[68,82]]],
 0:[arcP(50,46,20,36,-90,-450)],1:[[[38,24],[52,10],[52,82]]],2:[[...arcP(50,30,18,18,200,360),[32,82],[70,82]]],3:[[...arcP(48,28,17,17,200,450),...arcP(48,64,20,18,270,520)]],
 4:[[[58,10],[28,60],[74,60]],[[58,36],[58,82]]],5:[[[66,10],[36,10],[34,42],...arcP(48,60,20,22,250,510)]],6:[[[64,14],[44,30],[32,56],...arcP(50,62,18,20,180,-180)]],
 7:[[[30,10],[70,10],[42,82]]],8:[arcP(50,28,15,17,-90,-450),arcP(50,63,19,19,-90,270)],9:[[...arcP(50,30,18,20,-10,-370),[68,30],[64,82]]]};
const dens=pts=>{const o=[pts[0]];for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i],d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/4));for(let k=1;k<=n;k++)o.push([x0+(x1-x0)*k/n,y0+(y1-y0)*k/n])}return o};
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine'];
function traceGame(pg){
 const R=2;let r=0;const s0=ST();
 const pickCh=()=>{const nums='0123456789'.split(''),lets='abcdefghijklmnopqrstuvwxyz'.split('');const pool=Math.random()<.5?nums:lets;const seen=s0.trc;return shuf(pool).sort((a,b)=>(seen[a]||0)-(seen[b]||0))[0]};
 const round=()=>{
  const ch=pickCh(),strokes=TRC[ch].map(dens),hit=strokes.map(s=>s.map(()=>false)),prog=strokes.map(()=>-1),nHit=strokes.map(()=>0);let cur=0,ink=[],inkD='',inkRaf=0,inv=null,drawing=false,off=0,oops=0;const isN=/\d/.test(ch);
  const pth=s=>'M'+s.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');
  // Jan 2027: lighter drawing so long strokes (like the 6) don't lag on the iPad: the finger-to-picture conversion is worked out once per touch, tiny moves aren't added to the line, and the line is redrawn at most once per screen refresh.
  const clearInk=()=>{ink=[];inkD='';cancelAnimationFrame(inkRaf);inkRaf=0;$('tink').setAttribute('d','')};
  const addInk=p=>{const q=ink[ink.length-1];if(q&&Math.hypot(p[0]-q[0],p[1]-q[1])<.9)return;ink.push(p);inkD+=(inkD?' L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1);if(!inkRaf)inkRaf=requestAnimationFrame(()=>{inkRaf=0;const el=$('tink');if(el&&ink.length)el.setAttribute('d',inkD)})};
  const pulse=on=>{const c=svg.querySelector('.tpulse');if(c)c.style.animationPlayState=on?'':'paused'};
  pg.innerHTML=`<div class="ad trc"><p class="prompt">${isN?'Trace the number':'Trace the letter'} <b class="tch">${ch}</b></p><svg class="tsvg" viewBox="-5 0 110 112" id="tsvg"><rect x="-5" y="0" width="110" height="112" rx="10" fill="#fffaf0"/><path d="M0 40 H100 M0 82 H100" stroke="#cfe3f5" stroke-width="1" stroke-dasharray="3 3"/><g id="ttrack"></g><path id="tink" fill="none" stroke="#2ec4b6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g id="tstart"></g></svg><div class="adf"><button class="hear ic" id="hearT" type="button" aria-label="Hear it">🔊</button><span>${r+1} of ${R}</span></div></div>`;
  const svg=$('tsvg'),name=isN?NUMW[+ch]:ch;
  const draw=()=>{$('ttrack').innerHTML=strokes.map((s,i)=>`<path d="${pth(s)}" fill="none" stroke="${i<cur?'#ffcf4a':'#e8dcc6'}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`+(i===cur?`<path d="${pth(s)}" fill="none" stroke="#b9a98c" stroke-width="1.6" stroke-dasharray="3 4"/>`:'')).join('')+strokes.map((s,i)=>i<cur?`<path d="${pth(s)}" fill="none" stroke="#e89a1c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`:'').join('');
   if(cur<strokes.length){const s=strokes[cur],[x,y]=s[0],[x2,y2]=s[Math.min(4,s.length-1)],a=Math.atan2(y2-y,x2-x)*180/Math.PI;
    $('tstart').innerHTML=`<circle cx="${x}" cy="${y}" r="7" fill="#4ac080" stroke="#fff" stroke-width="2" class="tpulse"/><path transform="translate(${x} ${y}) rotate(${a})" d="M10 -4 L17 0 L10 4Z" fill="#2a8a50"/><text x="${x}" y="${y+2.6}" text-anchor="middle" font-size="7" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${cur+1}</text>`}else $('tstart').innerHTML=''};
  draw();
  $('tip').textContent=r===0?`Put your finger on the green dot and follow the path!`:`Start at the green dot!`;
  $('hearT').onclick=()=>say(name,.8);later(()=>say(name,.8,false,true),500);
  const pt=e=>{if(!inv){const m=svg.getScreenCTM();if(!m)return null;inv=m.inverse()}const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(inv);return [p.x,p.y]};
  const fail=()=>{drawing=false;hit[cur]=hit[cur].map(()=>false);nHit[cur]=0;prog[cur]=-1;off=0;oops++;pulse(true);later(clearInk,300);chime([330,262],.1);$('tip').textContent=oops>1?'Slowly! Put your finger on the green dot and follow the path.':'Oops! Stay on the path. Start at the green dot.';say(oops>1?'Slowly! Follow the path.':'Oops! Stay on the path.',.85)};
  const test=p=>{if(cur>=strokes.length)return;const s=strokes[cur],h=hit[cur];let any=false,near=99;for(let i=0;i<s.length;i++){const d=Math.hypot(s[i][0]-p[0],s[i][1]-p[1]);if(d<near)near=d;if(!h[i]&&d<11&&i<=prog[cur]+4&&(prog[cur]>=0||i<=2)){h[i]=true;nHit[cur]++;any=true;if(i>prog[cur])prog[cur]=i}}
   if(near>17){off++;if(off>8&&off>ink.length*.3){fail();return}}
   if(any&&strokeOK())finishStroke()};
  // Jan 2027: a stroke counts as finished when the finger has come within about 3 dots of its end, not only when it touches the very last dot. Children stop a loop (6, 0, 8, 9) where it meets the line, just short of the last dot, and the game used to wait for another touch before it turned gold.
  const strokeOK=()=>{const s=strokes[cur],h=hit[cur],L=s.length;return nHit[cur]>=L*.82&&h[0]&&(h[L-1]||prog[cur]>=L-4)};
  const finishStroke=()=>{{cur++;off=0;chime([660+cur*120],.12);clearInk();draw();
    if(cur>=strokes.length){drawing=false;const rc=svg.getBoundingClientRect();sparkle(rc.left+rc.width/2,rc.top+rc.height/2,20);chime([784,988,1175,1568]);
     s0.trc[ch]=(s0.trc[ch]||0)+1;noteStat('trc',ch,true);$('tip').textContent=isN?`Yes! That is ${name}! Clever boy!`:`Yes! That is the letter ${ch}! Clever boy!`;say(isN?`${name}!`:`${ch}!`,.8);r++;
     if(r<R)later(round,1800);else gWin('Super tracing! Tap Next.')}}};
  svg.onpointerdown=e=>{e.preventDefault();try{svg.setPointerCapture(e.pointerId)}catch(er){}drawing=true;off=0;inv=null;const p=pt(e);if(!p)return;clearInk();pulse(false);addInk(p);test(p)};
  svg.onpointermove=e=>{if(!drawing)return;const p=pt(e);if(!p)return;addInk(p);test(p)};
  svg.onpointerup=svg.onpointercancel=()=>{drawing=false;inv=null;pulse(true);if(cur<strokes.length&&strokeOK()){finishStroke();return}if(cur<strokes.length){const h=hit[cur];if(nHit[cur]<h.length*.82){hit[cur]=h.map(()=>false);nHit[cur]=0;prog[cur]=-1;later(clearInk,350);$('tip').textContent='Nearly! Start at the green dot and follow the path all the way.'}}};
 };
 round();
}

// ---------- sticker book ----------
function openStickers(){
 const ron=who==='ronan',ws=CUSTOM()?[...LIV_W,...RON_W]:ron?RON_W:LIV_W,items=save.items||[];let h='',got=0,all=0;
 const stk=(inner,name,on,rot)=>{all++;if(on)got++;return `<button type="button" class="stk${on?'':' off'}" data-n="${esc(on?name:'')}" style="--r:${rot}deg">${on?inner:`<span class="q">?</span>`}${on?`<small>${esc(name)}</small>`:''}</button>`};
 ws.forEach(w=>{const W=WORLDS[w];if(!W)return;const lv=save[WKEY[w]]||0;
  const st=W.levels.map((L,i)=>{const rw=L.reward||'',on=items.includes(rw)||lv>i;let inner='',name=L.title||'';
   try{if(String(rw).startsWith('dino-')){const c=CHAINS.find(x=>x.id===rw.slice(5));if(c){const sp=c.stages[0];name=SPECIES[sp].n;inner=`<svg viewBox="0 30 300 190">${drawDino(sp)}</svg>`}}
    else{const it=ITEMS.find(x=>x.id===rw);if(it){name=it.n;inner=rwImg(it.id)||`<svg viewBox="${it.vb}">${wa(it.id)}</svg>`}else if(L.rewardArt){inner=rwImg(rw)||L.rewardArt()}}}catch(e){}
   if(!inner)inner=`<svg viewBox="0 0 100 100"><path d="M50 6 L62 36 L94 38 L69 58 L77 90 L50 72 L23 90 L31 58 L6 38 L38 36Z" fill="#ffcf4a"/></svg>`;
   return stk(inner,name,on,((i*37+w.length*11)%13)-6)}).join('');
  h+=`<section><h3>${esc(W.mapTitle||w)}</h3><div class="stks">${st}</div></section>`});
 if(ron){const own=CHAINS.filter(ownsChain);const grown=own.flatMap(c=>c.stages.slice(1,chainStage(c)+1).filter((s,i,a)=>a.indexOf(s)===i&&s!==c.stages[0]));
  if(grown.length)h+=`<section><h3>Dinos you have grown</h3><div class="stks">${grown.map((sp,i)=>stk(`<svg viewBox="0 30 300 190">${drawDino(sp)}</svg>`,SPECIES[sp].n,true,(i*29%11)-5)).join('')}</div></section>`}
 else{const shop=ITEMS.filter(it=>it.price&&items.includes(it.id));if(shop.length)h+=`<section><h3>Treasures you bought</h3><div class="stks">${shop.map((it,i)=>stk(`<svg viewBox="${it.vb}">${wa(it.id)}</svg>`,it.n,true,(i*29%11)-5)).join('')}</div></section>`}
 const o=document.createElement('div');o.id='stickers';o.className='ovl';
 o.innerHTML=`<div class="ovc sbook"><div class="ovh"><h2>📖 ${ron?'Ronan':'Livia'}'s sticker book</h2><span class="scount">⭐ ${got} / ${all}</span><button type="button" class="ovx" aria-label="Close">✕</button></div><div class="ovb">${h}</div></div>`;
 document.body.appendChild(o);chime([784,988,1175]);say(`You have ${got} stickers!`,.95);
 o.onclick=e=>{if(e.target===o||e.target.closest('.ovx')){o.remove();return}const b=e.target.closest('.stk');if(b){if(b.dataset.n){say(b.dataset.n,.9);b.classList.remove('wig');void b.offsetWidth;b.classList.add('wig')}else{say('Finish more levels to win this sticker!',.95)}}};
}

// ---------- grown-ups progress page ----------
// School order (NSW Year 1, as in the phonics plan) for "coming up next" on Livia's page. Each entry is one sound and the spellings the game uses for it.
const SND_NEXT=[['igh',['igh','ie','i_e']],['ay',['ay','ai','a_e']],['ee',['ee','ea']],['oa',['oa','o_e']],['oo (moon)',['oo','ew','ue']],['ar',['ar']],['or',['or','ore','aw']],['er',['er','ir','ur']],['ow (cow)',['ow','ou']],['oy',['oy','oi']],['air',['air','are']],['ear',['ear']]];
function sndGlance(o,ron,boy){
 const s=o.st||{},snd=s.snd||{},sw=s.sw||{},sd=s.sd||{},he=boy?'he':'she',She=boy?'He':'She',her=boy?'his':'her';
 const n=v=>v[0]+v[1],pc=v=>n(v)?Math.round(100*v[0]/n(v)):null;
 const when=d=>{if(!d)return '';const t=today(),y=today(new Date(Date.now()-DAYMS));if(d===t)return 'today';if(d===y)return 'yesterday';const x=new Date(d+'T12:00:00');return (Date.now()-x.getTime()<6*DAYMS)?x.toLocaleDateString(undefined,{weekday:'long'}):x.toLocaleDateString(undefined,{day:'numeric',month:'short'})};
 const missed=k=>Object.entries(sw[k]||{}).filter(([w,v])=>v[1]>0).sort((a,b)=>b[1][1]-a[1][1]||a[0].localeCompare(b[0])).slice(0,6).map(([w])=>w);
 const ch=(k,v,c)=>{const p=pc(v),l=when(sd[k]);return `<span class="pchip" style="--c:${c}"><b>${esc(k)}</b> ${p===null?'–':p+'%'}<em>${n(v)} ${n(v)===1?'try':'tries'}${l?' · '+l:''}</em></span>`};
 const G={nail:[],there:[],tricky:[],few:[]};
 Object.entries(snd).forEach(([k,v])=>{if(!n(v))return;const p=pc(v);(n(v)<3?G.few:p>=85?G.nail:p>=70?G.there:G.tricky).push([k,v])});
 G.nail.sort((a,b)=>pc(b[1])-pc(a[1]));G.there.sort((a,b)=>pc(a[1])-pc(b[1]));G.tricky.sort((a,b)=>pc(a[1])-pc(b[1]));
 const row=([k,v],c)=>{const m=missed(k);return `<div class="psrow">${ch(k,v,c)}<span class="psmiss">${m.length?'Missed: '+m.map(esc).join(', '):(s.swFrom?'No missed words recorded yet':'')}</span></div>`};
 const grp=(title,list,body)=>list.length?`<h5 class="psg">${title}</h5>${body}`:'';
 let h='';
 if(!Object.keys(G).some(g=>G[g].length))h+=`<p class="pnote">Nothing yet. Sounds show up here once ${he} has done a sound lesson.</p>`;
 h+=grp('✅ Nailed it',G.nail,`<div class="pchips">${G.nail.map(e=>ch(e[0],e[1],'#2ea86a')).join('')}</div>`);
 h+=grp('⚠️ Trips '+(boy?'him':'her')+' up',G.tricky,G.tricky.map(e=>row(e,'#d8483a')).join(''));
 h+=grp('🙂 Getting there',G.there,G.there.map(e=>row(e,'#e8a020')).join(''));
 h+=grp('🌱 Only tried a little',G.few,`<div class="pchips">${G.few.map(e=>ch(e[0],e[1],'#999')).join('')}</div>`);
 if(!ron){const up=SND_NEXT.filter(([lab,sp])=>!sp.some(x=>snd[x]&&n(snd[x]))).slice(0,4);
  if(up.length)h+=`<h5 class="psg">🔜 Coming up next</h5><div class="pchips">${up.map(([lab,sp])=>`<span class="pchip psup"><b>${esc(lab)}</b>${sp.length>1||sp[0]!==lab?`<em>${sp.map(esc).join(', ')}</em>`:''}</span>`).join('')}</div><p class="pnote">The next sounds in the NSW school order that ${he} hasn't practised in the game yet.</p>`}
 h+=`<p class="pnote">Nailed: right first time at least 85% of the time (3 tries or more). Trips ${boy?'him':'her'} up: under 70%. ${s.swFrom?`The missed words have been recorded since ${esc(when(s.swFrom)==='today'?'today':new Date(s.swFrom+'T12:00:00').toLocaleDateString(undefined,{day:'numeric',month:'long'}))}, so that list grows as ${he} plays.`:`From now on the game also notes which words ${he} misses in each sound, so next to each tricky sound you'll see the words that caught ${her==='her'?'her':'him'} out.`}</p>`;
 return `<div class="psec psnd"><h4>🔤 Sounds: nailed and tricky</h4>${h}</div>`}
function openProgress(){
 const kid=n=>{let o={};try{o=JSON.parse(localStorage.getItem('lw.'+n)||'{}')}catch(e){}ST(o);return o};
 const pc=([a,b])=>a+b?Math.round(100*a/(a+b)):null,col=p=>p===null?'#bbb':p>=85?'#2ea86a':p>=65?'#e8a020':'#d8483a';
 const chip=(label,v)=>{const p=pc(v);return `<span class="pchip" style="--c:${col(p)}"><b>${esc(label)}</b> ${p===null?'–':p+'%'}<em>${v[0]+v[1]} tries</em></span>`};
 const days=o=>{let x='',n=0;for(let i=13;i>=0;i--){const d=today(new Date(Date.now()-i*DAYMS)),on=(o.st.days[d]||0)>0;if(on)n++;x+=`<i class="pday${on?' on':''}" title="${d}"></i>`}return `<div class="pdays">${x}</div><p class="pnote">Played on ${n} of the last 14 days.</p>`};
 const sec=(t,b)=>`<div class="psec"><h4>${t}</h4>${b}</div>`;
 const mins=o=>{const m=o.st.min||{};const td=m[today()]||0;let wk=0;for(let i=0;i<7;i++)wk+=m[today(new Date(Date.now()-i*DAYMS))]||0;return wk?`<p class="pnote">About ${td} minute${td===1?'':'s'} today and ${wk} in the last 7 days. Only time spent tapping counts.</p>`:''};
 const body=n=>{const o=kid(n),s=o.st,ron=n==='ronan',cus=n!=='livia'&&n!=='ronan',pp=cus?(PL().find(x=>x.id===n)||{}):null,boy=ron||(cus&&pp.kid==='boy'),pnm=cus?(pp.name||'This player'):ron?'Ronan':'Livia',ws=cus?[...LIV_W,...RON_W]:ron?RON_W:LIV_W;let h='';
  {const R=litReport(o,ron,pnm,boy);h+=`<div class="psec lit"><h4>📖 Reading report</h4>${R.html}<button type="button" class="lcopy" data-copy="${esc(R.text)}">Copy report</button></div>`}
  if(!ron)h+=sndGlance(o,false,boy);
  h+=sec('Days played',days(o)+mins(o));
  {const ez=o.ease||{},lv=k=>{const e=ez[k]||0;return `<span class="pchip" style="--c:${e<0?'#2e7ad8':e>0?'#e8a020':'#2ea86a'}"><b>${{math:'Maths',spell:'Spelling',read:'Reading',name:'Names',snd:'Sounds'}[k]}</b> ${EASEW(e)}</span>`};h+=sec('Level right now',`<div class="pchips">${(ron?['math','read','snd','name']:['math','spell','read','snd']).map(lv).join('')}</div><p class="pnote">Each game gets harder after two games with no mistakes, and easier after a game with three or more mistakes (or two games in a row with two). One slip never changes it. You can fix maths or spelling in Settings.</p>`)}
  h+=sec('Worlds',ws.map(w=>{const W=WORLDS[w];if(!W)return '';const t=W.levels.length,d=Math.min(o[WKEY[w]]||0,t);return `<div class="pwb"><span class="pwn">${esc(W.mapTitle)}</span><span class="pwt"><span class="pwf" style="width:${100*d/t}%"></span></span><span class="pwc">${d}/${t}</span></div>`}).join('')+`<p class="pnote">${o.coins||0} coins · ${(o.items||[]).length} prizes</p>`);
  if(!ron){const HW=hwList('livia'),hw=o.hw||{},k=HW.filter(w=>hw[w]&&(hw[w][0]>=4||hw[w][3]>=1)&&hw[w][2]!==0),l=HW.filter(w=>hw[w]&&!k.includes(w));h+=sec('Heart words',(k.length||l.length?`<div class="pchips">${k.map(w=>`<span class="pchip" style="--c:#2ea86a"><b>${esc(w)}</b> ♥ known</span>`).join('')}${l.map(w=>`<span class="pchip" style="--c:#e8a020"><b>${esc(w)}</b> learning</span>`).join('')}</div>`:'<p class="pnote">Not started yet.</p>')+'<p class="pnote">A word counts as known after 4 correct taps, or when she taps "I know it"; new ones are added as she learns them.</p>')}
  if(!ron){const K=o.kw||{},ks=Object.entries(K).sort((a,b)=>String(b[1].d).localeCompare(String(a[1].d)));
   h+=sec('⭐ Words she says she knows',(ks.length?`<div class="pchips">${ks.map(([w,e])=>`<span class="pchip kwchip" style="--c:${e.ok?'#2ea86a':'#3a8ad8'}"><b>${esc(w)}</b> ${e.src==='heart'?'♥ heart word':'🔤 sound lesson'}<em>${e.ok?'checked ✓':'not checked yet'} · ${esc(kwWhen(e.d))}</em><button type="button" class="kwx" data-kwx="${esc(w)}" aria-label="Take ${esc(w)} off the list">✕</button></span>`).join('')}</div>`:`<p class="pnote">None yet. In heart words and sound lessons she can tap "⭐ I know it" under a word she already knows.</p>`)
    +`<p class="pnote">These words come up less: a heart word she knows is swapped for a new one (up to 3 a game) and comes back now and then to check, and a sound lesson word stops coming back as a tricky word or spelling challenge. Green means she got it right in a later game. If she gets it wrong, the mark comes off by itself. Tap ✕ to take a word off if she tapped it by mistake.</p>`)}
  if(ron||cus){{const R=o.rph2||{s:0,w:0},k=Math.min(R.s||0,RPH.length-1);h+=sec('Phonics ladder',`<div class="pladder">${RPH.map((p,i)=>`<span class="${i<k?'k':i===k?'c':''}">${esc(p.pat)}</span>`).join('')}</div><p class="pnote">One sound lesson at the start of each dino and monster level, in the NSW school order. It starts with sounding out three-letter words (like cat and pig) made from the first letters, adding a few letters at each step. Green: learned. Orange: learning now (${esc(RPH[k].pat)}, ${R.w||0} of 2 good lessons done). Grey: still to come.</p>${RPH.slice(k+1,k+5).length?`<h5 class="psg">🔜 Coming up next</h5><div class="pchips">${RPH.slice(k+1,k+5).map(q=>`<span class="pchip psup"><b>${esc(q.pat)}</b>${q.cvc?`<em>words like ${q.words.slice(0,3).map(esc).join(', ')}</em>`:''}</span>`).join('')}</div>`:''}`)}
   if(ron&&Object.keys(s.snd).length)h+=sndGlance(o,true,true);
   const nm=Object.entries(s.nm).sort((a,b)=>(pc(a[1])??101)-(pc(b[1])??101)).slice(0,10);
   h+=sec('Creature names',nm.length?`<div class="pchips">${nm.map(([k,v])=>chip(SPECIES[k]?SPECIES[k].n:k,v)).join('')}</div><p class="pnote">Trickiest names first.</p>`:'<p class="pnote">Nothing yet.</p>');
   if(!cus){const HW=hwList('ronan'),hw=o.hw||{},k=HW.filter(w=>hw[w]&&hw[w][0]>=4&&hw[w][2]!==0),l=HW.filter(w=>hw[w]&&!k.includes(w));h+=sec('Heart words',(k.length||l.length?`<div class="pchips">${k.map(w=>`<span class="pchip" style="--c:#2ea86a"><b>${esc(w)}</b> ♥ known</span>`).join('')}${l.map(w=>`<span class="pchip" style="--c:#e8a020"><b>${esc(w)}</b> learning</span>`).join('')}</div>`:'<p class="pnote">Not started yet.</p>')+'<p class="pnote">A word counts as known after 4 correct taps. New words are added as old ones are learned. Heart words are marked with a little heart in his stories.</p>')}
   const tr=Object.entries(s.trc).sort();h+=sec('Tracing',tr.length?`<div class="pchips">${tr.map(([k,v])=>`<span class="pchip" style="--c:#3a8ad8"><b>${esc(k)}</b> ${v[0]||0}×</span>`).join('')}</div>`:'<p class="pnote">Nothing yet. Tracing is in the 🎲 games.</p>')}
  const m=s.mth,ez=['normal','a bit easier','much easier'][(o.ease&&o.ease.math)||0];
  h+=sec('Sums',(m.add||m.sub||m.bond?`<div class="pchips">${m.add?chip('Adding',m.add):''}${m.sub?chip('Taking away',m.sub):''}${m.bond?chip('Make ten',m.bond):''}</div>`:'<p class="pnote">Nothing yet.</p>')+`<p class="pnote">Right first time. Maths is set to ${esc((o.set&&o.set.math)||'auto')}${(!o.set||o.set.math==='auto')?`, currently ${ez}`:''}.</p>`);
  if(!ron){const C=o.clk||{},Mo=o.coin||{};
   h+=sec('Telling the time',(m.clock?`<div class="pchips">${chip('Clocks',m.clock)}</div>`:'')+`<p class="pnote">${m.clock?'Working on':'Starts with'}: ${esc(CLK_LV[C.lv||0])}${m.clock?` (${C.w||0} of 2 good games to move up)`:''}. The steps: o'clock, half past, quarter past and quarter to, then five-minute times.</p>`);
   h+=sec('Money',(m.coin?`<div class="pchips">${chip('Coins',m.coin)}</div>`:'')+`<p class="pnote">${m.coin?'Working on':'Starts with'}: ${esc(COIN_LV[Mo.lv||0])}${m.coin?` (${Mo.w||0} of 2 good games to move up)`:''}. The steps: naming Australian coins, counting coins, paying the exact price at the shop, then dollars and cents.</p>`);
   if(s.lit.homo)h+=sec('Sound-alike words',`<div class="pchips">${chip('Homophones',s.lit.homo)}</div><p class="pnote">Words like deer and dear, or there, their and they're.</p>`)}
  if(s.rd)h+=sec('Reading pictures',`<div class="pchips">${chip('Read and find',s.rd)}</div>`);
  const now=Date.now(),tw=Object.entries(o.tw).sort((a,b)=>b[1].miss-a[1].miss);
  h+=sec('Tricky words',(tw.length?`<div class="pchips">${tw.map(([w,e])=>`<span class="pchip" style="--c:${e.due<=now?'#d8483a':'#e8a020'}"><b>${esc(w)}</b> ${'●'.repeat(e.b)}${'○'.repeat(BOX.length-e.b)}<em>${e.due<=now?'due now':'back '+new Date(e.due).toLocaleDateString(undefined,{weekday:'short'})}</em></span>`).join('')}</div>`:'<p class="pnote">No tricky words right now.</p>')
   +`<p class="pnote">Words ${boy?'he':'she'} got wrong come back after 1, 3 and 7 days in a ✨ bonus round on the map. ${o.mastered.length} word${o.mastered.length===1?'':'s'} learned so far${o.mastered.length?': '+o.mastered.slice(-12).map(esc).join(', '):''}.</p>`);
  if(boy&&!ron)h=h.replace(/\bshe\b/g,'he').replace(/\bShe\b/g,'He');
  return h};
 const cl=CLOUD.db?(CLOUD.err?`⚠️ Backup problem (${esc(CLOUD.err)}). Progress is still saved on this device.`:CLOUD.ok?`☁️ Progress is backed up to your Claude account${CLOUD.t?' (last saved '+new Date(CLOUD.t).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})+')':''}. It will come back on any device where you open the Magic Map.`:'☁️ Connecting to your backup…'):'📱 Progress is saved on this device only. Open the Magic Map from claude.ai to back it up to your account.';
 const o=document.createElement('div');o.id='prog';o.className='ovl';let tab=who||'livia';const TABS=[...(hasSave('livia')||hasSave('ronan')||!PL().length?[['livia','Livia'],['ronan','Ronan']]:[]),...PL().map(p=>[p.id,p.name])];if(!TABS.some(t=>t[0]===tab))tab=TABS[0][0];
 const paint=()=>{o.innerHTML=`<div class="ovc"><div class="ovh"><h2>Progress</h2><button type="button" class="ovx" aria-label="Close">✕</button></div><div class="ptabs">${TABS.map(([k,l])=>`<button type="button" data-t="${esc(k)}" class="${tab===k?'on':''}">${esc(l)}</button>`).join('')}</div><div class="ovb"><p class="pcloud">${cl}</p>${body(tab)}</div></div>`};
 paint();document.body.appendChild(o);
 o.onclick=e=>{if(e.target===o||e.target.closest('.ovx')){o.remove();return}const cp=e.target.closest('.lcopy');if(cp){const t=cp.dataset.copy;const done=()=>{cp.textContent='Copied ✓'};try{navigator.clipboard.writeText(t).then(done,()=>{})}catch(err){}return}const kx=e.target.closest('[data-kwx]');if(kx){const w=kx.dataset.kwx;if(tab===who){kwUnmark(w);keep()}else{try{const o2=JSON.parse(localStorage.getItem('lw.'+tab)||'{}');kwUnmark(w,o2);o2.t=Date.now();localStorage.setItem('lw.'+tab,JSON.stringify(o2));cloudLater(tab)}catch(err){}}paint();return}const t=e.target.closest('[data-t]');if(t){tab=t.dataset.t;paint()}};
}
$('toReview').onclick=()=>{chime([784,988]);startReview()};
$('toStick').onclick=openStickers;
