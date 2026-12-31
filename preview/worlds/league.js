const LGT=[
 {id:'stego',n:'Stegosaurians',c:'#3a9a5a',m:['chung','kentro','stego'],bg:'reptile_jungle',fact:'Did you know? Stegosaurus had a spiky tail. It is called a thagomizer!'},
 {id:'ankylo',n:'Ankylosaurians',c:'#8a6a3a',m:['edmonto','euoplo','ankylo'],bg:'dino_valley',fact:'Did you know? Ankylosaurus had a bony club on its tail!'},
 {id:'cera',n:'Ceratopsians',c:'#d8603a',m:['centro','styraco','tri'],bg:'animal_savanna',fact:'Did you know? Triceratops had three horns and a big bony frill!'},
 {id:'raptor',n:'Raptors',c:'#3a6ad8',m:['velo','deino','utah'],bg:'reptile_desert',fact:'Did you know? Velociraptor was only the size of a turkey!'},
 {id:'spino',n:'Spinosaurs',c:'#2a9ab8',m:['baryonyx','irri','spino'],bg:'reptile_river',fact:'Did you know? Spinosaurus loved to catch fish!'},
 {id:'tyranno',n:'Big Meat-eaters',c:'#b8301a',m:['allo','giga','trex'],bg:'dino_jungle',fact:'Did you know? T. rex had one of the strongest bites ever!'},
 {id:'sauro',n:'Sauropods',c:'#7a5ac8',m:['diplo','brachio','argentino'],bg:'dino_tall_trees',fact:'Did you know? Some sauropods were longer than three buses!'},
 {id:'duck',n:'Duckbills',c:'#d89a20',m:['iguano','parasaur','corytho'],bg:'dino_swamp',fact:'Did you know? Parasaurolophus could honk through its head crest!'}];
const LGME=()=>LGT.find(t=>t.id===save.leagueTeam)||null;
const LGMY=()=>LGME()||LGT[3];
const LGOPP=i=>{const o=LGT.filter(t=>t!==LGMY());return o[i%o.length]};
const LGH=(a,b)=>{let h=7;for(const ch of a+'|'+b)h=(h*31+ch.charCodeAt(0))>>>0;return h};
const LGROUNDS=()=>{const L=LVL();return Math.min(7,(L&&L.lgi!=null?L.lgi:0)+1)};
function lgTable(rounds){const me=LGMY(),pts={};LGT.forEach(t=>pts[t.id]=0);
 for(let r=0;r<rounds;r++){const opp=LGOPP(r);pts[me.id]+=3;LGT.forEach(t=>{if(t===me||t===opp)return;const v=LGH(t.id,me.id+r)%3;pts[t.id]+=[0,1,3][v]})}
 return LGT.map(t=>({t,p:pts[t.id]})).sort((a,b)=>b.p-a.p||(a.t===me?-1:b.t===me?1:0))}
const LGBADGE=(t,x,y,r=22)=>`<g><circle cx="${x}" cy="${y}" r="${r}" fill="${t.c}" stroke="#fff" stroke-width="4"/><text x="${x}" y="${y+r*.38}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="${r*1.05}" fill="#fff">${t.n[0]}</text></g>`;
function lgTableArt(){const rows=lgTable(LGROUNDS()),me=LGMY();
 return `<rect width="600" height="420" fill="#1f3a2a"/><rect x="20" y="16" width="560" height="388" rx="22" fill="#fff8e8" stroke="#c89a3a" stroke-width="6"/><text x="300" y="58" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#4a2a10">Dino League Table</text>`+
 rows.map((r,i)=>{const y=82+i*40,mine=r.t===me;return `<rect x="40" y="${y}" width="520" height="34" rx="10" fill="${mine?'#ffe08a':i%2?'#f4ead4':'#fbf3e2'}" ${mine?'stroke="#e0a020" stroke-width="3"':''}/><text x="62" y="${y+25}" font-family="Nunito,sans-serif" font-weight="900" font-size="20" fill="#7a5a2a">${i+1}</text>${LGBADGE(r.t,104,y+17,13)}<text x="128" y="${y+24}" font-family="Nunito,sans-serif" font-weight="800" font-size="20" fill="#3a2a10">${r.t.n}${mine?' ⭐':''}</text><svg x="340" y="${y-6}" width="70" height="46" viewBox="0 30 300 190">${drawDino(r.t.m[2],{})}</svg><text x="540" y="${y+25}" text-anchor="end" font-family="Nunito,sans-serif" font-weight="900" font-size="22" fill="#3a2a10">${r.p}</text>`}).join('')}
const LGINTRO=(A,B)=>`${bgImg(B.bg)}${A.m.map((s,i)=>D(s,-10+i*70,150+i*12,210,{size:1.5})).reverse().join('')}${B.m.map((s,i)=>`<g transform="translate(600 0) scale(-1 1)">${D(s,-10+i*70,150+i*12,210,{size:1.5})}</g>`).reverse().join('')}${LGBADGE(A,60,50,30)}${LGBADGE(B,540,50,30)}${REF(220,40,160)}${BTXT('VS',300,40)}`;
const LGWIN=(A,bg,prize)=>`${bgImg(bg)}${A.m.map((s,i)=>D(s,40+i*170,170,230,{size:1.5})).join('')}${PROP(prize,250,30,100)}${LGBADGE(A,70,60,34)}`;
const LGALL=()=>{const rows=lgTable(7).filter(r=>r.t!==LGMY()).slice(0,3);return {id:'all',n:'All-Stars',c:'#222',m:rows.map(r=>r.t.m[2]),bg:'battle_arena'}};
Object.assign(art,{lgpick:()=>`${bgImg('battle_arena')}${LGT.map((t,i)=>LGBADGE(t,75+i*64,80,26)).join('')}${REF(200,140,200)}`,lgtab:()=>lgTableArt(),
 lgi:()=>{const i=LVL().lgi;return i<7?LGINTRO(LGMY(),LGOPP(i)):LGINTRO(LGMY(),LGALL())},lgw:()=>{const i=LVL().lgi;return LGWIN(LGMY(),i<7?LGOPP(i).bg:'battle_arena',i<7?'prop_medal_gold':'prop_trophy_gold')}});
function pickTeamGame(pg){
 pg.innerHTML=`<div class="lgp"><p class="prompt">Which team are you on?</p><div class="lgg">${LGT.map(t=>`<button type="button" class="lgc${save.leagueTeam===t.id?' on':''}" data-t="${t.id}" style="--tc:${t.c}"><span class="lgm">${t.m.map(s=>`<svg viewBox="0 30 300 190">${drawDino(s,{})}</svg>`).join('')}</span><b>${t.n}</b></button>`).join('')}</div></div>`;
 $('tip').textContent='Pick your team! Tap a team to join it.';later(()=>say('Which team are you on? Tap a team to join it!',.85),300);
 if(save.leagueTeam)$('next').hidden=false;
 pg.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const t=LGT.find(x=>x.id===b.dataset.t);if(save.leagueTeam&&save.leagueTeam!==t.id&&!DEV()){save[wkey()]=0}save.leagueTeam=t.id;keep();
  pg.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b));chime([784,988,1175]);const r=b.getBoundingClientRect();sparkle(r.left+r.width/2,r.top+r.height/2,16);
  try{pages=vary(LVL().pages);document.querySelector('#story .bar h2').textContent=LVL().title;dots()}catch(e){}say(`You are on the ${t.n}! Go ${t.n}!`,.9);$('tip').textContent=`You are on the ${t.n}! Tap Next.`;$('next').hidden=false})}
const lgLevel=i=>({lgi:i,
 get title(){return i<7?`${LGMY().n} vs ${LGOPP(i).n}`:'The Dino Dome Final'},
 count:15+i*5,countStyle:'egg',winText:'Warm-up<br>done!',item:ITEM_BONE,noBig:true,qs:i,coin:6+i,
 get bg(){return i<7?LGOPP(i).bg:'battle_arena'},get team(){return LGMY().m},get foes(){return i<7?LGOPP(i).m:LGALL().m},
 get teamName(){return 'The '+LGMY().n},get foeName(){return i<7?'The '+LGOPP(i).n:'The All-Stars'},
 get names(){return [...new Set([...LGMY().m,...(i<7?LGOPP(i).m:LGALL().m),'trex','stego','tri','spino'])].slice(0,8)},
 get pages(){const op=i<7?LGOPP(i):LGALL(),me=LGMY();const P=[];if(i===0)P.push({game:'pickteam'});
  P.push({t:i<7?`Match ${i+1}! The ${me.n} against the ${op.n}!`:`The Dino Dome Final! The ${me.n} against the All-Stars!`,a:'lgi'},{game:'name'},{game:'count'},{game:'battle'},
   {t:i<7?`The ${me.n} win! Three points!`:`The ${me.n} are the champions!`,a:'lgw'},{t:i<7?'Look at the league table!':'Here is the final league table!',a:'lgtab'},{fact:true,t:op.fact||'Did you know? The All-Stars are the best dinos from every team!',a:'lgw'});return P},
 countTip:`Warm up! Count down from ${15+i*5}.`,countWin:'Warmed up! Tap Next. Time for the match!',nameTip:'Who is playing? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know the players! Tap Next.',
 get end(){return i<7?`The ${LGMY().n} win, Ronan!`:`Champions! The ${LGMY().n} win the Dino League!`},endArt:'lgw',reward:i<7?'lg-win'+(i+1):'dino-champ',also:i<7?undefined:['lg-cup'],
 rewardArt:()=>{if(i===7)return `<svg viewBox="0 20 300 200">${drawDino('champ_'+LGMY().m[2],{size:1.4})}</svg>`;const pr=i<7?'prop_medal_gold':'prop_trophy_gold';return `<svg viewBox="0 0 200 200"><image href="${PROPIMG[pr].u}" x="30" y="10" width="140" height="${Math.min(180,140*PROPIMG[pr].r)}"/></svg>`},
 rewardText:i<7?'Three points and<br>a gold medal!':'You won the Dino League cup!<br>Your golden champion joins your Den!'});
const LGLEVELS=[0,1,2,3,4,5,6,7].map(lgLevel);
const LGLV=[{n:'Match 1',x:130,y:440},{n:'Match 2',x:360,y:440},{n:'Match 3',x:590,y:440},{n:'Match 4',x:820,y:440},{n:'Match 5',x:820,y:230},{n:'Match 6',x:590,y:230},{n:'Match 7',x:360,y:230},{n:'Dome Final',x:130,y:230}];
const LGMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#2e6a3a" stroke="#1e4a2a" stroke-width="10"/><rect x="60" y="80" width="880" height="470" rx="40" fill="#4a9a4a" stroke="#fff" stroke-width="6"/><path d="M500 80 V550" stroke="#fff" stroke-width="5"/><circle cx="500" cy="315" r="80" fill="none" stroke="#fff" stroke-width="5"/><path d="M60 40 Q500 -60 940 40" stroke="#cfe0ff" stroke-width="10" fill="none" opacity=".6"/><g>${LGT.map((t,i)=>`<circle cx="${110+i*111}" cy="44" r="16" fill="${t.c}" stroke="#fff" stroke-width="3"/>`).join('')}</g><path d="M130 440 L820 440 Q930 335 820 230 L130 230" stroke="#fff" stroke-width="14" fill="none" stroke-dasharray="4 22" stroke-linecap="round" opacity=".85"/>`;
const LEAGUENAMES=[...new Set(LGT.flatMap(t=>t.m))].filter(x=>SPECIES[x]).slice(0,14);


