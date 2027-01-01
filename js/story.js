// pyramid countdown: tap the stones counting backwards to build the pyramid
function countGame(pg){
 const LL=LVL(),EM0=E('math'),N0=typeof LL.count==='function'?LL.count():LL.count;let N=EM0>=2?Math.min(N0,RON()?10:20):EM0>=1&&N0>12?Math.max(10,N0-(RON()?5:10)):EM0<=-1?Math.min(RON()?25:100,N0+(RON()?5*-EM0:10*-EM0)):N0,ST=1;
 // Ronan: count down from anywhere up to 100, sometimes in tens
 if(RON()){const r=Math.random();if(EM0<2&&r<.25){ST=10;N=100}else{const lo=EM0>=2?12:20,hi=EM0>=2?40:100;N=lo+Math.floor(Math.random()*(hi-lo+1))}}
 const nums=[...Array(10)].map((_,i)=>N-i*ST);
 const shuf=[...nums].sort(()=>Math.random()-.5),PIN=LL.countStyle||'';
 const rows=[[9],[7,8],[4,5,6],[0,1,2,3]];
 pg.innerHTML=`<div class="cd"><div><p class="prompt" id="cq">Count down from ${N}${ST>1?' in tens':''}!</p><div class="tray">${shuf.map(n=>PIN?`<button class="stone pin" type="button" data-n="${n}" aria-label="${n}">${pieceSvg(PIN,n)}</button>`:`<button class="stone" type="button" data-n="${n}">${n}</button>`).join('')}</div></div>
  <div class="pyr${PIN?' pinbox box-'+PIN:''}" id="pyr"><span class="sun"></span>${rows.map(r=>`<div class="row">${r.map(i=>`<div class="slot${i===9?' cap':''}${PIN?' ps':''}" data-i="${i}">${PIN?pieceSvg(PIN,'',true):''}</div>`).join('')}</div>`).join('')}</div></div>`;
 $('tip').textContent=RON()?(ST>1?'Count down in tens! 100, 90, 80... Find 100 first.':`Count down from ${N}! Find ${N} first.`):typeof LL.countTip==='function'?LL.countTip(N):LL.countTip;
 if(RON())later(()=>say(ST>1?'Count down in tens, from 100!':`Count down from ${N}!`,.85),400);
 let next=0,miss=0,tm=0;const EM=E('math');
 const notes=[523,587,659,698,784,880,988,1047,1175,1319];
 pg.querySelectorAll('.stone').forEach(b=>b.onclick=()=>{
  const n=+b.dataset.n;
  if(n===nums[next]){
   b.classList.add('used');const sl=pg.querySelector(`.slot[data-i="${next}"]`);if(PIN)sl.innerHTML=pieceSvg(PIN,n);else sl.textContent=n;sl.classList.add('f');
   const r=sl.getBoundingClientRect();sparkle(r.left+r.width/2,r.top+r.height/2,6);chime([notes[next]],.2);
   next++;miss=0;pg.querySelectorAll('.hint').forEach(x=>x.classList.remove('hint'));
   if(next<10){$('cq').textContent=`${nums.slice(Math.max(0,next-3),next).join(', ')}... what comes next?`;$('tip').textContent=next===1?'Great start! Now find the number that comes before it.':'Keep counting down!'}
   else win();
  } else {
   miss++;tm++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');chime([330,262],.1);
   $('tip').textContent=next===0?`Look for the biggest number, ${N}, to start.`:ST>1?`Hmm, not that one. Ten less than ${nums[next-1]} is...?`:`Hmm, not that one. What comes just before ${nums[next-1]}?`;
   if(miss>=(EM>0?1:2))pg.querySelector(`.stone[data-n="${nums[next]}"]`).classList.add('hint');
  }
 });
 function win(){
  adapt('math',tm>=3?2:tm?1:0);$('cq').textContent=`${N} down to ${N-9*ST}. You did it!`;
  chime([784,988,1175,1568,1976]);coinRain(14);
  $('pyr').insertAdjacentHTML('beforeend',`<div class="win"><svg viewBox="0 0 120 90"><rect x="10" y="38" width="100" height="48" rx="6" fill="#a8622c"/><path d="M10 40 Q60 0 110 40Z" fill="#c4783a"/><rect x="10" y="36" width="100" height="8" fill="#ffcf4a"/><rect x="52" y="44" width="16" height="18" rx="3" fill="#ffcf4a"/><circle cx="30" cy="30" r="7" fill="#ffcf4a"/><circle cx="60" cy="22" r="8" fill="#2ec4b6"/><circle cx="88" cy="30" r="7" fill="#e0405a"/></svg>${LL.winText||'The secret door opens!<br>Treasure!'}</div>`);
  if(!done.has(at)){done.add(at);addCoins(effortCoins(Math.max(0,tm-2)),600)}
  $('tip').textContent=tm>=6?'You did it! Next time, think before you tap to win more coins.':LL.countWin;
  $('next').hidden=false;
 }
}

// spelling: hear the word, tap letter tiles into the slots
const PEGSVG=()=>`<path d="M-40 -10 Q-80 -60 -120 -50 Q-90 -40 -96 -20 Q-70 -24 -60 -6Z" fill="#fff" stroke="#cfd8e8" stroke-width="2"/><ellipse cx="0" cy="0" rx="50" ry="26" fill="#fff" stroke="#cfd8e8" stroke-width="2"/><path d="M-30 20 L-34 60 M-12 22 L-12 60 M18 22 L18 60 M34 18 L40 58" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M-30 20 L-34 60 M-12 22 L-12 60 M18 22 L18 60 M34 18 L40 58" stroke="#cfd8e8" stroke-width="1" fill="none"/><path d="M38 -10 Q54 -40 70 -46 L86 -30 Q70 -20 56 6Z" fill="#fff" stroke="#cfd8e8" stroke-width="2"/><ellipse cx="80" cy="-38" rx="18" ry="11" fill="#fff" stroke="#cfd8e8" stroke-width="2"/><path d="M42 -20 Q54 -48 72 -52" stroke="#e8b84a" stroke-width="6" fill="none"/><circle cx="84" cy="-40" r="2.5" fill="#2a1a10"/><path d="M-50 -4 Q-70 10 -68 30" stroke="#e8b84a" stroke-width="5" fill="none"/><path d="M-10 -18 Q20 -90 70 -96 Q50 -76 56 -60 Q30 -60 26 -40 Q10 -44 4 -20Z" fill="#fff" stroke="#cfd8e8" stroke-width="2"/><path d="M8 -26 Q30 -70 60 -84 M14 -24 Q34 -54 54 -62" stroke="#dfe6f2" stroke-width="2" fill="none"/>`;
const pics={
 dolphin:`<rect width="200" height="150" fill="#bfe6f7"/><path d="M40 90 Q80 50 140 60 Q170 66 180 80 Q160 86 140 84 Q100 100 60 100Z" fill="#7a9ab8"/><path d="M90 60 L100 36 L112 62Z" fill="#7a9ab8"/><circle cx="156" cy="72" r="3" fill="#222"/>`,
 phone:`<rect width="200" height="150" fill="#effafa"/><rect x="74" y="24" width="52" height="100" rx="10" fill="#2a3a5a"/><rect x="80" y="34" width="40" height="70" fill="#8ad8f0"/>`,
 photo:`<rect width="200" height="150" fill="#effafa"/><rect x="50" y="40" width="100" height="74" fill="#fff" stroke="#a8a8b8" stroke-width="3"/><circle cx="80" cy="66" r="10" fill="#ffd34a"/><path d="M56 108 L90 80 L110 96 L144 70 V108Z" fill="#5aa06a"/>`,
 shore:`<rect width="200" height="150" fill="#bfe6f7"/><path d="M0 80 H200 V150 H0Z" fill="#3a8ad8"/><path d="M0 100 Q100 80 200 110 V150 H0Z" fill="#f3e2b0"/>`,
 more:`<rect width="200" height="150" fill="#effafa"/>${[0,1,2,3,4].map(i=>`<circle cx="${50+i*25}" cy="${110-i*14}" r="12" fill="#fffaf8" stroke="#e8d8e8" stroke-width="2"/>`).join('')}`,
 store:`<rect width="200" height="150" fill="#effafa"/><rect x="40" y="50" width="120" height="80" fill="#ffd8e8"/><path d="M30 50 L170 50 L160 30 H40Z" fill="#2a9a9a"/><rect x="86" y="86" width="28" height="44" fill="#a8743a"/>`,
 sing:`<rect width="200" height="150" fill="#effafa"/><text x="60" y="90" font-size="60" fill="#2a9a9a">♪</text><text x="110" y="70" font-size="50" fill="#f07ab0">♫</text>`,
 song:`<rect width="200" height="150" fill="#bfe6f7"/><text x="50" y="80" font-size="50" fill="#2a6ab8">♪ ♫</text><text x="100" y="130" font-size="40" fill="#2a9a9a">♪</text>`,
 ring:`<rect width="200" height="150" fill="#effafa"/><circle cx="100" cy="90" r="34" fill="none" stroke="#ffcf4a" stroke-width="10"/><circle cx="100" cy="54" r="12" fill="#fffaf8" stroke="#e8d8e8" stroke-width="3"/>`,
 long:`<rect width="200" height="150" fill="#effafa"/><path d="M20 75 Q60 40 100 75 T180 75" stroke="#2ab8b0" stroke-width="14" fill="none" stroke-linecap="round"/>`,
 whale:`<rect width="200" height="150" fill="#bfe6f7"/><svg x="0" y="20" width="200" height="120" viewBox="0 40 300 160">${drawDino('bluewhale')}</svg>`,
 octopus:`<rect width="200" height="150" fill="#bfe6f7"/><g transform="translate(100 70)">${[-3,-2,-1,0,1,2,3].map(i=>`<path d="M${i*8} 20 q${i*10} 30 ${i*14} 50" stroke="#c070c8" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('')}<ellipse rx="36" ry="32" fill="#c070c8"/><circle cx="-12" cy="0" r="6" fill="#fff"/><circle cx="12" cy="0" r="6" fill="#fff"/><circle cx="-12" cy="1" r="3" fill="#222"/><circle cx="12" cy="1" r="3" fill="#222"/></g>`,
 blue:`<rect width="200" height="150" fill="#3a8ad8"/><path d="M0 100 Q50 80 100 100 T200 100 V150 H0Z" fill="#2a6ab8"/>`,
 true:`<rect width="200" height="150" fill="#effafa"/><path d="M60 80 L90 110 L150 40" stroke="#2ab86a" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
 clue:`<rect width="200" height="150" fill="#effafa"/><circle cx="90" cy="70" r="34" fill="none" stroke="#7a5a3a" stroke-width="8"/><path d="M114 94 L150 130" stroke="#7a5a3a" stroke-width="12" stroke-linecap="round"/><circle cx="90" cy="70" r="26" fill="#bfe6f7" opacity=".6"/>`,
 glue:`<rect width="200" height="150" fill="#effafa"/><rect x="74" y="50" width="52" height="80" rx="10" fill="#f4f4f8" stroke="#a8a8b8" stroke-width="3"/><path d="M90 50 L100 26 L110 50Z" fill="#ff8a3a"/><rect x="80" y="74" width="40" height="22" fill="#5aa0e8"/>`,
 fish:`<rect width="200" height="150" fill="#bfe6f7"/><ellipse cx="100" cy="75" rx="44" ry="26" fill="#ff8a3a"/><path d="M56 75 L26 50 L26 100Z" fill="#ff8a3a"/><circle cx="124" cy="68" r="6" fill="#222"/>`,
 mermaid:`<rect width="200" height="150" fill="#bfe6f7"/><svg x="40" y="0" width="120" height="150" viewBox="80 0 140 175"><use href="#coralS" width="300" height="470"/></svg>`,
 seahorse:`<rect width="200" height="150" fill="#bfe6f7"/><svg x="60" y="10" width="80" height="130" viewBox="0 0 80 110"><use href="#seahorseS" width="80" height="110"/></svg>`,
 pearl:`<rect width="200" height="150" fill="#bfe6f7"/><path d="M30 110 Q100 150 170 110 Q160 140 100 144 Q40 140 30 110Z" fill="#c8a8d8"/><circle cx="100" cy="90" r="28" fill="#fffaf8" stroke="#e8d8e8" stroke-width="3"/><circle cx="90" cy="80" r="8" fill="#fff"/>`,
 coin:`<rect width="200" height="150" fill="#f2f8fd"/><circle cx="100" cy="75" r="46" fill="#ffd34a" stroke="#c8941a" stroke-width="5"/><circle cx="100" cy="75" r="32" fill="none" stroke="#e8b84a" stroke-width="3"/>`,
 point:`<rect width="200" height="150" fill="#f2f8fd"/><path d="M40 80 H120 Q140 80 140 70 Q140 60 120 60 H80" stroke="#f4d2b8" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M150 70 L180 70 M170 60 L180 70 L170 80" stroke="#3a78b8" stroke-width="5" fill="none"/>`,
 join:`<rect width="200" height="150" fill="#f2f8fd"/><circle cx="60" cy="70" r="22" fill="#5aa0e8"/><circle cx="140" cy="70" r="22" fill="#ff7ab0"/><path d="M80 80 Q100 100 120 80" stroke="#f4d2b8" stroke-width="10" fill="none" stroke-linecap="round"/>`,
 hear:`<rect width="200" height="150" fill="#f2f8fd"/><path d="M90 40 Q140 30 140 80 Q140 110 110 120 Q100 124 100 110" stroke="#f4d2b8" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M150 50 q14 20 0 40 M164 40 q22 30 0 60" stroke="#3a78b8" stroke-width="4" fill="none"/>`,
 near:`<rect width="200" height="150" fill="#f2f8fd"/><circle cx="80" cy="80" r="20" fill="#5aa0e8"/><circle cx="120" cy="80" r="20" fill="#ff7ab0"/>`,
 fear:`<rect width="200" height="150" fill="#f2f8fd"/><circle cx="100" cy="75" r="44" fill="#fde8da"/><circle cx="84" cy="66" r="8" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="116" cy="66" r="8" fill="#fff" stroke="#222" stroke-width="2"/><ellipse cx="100" cy="98" rx="10" ry="12" fill="#5a2a2a"/>`,
 dear:`<rect width="200" height="150" fill="#f2f8fd"/><path d="M100 120 L50 70 Q40 40 70 36 Q90 36 100 56 Q110 36 130 36 Q160 40 150 70Z" fill="#ff7ab0"/>`,
 joy:`<rect width="200" height="150" fill="#fffbee"/><circle cx="100" cy="75" r="44" fill="#ffd34a"/><circle cx="84" cy="64" r="5" fill="#3a2a00"/><circle cx="116" cy="64" r="5" fill="#3a2a00"/><path d="M76 86 Q100 116 124 86Z" fill="#7a2a2a"/>`,
 toy:`<rect width="200" height="150" fill="#fffbee"/><rect x="60" y="60" width="80" height="60" rx="8" fill="#5aa0e8"/><circle cx="80" cy="124" r="10" fill="#333"/><circle cx="120" cy="124" r="10" fill="#333"/><rect x="80" y="40" width="40" height="24" rx="6" fill="#ff7ab0"/>`,
 boy:`<rect width="200" height="150" fill="#fffbee"/><circle cx="100" cy="60" r="30" fill="#f4d2b8"/><path d="M70 50 Q100 20 130 50" fill="#7a4a2a"/><path d="M70 140 Q70 96 100 94 Q130 96 130 140Z" fill="#5aa0e8"/>`,
 fire:`<rect width="200" height="150" fill="#2a1a3a"/><path d="M100 130 Q50 90 80 40 Q90 70 100 30 Q130 70 110 50 Q150 90 100 130Z" fill="#ff8a2a"/><path d="M100 126 Q76 100 92 70 Q100 90 108 74 Q122 104 100 126Z" fill="#ffe14a"/>`,
 tired:`<rect width="200" height="150" fill="#f4f2fe"/><circle cx="100" cy="80" r="44" fill="#fde8da"/><path d="M78 74 q8 6 16 0 M106 74 q8 6 16 0" stroke="#333" stroke-width="3" fill="none"/><text x="140" y="44" font-family="Nunito" font-weight="900" font-size="22" fill="#6a5ac8">z z</text>`,
 wire:`<rect width="200" height="150" fill="#f4f2fe"/><path d="M20 80 Q60 30 100 80 T180 80" stroke="#c8945a" stroke-width="6" fill="none"/>`,
 sea:`<rect width="200" height="150" fill="#bfe6f7"/><path d="M0 80 Q50 60 100 80 T200 80 V150 H0Z" fill="#3a8ad8"/>`,
 dream:`<rect width="200" height="150" fill="#1e1848"/><circle cx="100" cy="76" r="36" fill="#fff4c8"/><circle cx="116" cy="66" r="30" fill="#1e1848"/><g fill="#fff">${[[40,40],[160,30],[150,110],[50,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`,
 read:`<rect width="200" height="150" fill="#f4f2fe"/><path d="M100 40 Q60 30 30 40 V120 Q60 110 100 120Z" fill="#fff" stroke="#6a5ac8" stroke-width="3"/><path d="M100 40 Q140 30 170 40 V120 Q140 110 100 120Z" fill="#fff" stroke="#6a5ac8" stroke-width="3"/>`,
 white:`<rect width="200" height="150" fill="#6a5ac8"/><circle cx="100" cy="75" r="40" fill="#fff"/>`,
 wheel:`<rect width="200" height="150" fill="#f4f2fe"/><circle cx="100" cy="75" r="46" fill="none" stroke="#7a5a3a" stroke-width="8"/>${[0,1,2,3].map(i=>`<path d="M100 75 L${100+46*Math.cos(i*Math.PI/4)} ${75+46*Math.sin(i*Math.PI/4)} M100 75 L${100-46*Math.cos(i*Math.PI/4)} ${75-46*Math.sin(i*Math.PI/4)}" stroke="#7a5a3a" stroke-width="5"/>`).join('')}`,
 medal:`<rect width="200" height="150" fill="#f2f8fd"/><path d="M80 20 L100 70 L120 20" stroke="#3a78b8" stroke-width="10" fill="none"/><circle cx="100" cy="94" r="30" fill="#ffd34a" stroke="#c8941a" stroke-width="4"/>`,
 maze:`<rect width="200" height="150" fill="#e8dcc0"/><path d="M30 30 H170 V120 H50 V50 H150 V100 H70 V70 H130" stroke="#7a5a3a" stroke-width="8" fill="none"/>`,
 palace:`<rect width="200" height="150" fill="#1e1848"/><path d="M40 130 V70 L60 40 L80 70 L100 30 L120 70 L140 40 L160 70 V130Z" fill="#e8f8ff" stroke="#7ad8e8" stroke-width="3"/>`,
 bird:`<rect width="200" height="150" fill="#cfeac0"/><ellipse cx="100" cy="80" rx="36" ry="28" fill="#5aa0e8"/><circle cx="132" cy="62" r="18" fill="#5aa0e8"/><path d="M148 62 L166 66 L148 70Z" fill="#ffb84a"/><circle cx="136" cy="58" r="3" fill="#222"/><path d="M80 74 Q60 50 50 70 Q66 80 84 84Z" fill="#3a80c8"/>`,
 girl:`<rect width="200" height="150" fill="#f4faf0"/><svg x="60" y="4" width="80" height="150" viewBox="0 0 160 300"><use href="#livS2" width="160" height="300"/></svg>`,
 first:`<rect width="200" height="150" fill="#f4faf0"/><rect x="70" y="60" width="60" height="80" fill="#e8b84a"/><rect x="20" y="90" width="50" height="50" fill="#c8d4e4"/><rect x="130" y="100" width="50" height="40" fill="#d8a878"/><text x="100" y="110" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="40" fill="#fff">1</text>`,
 new:`<rect width="200" height="150" fill="#f4faf0"/><rect x="50" y="40" width="100" height="80" rx="8" fill="#ff7ab0"/><path d="M50 70 H150 M100 40 V120" stroke="#ffe14a" stroke-width="8"/><path d="M100 40 q-20 -20 -30 0 q20 6 30 0 q20 -20 30 0 q-20 6 -30 0" fill="#ffe14a"/>`,
 grew:`<rect width="200" height="150" fill="#f4faf0"/><path d="M60 130 V110 M100 130 V80 M140 130 V40" stroke="#5aa06a" stroke-width="8"/>${[[60,104],[100,74],[140,34]].map(([x,y])=>`<ellipse cx="${x+10}" cy="${y}" rx="12" ry="6" fill="#7ac08a"/>`).join('')}`,
 fair:`<rect width="200" height="150" fill="#cfeac0"/><path d="M40 130 L70 40 L100 130Z" fill="#ff7ab0"/><path d="M100 130 L130 50 L160 130Z" fill="#5aa0e8"/><circle cx="70" cy="40" r="6" fill="#ffe14a"/><circle cx="130" cy="50" r="6" fill="#ffe14a"/>`,
 chair:`<rect width="200" height="150" fill="#f4faf0"/><rect x="70" y="30" width="60" height="60" rx="8" fill="#a8743a"/><rect x="64" y="84" width="72" height="14" fill="#c8945a"/><path d="M70 98 V138 M130 98 V138" stroke="#a8743a" stroke-width="8"/>`,
 hair:`<rect width="200" height="150" fill="#f4faf0"/><path d="M50 140 Q40 40 100 30 Q160 40 150 140 Q130 120 100 120 Q70 120 50 140Z" fill="#f0c860"/><ellipse cx="100" cy="76" rx="32" ry="36" fill="#fde8da"/>`,
 elf:`<rect width="200" height="150" fill="#f4faf0"/><svg x="40" y="0" width="120" height="150" viewBox="80 0 140 175"><use href="#elowenS" width="300" height="470"/></svg>`,
 silver2:`<rect width="200" height="150" fill="#2a2a4a"/>`,
 queen2:`<rect width="200" height="150" fill="#f4faf0"/>`,
 river:`<rect width="200" height="150" fill="#cfeac0"/><path d="M0 70 Q60 50 100 80 T200 70 V110 Q140 120 100 100 T0 110Z" fill="#7ac8e8"/>`,
 ballroom:`<rect width="200" height="150" fill="#1a3a2a"/>`,
 moonlight:`<rect width="200" height="150" fill="#1a3a2a"/><circle cx="100" cy="70" r="40" fill="#fff4c8"/><g fill="#fff">${[[30,30],[170,40],[40,120],[160,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>`,
 claw:`<rect width="200" height="150" fill="#f4faf0"/><path d="M40 130 Q60 60 110 40 Q100 70 120 80 Q90 90 80 130Z" fill="#c0402a"/>${[0,1,2].map(i=>`<path d="M${104+i*14} ${40+i*12} q24 -8 34 -26 q-6 20 -26 32Z" fill="#efe4c8"/>`).join('')}`,
 yawn:`<rect width="200" height="150" fill="#f4faf0"/><circle cx="100" cy="80" r="50" fill="#f4c8a0"/><ellipse cx="100" cy="96" rx="20" ry="26" fill="#7a2a2a"/><path d="M70 64 q10 -8 20 0 M110 64 q10 -8 20 0" stroke="#3a2a1a" stroke-width="4" fill="none"/><path d="M140 40 q20 -10 30 0" stroke="#7a9ab8" stroke-width="3" fill="none"/>`,
 draw:`<rect width="200" height="150" fill="#fffbee"/><rect x="40" y="30" width="120" height="90" rx="6" fill="#fff" stroke="#d8c8a8" stroke-width="3"/><path d="M60 100 Q80 50 100 80 T140 60" stroke="#5aa06a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M150 90 L176 40 L184 44 L158 94Z" fill="#e8b84a"/>`,
 dawn:`<rect width="200" height="150" fill="#ffd8b8"/><circle cx="100" cy="110" r="40" fill="#ffcf4a"/><path d="M0 110 H200 V150 H0Z" fill="#7aa860"/><g stroke="#ffcf4a" stroke-width="4">${[0,1,2,3,4].map(i=>`<path d="M${100+60*Math.cos(Math.PI*(1+i/4))} ${110+60*Math.sin(Math.PI*(1+i/4))} L${100+48*Math.cos(Math.PI*(1+i/4))} ${110+48*Math.sin(Math.PI*(1+i/4))}"/>`).join('')}</g>`,
 paw:`<rect width="200" height="150" fill="#f4faf0"/><g fill="#8a6a4a"><ellipse cx="100" cy="96" rx="26" ry="22"/><circle cx="66" cy="62" r="11"/><circle cx="88" cy="46" r="11"/><circle cx="112" cy="46" r="11"/><circle cx="134" cy="62" r="11"/></g>`,
 dragon:`<rect width="200" height="150" fill="#f4faf0"/><svg x="10" y="0" width="180" height="150" viewBox="0 0 300 220">${drawDino('firedragon')}</svg>`,
 princess:`<rect width="200" height="150" fill="#f4faf0"/><svg x="40" y="0" width="120" height="150" viewBox="80 0 140 175"><use href="#elowenS" width="300" height="470"/></svg>`,
 castle:`<rect width="200" height="150" fill="#e2f2dc"/><rect x="50" y="60" width="100" height="80" fill="#f4f0e8"/><rect x="36" y="40" width="28" height="100" fill="#e8e4dc"/><rect x="136" y="40" width="28" height="100" fill="#e8e4dc"/><path d="M30 40 L50 10 L70 40Z M130 40 L150 10 L170 40Z" fill="#5aa06a"/><path d="M86 140 V110 Q100 96 114 110 V140Z" fill="#7a5a3a"/>`,
 her:`<rect width="200" height="150" fill="#f4f2fe"/><svg x="40" y="0" width="120" height="150" viewBox="80 0 140 175"><use href="#opalS" width="300" height="470"/></svg><path d="M150 30 l20 -10" stroke="#6a5ac8" stroke-width="4"/>`,
 silver:`<rect width="200" height="150" fill="#2a2a4a"/><circle cx="100" cy="75" r="44" fill="#d8dce8" stroke="#a8acb8" stroke-width="5"/><circle cx="100" cy="75" r="30" fill="none" stroke="#f4f6fa" stroke-width="3"/><path d="M76 56 q10 -12 24 -8" stroke="#fff" stroke-width="5" fill="none"/>`,
 under:`<rect width="200" height="150" fill="#f4f2fe"/><rect x="40" y="40" width="120" height="16" fill="#8a5a34"/><path d="M50 56 V110 M150 56 V110" stroke="#8a5a34" stroke-width="8"/><svg x="70" y="74" width="60" height="50" viewBox="0 0 120 100"><use href="#moleS" width="120" height="100"/></svg><path d="M100 64 v-4 m0 0 l-6 6 m6 -6 l6 6" stroke="#6a5ac8" stroke-width="3" fill="none" transform="rotate(180 100 64)"/>`,
 crystal:`<rect width="200" height="150" fill="#1e1848"/>${[[60,130,'#b8a8f0',60],[100,130,'#7ad8e8',90],[140,130,'#f0b8e8',66]].map(([x,y,c,h])=>`<path d="M${x-16} ${y} L${x-12} ${y-h} L${x} ${y-h-18} L${x+12} ${y-h} L${x+16} ${y}Z" fill="${c}" stroke="#fff" stroke-width="2"/>`).join('')}`,
 diamond:`<rect width="200" height="150" fill="#1e1848"/><path d="M60 50 L80 30 H120 L140 50 L100 120Z" fill="#e8f8ff" stroke="#7ad8e8" stroke-width="3"/><path d="M60 50 H140 M80 30 L90 50 L100 120 L110 50 L120 30" stroke="#a8e8f4" stroke-width="2" fill="none"/>`,
 glitter:`<rect width="200" height="150" fill="#1e1848"/>${[[40,40],[90,30],[150,50],[60,100],[120,90],[170,110],[100,60],[30,130]].map(([x,y],i)=>`<path transform="translate(${x} ${y}) scale(${1+i%3*.4})" d="M0 -8 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2Z" fill="${['#ffcf4a','#f0b8e8','#7ad8e8'][i%3]}"/>`).join('')}`,
 gem:`<rect width="200" height="150" fill="#f4f2fe"/><path d="M100 20 L150 60 L100 130 L50 60Z" fill="#ff7ab0" stroke="#fff" stroke-width="3"/><path d="M50 60 H150 M100 20 L80 60 L100 130 L120 60Z" stroke="#ffc0d8" stroke-width="2" fill="none"/>`,
 ring:`<rect width="200" height="150" fill="#f4f2fe"/><circle cx="100" cy="90" r="36" fill="none" stroke="#ffcf4a" stroke-width="10"/><path d="M100 54 L84 40 L100 22 L116 40Z" fill="#7ad8e8" stroke="#fff" stroke-width="2"/>`,
 horn:`<rect width="200" height="150" fill="#cfe8fa"/><path d="M40 110 Q60 40 150 30 Q140 50 150 60 Q90 70 70 118Z" fill="#e8b84a" stroke="#b0801a" stroke-width="3"/><path d="M60 100 l12 6 M80 76 l12 8 M104 58 l10 10" stroke="#b0801a" stroke-width="3"/>`,
 fork:`<rect width="200" height="150" fill="#f2f8fd"/><path d="M100 140 V70" stroke="#a8a8b8" stroke-width="10" stroke-linecap="round"/><path d="M76 20 V60 Q76 76 100 76 Q124 76 124 60 V20 M92 20 V60 M108 20 V60" stroke="#a8a8b8" stroke-width="7" fill="none" stroke-linecap="round"/>`,
 storm:`<rect width="200" height="150" fill="#5a6a8a"/><ellipse cx="80" cy="50" rx="50" ry="26" fill="#8a9ab8"/><ellipse cx="124" cy="44" rx="44" ry="28" fill="#9aaac8"/><path d="M110 70 L90 104 L106 104 L92 140 L130 92 L112 92 L124 70Z" fill="#ffe14a"/><g stroke="#cfe8fa" stroke-width="3" stroke-linecap="round"><path d="M50 90 l-6 14 M66 96 l-6 14 M150 90 l-6 14"/></g>`,
 pegasus:`<rect width="200" height="150" fill="#cfe8fa"/><g transform="translate(100 90) scale(.9)"><g data-swap="pegasus">${PEGSVG()}</g></g>`,
 corn:`<rect width="200" height="150" fill="#f2f8fd"/><ellipse cx="100" cy="70" rx="24" ry="52" fill="#ffd34a"/><g fill="#e8b84a">${[0,1,2,3,4].map(r=>[0,1,2].map(c=>`<circle cx="${88+c*12}" cy="${34+r*16}" r="5"/>`).join('')).join('')}</g><path d="M76 120 Q60 70 90 30 Q80 80 100 124Z M124 120 Q140 70 110 30 Q120 80 100 124Z" fill="#6fbf5a"/>`,
 olive:`<rect width="200" height="150" fill="#f2f8fd"/><path d="M30 120 Q100 60 170 30" stroke="#7a5a3a" stroke-width="5" fill="none"/>${[[60,92,-30],[90,74,-20],[120,58,-30],[150,42,-20]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y-10}" rx="16" ry="6" fill="#7aa050" transform="rotate(${r} ${x} ${y-10})"/><ellipse cx="${x+6}" cy="${y+8}" rx="8" ry="10" fill="#4a5a2a"/>`).join('')}`,
 athena:`<rect width="200" height="150" fill="#cfe8fa"/><svg x="40" y="0" width="120" height="150" viewBox="80 0 140 175"><use href="#athenaS" width="300" height="470"/></svg>`,
 turn:`<rect width="200" height="150" fill="#e8dcf6"/><path d="M100 30 A44 44 0 1 1 56 76" stroke="#7a4ab8" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M42 64 L56 84 L70 64Z" fill="#7a4ab8"/>`,
 fur:`<rect width="200" height="150" fill="#e8dcf6"/><svg x="40" y="10" width="120" height="140" viewBox="0 0 120 140"><use href="#catS" width="120" height="140"/></svg>`,
 midnight:`<rect width="200" height="150" fill="#1d1430"/><circle cx="100" cy="72" r="50" fill="#f4eefc" stroke="#ffcf4a" stroke-width="5"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<circle cx="${100+42*Math.sin(i*Math.PI/6)}" cy="${72-42*Math.cos(i*Math.PI/6)}" r="3" fill="#5a2a8a"/>`).join('')}<path d="M100 72 V34 M100 72 V40" stroke="#2a1240" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="72" r="5" fill="#2a1240"/>`,
 mouse:`<rect width="200" height="150" fill="#e8dcf6"/><ellipse cx="100" cy="100" rx="44" ry="30" fill="#9a9aa8"/><circle cx="140" cy="84" r="22" fill="#9a9aa8"/><circle cx="132" cy="62" r="12" fill="#c8c8d0"/><circle cx="154" cy="62" r="12" fill="#c8c8d0"/><circle cx="148" cy="82" r="3" fill="#222"/><circle cx="162" cy="90" r="4" fill="#f48fb1"/><path d="M58 104 Q20 110 26 80" stroke="#c8a0a8" stroke-width="4" fill="none"/>`,
 out:`<rect width="200" height="150" fill="#2a1a5a"/><rect x="40" y="20" width="70" height="120" fill="#5a3a6a"/><rect x="46" y="26" width="58" height="114" fill="#ffd34a"/><path d="M104 26 L150 40 V140 L104 140Z" fill="#7a4ab8"/><path d="M130 90 h50 M168 78 l14 12 l-14 12" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>`,
 vampire:`<rect width="200" height="150" fill="#d8c8f0"/><svg x="60" y="4" width="80" height="160" viewBox="0 0 200 400"><use href="#vampS" width="200" height="400"/></svg>`,
 spider:`<rect width="200" height="150" fill="#d8c8f0"/><path d="M100 0 V50" stroke="#fff" stroke-width="2"/><g stroke="#2a1a3a" stroke-width="5" stroke-linecap="round" fill="none">${[-1,1].map(d=>`<path d="M100 80 q${d*30} -30 ${d*56} -20 M100 84 q${d*36} -10 ${d*62} 2 M100 90 q${d*36} 8 ${d*60} 26 M100 94 q${d*28} 24 ${d*44} 48"/>`).join('')}</g><ellipse cx="100" cy="86" rx="22" ry="26" fill="#2a1a3a"/><circle cx="100" cy="60" r="14" fill="#2a1a3a"/><circle cx="94" cy="58" r="4" fill="#fff"/><circle cx="106" cy="58" r="4" fill="#fff"/><circle cx="94" cy="59" r="2" fill="#2a1a3a"/><circle cx="106" cy="59" r="2" fill="#2a1a3a"/>`,
 owl:`<rect width="200" height="150" fill="#2a1a5a"/><circle cx="160" cy="34" r="20" fill="#fff4c8"/><path d="M20 130 H180" stroke="#5a3a2a" stroke-width="8"/><svg x="60" y="20" width="80" height="110" viewBox="-30 -40 60 80"><g transform="translate(0 0)"><ellipse cx="0" cy="0" rx="22" ry="28" fill="#7a5a3a"/><path d="M-18 -20 L-14 -34 L-6 -24Z M18 -20 L14 -34 L6 -24Z" fill="#7a5a3a"/><circle cx="-9" cy="-8" r="9" fill="#ffe97a"/><circle cx="9" cy="-8" r="9" fill="#ffe97a"/><circle cx="-9" cy="-8" r="4" fill="#1d1030"/><circle cx="9" cy="-8" r="4" fill="#1d1030"/><path d="M-4 2 L0 8 L4 2Z" fill="#ffab4a"/><ellipse cx="0" cy="14" rx="12" ry="10" fill="#a8885a"/></g></svg>`,
 howl:`<rect width="200" height="150" fill="#2a1a5a"/><circle cx="150" cy="40" r="26" fill="#fff4c8"/><path d="M0 130 Q100 110 200 130 V150 H0Z" fill="#3a2a4a"/><path d="M60 130 L70 80 L62 56 L74 66 L84 50 L88 70 Q110 80 112 130Z" fill="#6a6a7a"/><path d="M86 56 l6 -20" stroke="#6a6a7a" stroke-width="8" stroke-linecap="round"/><g stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"><path d="M100 40 q8 -6 16 0 M104 30 q10 -8 22 0"/></g>`,

 moon:`<rect width="200" height="150" fill="#2a1a5a"/><g fill="#fff" opacity=".8"><circle cx="30" cy="30" r="2"/><circle cx="170" cy="120" r="2"/><circle cx="40" cy="120" r="1.6"/></g><circle cx="100" cy="75" r="46" fill="#fff4c8"/><circle cx="84" cy="62" r="9" fill="#f0e4a8"/><circle cx="116" cy="92" r="7" fill="#f0e4a8"/>`,
 broom:`<rect width="200" height="150" fill="#d8c8f0"/><path d="M30 120 L130 50" stroke="#8a5a34" stroke-width="8" stroke-linecap="round"/><path d="M124 46 L176 14 L188 60 L138 66Z" fill="#e8b84a"/><path d="M132 52 L180 30 M136 58 L186 48" stroke="#c8942a" stroke-width="2"/><path d="M122 44 L138 64" stroke="#a14a00" stroke-width="6"/>`,
 pumpkin:`<rect width="200" height="150" fill="#3a2a6a"/><path d="M100 50 Q100 34 110 28" stroke="#3f8a46" stroke-width="7" fill="none"/><ellipse cx="72" cy="95" rx="36" ry="40" fill="#ff8a1c"/><ellipse cx="128" cy="95" rx="36" ry="40" fill="#ff8a1c"/><ellipse cx="100" cy="95" rx="36" ry="44" fill="#ffa03a"/><path d="M80 84 l10 -10 l10 10Z M106 84 l10 -10 l10 10Z" fill="#ffe97a"/><path d="M78 104 Q100 124 122 104 L114 110 L106 104 L100 112 L94 104 L86 110Z" fill="#ffe97a"/>`,
 witch:`<rect width="200" height="150" fill="#d8c8f0"/><ellipse cx="100" cy="96" rx="70" ry="12" fill="#3a1a5a"/><path d="M60 94 Q78 54 100 14 Q108 0 136 6 Q118 14 116 30 Q130 64 140 94Z" fill="#5a2a8a"/><path d="M62 86 Q100 100 138 86 L140 96 Q100 110 60 96Z" fill="#ff9f2e"/>`,
 spooky:`<rect width="200" height="150" fill="#2a1a5a"/><path d="M60 130 Q60 40 100 36 Q140 40 140 130 L128 118 L116 130 L104 118 L92 130 L80 118 L68 130Z" fill="#f4f0ff"/><circle cx="88" cy="74" r="7" fill="#2a1a5a"/><circle cx="112" cy="74" r="7" fill="#2a1a5a"/><ellipse cx="100" cy="96" rx="7" ry="9" fill="#2a1a5a"/>`,
 boot:`<rect width="200" height="150" fill="#d8c8f0"/><path d="M80 30 H120 V100 Q150 100 170 112 Q176 128 160 130 H80Z" fill="#3a1a5a"/><rect x="78" y="40" width="44" height="10" fill="#ff9f2e"/>`,
 spoon:`<rect width="200" height="150" fill="#f4eefc"/><ellipse cx="70" cy="70" rx="30" ry="22" fill="#c8c8d8" transform="rotate(-30 70 70)"/><path d="M92 82 L170 126" stroke="#c8c8d8" stroke-width="10" stroke-linecap="round"/>`,
 bat:`<rect width="200" height="150" fill="#d8c8f0"/><svg x="20" y="20" width="160" height="110" viewBox="0 0 120 80"><use href="#batS" width="120" height="80"/></svg>`,
 cat:`<rect width="200" height="150" fill="#d8c8f0"/><svg x="50" y="10" width="100" height="130" viewBox="0 0 120 140"><use href="#catS" width="120" height="140"/></svg>`,
 ship:`<rect width="200" height="150" fill="#9fdcf5"/><rect y="100" width="200" height="50" fill="#3d86c6"/><path d="M30 100 Q100 135 170 100 Q160 92 100 94 Q40 92 30 100Z" fill="#8a4c1f"/><path d="M100 94 V24" stroke="#5a2e14" stroke-width="5"/><path d="M104 28 Q150 60 104 90Z" fill="#fff6e0"/>`,
 sand:`<rect width="200" height="150" fill="#9fdcf5"/><circle cx="160" cy="34" r="18" fill="#fff0b0"/><path d="M0 100 Q60 60 120 96 T200 90 V150 H0Z" fill="#f4c27a"/><path d="M0 124 Q80 100 200 126 V150 H0Z" fill="#e8a75a"/><g fill="#d38f45"><circle cx="40" cy="128" r="2"/><circle cx="90" cy="118" r="2"/><circle cx="150" cy="132" r="2"/></g>`,
 lamp:`<rect width="200" height="150" fill="#3a2a4a"/><circle cx="150" cy="70" r="60" fill="#ffd76a" opacity=".3"/><path d="M40 100 Q95 132 150 100 L158 90 Q95 96 50 92Z" fill="#c4783a"/><path d="M50 92 Q100 68 158 90" fill="#e3a95a"/><path d="M156 92 L180 82 L172 98Z" fill="#a8622c"/><path d="M178 80 Q171 62 178 48 Q187 64 178 80Z" fill="#ffcf4a"/><path d="M178 78 Q175 68 178 58 Q182 68 178 78Z" fill="#fff3a0"/>`,
 chest:`<rect width="200" height="150" fill="#c9955a"/><rect y="112" width="200" height="38" fill="#8a5a34"/><g transform="translate(40 50)"><rect width="120" height="74" rx="8" fill="#a8622c"/><rect x="84" width="36" height="74" rx="8" fill="#8a4c1f"/><path d="M-4 2 Q60 -30 124 2 V12 H-4Z" fill="#c4783a"/><rect x="48" y="24" width="22" height="24" rx="4" fill="#ffcf4a"/><path d="M0 56 H120" stroke="#ffcf4a" stroke-width="5"/></g>`,
 pyramid:`<rect width="200" height="150" fill="#9fdcf5"/><circle cx="40" cy="34" r="16" fill="#fff0b0"/><path d="M30 120 L110 24 L150 120Z" fill="#f7c66d"/><path d="M110 24 L150 120 L190 120Z" fill="#c47a3c"/><rect y="118" width="200" height="32" fill="#f4c27a"/>`,
 egypt:`<rect width="200" height="150" fill="#f6b36b"/><rect width="200" height="80" fill="#9c4f9e"/><rect y="60" width="200" height="30" fill="#f07f7a" opacity=".7"/><circle cx="50" cy="86" r="20" fill="#fff0b0"/><path d="M70 120 L120 50 L150 120Z" fill="#f7c66d"/><path d="M120 50 L150 120 L180 120Z" fill="#c47a3c"/><path d="M20 120 L50 84 L70 120Z" fill="#f4bb62"/><path d="M50 84 L70 120 L86 120Z" fill="#b86e35"/><rect y="118" width="200" height="32" fill="#eba862"/>`
};
pics.fish=`<rect width="200" height="150" fill="#5fa8d9"/><g transform="translate(100 75) scale(2.2)"><path d="M-22 0 Q-4 -18 16 0 Q-4 18 -22 0Z" fill="#ffb74d"/><path d="M14 0 L28 -12 L28 12Z" fill="#ff8a65"/><circle cx="-12" cy="-3" r="2.6" fill="#1c1830"/></g><g fill="#cfeeff"><circle cx="40" cy="40" r="5"/><circle cx="52" cy="26" r="3"/></g>`;
pics.splash=`<rect width="200" height="150" fill="#9fdcf5"/><rect y="95" width="200" height="55" fill="#3d86c6"/><g fill="#cfeeff"><path d="M100 95 Q90 50 70 40 Q96 60 100 95Z"/><path d="M100 95 Q110 46 132 38 Q106 60 100 95Z"/><path d="M100 95 Q96 50 100 22 Q106 60 100 95Z"/><circle cx="60" cy="60" r="6"/><circle cx="142" cy="56" r="6"/><circle cx="80" cy="28" r="4"/><circle cx="124" cy="22" r="4"/></g><ellipse cx="100" cy="98" rx="50" ry="8" fill="#cfeeff"/>`;
pics.temple=`<rect width="200" height="150" fill="#9fdcf5"/><rect y="120" width="200" height="30" fill="#f4c27a"/><path d="M30 120 L40 30 H90 L95 120Z" fill="#e8c48a"/><path d="M170 120 L160 30 H110 L105 120Z" fill="#d9b070"/><rect x="92" y="60" width="16" height="60" fill="#3a2212"/><rect x="36" y="28" width="128" height="9" fill="#ffcf4a"/>`;
pics.night=`<rect width="200" height="150" fill="#1b1240"/><circle cx="140" cy="50" r="24" fill="#fff6d6"/><circle cx="152" cy="42" r="22" fill="#1b1240"/><g fill="#fff6d6"><circle cx="40" cy="30" r="3"/><circle cx="80" cy="60" r="2"/><circle cx="60" cy="100" r="3"/><circle cx="170" cy="110" r="2"/><circle cx="110" cy="20" r="2"/></g><path d="M0 130 L40 100 L80 130 L130 96 L200 130 V150 H0Z" fill="#2a1b5e"/>`;
pics.gold=`<rect width="200" height="150" fill="#7a4f2a"/><circle cx="100" cy="90" r="80" fill="#ffd76a" opacity=".35"/><ellipse cx="100" cy="118" rx="70" ry="22" fill="#ffcf4a"/><g fill="#e8a52a"><ellipse cx="70" cy="110" rx="12" ry="5"/><ellipse cx="110" cy="104" rx="12" ry="5"/><ellipse cx="130" cy="116" rx="12" ry="5"/><ellipse cx="90" cy="122" rx="12" ry="5"/></g><path d="M100 40 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4Z" fill="#fff3a0"/>`;
pics.camel=`<rect width="200" height="150" fill="#9fdcf5"/><rect y="118" width="200" height="32" fill="#f4c27a"/><g transform="translate(90 112) scale(.75)"><g data-swap="camel">${CAMEL}</g></g>`;
pics.cleopatra=`<rect width="200" height="150" fill="#f6dca8"/><svg x="30" y="4" width="140" height="146" viewBox="60 24 180 188"><use href="#cleoS"/></svg>`;
// Livia's challenge words (Jan 2027): two longer words added to each spelling game in her worlds,
// one from a sound she already knows well (or a word with blends), one with her next new sound (NSW order, SND_NEXT).
// Each entry is the word followed by its picture (emoji). Keys are the spellings used in st.snd.
const SPX={
 blend:['frog🐸','crab🦀','drum🥁','flag🚩','plant🪴','shell🐚','chick🐥','brush🪥','skunk🦨','clock🕰️','truck🚚','tent⛺','gift🎁','rocket🚀','rabbit🐇','dragon🐉'],
 igh:['light💡','flight✈️','fright😱'],ie:['pie🥧','tie👔'],i_e:['kite🪁','bike🚲','slide🛝'],
 ay:['crayon🖍️','spray💦'],ai:['train🚂','snail🐌','paint🎨'],a_e:['snake🐍','cake🎂','grapes🍇','plate🍽️','skate⛸️'],
 ee:['sheep🐑','tree🌳','teeth🦷','green🟩','sweet🍬'],ea:['peach🍑','leaf🍃','seal🦭'],
 oa:['boat⛵','goat🐐','coat🧥','toast🍞','soap🧼'],o_e:['bone🦴','globe🌍','stone🪨'],
 oo:['spoon🥄','tooth🦷','broom🧹','moon🌙'],ew:['stew🍲','screw🔩'],
 ar:['shark🦈','scarf🧣','star⭐','cart🛒','farm🚜'],
 or:['fork🍴','corn🌽','storm⛈️','torch🔦'],aw:['prawn🦐','straw🥤'],
 er:['ladder🪜','letter✉️'],ir:['bird🐦','shirt👕','first🥇','girl👧'],ur:['turtle🐢','purse👛','church⛪'],
 ow:['cow🐄','crown👑','clown🤡','owl🦉'],ou:['house🏠','mouse🐭','cloud☁️','mouth👄'],
 oy:['boy👦','toy🧸'],oi:['coin🪙','point👉'],air:['chair🪑','fairy🧚'],ear:['ear👂','beard🧔']
};
function spxPick(skip){
 const snd=ST().snd||{},n=v=>v?v[0]+v[1]:0,known=k=>n(snd[k])>=3&&snd[k][0]/n(snd[k])>=.7;
 const recent=save.spx=Array.isArray(save.spx)?save.spx:[],used=new Set(skip);
 const pick=keys=>{const all=[];keys.forEach(k=>(SPX[k]||[]).forEach(e=>{const m=e.match(/^([a-z]+)(.+)$/);if(m&&!used.has(m[1]))all.push({w:m[1],pic:m[2],k})}));
  const fresh=all.filter(x=>!recent.includes(x.w)),pool=fresh.length?fresh:all;if(!pool.length)return null;const x=pool[Math.floor(Math.random()*pool.length)];used.add(x.w);return x};
 const kk=SND_NEXT.flatMap(g=>g[1]).filter(k=>SPX[k]&&known(k));
 const a=pick(kk.length&&Math.random()<.6?kk:['blend'])||pick(['blend']);
 const ng=SND_NEXT.find(g=>!g[1].some(x=>n(snd[x])));
 let b=ng?(pick([ng[1][0]])||pick(ng[1])):null;if(b)b.stretch=true;else b=pick(SND_NEXT.flatMap(g=>g[1]))||pick(['blend']);
 const out=[a,b].filter(Boolean);out.forEach(x=>{recent.push(x.w)});save.spx=recent.slice(-14);keep();return out;
}
// Tricky extra tiles for Livia: letters that are easy to mix up with the word's own letters (vowel swaps, b/d, m/n, c/k/s, a silent e).
const SPCONF={a:'eu',e:'ia',i:'ey',o:'ua',u:'oa',b:'dp',d:'bt',p:'bq',m:'n',n:'m',c:'ks',k:'c',s:'cz',z:'s',g:'j',j:'g',w:'r',y:'i',f:'v',v:'f',t:'d',l:'r',r:'w',h:'n',x:'k',q:'k'};
function spTrick(W,cnt){const w=W.toLowerCase();let c=[];[...w].forEach(ch=>c.push(...(SPCONF[ch]||'')));if(!w.endsWith('e'))c.push('e');c=[...new Set(c)].sort(()=>Math.random()-.5);
 const rest='abdfhklmnoru'.split('').filter(x=>!w.includes(x)&&!c.includes(x)).sort(()=>Math.random()-.5);return [...c,...rest].slice(0,cnt)}
function spellGame(pg){
 const LL=LVL(),list=(typeof LL.spell==='function'?LL.spell():LL.spell).map((w,i,a)=>({w,star:i===a.length-1}));
 let k=0,tf=0;const ES=E('spell'),LIV=!RON()&&!LL.review&&ES<=0;
 if(LIV){try{list.splice(list.length-1,0,...spxPick(list.map(o=>String(o.w).toLowerCase())).slice(cur==='p'?-1:0).map(o=>({w:o.w,pic:o.pic,cw:true,stretch:!!o.stretch,k:o.k})))}catch(e){}}
 const one=()=>{
  const W=list[k].w,L=[...W],it=list[k];
  const pool=LIV?spTrick(W,Math.max(2,Math.min(ES<=-2?5:ES<0?4:3,10-L.length))):'abdfhklmnoru'.split('').filter(c=>!W.toLowerCase().includes(c)).sort(()=>Math.random()-.5).slice(0,ES>=2?0:ES>=1?1:ES<=-2?4:ES<0?3:2);
  const tiles=[...L,...pool].sort(()=>Math.random()-.5);
  let tries=0;
  pg.innerHTML=`<div class="sp"><div class="spl"><div class="pic"><svg viewBox="0 0 200 150">${it.pic?`<text x="100" y="80" font-size="92" text-anchor="middle" dominant-baseline="central">${it.pic}</text>`:(pics[W.toLowerCase()]||'')}</svg></div><button class="hear ic" id="sayw" type="button" aria-label="Hear the word">🔊</button><p class="prompt">${list[k].star?'<span class="starw">Star word!</span>':it.cw?'<span class="starw">Challenge word!</span>':`Word ${k+1} of ${list.length}`}</p></div>
   <div><div class="slots">${L.map((_,i)=>`<button class="sl" type="button" data-i="${i}" aria-label="Letter ${i+1}"></button>`).join('')}</div>
   <div class="tiles">${tiles.map((c,i)=>`<button class="stone tile" type="button" data-t="${i}">${esc(c)}</button>`).join('')}</div></div></div>`;
  $('tip').textContent=list[k].star?LL.starTip:it.stretch?`Stretch word! It has a new sound: ${it.k.replace('_',' … ')}. Have a go!`:it.cw?'A challenge word! Listen carefully.':k===0?"Listen to the word, then tap the letters to spell it.":"Lovely! Here's the next word.";
  const slots=[...pg.querySelectorAll('.sl')],tl=[...pg.querySelectorAll('.tile')],fill=Array(L.length).fill(null);
  const hear=()=>say(W,.75,true),hearQ=()=>say(W,.75,true,true);$('sayw').onclick=hear;later(hearQ,700);
  if(ES>=2)later(()=>{const t=tl.find(x=>x.textContent===L[0]);if(t&&fill[0]===null)t.click()},300);
  tl.forEach(t=>t.onclick=()=>{
   const i=fill.indexOf(null);if(i<0)return;
   fill[i]=+t.dataset.t;slots[i].textContent=t.textContent;slots[i].classList.add('f');t.classList.add('used');chime([880],.1);
   pg.querySelectorAll('.hint').forEach(x=>x.classList.remove('hint'));
   if(!fill.includes(null))check();
  });
  slots.forEach((s,i)=>s.onclick=()=>{
   if(fill[i]===null||s.classList.contains('ok'))return;
   tl[fill[i]].classList.remove('used');fill[i]=null;s.textContent='';s.classList.remove('f');
  });
  function check(){
   let all=true;
   slots.forEach((s,i)=>{if(s.textContent.toLowerCase()===L[i].toLowerCase())s.classList.add('ok');else all=false});
   if(all){
    const r=pg.querySelector('.slots').getBoundingClientRect();sparkle(r.left+r.width/2,r.top+r.height/2,18);chime([784,988,1175,1568]);
    later(()=>say(W,.8),300);noteWord(W,tries>0);noteStat('lit','spell',tries===0);
    $('tip').textContent=list[k].star?LL.starDone:it.cw?`Wow, you spelled ${W}! That was a tricky one!`:`Yes! ${W}. Well done!`;
    k++;
    if(k<list.length)later(one,1700);
    else later(()=>{adapt('spell',tf);coinRain(14);if(!done.has(at)){done.add(at);addCoins(LVL().coin||3)}$('next').hidden=false;$('tip').textContent=LIV&&list.length===5?String(LL.spellNext).replace('all three words','all five words'):LL.spellNext},1500);
    return;
   }
   tries++;if(!it.stretch)tf++;chime([330,262],.1);
   later(()=>{
    slots.forEach((s,i)=>{if(!s.classList.contains('ok')&&fill[i]!==null){s.classList.add('bad');tl[fill[i]].classList.remove('used');fill[i]=null;later(()=>{s.textContent='';s.classList.remove('f','bad')},400)}});
    $('tip').textContent='Some letters are right! Listen again and fix the rest.';later(hearQ,300);
    if(tries>=(it.stretch||ES>=1?1:ES<0?3:2)){const i=fill.indexOf(null);const want=L[i];const t=tl.find(x=>!x.classList.contains('used')&&x.textContent===want);if(t)t.classList.add('hint')}
   },500);
  }
 };
 one();
}
function dots(){$('dots').innerHTML=pages.map((_,i)=>`<span class="dot${i===at?' now':done.has(i)?' done':''}"></span>`).join('')}
function show(){
 PID++;try{speechSynthesis.cancel()}catch(e){}
 const p=pages[at],pg=$('page');
 pg.__kind=null;gLock=0;pg.classList.remove('glock');
 pg.classList.remove('in');void pg.offsetWidth;pg.classList.add('in');
 if(at>=pages.length){
  if(cur==='p'){pracEnd(pg);return}
  pg.innerHTML=`<div class="art"><svg viewBox="0 0 600 420">${art[LVL().endArt]().replace(/#livS2?"/g,'#'+livSym()+'"')}</svg></div><div class="end"><svg class="star" viewBox="0 0 100 100"><path d="M50 6 L62 36 L94 38 L69 58 L77 90 L50 72 L23 90 L31 58 L6 38 L38 36Z" fill="#ffcf4a" stroke="#e89a1c" stroke-width="4" stroke-linejoin="round"/><circle cx="40" cy="50" r="4" fill="#7a3f1d"/><circle cx="60" cy="50" r="4" fill="#7a3f1d"/><path d="M40 62 Q50 70 60 62" stroke="#7a3f1d" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg><h3>${LVL().gold?'Golden level '+(cur+1-(WORLDS[world].main||0))+' complete!':'Level '+(cur+1)+' complete!'}</h3><p>${LVL().end}</p>${wlv()>cur?'':`<div class="reward">${LVL().rewardArt()}<span>${LVL().rewardText}</span></div>`}<button class="big ic" id="again" type="button" aria-label="See my map">🗺️</button></div>`;try{swapArt(pg.querySelector('.art svg'))}catch(e){}try{bgFix(pg.querySelector('.art svg'),LVL().endArt)}catch(e){}try{decoClean(pg.querySelector('.art svg'))}catch(e){}try{livWrap(pg.querySelector('.art svg'))}catch(e){}try{groundShade(pg.querySelector('.art svg'))}catch(e){}
  $('tip').textContent=`Clever ${KID()}! I am so proud of you.`;$('next').hidden=true;$('prev').disabled=false;
  $('again').onclick=openMap;coinRain(24);chime([784,988,1175,1568,1976]);
  if(wlv()<=cur&&!DEV()){save[wkey()]=cur+1;if(String(LVL().reward).startsWith('dino-')){save.dStart=save.dStart||{};save.dStart[LVL().reward.slice(5)]=save.earned||0}save.items=[...(save.items||[]),LVL().reward,...(LVL().also||[])];addCoins(10,700);fresh=true}
  dots();return;
 }
 $('prev').disabled=at===0;if(world==='goldsilver')setGuide();
 if(p.game){$('next').hidden=!DEV();guardGame(pg,p.game);({count:countGame,spell:spellGame,add:addGame,read:readGame,phon:phonGame,name:nameGame,build:buildGame,pop:popGame,trace:traceGame,heart:heartGame,recall:recallGame,hop:hopGame,potion:potionGame,memory:pg=>memGame(pg,'sum'),dmatch:pg=>memGame(pg,'dino'),battle:battleGame,pickteam:pickTeamGame,homo:homoGame,clock:clockGame,money:coinGame,bond:bondGame,snd:sndGame,hball:hballGame,lantern:lanternGame})[p.game](pg);dots();return}
 $('next').hidden=false;
 const txt=`<p class="text${p.t.length>110?' long':''}">${words(p.t)}</p>`;
 pg.innerHTML=`<div class="art"><svg viewBox="0 0 600 420">${art[p.a]().replace(/#livS2?"/g,'#'+livSym()+'"')}</svg></div><div>${p.fact?`<div class="fact"><b>${GN()}'s fact</b>${txt}<button class="hear ic" id="hear" type="button" aria-label="Hear the fact">🔊</button></div>`:txt}</div>`;try{swapArt(pg.querySelector('.art svg'))}catch(e){}try{bgFix(pg.querySelector('.art svg'),p.a)}catch(e){}try{decoClean(pg.querySelector('.art svg'))}catch(e){}try{livWrap(pg.querySelector('.art svg'))}catch(e){}try{groundShade(pg.querySelector('.art svg'))}catch(e){}
 $('tip').textContent=p.fact?"This one is a bit harder. Tap 'Hear the fact' and I will read it to you.":LVL().phon&&new RegExp(LVL().phon.pat,'i').test(p.t)?`Can you spot the ${LVL().phon.pat} words? The ${LVL().phon.pat} is coloured in. Tap gold words if they are tricky.`:"Gold words are tricky. Tap them to hear them.";
 if(p.fact)$('hear').onclick=()=>say(p.t,.85);
 dots();
}
$('page').addEventListener('click',e=>{
 const w=e.target.closest('.w');if(!w)return;
 document.querySelectorAll('.w.on').forEach(x=>x.classList.remove('on'));
 w.classList.add('on');say(w.dataset.w,.85);
 setTimeout(()=>w.classList.remove('on'),1400);
});
$('next').onclick=e=>{
 const r=e.currentTarget.getBoundingClientRect();sparkle(r.left+r.width/2,r.top,10);
 if(!done.has(at)){done.add(at);addCoins(2)}else chime([988,1319]);
 at++;show();
};
$('prev').onclick=()=>{if(at>0){at--;show()}};
function openStory(i=0){cur=i;const L=LVL();pages=vary(L.pages);document.querySelector('#story .bar h2').textContent=L.title;at=0;done=new Set();['welcome','map','corner'].forEach(i=>$(i).hidden=true);$('story').hidden=false;show()}


Object.assign(art,{
 pa1:()=>`${bgImg('sissi_ballroom')}<use href="#sissiS" x="300" y="70" width="200" height="313"/><use href="#livS2" x="120" y="180" width="110" height="206"/><use href="#dogS" x="40" y="300" width="80" height="80"/>
  <text x="60" y="110" font-family="Nunito,sans-serif" font-weight="900" font-size="36" fill="#b0306a">Achoo!</text>`,
 pa2:()=>`${bgImg('sissi_bedroom')}<g transform="translate(260 140) scale(1.1)"><path d="M10 0 L-30 190 M110 0 L150 190 M60 -10 L60 200" stroke="#8a5a34" stroke-width="8" stroke-linecap="round"/><rect x="-10" y="20" width="140" height="110" rx="4" fill="#fffaf0" stroke="#c9a46a" stroke-width="6"/><rect x="-14" y="128" width="148" height="10" rx="3" fill="#8a5a34"/></g>${POTS(150,330)}<use href="#livS2" x="400" y="170" width="110" height="206"/><use href="#dogS" x="250" y="300" width="80" height="80"/>`,
 pa3:()=>`${bgImg('sissi_bedroom')}<g transform="translate(220 140) scale(1.1)"><path d="M10 0 L-30 190 M110 0 L150 190 M60 -10 L60 200" stroke="#8a5a34" stroke-width="8" stroke-linecap="round"/><rect x="-10" y="20" width="140" height="110" rx="4" fill="#fffaf0" stroke="#c9a46a" stroke-width="6"/><path d="M20 50 q30 -30 60 0" stroke="#e0405a" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="-14" y="128" width="148" height="10" rx="3" fill="#8a5a34"/></g>${POTS(100,350)}<g fill="#4a7ad8" opacity=".85"><g transform="translate(150 380) rotate(-20)"><ellipse cx="0" cy="6" rx="7" ry="6"/><circle cx="-7" cy="-4" r="3"/><circle cx="0" cy="-7" r="3"/><circle cx="7" cy="-4" r="3"/></g><g transform="translate(190 360) rotate(10)"><ellipse cx="0" cy="6" rx="7" ry="6"/><circle cx="-7" cy="-4" r="3"/><circle cx="0" cy="-7" r="3"/><circle cx="7" cy="-4" r="3"/></g><g transform="translate(235 385) rotate(-15)"><ellipse cx="0" cy="6" rx="7" ry="6"/><circle cx="-7" cy="-4" r="3"/><circle cx="0" cy="-7" r="3"/><circle cx="7" cy="-4" r="3"/></g><g transform="translate(280 362) rotate(15)"><ellipse cx="0" cy="6" rx="7" ry="6"/><circle cx="-7" cy="-4" r="3"/><circle cx="0" cy="-7" r="3"/><circle cx="7" cy="-4" r="3"/></g><g transform="translate(325 388) rotate(-10)"><ellipse cx="0" cy="6" rx="7" ry="6"/><circle cx="-7" cy="-4" r="3"/><circle cx="0" cy="-7" r="3"/><circle cx="7" cy="-4" r="3"/></g><g transform="translate(370 366) rotate(20)"><ellipse cx="0" cy="6" rx="7" ry="6"/><circle cx="-7" cy="-4" r="3"/><circle cx="0" cy="-7" r="3"/><circle cx="7" cy="-4" r="3"/></g></g><use href="#dogS" x="370" y="300" width="80" height="80"/><use href="#livS2" x="470" y="170" width="104" height="196"/><text x="360" y="270" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#1f5ab0">Oops!</text>`,
 pa4:()=>`${bgImg('sissi_ballroom')}${PROP('prop_chair',380,240,90)}<use href="#sissiS" x="350" y="80" width="170" height="266"/><g transform="translate(170 150) scale(1.15)"><path d="M10 0 L-30 190 M110 0 L150 190 M60 -10 L60 200" stroke="#8a5a34" stroke-width="8" stroke-linecap="round"/><rect x="-10" y="20" width="140" height="110" rx="4" fill="#fffaf0" stroke="#c9a46a" stroke-width="6"/><rect x="10" y="30" width="100" height="92" fill="#cfe8f7"/><circle cx="60" cy="62" r="16" fill="#f6d2b8"/><path d="M40 60 Q42 36 60 36 Q78 36 80 60 L84 110 Q60 100 36 110Z" fill="#6b3a2a"/><circle cx="60" cy="62" r="15" fill="#f6d2b8"/><path d="M36 122 Q40 86 60 84 Q80 86 84 122Z" fill="#fbf6ea"/><g fill="#fff6c8"><circle cx="48" cy="44" r="3"/><circle cx="60" cy="40" r="3"/><circle cx="72" cy="44" r="3"/></g><circle cx="54" cy="62" r="2" fill="#3a2a1a"/><circle cx="66" cy="62" r="2" fill="#3a2a1a"/><path d="M55 69 q5 4 10 0" stroke="#c0505a" stroke-width="2" fill="none"/><rect x="-14" y="128" width="148" height="10" rx="3" fill="#8a5a34"/></g><use href="#livS2" x="40" y="180" width="104" height="196"/>`,
 pa5:()=>`${bgImg('sissi_ballroom')}<g transform="translate(220 40)"><rect x="-12" y="-12" width="184" height="196" rx="6" fill="#f2c84a" stroke="#a8782a" stroke-width="4"/><rect x="-4" y="-4" width="168" height="180" rx="3" fill="none" stroke="#fff0b0" stroke-width="3"/><svg width="160" height="172" viewBox="-10 20 140 112"><rect x="10" y="30" width="100" height="92" fill="#cfe8f7"/><circle cx="60" cy="62" r="16" fill="#f6d2b8"/><path d="M40 60 Q42 36 60 36 Q78 36 80 60 L84 110 Q60 100 36 110Z" fill="#6b3a2a"/><circle cx="60" cy="62" r="15" fill="#f6d2b8"/><path d="M36 122 Q40 86 60 84 Q80 86 84 122Z" fill="#fbf6ea"/><g fill="#fff6c8"><circle cx="48" cy="44" r="3"/><circle cx="60" cy="40" r="3"/><circle cx="72" cy="44" r="3"/></g><circle cx="54" cy="62" r="2" fill="#3a2a1a"/><circle cx="66" cy="62" r="2" fill="#3a2a1a"/><path d="M55 69 q5 4 10 0" stroke="#c0505a" stroke-width="2" fill="none"/></svg><g fill="#4a7ad8" transform="translate(136 150) scale(.8)"><ellipse cx="0" cy="6" rx="7" ry="6"/><circle cx="-7" cy="-4" r="3"/><circle cx="0" cy="-7" r="3"/><circle cx="7" cy="-4" r="3"/></g></g><use href="#sissiS" x="400" y="130" width="160" height="250"/><use href="#livS2" x="70" y="200" width="100" height="188"/><use href="#dogS" x="200" y="310" width="76" height="76"/>`,
 u1:()=>`<rect width="600" height="420" fill="#f7e7c0"/><rect y="320" width="600" height="100" fill="#c98a4a"/><g stroke="#b37638" stroke-width="3">${[0,60,120,180,240,300,360,420,480,540].map(x=>`<path d="M${x} 320 L${x+60} 420"/>`).join('')}</g>
  ${[60,440].map(x=>`<rect x="${x}" y="70" width="100" height="200" rx="8" fill="#fff8e6" stroke="#ffcf4a" stroke-width="8"/><rect x="${x+14}" y="84" width="72" height="172" rx="4" fill="#e6f0f7"/>`).join('')}
  <path d="M300 0 V40" stroke="#ffcf4a" stroke-width="4"/><path d="M250 60 Q300 90 350 60" stroke="#ffcf4a" stroke-width="6" fill="none"/><g fill="#fff6c8">${[250,275,300,325,350].map(x=>`<circle cx="${x}" cy="${x==300?80:68}" r="6"/>`).join('')}</g><circle cx="300" cy="44" r="10" fill="#ffcf4a"/>
  <use href="#livS2" x="70" y="180" width="110" height="206"/><use href="#sissiS" x="215" y="70" width="210" height="329"/><use href="#dogS" x="440" y="290" width="100" height="100"/>`,
 u2:()=>`<defs><linearGradient id="gsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dcf5"/><stop offset="1" stop-color="#e8f6ff"/></linearGradient></defs><rect width="600" height="420" fill="url(#gsk)"/><path d="M0 170 L80 90 L150 160 L240 70 L330 160 L420 80 L520 170 L600 110 V260 H0Z" fill="#b9c8dc"/><path d="M240 70 L216 94 L264 94Z M420 80 L398 102 L442 102Z M80 90 L62 108 L98 108Z" fill="#fff"/><rect y="230" width="600" height="190" fill="#8fd18a"/><path d="M0 250 Q300 236 600 252" stroke="#7cc276" stroke-width="10" fill="none"/><rect x="0" y="250" width="180" height="40" rx="20" fill="#3f8a46"/><rect x="0" y="250" width="180" height="16" rx="8" fill="#56a85a"/><rect x="430" y="256" width="170" height="40" rx="20" fill="#3f8a46"/><rect x="430" y="256" width="170" height="16" rx="8" fill="#56a85a"/><circle cx="40" cy="300" r="6" fill="#f48fb1"/><circle cx="54" cy="304" r="6" fill="#e0405a"/><circle cx="68" cy="300" r="6" fill="#fff6f0"/><circle cx="48" cy="312" r="6" fill="#f48fb1"/><circle cx="62" cy="312" r="6" fill="#ffcf4a"/><circle cx="470" cy="310" r="6" fill="#f48fb1"/><circle cx="484" cy="314" r="6" fill="#e0405a"/><circle cx="498" cy="310" r="6" fill="#fff6f0"/><circle cx="478" cy="322" r="6" fill="#f48fb1"/><circle cx="492" cy="322" r="6" fill="#ffcf4a"/>
  <use href="#sissiS" x="380" y="110" width="180" height="282"/>
  <g stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"><path d="M360 130 Q300 110 250 140 Q220 160 250 170"/><path d="M370 190 Q290 180 220 210"/><path d="M350 240 Q300 236 260 250"/></g>
  <path transform="translate(220 160) scale(2)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff" stroke="#b8c4e8" stroke-width="1"/><path transform="translate(170 220) scale(1.6)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff" stroke="#b8c4e8" stroke-width="1"/><path transform="translate(120 300) scale(1.8)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff" stroke="#b8c4e8" stroke-width="1"/><path transform="translate(240 320) scale(1.5)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff" stroke="#b8c4e8" stroke-width="1"/><path transform="translate(90 360) scale(1.4)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff" stroke="#b8c4e8" stroke-width="1"/>`,
 u3:()=>`<defs><linearGradient id="gsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dcf5"/><stop offset="1" stop-color="#e8f6ff"/></linearGradient></defs><rect width="600" height="420" fill="url(#gsk)"/><path d="M0 170 L80 90 L150 160 L240 70 L330 160 L420 80 L520 170 L600 110 V260 H0Z" fill="#b9c8dc"/><path d="M240 70 L216 94 L264 94Z M420 80 L398 102 L442 102Z M80 90 L62 108 L98 108Z" fill="#fff"/><rect y="230" width="600" height="190" fill="#8fd18a"/><path d="M0 250 Q300 236 600 252" stroke="#7cc276" stroke-width="10" fill="none"/><rect x="120" y="120" width="40" height="190" fill="#8a5a34"/><circle cx="140" cy="100" r="90" fill="#4fa257"/><circle cx="90" cy="130" r="56" fill="#3f8a46"/><circle cx="200" cy="120" r="60" fill="#5fb85a"/>
  <use href="#livS2" x="250" y="170" width="110" height="206"/><use href="#dogS" x="380" y="290" width="100" height="100"/>
  <path transform="translate(400 392) scale(2.2)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff" stroke="#b8c4e8" stroke-width="1"/><g stroke="#fff3a0" stroke-width="3" stroke-linecap="round"><path d="M400 368 V360 M422 380 L430 374 M378 380 L370 374"/></g>`,
 u4:()=>`<defs><linearGradient id="gsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dcf5"/><stop offset="1" stop-color="#e8f6ff"/></linearGradient></defs><rect width="600" height="420" fill="url(#gsk)"/><path d="M0 170 L80 90 L150 160 L240 70 L330 160 L420 80 L520 170 L600 110 V260 H0Z" fill="#b9c8dc"/><path d="M240 70 L216 94 L264 94Z M420 80 L398 102 L442 102Z M80 90 L62 108 L98 108Z" fill="#fff"/><rect y="230" width="600" height="190" fill="#8fd18a"/><path d="M0 250 Q300 236 600 252" stroke="#7cc276" stroke-width="10" fill="none"/><ellipse cx="300" cy="340" rx="230" ry="60" fill="#5fa8d9"/><ellipse cx="300" cy="332" rx="200" ry="44" fill="#7cc0ea"/>
  <g stroke="#3f7a3a" stroke-width="6" stroke-linecap="round" fill="none"><path d="M300 350 Q306 290 290 240"/><path d="M320 350 Q330 300 350 260"/><path d="M280 352 Q270 310 250 280"/></g>
  <g fill="#6e4520"><ellipse cx="290" cy="238" rx="7" ry="16"/><ellipse cx="350" cy="258" rx="7" ry="16"/><ellipse cx="250" cy="278" rx="7" ry="16"/></g>
  <path transform="translate(296 272) scale(2)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff" stroke="#b8c4e8" stroke-width="1"/><path transform="translate(338 292) scale(2)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff" stroke="#b8c4e8" stroke-width="1"/><path transform="translate(262 306) scale(2)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff" stroke="#b8c4e8" stroke-width="1"/>
  <use href="#livS2" x="70" y="170" width="100" height="188"/><use href="#dogS" x="470" y="240" width="90" height="90"/>`,
 u5:()=>`<rect width="600" height="420" fill="#f7e7c0"/><rect y="320" width="600" height="100" fill="#c98a4a"/><circle cx="300" cy="200" r="190" fill="#fff3a0" opacity=".35"/>
  <use href="#sissiS" x="230" y="70" width="210" height="329"/><use href="#livS2" x="110" y="170" width="110" height="206"/><path d="M200 230 Q240 180 270 150" stroke="#fbe1cf" stroke-width="13" stroke-linecap="round" fill="none"/>
  <use href="#dogS" x="460" y="300" width="90" height="90"/>
  <g fill="#f06292"><path d="M210 110 l-9 -9 a6 6 0 0 1 9 -8 a6 6 0 0 1 9 8Z"/><path d="M470 120 l-12 -12 a8 8 0 0 1 12 -10 a8 8 0 0 1 12 10Z"/><path d="M500 220 l-8 -8 a5 5 0 0 1 8 -7 a5 5 0 0 1 8 7Z"/></g>`,
 u6:()=>`<rect width="600" height="420" fill="#2f5a3a"/><g fill="#3d6e48">${[0,1,2,3,4,5,6].map(i=>`<rect x="${i*90}" y="0" width="40" height="420"/>`).join('')}</g>
  <rect x="170" y="20" width="260" height="380" rx="14" fill="#ffcf4a"/><rect x="186" y="36" width="228" height="348" rx="8" fill="#1f3a2a"/><svg x="186" y="36" width="228" height="348" viewBox="40 10 220 340"><use href="#sissiS"/></svg>
  <g fill="#fff6c8"><path transform="translate(110 90) scale(1.5)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff6c8" stroke="#b8c4e8" stroke-width="1"/><path transform="translate(490 140) scale(1.5)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff6c8" stroke="#b8c4e8" stroke-width="1"/><path transform="translate(80 300) scale(1.2)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff6c8" stroke="#b8c4e8" stroke-width="1"/><path transform="translate(520 320) scale(1.2)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff6c8" stroke="#b8c4e8" stroke-width="1"/></g>`
});
pics.tree=`<rect width="200" height="150" fill="#bfe6f7"/><rect y="118" width="200" height="32" fill="#8fd18a"/><rect x="92" y="70" width="16" height="52" fill="#8a5a34"/><circle cx="100" cy="58" r="40" fill="#5fb85a"/><circle cx="74" cy="72" r="24" fill="#4fa257"/><circle cx="128" cy="68" r="26" fill="#6fc66a"/>`;
pics.queen=`<rect width="200" height="150" fill="#fdf0f5"/><path d="M50 112 L56 50 L80 82 L100 36 L120 82 L144 50 L150 112Z" fill="#ffcf4a" stroke="#e89a1c" stroke-width="4" stroke-linejoin="round"/><rect x="46" y="104" width="108" height="16" rx="6" fill="#e89a1c"/><circle cx="100" cy="36" r="7" fill="#e0405a"/><circle cx="56" cy="50" r="6" fill="#2ec4b6"/><circle cx="144" cy="50" r="6" fill="#2ec4b6"/>`;
pics.sissi=`<rect width="200" height="150" fill="#2f5a3a"/><svg x="30" y="4" width="140" height="146" viewBox="60 24 180 188"><use href="#sissiS"/></svg>`;

