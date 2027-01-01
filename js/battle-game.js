const BATIMG={"fx_impact":{"u":"mm_afcf1a3287.webp","r":0.6729},"fx_dust":{"u":"mm_c7ee904515.webp","r":0.6667},"fx_dizzy":{"u":"mm_a4da0837d0.webp","r":0.5042},"fx_roar":{"u":"mm_1762ae3f41.webp","r":0.9417},"fx_shield":{"u":"mm_1734eb4aae.webp","r":1.0},"medal_gold":{"u":"mm_03a75ed7bf.webp","r":1.0934}};
const BT_TEAMS=()=>{const L=LVL();if(L.mine){const own=CHAINS.filter(ownsChain).map(c=>c.stages[shownStage(c)]).filter(x=>SPECIES[x]&&!FLYERS.has(x));own.sort((a,b)=>(SPECIES[b].size||1)-(SPECIES[a].size||1));const t=[...new Set(own)].slice(0,3);for(const f of ['trex','monkey4','sabre3'])if(t.length<3&&!t.includes(f))t.push(f);return [t,L.foes]}return [L.team,L.foes]};
function battleGame(pg){
 const L=LVL(),[A,B]=BT_TEAMS(),LG=L.lgi!=null||!!L.pick,HPA=3,HPB=LG?3:2,BG=L.bg;let ia=0,ib=0,ha=HPA,hb=HPB,busy=false,qn=0,lastT='',streak=0,sinceP=0,picking=LG;const aOut=new Set();
 const fx=(k,x,y,w,cls='')=>{const I=BATIMG[k];return `<image class="bfx ${cls}" href="${I.u}" x="${x-w/2}" y="${y-w*I.r/2}" width="${w}" height="${w*I.r}"/>`};
 const fighter=(sp,side)=>`<g class="bfg" id="bf${side}" style="transform-box:view-box;transform-origin:${side==='a'?150:450}px 250px"><svg x="${side==='a'?10:310}" y="70" width="280" height="${280*220/300}" viewBox="0 0 300 220" overflow="visible">${side==='b'?`<g transform="translate(300 0) scale(-1 1)">${drawDino(sp,{size:1.5})}</g>`:drawDino(sp,{size:1.5})}</svg></g>`;
 const hearts=(h,max,x)=>`<g>${Array.from({length:max},(_,i)=>`<text x="${x+i*30}" y="40" font-size="26">${i<h?'❤️':'🤍'}</text>`).join('')}</g>`;
 const chip=(sp,i,cur,out,mine)=>`<span class="bchip${cur?' cur':''}${out?' out':''}${mine&&LG&&!out?' pick':''}"${mine&&LG?` data-pick="${i}" role="button" tabindex="0" aria-label="${esc(SPECIES[sp].n)}"`:''}><svg viewBox="0 30 300 190">${drawDino(sp,{})}</svg>${out?'<i>✖</i>':''}</span>`;
 const stage=()=>`<svg class="bstage" viewBox="0 0 600 300" id="bsv">${BGIMG[BG]?`<image href="${BGIMG[BG]}" x="0" y="-60" width="600" height="420" preserveAspectRatio="xMidYMid slice"/>`:''}<rect width="600" height="300" fill="#000" opacity=".08"/>${hearts(ha,HPA,24)}${hearts(hb,HPB,600-24-HPB*30)}<text x="300" y="44" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#fff" stroke="#7a2a0a" stroke-width="6" paint-order="stroke">VS</text>${picking?'':fighter(A[ia],'a')}${fighter(B[ib],'b')}<g id="bfx"></g></svg>`;
 const isOut=i=>LG?aOut.has(i):i<ia;
 const draw=()=>{pg.innerHTML=`<div class="btl"><div class="bteams"><div class="bt bta">${A.map((sp,i)=>chip(sp,i,!picking&&i===ia,isOut(i),true)).join('')}</div><b class="bvs">${esc(L.teamName||'Your team')} <span>vs</span> ${esc(L.foeName||'Rivals')}</b><div class="bt btb">${B.map((sp,i)=>chip(sp,i,i===ib,i<ib,false)).join('')}</div></div>${stage()}<div class="bq" id="bq"></div></div>`;
  pg.querySelectorAll('[data-pick]').forEach(c=>c.onclick=()=>{const i=+c.dataset.pick;if(busy||aOut.has(i)||(!picking&&i===ia))return;choose(i)});
  if(picking)pickBox();else ask()};
 const pickBox=()=>{const box=$('bq');const left=A.map((sp,i)=>i).filter(i=>!aOut.has(i));
  box.innerHTML=`<div class="beq">Who will fight ${esc(SPECIES[B[ib]].n)}?</div><div class="bans bpicks">${left.map(i=>`<button class="stone bpk" type="button" data-pk="${i}"><svg viewBox="0 30 300 190">${drawDino(A[i],{})}</svg><span>${esc(SPECIES[A[i]].n)}</span></button>`).join('')}</div>`;
  $('tip').textContent=`Pick your fighter! Tap a ${world==='deepsea'?'sea creature':'dinosaur'} from your team.`;later(()=>say(`Pick your fighter! Who will fight ${SPECIES[B[ib]].n}?`,.9),300);
  box.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>choose(+b.dataset.pk))};
 const choose=i=>{ia=i;ha=HPA;picking=false;chime([659,880]);say(`Go, ${SPECIES[A[i]].n}!`,.9);draw()};
 const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),shuf=a=>a.sort(()=>Math.random()-.5);
 const opts=(ans,lo=0,hi=20)=>{const o=new Set([ans]);while(o.size<3){const v=ans+[-2,-1,1,2,3][rnd(0,4)];if(v>=lo&&v<=hi)o.add(v)}return shuf([...o])};
 const ask=()=>{const types=['sum','count','word'],t=types[(qn+(L.qs||0))%3];qn++;lastT=t;const box=$('bq');let ans,html,q,sayq;
  const dot=c=>`<svg class="bdot" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="${c}" stroke="#fff" stroke-width="2"/></svg>`;
  if(t==='sum'){const sub=Math.random()<.4;let a,b;if(sub){a=rnd(11,19);b=rnd(1,Math.min(5,a-9));ans=a-b}else{a=rnd(10,15);b=rnd(1,Math.min(5,19-a));ans=a+b}q=`${a} ${sub?'−':'+'} ${b} = ?`;sayq=`What is ${a} ${sub?'take away':'plus'} ${b}?`;html=`<div class="bvis"><b class="bnum">${a}</b><span class="bsign">${sub?'−':'+'}</span>${dot(sub?'#9aa0b0':'#3a7ad8').repeat(b)}</div><div class="beq">${q}</div><div class="bans">${opts(ans,1,20).map(o=>`<button class="stone" type="button" data-a="${o}">${o}</button>`).join('')}</div>`}
  else if(t==='count'){ans=rnd(4,Math.min(12,6+ib*2));q='How many bones?';sayq='Count the bones. How many?';html=`<div class="bvis bclaws">${'<span class="bclaw">🦴</span>'.repeat(ans)}</div><div class="beq">${q}</div><div class="bans">${opts(ans,1,15).map(o=>`<button class="stone" type="button" data-a="${o}">${o}</button>`).join('')}</div>`}
  else{const pool=CVCW.filter(w=>w.length===3),w=pool[rnd(0,pool.length-1)];const o=new Set([w]);while(o.size<3){const v=pool[rnd(0,pool.length-1)];if(v[1]===w[1]||Math.random()<.4)o.add(v)}ans=w;q='Tap the word you hear!';sayq=`Tap the word: ${w}.`;html=`<div class="beq">${q} <button class="hear ic" type="button" id="bhear" aria-label="Hear it">🔊</button></div><div class="bans">${shuf([...o]).map(x=>`<button class="stone bword" type="button" data-a="${x}">${x}</button>`).join('')}</div>`}
  box.innerHTML=html;$('tip').textContent=qn===1?`${SPECIES[A[ia]].n} vs ${SPECIES[B[ib]].n}! Get it right to attack!`:LG&&streak===2?'Two in a row! One more for a SUPER punch!':'Get it right to attack!';
  const hb_=$('bhear');if(hb_)hb_.onclick=()=>say(sayq,.8);later(()=>say(sayq,.85,false,true),350);
  box.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(busy)return;if(String(b.dataset.a)===String(ans)){busy=true;b.classList.add('ok');noteStat(t==='word'?'lit':'mth',t,true);hit(true)}else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');noteStat(t==='word'?'lit':'mth',t,false);busy=true;box.querySelectorAll('[data-a]').forEach(x=>x.disabled=true);hit(false);later(()=>{box.querySelectorAll('[data-a]').forEach(x=>x.disabled=false);busy=false},1500)}})};
 const lunge=(side,dx)=>{const g=$('bf'+side);if(!g)return;g.style.transition='transform .18s ease-out';g.style.transform=`translateX(${dx}px)`;later(()=>{g.style.transform=''},220)};
 const shake=side=>{const g=$('bf'+side);if(!g)return;g.classList.remove('bshake');void g.getBBox();g.classList.add('bshake')};
 const fxAt=(k,x,y,w,ms=700,cls='')=>{const F=$('bfx');if(!F)return;F.insertAdjacentHTML('beforeend',fx(k,x,y,w,cls));const el=F.lastElementChild;later(()=>el&&el.remove(),ms)};
 const banner=(t,c='#e0301a')=>{const F=$('bfx');if(!F)return;F.insertAdjacentHTML('beforeend',`<text class="bpop" x="300" y="150" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="44" fill="${c}" stroke="#fff" stroke-width="8" paint-order="stroke">${t}</text>`);const el=F.lastElementChild;later(()=>el&&el.remove(),1100)};
 const koFoe=()=>{fxAt('fx_dizzy',450,110,170,1400);const g=$('bfb');later(()=>{if(g){g.style.transition='transform .6s, opacity .6s';g.style.transform='rotate(18deg) translateY(30px)';g.style.opacity='.25'}},500);
  say(`${SPECIES[B[ib]].n} is knocked out!`,.9);$('tip').textContent=`${SPECIES[B[ib]].n} is out!`;
  later(()=>{ib++;if(ib>=B.length){win();return}hb=HPB;busy=false;sinceP=0;draw()},2200)};
 // the rival's power punch: big and scary, but it never knocks out Ronan's dino on its own
 const powerPunch=done=>{$('tip').textContent=`Watch out! ${SPECIES[B[ib]].n} is winding up a POWER PUNCH!`;say('Watch out! Power punch!',1);sinceP=0;
  later(()=>{lunge('b',-120);banner('POWER PUNCH!');later(()=>{fxAt('fx_impact',160,190,220,700,'bpop');shake('a');chime([220,165,110],.25);
   if(ha>1){ha--;refreshHearts();$('tip').textContent=`Ouch! ${SPECIES[A[ia]].n} took a big hit! Keep going, you can do it!`}
   else{banner('HANGING ON!','#2a7ad8');$('tip').textContent=`${SPECIES[A[ia]].n} is hanging on! One more right answer!`;say('Hang on! You can do it!',.95)}
   later(done,1300)},180)},900)};
 const hit=ok=>{
  if(ok){streak++;sinceP++;const sup=LG&&streak>=3;if(sup)streak=0;
   lunge('a',sup?130:90);fxAt('fx_roar',230,170,sup?150:110,600);if(sup){banner('SUPER PUNCH!','#e08a00');say('Super punch!',1)}
   later(()=>{fxAt('fx_impact',450,190,sup?230:170,600,'bpop');shake('b');chime(sup?[392,523,784,1047]:[392,523,784],.2);hb-=sup?2:1;if(hb<0)hb=0;refreshHearts();
    if(hb<=0){koFoe();return}
    const last=ib===B.length-1;
    if(LG&&sinceP>=2&&(Math.random()<.45||(last&&hb===1&&ha===HPA))){later(()=>powerPunch(()=>{busy=false;ask()}),700);return}
    $('tip').textContent=['Pow! Great hit!','Bam! Super!','Smash! Well done!'][rnd(0,2)];later(()=>{busy=false;ask()},1100)},200)}
  else{streak=0;lunge('b',-90);later(()=>{fxAt('fx_dust',150,230,200,700);shake('a');chime([330,262],.12);ha--;refreshHearts();
    if(ha<=0){fxAt('fx_dizzy',150,110,170,1400);say(`${SPECIES[A[ia]].n} needs a rest!`,.9);
     later(()=>{if(LG){aOut.add(ia);if(aOut.size>=A.length){aOut.clear();$('tip').textContent='Ref Rex says: everyone back up! Try again!';say('Everyone back up! Try again!',.9)}picking=true;ha=HPA;busy=false;draw();return}
      ia++;if(ia>=A.length){ia=0;$('tip').textContent='Ref Rex says: everyone back up! Try again!';say('Everyone back up! Try again!',.9)}ha=HPA;busy=false;draw()},2000)}
    else $('tip').textContent='Oops! Listen again and have another go.'},200)}};
 const refreshHearts=()=>{const sv=$('bsv');if(!sv)return;const hs=sv.querySelectorAll(':scope>g:not(.bfg):not(#bfx)');if(hs[0])hs[0].outerHTML=hearts(ha,HPA,24);const hs2=sv.querySelectorAll(':scope>g:not(.bfg):not(#bfx)');if(hs2[1])hs2[1].outerHTML=hearts(hb,HPB,600-24-HPB*30)};
 const win=()=>{const box=$('bq');box.innerHTML=`<div class="bwin"><img src="${BATIMG.medal_gold.u}" alt=""><b>${esc(L.teamName||'Your team')} win!</b></div>`;coinRain(18);chime([784,988,1175,1568]);say(`${L.teamName||'Your team'} win! Hooray!`,.9);if(!done.has(at)){done.add(at);addCoins(L.coin||5)}$('next').hidden=false;$('tip').textContent='You won the battle! Tap Next.'};
 draw()}

