// ---------- Ronan: 1 golden bonus level per world (Jan 2, 2027: cut back from 5, Kat said a whole golden world was too much). Phonics first, a golden creature to find. ----------
// The other 4 golden creatures per world stay defined (retired:1) so any Ronan already won still show in his Den.
const GOLDSET={dino:['styraco','spino','stego','argentino','ankylo'],ocean:['lio','megalodon','mosa','squid','frilledshark'],reptile:['titanoboa','deino2','komodo','tortoise','saltie'],animal:['lion','elephant','polar','panther','monkey4'],robo:['quetzal','tapejara','titanhatzeg','cosmicquetz','pteranodon'],shadow:['firedragon','troll','shadowwolf','dragonking','skulk4'],ice:['mammoth4','sloth4','wombat4','sabre4','doedicurus'],battle:['velo','utah','sabre3','trex','monkey3'],league:['deino','kentro','tri','chung','refrex'],monster:['rumble4','glowmoth3','krabbor3','kongo2','hydra3']};
const GOLDGUIDE={dino:'Rex',ocean:'Shelly',reptile:'Ziggy',animal:'Bongo',robo:'Bolt',shadow:'Bram',ice:'Woolly',battle:'Ref Rex',league:'Ref Rex',monster:'Captain Kai'};
const GOLDNODES=[{x:150,y:450},{x:330,y:290},{x:520,y:450},{x:700,y:290},{x:870,y:450}];
const GOLDLINES=[
 (g,n)=>`${g} has big news! "A golden ${n} is hiding nearby. Win the sound games to find it!"`,
 (g,n)=>`Look! Something golden is sparkling. ${g} thinks it is a golden ${n}! Play the sound games to find it.`,
 (g,n)=>`Shh! A golden ${n} is sleeping. Win the sound games to wake it up!`,
 (g,n)=>`${g} found golden footprints! They belong to a golden ${n}. Win the sound games to follow them!`,
 (g,n)=>`The last golden creature is a golden ${n}! ${g} says, "Win the sound games, Ronan!"`
];
(function(){
 Object.entries(GOLDSET).forEach(([w,list])=>{const W=WORLDS[w];if(!W||W.main)return;const base=W.levels,MAIN=base.length;
  const arts=base.map(L=>{const pg=Array.isArray(L.pages)?L.pages:[];const p=pg.find(x=>x.a&&!x.game&&!x.fact);return p?p.a:null});
  const GL=list.filter(sp=>SPECIES[sp]);
  GL.slice(1).forEach((sp,j)=>{const id='gold_'+sp,nm=SPECIES[sp].n;SPECIES[id]=Object.assign({},SPECIES[sp],{n:'Golden '+nm,gold:1});
   if(!CHAINS.some(c=>c.id===id))CHAINS.push({id,stages:[id],evo:[0],lv:MAIN+1,sil:id,gold:1,retired:1,how:`The golden ${nm} was a golden level prize.`})});
  const bonus=GL.slice(0,1).map((sp,k)=>{const id='gold_'+sp,nm=SPECIES[sp].n;
   SPECIES[id]=Object.assign({},SPECIES[sp],{n:'Golden '+nm,gold:1});
   if(!CHAINS.some(c=>c.id===id))CHAINS.push({id,stages:[id],evo:[0],lv:MAIN+k+1,sil:id,gold:1,how:`Finish the golden level in ${W.mapTitle} to find the golden ${nm}!`});
   const L0=base[k%MAIN]||base[0],a=arts[k%MAIN]||arts.find(Boolean);
   const L=Object.assign({},L0);['also','team','foes','teamName','foeName','phon','winText','bg','fact','pickteam','spell','starTip','starDone','spellNext','addWin','countWin','readWin','nameWin'].forEach(f=>delete L[f]);
   return Object.assign(L,{title:'Golden '+nm,gold:1,count:40+k*10,addMin:10,coin:8,
    pages:[{t:GOLDLINES[k](GOLDGUIDE[w],nm),a},{game:'pop'},{game:'snd'},{game:k%2?'add':'count'},{game:'read'}],
    countTip:'Count down carefully. Watch out when you cross the tens!',addWin:'Great sums! Tap Next.',countWin:'Brilliant counting! Tap Next.',
    end:`You found the golden ${nm}, Ronan!`,endArt:a,reward:'dino-'+id,rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino(id,{size:1.6})}</svg>`,rewardText:`The golden ${nm}<br>joins your Den!`})});
  W.main=MAIN;W.levels=[...base,...bonus];W.nodes=[...W.nodes.slice(0,MAIN),...GOLDNODES.slice(0,bonus.length).map((p,k)=>Object.assign({n:bonus[k].title},p))];
 });
 if(!document.getElementById('goldDefs'))document.body.insertAdjacentHTML('beforeend','<svg id="goldDefs" width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="goldF" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="table" tableValues="0.32 0.78 1 1"/><feFuncG type="table" tableValues="0.18 0.52 0.8 0.98"/><feFuncB type="table" tableValues="0.02 0.1 0.3 0.72"/></feComponentTransfer></filter></svg>');
})();
const GOLDSPK=`<g class="gspk" fill="#fffbe0" stroke="#e8a820" stroke-width="1.2">${[[70,75,9,0],[235,60,11,.5],[150,45,7,1],[255,160,8,1.4],[55,170,7,.8],[190,120,6,1.8]].map(([x,y,r,d])=>`<path style="animation-delay:${d}s" d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z"/>`).join('')}</g>`;
// Sound Hunt: review every sound Ronan has learned on his phonics ladder
function sndGame(pg){
 if(RPH[rphStep()].cvc)return blendGame(pg,{R:5});
 const k=rphStep(),pool=RPH.slice(0,k+1).filter(Q=>!Q.cvc),R=5,ES=E('snd'),NO=ES>=1?1:ES<0?3:2;let r=0,tm=0;
 const ex=P=>(P.sound.split('as in ')[1]||'').trim();
 const hasPat=(w,p)=>w.includes(p);
 const round=()=>{const recent=pool.slice(-3),P=(Math.random()<.6?recent:pool)[rndi(0,(Math.random()<.6?recent:pool).length-1)]||pool[0];const typeB=r%2===1;let miss=0;
  let ans,opts,prompt,ask;
  if(!typeB){const good=P.words.filter(w=>w!==ex(P));ans=good[rndi(0,good.length-1)]||P.words[0];
   const others=shuf(RPH.filter(Q=>Q!==P).flatMap(Q=>Q.words).concat(CVCW)).filter(w=>!hasPat(w,P.pat)&&w!==ans);opts=shuf([ans,...others.slice(0,NO)]);
   prompt=`Which word has the <b class="sndk">${esc(P.pat)}</b> sound?`;ask=`Which word has the sound ${P.sound.split(',')[0]}?`}
  else{ans=P.pat;const w=P.words[rndi(0,P.words.length-1)];const pats=shuf(RPH.filter(Q=>!Q.cvc).map(Q=>Q.pat).filter(p=>p!==P.pat&&!hasPat(w,p)));opts=shuf([P.pat,...pats.slice(0,NO)]);
   prompt=`Which sound is in <b class="sndw">${esc(w)}</b>?`;ask=`Which sound can you hear in ${w}?`;var word=w}
  pg.innerHTML=`<div class="ad snd"><p class="prompt">${prompt}</p><div class="ans">${opts.map(o=>`<button class="stone ${typeB?'sndp':'tword'}" type="button" data-a="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="adf"><button class="hear ic" id="sdhear" type="button" aria-label="Hear it">🔊</button><span>Sound ${r+1} of ${R}</span></div></div>`;
  const hear=()=>say(ask,.8);$('sdhear').onclick=hear;later(hear,300);
  $('tip').textContent=typeB?'Say the word slowly. Which sound do you hear?':`${P.rule}`;
  pg.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const v=b.dataset.a;
   if(v===ans){b.classList.add('ok');okFx(b);noteSnd(P.pat,typeB?word:ans,miss===0);pg.querySelectorAll('[data-a]').forEach(x=>x.onclick=null);const msg=typeB?`Yes! ${word} has the ${P.pat} sound!`:`Yes! ${ans} has the ${P.pat} sound!`;$('tip').textContent=msg;say(typeB?`Yes! ${word}. ${P.sound.split(',')[0]}!`:`Yes! ${ans}!`,.85);r++;if(r<R)later(round,1700);else gWin(`You know your sounds, ${KID()==='girl'?'clever girl':'clever boy'}!`,'snd',tm)}
   else{miss++;tm++;noFx(b);if(!typeB)say(v,.8);$('tip').textContent=typeB?`Listen again: ${word}. Can you hear ${P.pat}?`:`That word is ${v}. Look for the letters ${P.pat}!`;
    if(miss>=2){const h=pg.querySelector(`[data-a="${CSS.escape(ans)}"]`);if(h)h.classList.add('hint')}}})};
 round();
}
/*CLASH*/
// ---------- Ronan: Monster Clash (a monster battle tournament, hosted by Captain Kai) ----------
(function(){
 const ok=a=>a.filter(sp=>SPECIES[sp]);
 const FIN=7;
 const M=[
  ['Rumble vs Kongo','kaiju_jungle',['rumble2','krabbor2','glowmoth2'],['kongo1','kongo2','kongo3'],'Match 1! Rumble takes on Kongo in the jungle!'],
  ['Claws at the Beach','kaiju_beach',['rumble3','kongo2','glowmoth2'],['krabbor1','krabbor2','krabbor3'],'Match 2! The Krabbors snap their claws on the beach!'],
  ['Glow Fight','kaiju_citynight',['rumble3','kongo3','krabbor3'],['glowmoth1','glowmoth2','glowmoth3'],'Match 3! The Glowmoths light up the night!'],
  ['Heads Up, Hydra','battle_arena',['rumble3','kongo3','glowmoth3'],['hydra1','hydra2','hydra3'],'Match 4! The Hydras have lots of heads!'],
  ['Dragon Clash','battle_arena',['rumble4','kongo3','hydra3'],['wyvern','firedragon','dragonking'],'Match 5! The dragons fly into the arena!'],
  ['Sea Monster Smash','kaiju_beach',['rumble4','krabbor3','kongo3'],['mosa','squid','megalodon'],'Match 6! The sea monsters splash in from the ocean!'],
  ['Ice Age Giants','battle_arena',['rumble4','kongo3','hydra3'],['sabre4','woollyrhino','mammoth4'],'Match 7! The Ice Age giants stomp in!'],
  ['The Big Final','kaiju_city',['rumble4','hydra3','krabbor3'],['glowmoth3','trex','kongo3'],'The Big Final! Mega Rumble against Kongo in the city!'],
  ['Minotaur vs Chimera','myth_ruins',['minotaur3','minotaur2','kongo3'],['chimera1','chimera2','chimera3'],'Bonus Match 9! The Mighty Minotaur battles the Chimera!'],
 ];
 const BON=M.length-1;
 const CL=M.map(([title,bg,team,foes,intro],i)=>{const T=ok(team),F=ok(foes),key='mcl'+(i+1);
  art[key]=()=>`${bgImg(bg)}${KM(T[0],20,150,250)}${KM(F[F.length-1],330,150,250,true)}${KTXT('VS',265,110,'#c0301a')}`;
  return KL({title,bg,team:T,foes:F,pick:1,teamName:'Team Ronan',foeName:i===FIN?'Team Kongo':'The Rivals',coin:i===FIN?12:8,addMin:10,
   pages:[{t:intro,a:key},{game:'snd'},{game:'battle'}],
   end:i===FIN?'You won Monster Clash, Ronan! You are the champion!':i===BON?'Your Minotaur beat the Chimera, Ronan!':`You won match ${i+1}, Ronan!`,endArt:key,
   reward:i===FIN?'dino-gold_kongo3':i===BON?'dino-gold_chimera3':'mc-win'+(i+1),also:i===FIN?['mc-belt']:undefined,
   rewardArt:i===FIN||i===BON?()=>`<svg viewBox="20 30 300 190">${drawDino(i===FIN?'gold_kongo3':'gold_chimera3',{size:1.6})}</svg>`:()=>`<svg viewBox="0 0 200 200"><image href="${PROPIMG.prop_medal_gold.u}" x="30" y="10" width="140" height="${Math.min(180,140*PROPIMG.prop_medal_gold.r)}"/></svg>`,
   rewardText:i===FIN?'The golden Kongo<br>joins your Den!':i===BON?'The golden Mighty Chimera<br>joins your Den!':'You won a<br>Monster Clash medal!'})});
 SPECIES.gold_kongo3=Object.assign({},SPECIES.kongo3,{n:'Golden '+SPECIES.kongo3.n,gold:1});
 if(!CHAINS.some(c=>c.id==='gold_kongo3'))CHAINS.push({id:'gold_kongo3',stages:['gold_kongo3'],evo:[0],lv:8,sil:'gold_kongo3',gold:1,how:'Win the Big Final in Monster Clash to win the golden Kongo!'});
 SPECIES.gold_chimera3=Object.assign({},SPECIES.chimera3,{n:'Golden Mighty Chimera',gold:1});
 if(!CHAINS.some(c=>c.id==='gold_chimera3'))CHAINS.push({id:'gold_chimera3',stages:['gold_chimera3'],evo:[0],lv:9,sil:'gold_chimera3',gold:1,how:'Win the Minotaur vs Chimera bonus match in Monster Clash to win the golden Chimera!'});
 const XN=WORLDS.battle.nodes;
 WORLDS.clash={levels:CL,nodes:M.map((m,i)=>Object.assign({n:m[0]},{x:XN[i].x,y:XN[i].y})),mapArt:WORLDS.battle.mapArt,mapTitle:'Monster Clash',guide:'kaiS',gvb:'95 22 110 110',
  hello:'Welcome to Monster Clash, Ronan! Pick your monster, then get the answers right to win! Tap the glowing match.',done:'You are the Monster Clash champion! Play again to earn more coins.',doneFresh:'You won every match! You are the Monster Clash CHAMPION!'};
 if(!RON_W.includes('clash'))RON_W.push('clash');WKEY.clash='mcl';
})();


(function(){const V=[['lv_twinkle','dimorpho','Twinkle robo Dimorphodon','#c8a8ff'],['lv_pearl','rhampho','Pearl robo Rhamphorhynchus','#f2ecfa'],['lv_rose','pteranodon','Rose robo Pteranodon','#e86aa8'],['lv_moon','tapejara','Moonbeam robo Tapejara','#a890f0'],['lv_aurora','titanhatzeg','Aurora robo Hatzegopteryx','#3ab8b8'],['lv_stella','cosmicquetz','Stella, the Midnight Starlight Quetzalcoatlus','#33409e']];
 V.forEach(([id,b,n,col],i)=>{if(!SPECIES[b])return;SPECIES[id]=Object.assign({},SPECIES[b],{n,col,star:1});if(!CHAINS.some(c=>c.id===id))CHAINS.push({id,stages:[id],evo:[0],lv:i,sil:id,liv:1,how:`Finish level ${i} in Starlight Sky to meet this sky friend!`})})})();
const SKYDEN='<defs><linearGradient id="skyden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a4a"/><stop offset=".7" stop-color="#3a3a9a"/><stop offset="1" stop-color="#8a6ad8"/></linearGradient></defs><rect x="-50%" y="-50%" width="200%" height="200%" fill="url(#skyden)"/><circle cx="82%" cy="18%" r="26" fill="#fff6d6"/><circle cx="78%" cy="15%" r="24" fill="#262a6a"/>'+[[8,12],[20,30],[35,8],[50,22],[62,40],[90,45],[12,55],[28,70],[70,62],[45,50],[88,78],[5,85]].map(([x,y],i)=>'<circle cx="'+x+'%" cy="'+y+'%" r="'+(i%3?1.6:2.6)+'" fill="#fff" opacity=".9"/>').join('')+'<ellipse cx="50%" cy="104%" rx="70%" ry="14%" fill="#f4eefc" opacity=".85"/>';

// ---------- Golden evolution: golden wings and horns for Ronan's golden creatures ----------
const GEVO={"styraco":{"h":[0.798,-0.086,0.246],"w":[0.208,-0.408,0.619],"f":0},"spino":{"h":[0.713,-0.071,0.23],"w":[0.213,-0.59,0.612],"f":0},"stego":{"h":[0.63,-0.042,0.218],"w":[0.218,-0.541,0.571],"f":0},"argentino":{"h":[0.83,-0.307,0.211],"w":[0.23,-0.4,0.578],"f":0},"ankylo":{"h":[0.653,-0.121,0.215],"w":[0.224,-0.588,0.59],"f":0},"lio":{"h":[0.661,-0.228,0.218],"w":[0.221,-0.616,0.596],"f":0},"megalodon":{"h":[0.762,-0.119,0.211],"w":[0.23,-0.592,0.578],"f":0},"mosa":{"h":[0.704,-0.276,0.211],"w":[0.23,-0.603,0.578],"f":0},"squid":{"h":[0.341,-0.239,0.23],"w":[0.21,-0.56,0.618],"f":1},"frilledshark":{"h":[0.77,-0.532,0.23],"w":[0.209,-1.025,0.619],"f":0},"titanoboa":{"h":[0.762,-0.37,0.207],"w":[0.235,-0.369,0.567],"f":0},"deino2":{"h":[0.665,-0.354,0.207],"w":[0.235,-0.714,0.567],"f":0},"komodo":{"h":[0.691,-0.425,0.23],"w":[0.208,-0.693,0.618],"f":0},"tortoise":{"h":[0.795,-0.091,0.24],"w":[0.208,-0.365,0.619],"f":0},"saltie":{"h":[0.715,-0.5,0.23],"w":[0.209,-0.934,0.619],"f":0},"lion":{"h":[0.7,-0.185,0.258],"w":[0.21,-0.004,0.617],"f":1},"elephant":{"h":[0.639,-0.12,0.242],"w":[0.211,-0.29,0.618],"f":1},"polar":{"h":[0.76,-0.072,0.24],"w":[0.21,-0.327,0.617],"f":1},"panther":{"h":[0.817,-0.077,0.207],"w":[0.235,-0.285,0.567],"f":1},"monkey4":{"h":[0.168,-0.049,0.284],"w":[0.164,-0.106,0.663],"f":1},"quetzal":{"h":[0.673,-0.219,0.207]},"tapejara":{"h":[0.633,0.012,0.26]},"titanhatzeg":{"h":[0.664,-0.057,0.195]},"cosmicquetz":{"h":[0.655,-0.135,0.211]},"pteranodon":{"h":[0.643,-0.018,0.24]},"firedragon":{"h":[0.658,0.019,0.207]},"troll":{"h":[0.394,-0.056,0.26],"w":[0.188,-0.187,0.619],"f":1},"shadowwolf":{"h":[0.665,-0.12,0.218],"w":[0.219,-0.21,0.596],"f":1},"dragonking":{"h":[0.694,-0.136,0.238]},"skulk4":{"h":[0.37,-0.013,0.26],"w":[0.187,-0.164,0.62],"f":1},"mammoth4":{"h":[0.552,-0.111,0.247],"w":[0.234,-0.257,0.59],"f":1},"sloth4":{"h":[0.62,-0.053,0.25],"w":[0.199,-0.005,0.595],"f":1},"wombat4":{"h":[0.695,-0.023,0.249],"w":[0.212,-0.288,0.593],"f":1},"sabre4":{"h":[0.747,-0.049,0.254],"w":[0.213,-0.275,0.605],"f":1},"doedicurus":{"h":[0.831,0.161,0.231],"w":[0.212,-0.368,0.613],"f":0},"velo":{"h":[0.734,-0.371,0.259],"w":[0.208,-0.397,0.618],"f":0},"utah":{"h":[0.709,-0.359,0.259],"w":[0.209,-0.481,0.617],"f":0},"sabre3":{"h":[0.715,0.013,0.233],"w":[0.209,-0.301,0.593],"f":1},"trex":{"h":[0.706,-0.304,0.22],"w":[0.22,-0.558,0.603],"f":0},"monkey3":{"h":[0.286,-0.046,0.428],"w":[-0.006,-0.187,0.999],"f":1},"deino":{"h":[0.734,-0.372,0.258],"w":[0.211,-0.382,0.617],"f":0},"kentro":{"h":[0.637,-0.049,0.258],"w":[0.21,-0.434,0.619],"f":0},"tri":{"h":[0.635,-0.257,0.23],"w":[0.227,-0.51,0.587],"f":0},"chung":{"h":[0.631,-0.028,0.259],"w":[0.207,-0.55,0.618],"f":0},"refrex":{"h":[0.687,-0.089,0.243],"w":[0.186,-0.051,0.578],"f":0},"rumble4":{"h":[0.446,0.089,0.259],"w":[0.208,-0.15,0.617],"f":0},"glowmoth3":{"h":[0.539,0.148,0.259]},"krabbor3":{"h":[0.483,0.01,0.259],"w":[0.189,-0.286,0.618],"f":0},"kongo2":{"h":[0.542,-0.216,0.259],"w":[0.188,-0.092,0.617],"f":1},"hydra3":{"h":[0.489,-0.124,0.233]},"kongo3":{"h":[0.44,-0.054,0.257],"w":[0.19,-0.162,0.614],"f":1},"minotaur3":{"h":[0.6,0.0,0.22],"w":[0.15,-0.16,0.62],"f":0},"chimera3":{"h":[0.57,0.4,0.18],"w":[0.16,0.02,0.58],"f":0},"glitchrex3":{"h":[0.72,0.02,0.2],"w":[0.18,-0.05,0.6],"f":0}};
const GEVO_COST={w:200,h:150};
function gevoParts(b,size,back){const G=GEVO[b],E=(save&&save.gevo||{})['gold_'+b]||{};if(!G)return '';const S=SPECIES[b],I=IMG[S.imgOf||b]||petImg(S.imgOf||b);if(!I)return '';
 const sc=(size||1)*(S.size||1),w=Math.min(300,172/(I.r*sc),S.skulk||S.imgOnly?Math.min(172/sc,128)/I.r:9e9),h=w*I.r,ix=150-w/2,iy=207-h;
 const one=(n,f)=>{const Q=PARTIMG[n];if(!Q)return '';const pw=f[2]*w;return `<image href="${Q.u}" x="${(ix+f[0]*w).toFixed(1)}" y="${(iy+f[1]*h).toFixed(1)}" width="${pw.toFixed(1)}" height="${(pw*Q.r).toFixed(1)}"/>`};
 const t=back?(E.w&&E.won!==false&&G.w?one(G.f?'part_featherwings':'part_dragonwings',G.w):''):(E.h&&E.hon!==false?one('part_horns',G.h):'');
 return t?`<g transform="translate(150 205) scale(${sc}) translate(-150 -205)">${t}</g>`:''}
function gevoSec(c){if(!c||!c.gold)return '';const b=c.stages[0].slice(5),G=GEVO[b];if(!G)return '';const E=(save.gevo||{})[c.id]||{};
 const btn=(k,lbl)=>E[k]?`<button class="big paintBtn" type="button" data-gv="${k}">${E[k+'on']===false?'Show':'Hide'} golden ${lbl}</button>`:`<button class="big paintBtn${(save.coins||0)<GEVO_COST[k]?' lockd':''}" type="button" data-gv="${k}">✨ Golden ${lbl} · ${GEVO_COST[k]} coins</button>`;
 return `<div class="sec gevo"><h3>✨ Golden evolution</h3>${G.w?btn('w','wings'):''}${btn('h','horns')}</div>`}
function gevoBind(){const c=CHAINS.find(x=>x.id===denSel);if(!c||!c.gold)return;
 $('dpanel').querySelectorAll('.sec').forEach(x=>{if(!x.querySelector('#paintBtn,.mydinos')&&!x.classList.contains('gevo'))x.hidden=true});
 $('dpanel').querySelectorAll('[data-gv]').forEach(b=>b.onclick=()=>{const k=b.dataset.gv,nm=SPECIES[c.stages[0]].n,lbl=k==='w'?'wings':'horns';save.gevo=save.gevo||{};const E=save.gevo[c.id]=save.gevo[c.id]||{};
  if(E[k]){E[k+'on']=E[k+'on']===false;keep();chime([988,1319]);drawDen();return}
  const cost=GEVO_COST[k];if((save.coins||0)<cost){noFx(b);$('dtip').textContent=`You need ${cost-(save.coins||0)} more coins for golden ${lbl}. Play a level to earn more!`;say(`You need ${cost-(save.coins||0)} more coins.`,.85);return}
  const before=save.coins||0;if(!spendCoins(cost,30))return;
  E[k]=1;keep();document.body.insertAdjacentHTML('beforeend','<div class="flash"></div>');chime([523,659,784,1047,1319,1568,2093],.2);
  setTimeout(()=>{document.querySelector('.flash')?.remove();drawDen();coinRain(16);roarSound();const t=`WOW! Your ${nm} grew golden ${lbl}! You had ${before} coins. ${before} take away ${cost} is ${before-cost}.`;$('dtip').textContent=t;say(`Wow! Your ${nm} grew golden ${lbl}!`,.9)},1200)})}
function goldSec(own){if(!RON())return '';const G=CHAINS.filter(c=>c.gold&&(!c.retired||own.includes(c))),mine=G.filter(c=>own.includes(c));if(!G.length)return '';return `<div class="sec"><h3>✨ Golden creatures: ${mine.length} of ${G.length}</h3>${mine.length?`<div class="mydinos">${mine.map(c=>`<button class="md gold${c.id===denSel?' on':''}" type="button" data-c="${c.id}"><svg viewBox="0 30 300 190">${drawDino(c.stages[0],{})}</svg>${esc(SPECIES[c.stages[0]].n)}</button>`).join('')}</div>`:'<p class="gnote">Finish all the levels in a world to open its golden level. It has a golden creature to find!</p>'}</div>`}
(function(){const box=document.getElementById('worlds');if(!box)return;const fix=()=>{box.querySelectorAll('.wc[data-w]').forEach(b=>{const w=b.dataset.w,W=WORLDS[w];if(!W||!W.main||!GOLDSET[w])return;const lv=save[WKEY[w]]||0,sp=b.querySelector('span');if(!sp||lv<W.main||sp.textContent.includes('✨'))return;sp.textContent+=lv>W.main?' · ✨ golden level done':' · ✨ golden level open'})};new MutationObserver(fix).observe(box,{childList:true,subtree:true})})();

// ===== Ronan: story recall quiz + heart words =====
// Ronan's heart words (Jan 1, 2027): 48 early tricky words in 8 packs of 6, easiest first. He starts with pack 1 and the next pack opens once he knows most of the open words, or has had a good go at all of them, so new words keep coming.
const HW=['the','I','a','to','no','go', 'is','he','she','we','me','be', 'my','by','you','was','of','into', 'all','are','her','they','said','so', 'do','have','like','some','come','one', 'here','there','where','what','were','when', 'his','has','as','put','pull','push', 'your','our','out','who','why','little'];
const HWP=6;
const HWL=['I','a','is','as','to','do','he','be','she','my','the','of','two','they','this','what','have','me','we','for','was','her','his','are','eight','play','no','go','so','with','said','all','you','one','see','say','day','back','been','from','some','come','like','look','down','now','over','well','came','or','by','can','has','off','old','our','out','who','new','into','little','more','other','there','where','right','first','when','made','call','here','time','make','only','put','want','were','will','your','happy','saw','please','fall','ball','which','Thursday','keep','home','house','because','about','could','would','should','before','their','why','once','four','any','many','again','mother','water','friend','people','school','through','thought','enough','beautiful'];
const hwList=(kid)=>(kid?kid==='ronan':RON())?HW:HWL;
const HWT={which:'wh',who:'wh',why:'y',their:'eir',were:'ere',because:'au',would:'oul',could:'oul',should:'oul',people:'eo',friend:'ie',once:'o',two:'w',four:'ou',any:'a',many:'a',again:'ai',other:'o',mother:'o',water:'a',move:'o',into:'o',pull:'u',push:'u',laugh:'augh',eye:'eye',busy:'u',pretty:'e',school:'h',island:'s',through:'ough',thought:'ough',enough:'ough',beautiful:'eau',clothes:'e',whole:'w',answer:'w',touch:'ou',the:'e',to:'o',his:'s',she:'e',he:'e',by:'y',they:'ey',we:'e',me:'e',be:'e',my:'y',you:'ou',was:'as',said:'ai',of:'f',are:'re',do:'o',go:'o',no:'o',so:'o',all:'ll',have:'e',like:'e',come:'o',some:'o',one:'one',there:'ere',what:'a',where:'ere',here:'ere',from:'o',look:'oo',down:'ow',now:'ow',over:'o',when:'wh',call:'all',want:'a',your:'our',saw:'aw',please:'ea',fall:'all',ball:'all',Thursday:'ur',keep:'ee',home:'o',house:'ou',about:'ou',before:'ore',little:'le',more:'ore',right:'igh',first:'ir',or:'or',out:'ou',new:'ew',into:'o',eight:'eigh',see:'ee',say:'ay',day:'ay',play:'ay',for:'or',put:'u',only:'o',old:'o',off:'ff',has:'s',happy:'y',been:'ee',well:'ll',came:'a',made:'a',time:'i',make:'a',will:'ll',back:'ck',is:'s',as:'s',our:'our'};
const hwS=()=>{save.hw=save.hw||{};return save.hw};
const hwKnown=w=>{const v=hwS()[w],L=hwList(),i=L.indexOf(w),need=L===HWL&&i>=0&&i<37?2:4;return !!v&&(v[0]>=need||v[3]>=1)&&v[2]!==0};
const hwSelf=w=>{const v=hwS()[w];return v&&v[3]===1?1:0};
const hwSet=()=>{if(RON())return hwSetR();const HW=hwList();const learn=HW.filter(w=>!hwKnown(w)).slice(0,3),known=shuf(HW.filter(hwKnown)).sort((a,b)=>hwSelf(b)-hwSelf(a)).slice(0,learn.length<3?3-learn.length+1:1);return [...learn,...known].slice(0,4)};
// Ronan: the words open to him now (save.hwOpen). Opens the next pack when all but 2 are known, or he has tried all but 1 of them at least 8 times.
const hwOpen=()=>{const S=hwS();let n=Math.max(HWP,Math.min(HW.length,save.hwOpen||HWP));const open=HW.slice(0,n),known=open.filter(hwKnown).length,tried=open.filter(w=>{const v=S[w];return v&&v[0]+v[1]>=8}).length;
 if(n<HW.length&&(known>=n-2||tried>=n-1)){n=Math.min(HW.length,n+HWP);if(!DEV()){save.hwOpen=n;keep()}}return HW.slice(0,n)};
const hwPool=()=>hwList()===HW?hwOpen():HWL;
// Ronan: 4 words per game, mixed up each time: up to 2 from the newest pack, learning words he has seen least, 1 known word to review, and none of the words from his last game where it can.
const hwSetR=()=>{const open=hwOpen(),S=hwS(),last=save.hwLast||[],tries=w=>{const v=S[w];return v?v[0]+v[1]:0};
 const rank=a=>shuf(a).sort((x,y)=>(last.includes(x)-last.includes(y))||(tries(x)-tries(y)));
 const learn=open.filter(w=>!hwKnown(w)),known=open.filter(hwKnown),newest=open.slice(-HWP).filter(w=>!hwKnown(w));
 const pick=[],add=w=>{if(w&&!pick.includes(w)&&pick.length<4)pick.push(w)};
 rank(newest).slice(0,2).forEach(add);rank(learn).forEach(w=>{if(pick.length<3)add(w)});shuf(known).sort((x,y)=>last.includes(x)-last.includes(y)).slice(0,1).forEach(add);rank(open).forEach(add);
 const set=shuf(pick);if(!DEV())save.hwLast=set;return set};
const hwSeen=w=>{const HW=hwList();return HW.indexOf(w)>=0&&(hwS()[w]||HW.slice(0,3).includes(w))};
const hwHeart=(w,size)=>{const t=HWT[w]||'',i=t?w.toLowerCase().lastIndexOf(t):-1;const lab=i<0?esc(w):esc(w.slice(0,i))+`<b>${esc(w.slice(i,i+t.length))}</b>`+esc(w.slice(i+t.length));return `<span class="hwh${size?' '+size:''}"><svg viewBox="0 0 100 90" aria-hidden="true"><path d="M50 86 C20 64 4 48 4 28 C4 12 16 2 30 2 C40 2 46 8 50 16 C54 8 60 2 70 2 C84 2 96 12 96 28 C96 48 80 64 50 86Z"/></svg><i>${lab}</i></span>`};
function hwNote(w,ok){if(DEV())return;const v=hwS()[w]||[0,0,1];v[ok?0:1]++;v[2]=ok?1:0;if(v[3])v[3]=ok?2:0;hwS()[w]=v;kwCheck(w,ok);noteStat('lit','heart',ok);if(!ok)noteWord(w,true);keep()}

// ---------- Heart word balloons (Ronan): hear the heart word, then pop every balloon that says it ----------
function hballGame(pg){
 const B=save.hball=save.hball||{lv:0},set=hwSet(),HW=hwPool(),R=2,NT=6;let r=0,tm=0,raf=0;
 const COLS=['#ff5a6e','#ffb02e','#4ab8ff','#7ad45a','#b07aff','#ff7ac8','#2ed3c0'];
 pg.innerHTML=`<div class="ad hbal"><p class="prompt" id="hbP">Listen, then pop the heart word!</p><div class="hbfield" id="hbF"><div class="hbcount" id="hbC"></div></div><div class="adf"><button class="hear ic" id="hbHear" type="button" aria-label="Hear it">🔊</button><span id="hbN">Word 1 of ${R}</span></div></div>`;
 const F=$('hbF');const stop=()=>{cancelAnimationFrame(raf);raf=0};
 const round=()=>{
  stop();F.querySelectorAll('.hbb').forEach(x=>x.remove());
  const target=set.length?set[r%set.length]:HW[r];
  let miss=0,ready=false,done=false,got=0,ci=0;
  const nDec=Math.min(B.lv||0,3),dec=shuf(HW.filter(x=>x!==target&&x!=='I'&&x!=='a'&&Math.abs(x.length-target.length)<=2)).slice(0,Math.max(1,nDec));
  const W=F.clientWidth,H=F.clientHeight,bw=Math.min(104,Math.max(74,W/6.5)),cols=Math.max(4,Math.floor(W/(bw+10)));
  const queue=shuf([...Array(NT).fill(target),...Array(NT).fill(0).map((_,i)=>nDec&&i<nDec*2?dec[i%dec.length]:'')]);
  const balls=[];let lastSpawn=-9e9,lastCol=-1;
  const showC=()=>{$('hbC').innerHTML=Array(NT).fill(0).map((_,i)=>`<i class="${i<got?'on':''}"></i>`).join('')};showC();
  $('hbN').textContent=`Word ${r+1} of ${R}`;$('hbP').textContent='Listen carefully...';
  $('tip').textContent=r===0?`Listen to the heart word. Then pop EVERY balloon that says it. There are ${NT} to find!`:`A new heart word! Listen first, then pop all ${NT}.`;
  const spawn=w=>{const el=document.createElement('button');el.type='button';el.className='hbb'+(w?'':' blank');el.style.setProperty('--c',COLS[(ci++)%COLS.length]);el.style.width=bw+'px';el.style.height=(bw*1.22)+'px';el.innerHTML=w?`<span>${esc(w)}</span>`:'';F.appendChild(el);
   let c;do{c=Math.floor(Math.random()*cols)}while(c===lastCol&&cols>1);lastCol=c;
   const o={el,w,x:(W/cols)*(c+.5)-bw/2,y:H+10,sp:.7+Math.random()*.45,ph:Math.random()*6.3};balls.push(o);
   el.onclick=()=>hit(o);o.el.style.transform=`translate(${o.x}px,${o.y}px)`;return o};
  const hit=o=>{if(!ready||done||o.popped)return;
   if(o.w===target){o.popped=true;o.el.classList.add('pop');got++;showC();const rc=o.el.getBoundingClientRect();sparkle(rc.left+rc.width/2,rc.top+rc.height/2,10);chime([1568+got*120,2093],.1);
    if(got===1||got===NT)say(target,.75);
    if(got>=NT){done=true;hwNote(target,miss===0);tm+=miss;$('tip').textContent=`You popped all ${NT}! ${target}, ${target}, ${target}! Clever ${KID()}!`;balls.forEach(x=>{if(!x.popped){x.popped=true;x.el.classList.add('away')}});
     r++;if(r<R)later(round,1800);else later(()=>{stop();if(!DEV()){if(tm<=1)B.lv=Math.min(3,(B.lv||0)+1);else if(tm>=4)B.lv=Math.max(0,(B.lv||0)-1);keep()}gWin('You popped all the heart words! Tap Next.','read',tm)},1500)}
    else $('tip').textContent=`POP! ${got} of ${NT}. Find more ${target} balloons!`}
   else{miss++;if(miss===1)hwNote(target,false);o.el.classList.remove('wob');void o.el.offsetWidth;o.el.classList.add('wob');chime([330,262],.1);
    if(o.w){$('tip').textContent=`That balloon says ${o.w}. We want ${target}!`;say(o.w,.75);later(()=>say(target,.75),1000)}else{$('tip').textContent=`That balloon is empty! Pop the ones that say ${target}.`;later(()=>say(target,.75),300)}}};
  const sayIt=()=>{say(target,.75);if(!ready)setTimeout(()=>{if(done||!F.isConnected)return;ready=true;$('hbP').innerHTML=nDec?'Pop every balloon with the word you heard!':`Pop every <b>${esc(target)}</b>!`},Math.max(1100,target.length*260+700))};
  $('hbHear').onclick=sayIt;later(sayIt,400);
  let t0=performance.now();
  const tick=t=>{if(!F.isConnected){stop();return}const dt=Math.min(40,t-t0);t0=t;
   if(ready&&!done&&t-lastSpawn>850&&balls.filter(b=>!b.popped).length<cols+2){lastSpawn=t;const w=queue.length?queue.shift():(Math.random()<.5?target:'');spawn(w)}
   for(const o of balls){if(o.popped)continue;o.y-=o.sp*dt*.05*(H/320);o.ph+=dt*.002;
    if(o.y<-bw*1.5){o.popped=true;o.el.remove();queue.push(o.w)}
    else o.el.style.transform=`translate(${o.x+Math.sin(o.ph)*10}px,${o.y}px) rotate(${Math.sin(o.ph*1.3)*6}deg)`}
   raf=requestAnimationFrame(tick)};
  raf=requestAnimationFrame(tick);
 };
 round();
}

function heartGame(pg){
 const HW=hwPool(),LL=LVL(),set=hwSet(),ER=E('read');let tm=0;const heard=new Set();
 // Livia can tap "I know it" under a heart word she already knows (up to 3 a game): it swaps for a new word and comes back less.
 const IK=!RON(),IKMAX=3;let ik=0;
 const cell=w=>`<span class="hwc"><button class="hwb" type="button" data-w="${esc(w)}">${hwHeart(w,'big')}</button>${IK&&!hwKnown(w)?`<button class="iknow" type="button" data-k="${esc(w)}">⭐ I know it</button>`:''}</span>`;
 const paint=()=>{pg.innerHTML=`<div class="ad"><p class="prompt">Heart words! We learn these by heart.</p><div class="hwrow">${set.map(cell).join('')}</div><div class="pbtns"><button class="big ic" id="hwgo" type="button" aria-label="Next"${set.every(w=>heard.has(w))?'':' hidden'}>➜</button></div></div>`;
  if(ik>=IKMAX)pg.querySelectorAll('.iknow').forEach(b=>b.hidden=true);
  $('hwgo').onclick=()=>quiz();
  pg.querySelectorAll('.hwb').forEach(b=>b.onclick=()=>{const w=b.dataset.w;say(w,.75);b.classList.add('on');heard.add(w);if(set.every(x=>heard.has(x))){$('hwgo').hidden=false}});
  pg.querySelectorAll('.iknow').forEach(b=>b.onclick=()=>{const w=b.dataset.k,i=set.indexOf(w);if(i<0||ik>=IKMAX)return;ik++;kwMark(w,'heart');heard.delete(w);
   b.textContent='✓ You know it!';b.classList.add('on');b.onclick=null;okFx(b);chime([784,988,1175]);
   const nw=hwList().find(x=>!set.includes(x)&&!hwKnown(x)&&!heard.has(x));
   $('tip').textContent=nw?`Great, you know ${w}! Here is a new heart word instead.`:`Great, you know ${w}!`;say(`Great! You know ${w}!`,.85);
   later(()=>{if(nw)set[i]=nw;else heard.add(w);paint();if(ik>=IKMAX)$('tip').textContent=`Now let's learn these ones. Tap each heart to hear it.`},1300)})};
 paint();
 $('tip').textContent=IK?`These are heart words. Tap each heart to hear it. If you already know one, tap "I know it".`:`These are heart words. Some letters are tricky, so we learn them by heart! Tap each heart to hear it.`;

 const quiz=()=>{const R=5;let r=0;
  const round=()=>{
   const target=set[r%set.length];let miss=0;
   const pool=HW.filter(x=>x!==target&&!set.includes(x)&&HW.indexOf(x)<HW.indexOf(set[set.length-1])+6);
   const n=ER>=1?1:ER<0?3:2,opts=shuf([target,...shuf([...set.filter(x=>x!==target),...pool]).slice(0,n)]);
   const sent=null; // no missing-word sentence round any more (Kat, Jan 1 2027): every round is listen and find
   const tw=sent?sent[0][sent[1]].replace(/[^A-Za-z']/g,'').toLowerCase():target;
   const optsF=sent?shuf([tw,...shuf(HW.filter(x=>x!==tw&&Math.abs(x.length-tw.length)<=2&&x!=='I'&&x!=='a')).slice(0,n)]):opts;
   pg.innerHTML=`<div class="ad"><p class="prompt">${sent?'Which heart word goes in the gap?':'Find the heart word!'}</p>${sent?`<p class="hwsent">${sent[0].map((k,i)=>i===sent[1]?`<span class="hwgap">${hwHeart('?','sm')}</span>`:esc(k)).join(' ')}</p>`:''}<div class="hwrow">${optsF.map(w=>`<button class="hwb" type="button" data-w="${esc(w)}">${hwHeart(w)}</button>`).join('')}</div><div class="adf"><button class="hear ic" id="hwHear" type="button" aria-label="Hear it">🔊</button><span>${r+1} of ${R}</span></div></div>`;
   const sayIt=()=>sent?say(sent[0].map((k,i)=>i===sent[1]?'...':k).join(' '),.8):say(target,.75);
   $('tip').textContent=sent?`Listen to the sentence. Which heart word is missing?`:r===0?`Listen, then tap the heart word you hear.`:`Find the heart word!`;
   $('hwHear').onclick=sayIt;later(sayIt,500);
   pg.querySelectorAll('.hwb').forEach(b=>b.onclick=()=>{const w=b.dataset.w;
    if(w===tw){okFx(b);b.classList.add('on');pg.querySelectorAll('.hwb').forEach(x=>x.onclick=null);hwNote(tw,miss===0);
     if(sent){const g=pg.querySelector('.hwgap');if(g)g.innerHTML=hwHeart(sent[0][sent[1]].replace(/[^A-Za-z']/g,''),'sm');later(()=>say(sent[0].join(' '),.85),300)}else say(w,.75);
     $('tip').textContent=sent?`Yes! You finished the sentence!`:`Yes! ${w}! Clever ${KID()}!`;r++;tm+=miss;
     if(r<R)later(round,sent?2600:1500);else later(()=>gWin('You know your heart words! Tap Next.','read',tm),sent?2800:1200)}
    else{miss++;noFx(b);if(miss===1)hwNote(tw,false);$('tip').textContent=`That one says ${w}. Listen again!`;say(w,.75);later(sayIt,1200);if(miss>=2){const h=pg.querySelector(`.hwb[data-w="${tw}"]`);if(h)h.classList.add('hint')}}
   });
  };
  round()};
}
function recallGame(pg){
 const LL=LVL(),src=(LL.pages||[]).filter(p=>p.t&&p.a&&!p.game&&!p.fact&&art[p.a]);
 const keys=[...new Set(src.map(p=>p.a))];
 if(keys.length<2){gWin('Tap Next.');return}
 const R=Math.min(3,keys.length+1);let r=0,tm=0;const used=new Set();
 const thumb=k=>`<svg viewBox="0 0 600 420">${art[k]()}</svg>`;
 const round=()=>{let miss=0;
  if(r===R-1&&keys.length>=2){
   const i=Math.floor(Math.random()*(keys.length-1)),a=keys[i],b=keys[i+1+Math.floor(Math.random()*(keys.length-1-i))];
   const opts=shuf([a,b]);
   pg.innerHTML=`<div class="ad"><p class="prompt">Which happened FIRST?</p><div class="rpics rcl two">${opts.map(k=>`<button class="rp rcp" type="button" data-k="${k}">${thumb(k)}</button>`).join('')}</div><div class="adf"><button class="hear ic" id="rcHear" type="button" aria-label="Hear it">🔊</button><span>${r+1} of ${R}</span></div></div>`;
   const q=()=>say('Think about the story. Which picture happened first?',.9);$('tip').textContent='Think about the story. Which picture happened first?';$('rcHear').onclick=q;
   pg.querySelectorAll('.rcp').forEach(bt=>bt.onclick=()=>{if(bt.dataset.k===a){okFx(bt);bt.classList.add('ok');pg.querySelectorAll('.rcp').forEach(x=>x.onclick=null);noteStat('lit','story',miss===0);tm+=miss;$('tip').textContent='Yes! That happened first! You really listened to the story!';say('Yes! That happened first!',.9);later(()=>gWin('You remembered the story! Tap Next.','read',tm),1600)}
    else{miss++;noFx(bt);$('tip').textContent='Hmm, that one came later. Try the other picture!';say('That one came later!',.9)}});
   return}
  const avail=src.filter(p=>!used.has(p.a));const p=avail[Math.floor(Math.random()*avail.length)]||src[0];used.add(p.a);
  const opts=shuf([p.a,...shuf(keys.filter(k=>k!==p.a)).slice(0,E('read')>=1?1:2)]);
  pg.innerHTML=`<div class="ad"><p class="prompt">What happened in the story?</p><p class="rcsent">${words(p.t)}</p><div class="rpics rcl">${opts.map(k=>`<button class="rp rcp" type="button" data-k="${k}">${thumb(k)}</button>`).join('')}</div><div class="adf"><button class="hear ic" id="rcHear" type="button" aria-label="Hear it">🔊</button><span>${r+1} of ${R}</span></div></div>`;
  const q=()=>say(p.t,.85);$('tip').textContent=r===0?'Story quiz! Listen to this part of the story, then tap the picture that matches.':'Which picture matches this part of the story?';$('rcHear').onclick=q;later(q,700);
  pg.querySelectorAll('.rcp').forEach(bt=>bt.onclick=()=>{if(bt.dataset.k===p.a){okFx(bt);bt.classList.add('ok');pg.querySelectorAll('.rcp').forEach(x=>x.onclick=null);noteStat('lit','story',miss===0);tm+=miss;r++;$('tip').textContent='Yes! That is what happened!';say('Yes! That is what happened!',.9);later(round,1600)}
   else{miss++;noFx(bt);$('tip').textContent='Not that one. Listen again!';later(q,600);if(miss>=2)pg.querySelector(`.rcp[data-k="${p.a}"]`).classList.add('hint')}});
 };
 round();
}

function litReport(o,ron,nm,boy){if(boy===undefined)boy=ron;
 const s=o.st||{},L=s.lit||{},he=boy?'he':'she',He=boy?'He':'She',his=boy?'his':'her',name=nm||(ron?'Ronan':'Livia');
 const pc=v=>v&&v[0]+v[1]?Math.round(100*v[0]/(v[0]+v[1])):null,n=v=>v?v[0]+v[1]:0,enough=v=>n(v)>=5;
 const days=Object.keys(s.days||{}).filter(d=>Date.now()-new Date(d).getTime()<14*DAYMS).length;
 const lv=(ron?RON_W:LIV_W).reduce((t,w)=>t+Math.min(o[WKEY[w]]||0,(WORLDS[w]||{levels:[]}).levels.length),0);
 const HWx=hwList(ron?'ronan':'livia'),hw=o.hw||{},hwK=HWx.filter(w=>hw[w]&&(hw[w][0]>=4||hw[w][3]>=1)&&hw[w][2]!==0),hwL=HWx.filter(w=>hw[w]&&!hwK.includes(w)),hwHard=hwL.filter(w=>hw[w][1]>=2);
 const tw=Object.keys(o.tw||{}).sort((a,b)=>o.tw[b].miss-o.tw[a].miss),mast=(o.mastered||[]).length;
 const ez=o.ease||{},good=[],work=[];
 const area=(key,label,v,tip)=>{if(!enough(v))return;const p=pc(v);if(p>=85)good.push(`${label} (${p}% right first time)`);else if(p<70)work.push([`${label}: ${p}% right first time`,tip])};
 if(!ron){const snd=Object.entries(s.snd||{}).filter(([k,v])=>n(v)>=3);const strong=snd.filter(([k,v])=>pc(v)>=85).map(([k])=>k),weak=snd.filter(([k,v])=>pc(v)<70).sort((a,b)=>pc(a[1])-pc(b[1])).map(([k])=>k);
  if(strong.length)good.push(`Phonics sounds: ${strong.slice(0,8).join(', ')}`);
  if(weak.length)work.push([`Phonics sounds still tricky: ${weak.join(', ')}`,`Hunt for words with ${weak.slice(0,2).map(x=>'"'+x+'"').join(' and ')} in books and signs, and get ${his==='her'?'her':'him'} to say the sound when ${he} spots one.`])}
 area('words','Reading single words',L.words,ron?`Practise sounding out three-letter words (c-a-t, cat). Point to each letter, say the sounds, then blend them together.`:`Practise reading words with the sounds ${he} has learned, out loud, a page at a time.`);
 area('sentences','Reading sentences',L.sentences,`Read a sentence together, then let ${his==='her'?'her':'him'} read it back with a finger under each word.`);
 area('story','Remembering the story',L.story,`After each page of a book, ask "what just happened?" before turning the page. Slowing down helps ${his==='her'?'her':'him'} take the story in.`);
 area('heart','Heart words',L.heart,`Stick the heart words on the fridge and read them together each day. They have to be learned by heart, not sounded out.`);
 if(!ron)area('homo','Sound-alike words (homophones)',L.homo,`When reading together, point out words like sun and son, or there and their, and talk about what each spelling means.`);
 if(ron){const k=Math.min(((o.rph2||{}).s)||0,RPH.length-1);if(k>0)good.push(`Phonics ladder: has learned ${RPH.slice(0,k).map(p=>p.pat).join(', ')}, and is now learning ${RPH[k].pat}`)}
 if(!ron)area('spell','Spelling',L.spell,`Say a word slowly and let ${his==='her'?'her':'him'} tap one finger per sound before writing it.`);
 if(ron&&s.nm){const nm=Object.values(s.nm).reduce((a,v)=>[a[0]+v[0],a[1]+v[1]],[0,0]);area('names','Reading dino names',nm,`Read dino names together in his books. He knows lots already, so ask him to find them on the page.`)}
 if(hwHard.length)work.push([`Heart words that keep tripping ${his==='her'?'her':'him'} up: ${hwHard.join(', ')}`,`Write these on cards and play a quick "find the word" game.`]);
 if(tw.length)work.push([`Words to practise: ${tw.slice(0,10).join(', ')}`,`These come back automatically in the ✨ bonus round on the map.`]);
 const lvlNote=[];[['read','reading'],['snd','sounds'],['spell','spelling']].forEach(([k,lbl])=>{if(ron&&k==='spell')return;const e=ez[k]||0;if(e<=-1)lvlNote.push(`The app has stepped ${lbl} up to ${EASEW(e)} because ${he} has been getting it right.`);if(e>=1)lvlNote.push(`The app has made ${lbl} ${EASEW(e)} because ${he} has been finding it hard.`)});
 const total=Object.values(L).reduce((t,v)=>t+n(v),0)+Object.values(s.snd||{}).reduce((t,v)=>t+n(v),0);
 const summary=`${name} has played on ${days} of the last 14 days and finished ${lv} level${lv===1?'':'s'}. ${He} knows ${hwK.length} heart word${hwK.length===1?'':'s'}${hwL.length?` and is learning ${hwL.length} more`:''}, and has mastered ${mast} tricky word${mast===1?'':'s'}.`;
 if(total<10)return {html:`<p class="lsum">${esc(summary)}</p><p class="pnote">Not enough reading yet to say much. This report fills in as ${he} plays.</p>`,text:summary+' Not enough reading yet to say much.'};
 const html=`<p class="lsum">${esc(summary)}</p>${lvlNote.map(t=>`<p class="pnote">${esc(t)}</p>`).join('')}
  <h5>👍 Going well</h5>${good.length?`<ul class="lgood">${good.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>`:`<p class="pnote">Nothing stands out yet. Keep playing!</p>`}
  <h5>🎯 To work on</h5>${work.length?`<ul class="lwork">${work.map(([a,t])=>`<li><b>${esc(a)}</b><span>${esc(t)}</span></li>`).join('')}</ul>`:`<p class="pnote">Nothing stands out. ${He} is doing well across the board.</p>`}`;
 const text=`${name}'s reading report\n${summary}\n${lvlNote.join('\n')}\n\nGoing well:\n${good.map(g=>'- '+g).join('\n')||'- Nothing stands out yet'}\n\nTo work on:\n${work.map(([a,t])=>'- '+a+'. '+t).join('\n')||'- Nothing stands out'}`;
 return {html,text}}

// ---------- What they love (Jan 2027): an interests picker on the grown-ups page ----------
// save.likes = the interest ids ticked for this player. Worlds with a matching interest move to the top of the
// world list (each section sorted on its own) with a star, and where a game has a word with a matching picture,
// that word comes up more often. Every world stays open; nothing is hidden.
const LIKES=[['dinos','🦖','Dinosaurs'],['wild','🦁','Wild animals'],['sea','🐙','Sea creatures'],['bugs','🐞','Bugs and creepy crawlies'],['monsters','👹','Monsters and myths'],['gross','🤢','Slime and stinky things'],['robots','🤖','Robots and machines'],['fire','🌋','Volcanoes and dragons'],['snow','❄️','Snow and ice'],['space','⭐','Space and stars'],['princess','👑','Princesses and palaces'],['magic','🧚','Fairies, elves and mermaids'],['spooky','🎃','Spooky things'],['gems','💎','Gems and treasure'],['history','🏛️','Long ago (Egypt, Greece)'],['fashion','👗','Dress-ups and sewing']];
const WTAGS={dino:['dinos'],league:['dinos'],mutant:['dinos','monsters'],ghost:['dinos','spooky'],battle:['dinos','wild','monsters'],robo:['robots','dinos'],reptile:['wild','dinos'],
 ocean:['sea','dinos'],deepsea:['sea'],mermaid:['sea','magic'],animal:['wild'],hyena:['wild'],sabretooth:['wild','history'],ice:['wild','snow','history'],orangutan:['wild'],
 bugs:['bugs'],stinky:['bugs','gross'],fungus:['bugs','gross'],slime:['gross','monsters'],junk:['robots','gross'],monster:['monsters'],clash:['monsters'],myth:['monsters','history'],shadow:['monsters','fire','spooky'],lava:['fire','gems'],
 egypt:['princess','history'],sissi:['princess','fashion'],goldsilver:['princess','gems'],snow:['princess','snow','magic'],rose:['princess','magic'],elven:['princess','magic','fire'],crystal:['gems','magic'],starsky:['space','robots','magic'],bobbin:['fashion'],spooky:['spooky','magic'],greece:['history','princess']};
const LIKEW={wild:'cat bat hog rat yak fox pig pup dog hen cow goat sheep seal skunk rabbit frog snake duck chick bird owl lion',sea:'fin fish net crab shell seal shark prawn ship boat sail turtle wet octopus',bugs:'bug ant moth bee web snail buzz insect',
 dinos:'bone egg tail claw roar',monsters:'dragon fright roar',robots:'robot rocket jet van truck screw cog',fire:'hot sun fire torch light red dragon',snow:'ice snow coat scarf sled',space:'rocket star moon night light jet',
 princess:'king ring crown queen castle',magic:'star wish ring crown kite',spooky:'night moon bat web fright moth',gems:'ring gem gold star',history:'king boat ship sail pot',fashion:'hat wig coat sock shirt scarf purse tie ring dress',gross:'mud bug mess stew slime'};
const likes=(sv=save)=>Array.isArray(sv.likes)?sv.likes:[];
const likedWord=w=>{const L=likes();return !!L.length&&L.some(t=>(' '+(LIKEW[t]||'')+' ').includes(' '+String(w).toLowerCase()+' '))};
// put liked words first most of the time (not always, so the same word doesn't lead every game)
const likeFirst=a=>!likes().length||Math.random()>=.6?a:[...a.filter(likedWord),...a.filter(w=>!likedWord(w))];
function likesSort(){const box=$('wcards');if(!box)return;box.querySelectorAll('.lkstar').forEach(x=>x.remove());box.querySelectorAll('.wc.liked').forEach(b=>b.classList.remove('liked'));
 const L=likes();if(!L.length)return;
 const score=d=>{const b=d.querySelector('.wc[data-w]');return b?(WTAGS[b.dataset.w]||[]).filter(t=>L.includes(t)).length:0};
 let run=[];const flush=()=>{if(run.length>1){const anchor=run[run.length-1].nextSibling;run.map((d,i)=>[d,score(d),i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).forEach(([d])=>box.insertBefore(d,anchor))}run=[]};
 [...box.children].forEach(c=>{if(c.tagName==='DIV'&&c.querySelector('.wc[data-w]'))run.push(c);else flush()});flush();
 box.querySelectorAll('.wc[data-w]').forEach(b=>{if(score(b.parentNode)>0){b.classList.add('liked');b.insertAdjacentHTML('beforeend','<i class="lkstar" aria-hidden="true">⭐</i>')}})}
function openLikes(){const nm=who==='livia'?'Livia':who==='ronan'?'Ronan':((PME()||{}).name||'this player');
 const paint=()=>{const L=likes();$('gcard').innerHTML=`<h3>What ${esc(nm)} loves</h3><p class="gnote">Tick the things ${esc(nm)} is into right now. Worlds that match move to the top of the world list with a ⭐, and words with matching pictures come up more often in the word games. Every world stays open.</p>
  <div class="lkgrid">${LIKES.map(([id,em,lab])=>`<button type="button" class="lkb${L.includes(id)?' on':''}" data-lk="${id}"><span>${em}</span>${esc(lab)}</button>`).join('')}</div>
  <p class="gnote">${L.length?`${L.length} ticked.`:'Nothing ticked, so the worlds stay in their usual order.'} You can change this any time.</p>
  <div class="gfoot"><button class="swap" style="color:#3a1a10;border-color:#d39a3a;background:#fff" type="button" id="lkBack">Back</button><button class="big" type="button" id="lkDone">Done</button></div>`;
  $('gcard').querySelectorAll('[data-lk]').forEach(b=>b.onclick=()=>{const id=b.dataset.lk,L2=likes().slice(),i=L2.indexOf(id);if(i<0)L2.push(id);else L2.splice(i,1);save.likes=L2;keep();chime(i<0?[784,988]:[523,392]);paint()});
  $('lkBack').onclick=()=>grownPanel();
  $('lkDone').onclick=()=>{$('grown').hidden=true;if(!$('worlds').hidden)openWorlds();if(!$('map').hidden)openMap()}};
 paint()}
