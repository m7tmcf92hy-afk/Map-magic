// ---------- Bobbin's Sewing Box (cartoon world, all drawn in code) ----------
const BK='#2a1240';
const BEYE=(x,y,r,px=0,py=0,lid=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${BK}" stroke-width="2.2"/><circle cx="${x+px}" cy="${y+py}" r="${r*.46}" fill="${BK}"/><circle cx="${x+px-r*.15}" cy="${y+py-r*.18}" r="${r*.15}" fill="#fff"/>${lid?`<path d="M${x-r-1} ${y-r*.1} A${r+1} ${r+1} 0 0 1 ${x+r+1} ${y-r*.1}Z" fill="${lid}" stroke="${BK}" stroke-width="2.2"/>`:''}`;
const BSHUT=(x,y,r,up=1)=>`<path d="M${x-r} ${y} Q${x} ${y-r*up} ${x+r} ${y}" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const BLUSH=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="#ff5a8a" opacity=".45"/>`;
// Bobbin: bottom-centre at (x,y); s=1 is 110 tall
function BOB_old(x,y,s=1,mood='happy',rot=0){
 const thr=mood==='tangle'?'#ff7ab0':'#ff7ab0';
 let face='',arms='',extra='';
 const body=`<rect x="-36" y="-110" width="72" height="15" rx="6" fill="#d8a46a" stroke="${BK}" stroke-width="2.2"/><rect x="-36" y="-15" width="72" height="15" rx="6" fill="#d8a46a" stroke="${BK}" stroke-width="2.2"/><rect x="-28" y="-95" width="56" height="80" fill="${thr}" stroke="${BK}" stroke-width="2.2"/><g stroke="#e85a98" stroke-width="2.4">${[-84,-72,-60,-48,-36,-24].map(v=>`<path d="M-28 ${v} H28"/>`).join('')}</g><path d="M28 -50 Q52 -58 48 -84 L44 -106" stroke="#ff7ab0" stroke-width="3" fill="none"/><path d="M44 -108 L46 -84" stroke="#a8acb8" stroke-width="4" stroke-linecap="round"/>`;
 if(mood==='happy'){face=BEYE(-12,-62,11,2,2)+BEYE(12,-62,11,-1,2)+`<path d="M-13 -40 Q0 -27 13 -40Z" fill="#fff" stroke="${BK}" stroke-width="3" stroke-linejoin="round"/>`+BLUSH(-20,-44)+BLUSH(20,-44);arms=`<path d="M-28 -48 Q-44 -44 -44 -30 M28 -52 Q46 -62 44 -82" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="44" cy="-84" r="4" fill="${BK}"/>`}
 if(mood==='cheeky'){face=BEYE(-12,-62,11,3,1,'#ff9ac4')+BEYE(12,-62,11,3,1)+`<path d="M-16 -77 L-4 -73 M6 -74 L18 -79" stroke="${BK}" stroke-width="3" stroke-linecap="round"/><path d="M-12 -42 Q4 -32 16 -46" stroke="${BK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`+BLUSH(-20,-44)+BLUSH(20,-46);arms=`<path d="M-28 -44 Q-14 -30 -4 -26 M28 -44 Q14 -30 4 -26" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="0" cy="-26" r="5" fill="${BK}"/>`}
 if(mood==='laugh'){face=BSHUT(-12,-62,10)+BSHUT(12,-62,10)+`<path d="M-15 -46 Q0 -46 15 -46 Q14 -26 0 -26 Q-14 -26 -15 -46Z" fill="#c0304a" stroke="${BK}" stroke-width="3" stroke-linejoin="round"/><path d="M-7 -31 Q0 -36 7 -31 Q4 -27 0 -27 Q-4 -27 -7 -31Z" fill="#ff8aa8"/><path d="M-24 -58 q-4 6 0 10 q4 -4 0 -10Z M24 -58 q-4 6 0 10 q4 -4 0 -10Z" fill="#7ac8f8"/>`;arms=`<path d="M-28 -40 Q-16 -30 -6 -24 M28 -40 Q16 -30 6 -24" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;extra=`<g font-family="Nunito,sans-serif" font-weight="900" font-size="15" fill="#e0405a"><text x="34" y="-96">HA</text><text x="40" y="-74">HA!</text></g>`}
 if(mood==='sorry'){face=BEYE(-12,-62,12,0,-4)+BEYE(12,-62,12,0,-4)+`<path d="M-21 -76 L-6 -82 M6 -82 L21 -76" stroke="${BK}" stroke-width="3" stroke-linecap="round"/><path d="M-9 -38 Q-4 -42 0 -38 Q4 -42 9 -38" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;arms=`<path d="M-28 -44 Q-20 -30 -10 -30 M28 -44 Q34 -50 40 -58" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M40 -58 V-80" stroke="#3f8a46" stroke-width="3"/>${[0,72,144,216,288].map(a=>`<circle cx="${40+7*Math.cos(a*Math.PI/180)}" cy="${-86+7*Math.sin(a*Math.PI/180)}" r="5" fill="#ffcf4a"/>`).join('')}<circle cx="40" cy="-86" r="4" fill="#e0405a"/>`}
 if(mood==='tangle'){face=BEYE(-12,-62,12,0,0)+BEYE(12,-62,12,0,0)+`<ellipse cx="0" cy="-36" rx="7" ry="8" fill="#c0304a" stroke="${BK}" stroke-width="3"/>`;arms=`<path d="M-28 -50 Q-46 -60 -48 -74 M28 -50 Q46 -60 48 -74" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;extra=`<g stroke="#ff7ab0" stroke-width="3.2" fill="none" opacity=".95"><path d="M-46 -90 Q0 -40 46 -86 Q10 -10 -44 -30 Q30 -70 40 -8 Q-10 -60 -48 -60"/><path d="M-40 -12 Q0 -100 42 -40"/></g>`}
 if(mood==='roll'){return `<g transform="translate(${x} ${y-36*s}) scale(${s})"><g stroke="#c8b8e8" stroke-width="5" stroke-linecap="round"><path d="M-130 -20 H-70 M-150 0 H-74 M-124 20 H-70"/></g><path d="M-60 30 Q-200 50 -320 30" stroke="#ff7ab0" stroke-width="3" fill="none"/><g transform="rotate(${rot||-70})">${body.replace(/translate/g,'')}${BEYE(-12,-62,11,4,0)+BEYE(12,-62,11,4,0)}<path d="M-13 -40 Q0 -27 13 -40Z" fill="#fff" stroke="${BK}" stroke-width="3"/></g></g>`}
 return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot} 0 -55)">${body}${extra}${face}${arms}</g>`;
}
// Snip the scissors: bottom-centre, s=1 is 150 tall
function SNIP_old(x,y,s=1,mood='cross'){
 const blades=`<path d="M-30 0 L4 -78 L12 -72 Z" fill="#dfe4ee" stroke="${BK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M30 0 L-4 -78 L-12 -72 Z" fill="#cfd6e4" stroke="${BK}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="0" cy="-76" r="6" fill="#a8acb8" stroke="${BK}" stroke-width="2"/>`;
 const loops=`<path d="M-4 -80 Q-34 -92 -34 -118 Q-32 -146 -12 -142 Q6 -138 -2 -86" fill="#e0405a" stroke="${BK}" stroke-width="2.4"/><path d="M4 -80 Q34 -92 34 -118 Q32 -146 12 -142 Q-6 -138 2 -86" fill="#e0405a" stroke="${BK}" stroke-width="2.4"/><ellipse cx="-18" cy="-116" rx="11" ry="15" fill="#fff" stroke="${BK}" stroke-width="2"/><ellipse cx="18" cy="-116" rx="11" ry="15" fill="#fff" stroke="${BK}" stroke-width="2"/>`;
 let eyes,mouth,arms;
 if(mood==='happy'){eyes=`<circle cx="-16" cy="-114" r="5.5" fill="${BK}"/><circle cx="16" cy="-114" r="5.5" fill="${BK}"/>`;mouth=`<path d="M-10 -96 Q0 -88 10 -96" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/>`}
 else if(mood==='shock'){eyes=`<circle cx="-18" cy="-116" r="4" fill="${BK}"/><circle cx="18" cy="-116" r="4" fill="${BK}"/>`;mouth=`<ellipse cx="0" cy="-93" rx="5" ry="6" fill="#c0304a" stroke="${BK}" stroke-width="2.5"/>`}
 else{eyes=`<circle cx="-15" cy="-112" r="5.5" fill="${BK}"/><circle cx="15" cy="-112" r="5.5" fill="${BK}"/><path d="M-30 -132 L-8 -124 M30 -132 L8 -124" stroke="${BK}" stroke-width="4" stroke-linecap="round"/>`;mouth=`<path d="M-10 -92 Q0 -99 10 -92" stroke="${BK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`}
 arms=mood==='cross'?`<path d="M-8 -70 Q-30 -66 -24 -52 L-12 -58 M8 -70 Q30 -66 24 -52 L12 -58" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M-8 -70 Q-30 -70 -40 -90 M8 -70 Q30 -70 40 -90" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 return `<g transform="translate(${x} ${y}) scale(${s})">${blades}${loops}${eyes}${mouth}${arms}</g>`;
}
// Penny Pincushion: bottom-centre, s=1 is 120 tall
function PENNY_old(x,y,s=1,mood='sleep'){
 const pins=[[-34,-70,'#4a7ad8'],[-16,-92,'#ffcf4a'],[6,-96,'#3fb06a'],[26,-86,'#b388eb'],[40,-62,'#ff8a1c'],[-44,-46,'#e0405a']].map(([px,py,c])=>`<path d="M${px*.7} ${py*.7-10} L${px} ${py}" stroke="#a8acb8" stroke-width="2.5"/><circle cx="${px}" cy="${py}" r="6" fill="${c}" stroke="${BK}" stroke-width="1.6"/>`).join('');
 const face=mood==='sleep'?`${BSHUT(-16,-40,9,-.6)}${BSHUT(16,-40,9,-.6)}<path d="M-6 -22 Q0 -18 6 -22" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/><g font-family="Nunito,sans-serif" font-weight="900" fill="#6a5aa8"><text x="40" y="-92" font-size="18">z</text><text x="52" y="-108" font-size="24">Z</text></g>`:mood==='sneeze'?`${BSHUT(-16,-44,9)}${BSHUT(16,-44,9)}<ellipse cx="0" cy="-22" rx="12" ry="10" fill="#7a1a2a" stroke="${BK}" stroke-width="2.5"/>`:mood==='grump'?`${BEYE(-16,-44,10,0,2,'#e0405a')}${BEYE(16,-44,10,0,2,'#e0405a')}<path d="M-9 -20 Q0 -27 9 -20" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/>`:`${BEYE(-16,-44,10,0,1)}${BEYE(16,-44,10,0,1)}<path d="M-9 -24 Q0 -16 9 -24" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 return `<g transform="translate(${x} ${y}) scale(${s})">${pins}<ellipse cx="0" cy="-40" rx="56" ry="42" fill="#e0405a" stroke="${BK}" stroke-width="2.6"/><path d="M-30 -76 Q-40 -40 -30 -2 M0 -82 V2 M30 -76 Q40 -40 30 -2" stroke="#b02a3a" stroke-width="2" fill="none"/><path d="M-22 -80 Q-10 -96 0 -84 Q10 -98 22 -80 Q10 -74 0 -78 Q-10 -74 -22 -80Z" fill="#3fb06a" stroke="${BK}" stroke-width="2.2"/>${face}</g>`;
}
// Thimble twins: bottom-centre of one thimble, s=1 is 60 tall
function THIM_old(x,y,s=1,mood='happy',lean=0){
 const dots=[[-10,-40],[0,-44],[10,-40],[-14,-28],[14,-28]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2" fill="#a0a8b8"/>`).join('');
 const mouth=mood==='laugh'?`<path d="M-7 -16 Q0 -6 7 -16Z" fill="#c0304a" stroke="${BK}" stroke-width="2"/>`:`<path d="M-6 -16 Q0 -10 6 -16" stroke="${BK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${lean} 0 -30)"><path d="M-22 0 L-18 -44 Q0 -60 18 -44 L22 0Z" fill="#e4e8f0" stroke="${BK}" stroke-width="2.4" stroke-linejoin="round"/><rect x="-24" y="-6" width="48" height="8" rx="3" fill="#c8ced8" stroke="${BK}" stroke-width="2"/>${dots}${BEYE(-8,-26,6,1,1)}${BEYE(8,-26,6,1,1)}${mouth}<path d="M-20 -20 Q-34 -24 -36 -36 M20 -20 Q34 -24 36 -36" stroke="${BK}" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
}
const TWINS=(x,y,s=1,mood='happy')=>THIM(x-26*s,y,s,mood,-8)+THIM(x+26*s,y,s,mood,8);
// Buttons
function BTN_old(x,y,r,c,mood='happy',apron=false){
 const holes=`<circle cx="${-r*.32}" cy="${-r*.1}" r="${r*.2}" fill="#fff" stroke="${BK}" stroke-width="1.8"/><circle cx="${r*.32}" cy="${-r*.1}" r="${r*.2}" fill="#fff" stroke="${BK}" stroke-width="1.8"/><circle cx="${-r*.3+1}" cy="${-r*.06}" r="${r*.1}" fill="${BK}"/><circle cx="${r*.34}" cy="${-r*.06}" r="${r*.1}" fill="${BK}"/>`;
 const mouth=mood==='cross'?`<path d="M${-r*.25} ${r*.42} Q0 ${r*.28} ${r*.25} ${r*.42}" stroke="${BK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`:mood==='laugh'?`<path d="M${-r*.28} ${r*.26} Q0 ${r*.62} ${r*.28} ${r*.26}Z" fill="#c0304a" stroke="${BK}" stroke-width="2"/>`:`<path d="M${-r*.25} ${r*.3} Q0 ${r*.5} ${r*.25} ${r*.3}" stroke="${BK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
 return `<g transform="translate(${x} ${y-r})"><circle r="${r}" fill="${c}" stroke="${BK}" stroke-width="2.4"/><circle r="${r*.8}" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>${apron?`<g transform="translate(${r*.55} ${-r*.8}) scale(${r/70})"><path d="M0 0 Q-30 -26 -44 -6 Q-46 14 0 0Z M0 0 Q30 -26 44 -6 Q46 14 0 0Z" fill="#fff" stroke="${BK}" stroke-width="3"/><circle r="9" fill="#ff4a8a" stroke="${BK}" stroke-width="2.5"/></g>`:''}${holes}${mouth}</g>`;
}
const BBCOL=['#ffcf4a','#4a9ae8','#3fb06a','#a86ae0','#ff8a1c'];
const BABIES=(x,y,r=16,mood='laugh',n=5)=>BBCOL.slice(0,n).map((c,i)=>BTN(x+i*(r*2.3),y-(i%2)*6,r,c,mood)).join('');
const MUM=(x,y,r=40,mood='happy')=>BTN(x,y,r,'#ff8ab8',mood,true);
// Nora Needle: bottom-centre, s=1 is 170 tall
function NORA_old(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0 L-8 -150 Q0 -172 8 -150 L3 0Z" fill="#e4e8f0" stroke="${BK}" stroke-width="2.4"/><ellipse cx="0" cy="-150" rx="3" ry="9" fill="#fff" stroke="${BK}" stroke-width="1.8"/><path d="M-30 -62 Q0 -80 30 -62 Q20 -50 0 -54 Q-20 -50 -30 -62Z" fill="#ffb6d6" stroke="${BK}" stroke-width="2"/><path d="M-6 -122 Q-30 -130 -34 -158 M6 -122 Q30 -130 34 -158" stroke="${BK}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-6 -118 Q-26 -110 -20 -96 L20 -112" stroke="#ff7ab0" stroke-width="4" fill="none" stroke-linecap="round"/>${BEYE(-7,-128,5,0,1)}${BEYE(7,-128,5,0,1)}<path d="M-4 -114 Q0 -110 4 -114" stroke="${BK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-2 0 L-20 -10 M2 0 L10 -2" stroke="${BK}" stroke-width="2.4" stroke-linecap="round"/></g>`}
// Tape: bottom-centre, s=1 is 100 tall
function TAPE_old(x,y,s=1,mood='happy'){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M30 -20 Q90 -20 90 -4 L90 0 H30Z" fill="#ffe27a" stroke="${BK}" stroke-width="2"/>${[40,50,60,70,80].map(v=>`<path d="M${v} -20 v8" stroke="${BK}" stroke-width="1.6"/>`).join('')}<circle cx="0" cy="-46" r="44" fill="#ffcf2a" stroke="${BK}" stroke-width="2.6"/><circle cx="0" cy="-46" r="34" fill="#ffe27a" stroke="#e8a21c" stroke-width="2"/><circle cx="-14" cy="-54" r="11" fill="#fff" stroke="${BK}" stroke-width="2.4"/><circle cx="14" cy="-54" r="11" fill="#fff" stroke="${BK}" stroke-width="2.4"/><path d="M-3 -55 H3" stroke="${BK}" stroke-width="2.4"/><circle cx="-13" cy="-53" r="4.5" fill="${BK}"/><circle cx="15" cy="-53" r="4.5" fill="${BK}"/>${mood==='cross'?`<path d="M-9 -28 Q0 -34 9 -28" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/>`:`<path d="M-9 -32 Q0 -24 9 -32" stroke="${BK}" stroke-width="3" fill="none" stroke-linecap="round"/>`}<path d="M-12 -92 Q0 -100 12 -92" stroke="${BK}" stroke-width="3" fill="none"/><circle cx="0" cy="-98" r="4" fill="${BK}"/></g>`}
// Mittens the cat: bottom-centre, s=1 is 260 tall, faces right
function MITTENS_old(x,y,s=1,mood='play'){
 const eyes=mood==='sleep'?`${BSHUT(58,-196,12,-.5)}${BSHUT(98,-196,12,-.5)}`:`<ellipse cx="58" cy="-196" rx="14" ry="17" fill="#c8f07a" stroke="${BK}" stroke-width="2.6"/><ellipse cx="98" cy="-196" rx="14" ry="17" fill="#c8f07a" stroke="${BK}" stroke-width="2.6"/><ellipse cx="${mood==='pounce'?62:60}" cy="-194" rx="5" ry="12" fill="${BK}"/><ellipse cx="${mood==='pounce'?102:100}" cy="-194" rx="5" ry="12" fill="${BK}"/><circle cx="56" cy="-201" r="3" fill="#fff"/><circle cx="96" cy="-201" r="3" fill="#fff"/>`;
 return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-80 -20 Q-150 -40 -130 -120 Q-124 -150 -104 -140 Q-118 -100 -96 -60" fill="none" stroke="${BK}" stroke-width="30" stroke-linecap="round"/><path d="M-80 -20 Q-150 -40 -130 -120 Q-124 -150 -104 -140 Q-118 -100 -96 -60" fill="none" stroke="#9aa0b0" stroke-width="24" stroke-linecap="round"/><ellipse cx="-10" cy="-80" rx="100" ry="80" fill="#9aa0b0" stroke="${BK}" stroke-width="3"/><ellipse cx="20" cy="-60" rx="56" ry="56" fill="#fff"/><path d="M10 -150 L30 -236 L60 -178 Z M118 -178 L136 -236 L150 -150Z" fill="#9aa0b0" stroke="${BK}" stroke-width="3" stroke-linejoin="round"/><path d="M28 -214 L40 -184 M132 -214 L128 -184" stroke="#ffb6c8" stroke-width="8" stroke-linecap="round"/><ellipse cx="80" cy="-170" rx="78" ry="64" fill="#9aa0b0" stroke="${BK}" stroke-width="3"/><ellipse cx="80" cy="-146" rx="40" ry="28" fill="#fff"/>${eyes}<path d="M72 -160 L88 -160 L80 -150Z" fill="#ff8aa8" stroke="${BK}" stroke-width="2"/><path d="M80 -150 Q72 -138 64 -142 M80 -150 Q88 -138 96 -142" stroke="${BK}" stroke-width="2.6" fill="none" stroke-linecap="round"/><g stroke="${BK}" stroke-width="2"><path d="M40 -152 H4 M40 -146 L6 -136 M120 -152 H156 M120 -146 L154 -136"/></g><ellipse cx="-30" cy="-4" rx="30" ry="16" fill="#fff" stroke="${BK}" stroke-width="3"/><ellipse cx="50" cy="-4" rx="30" ry="16" fill="#fff" stroke="${BK}" stroke-width="3"/>${mood==='sleep'?`<g font-family="Nunito,sans-serif" font-weight="900" fill="#6a5aa8"><text x="150" y="-230" font-size="28">z</text><text x="170" y="-256" font-size="38">Z</text></g>`:''}</g>`;
}
// small helpers
const BBTXT=(x,y,t,c='#e0405a',sz=34)=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="${sz}" fill="${c}" stroke="#fff" stroke-width="6" paint-order="stroke">${t}</text>`;
const BLIV=(x,w=96,b=396)=>{const h=w*1.875;return `<use href="#livS2" x="${x}" y="${(b-h).toFixed(0)}" width="${w}" height="${h.toFixed(0)}"/>`};
const BSPOOL=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-130" width="80" height="16" rx="6" fill="#d8a46a" stroke="${BK}" stroke-width="2.4"/><rect x="-40" y="-16" width="80" height="16" rx="6" fill="#d8a46a" stroke="${BK}" stroke-width="2.4"/><rect x="-32" y="-114" width="64" height="98" fill="${c}" stroke="${BK}" stroke-width="2.4"/><g stroke="#000" stroke-opacity=".12" stroke-width="3">${[-100,-86,-72,-58,-44,-30].map(v=>`<path d="M-32 ${v} H32"/>`).join('')}</g></g>`;
const BTHREAD=(d,c='#ff7ab0',w=4)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const BTANGLE=(x,y,s=1,c='#ff7ab0')=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"><path d="M-60 -10 Q-20 -80 30 -30 Q70 10 20 -50 Q-30 -90 -50 -30 Q-60 10 0 -10 Q50 -30 60 -60"/><path d="M-40 -60 Q0 -10 40 -70 Q10 -100 -20 -50"/></g>`;
const BFEATHER_old=(x,y,s=1,r=-30)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})"><path d="M0 0 Q-24 -40 0 -90 Q24 -40 0 0Z" fill="#fff" stroke="${BK}" stroke-width="2.2"/><path d="M0 6 V-86" stroke="${BK}" stroke-width="2"/>${[-70,-56,-42,-28].map(v=>`<path d="M0 ${v} l-10 -8 M0 ${v} l10 -8" stroke="#c8c8d8" stroke-width="1.6"/>`).join('')}</g>`;
const BCUSH_old=(x,y,s=1,r=0,c1='#ff9ac4',c2='#8ad0f8')=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})"><path d="M-50 -36 Q0 -46 50 -36 Q60 0 50 36 Q0 46 -50 36 Q-60 0 -50 -36Z" fill="${c1}" stroke="${BK}" stroke-width="2.6"/><path d="M0 -42 V42 M-56 0 H56" stroke="${BK}" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M0 -42 Q30 -38 52 -36 Q56 -18 56 0 H0Z M-56 0 Q-54 20 -50 36 Q-24 42 0 42 V0Z" fill="${c2}" opacity=".9"/></g>`;
const BWOOL_old=(x,y,r=50,c='#4a9ae8')=>`<g transform="translate(${x} ${y-r})"><circle r="${r}" fill="${c}" stroke="${BK}" stroke-width="2.6"/><g stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none"><path d="M${-r*.8} ${-r*.3} Q0 ${-r*.9} ${r*.8} ${-r*.2}"/><path d="M${-r*.9} ${r*.1} Q0 ${-r*.4} ${r*.9} ${r*.2}"/><path d="M${-r*.6} ${r*.6} Q0 0 ${r*.6} ${r*.65}"/></g><path d="M${r*.9} ${r*.4} Q${r*1.6} ${r} ${r*2.2} ${r*.7}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
const BCUP_old=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="40" ry="8" fill="#fff" stroke="${BK}" stroke-width="2"/><path d="M-30 -40 H30 Q28 -4 0 -4 Q-28 -4 -30 -40Z" fill="#8ad0f8" stroke="${BK}" stroke-width="2.4"/><path d="M30 -32 Q46 -30 40 -16 Q34 -10 26 -14" stroke="${BK}" stroke-width="2.4" fill="none"/><circle cx="-8" cy="-24" r="4" fill="#fff"/><circle cx="10" cy="-20" r="4" fill="#fff"/></g>`;
const BSHOE=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 0 Q-56 -30 -36 -36 Q-20 -40 -10 -26 Q20 -20 44 -14 Q56 -10 54 0Z" fill="#e0405a" stroke="${BK}" stroke-width="2.4"/><path d="M-30 -32 Q-10 -18 10 -24" stroke="${BK}" stroke-width="3" fill="none"/></g>`;
const BBOW=(x,y,s=1,c='#ff7ab0')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q-30 -26 -44 -6 Q-46 14 0 0Z M0 0 Q30 -26 44 -6 Q46 14 0 0Z" fill="${c}" stroke="${BK}" stroke-width="2.4"/><path d="M-4 4 L-16 30 M4 4 L16 30" stroke="${c}" stroke-width="8" stroke-linecap="round"/><circle r="8" fill="#ff4a8a" stroke="${BK}" stroke-width="2"/></g>`;
const BDRESS_old=(x,y,s=1,done=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V-40 M-24 0 H24" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/><path d="M-20 -150 Q0 -160 20 -150 L24 -120 Q50 -70 56 -44 Q0 -30 -56 -44 Q-50 -70 -24 -120Z" fill="#ff9ac4" stroke="${BK}" stroke-width="2.6"/><path d="M-24 -120 H24 L30 -100 H-30Z" fill="#8ad0f8"/><path d="M-40 -70 L0 -76 L4 -44 L-56 -44Z" fill="#ffe27a"/><path d="M10 -96 L40 -90 L56 -44 L14 -42Z" fill="#b8f0a0"/>${done?`<path d="M-24 -120 H24 M0 -150 V-44 M-48 -70 H48" stroke="${BK}" stroke-width="1.4" stroke-dasharray="4 3" fill="none"/>${[-136,-122,-108,-94].map(v=>`<circle cx="0" cy="${v}" r="3.4" fill="#e0405a" stroke="${BK}" stroke-width="1"/>`).join('')}<g transform="translate(0 -150) scale(.4)"><path d="M0 0 Q-30 -26 -44 -6 Q-46 14 0 0Z M0 0 Q30 -26 44 -6 Q46 14 0 0Z" fill="#ff4a8a" stroke="${BK}" stroke-width="4"/></g>`:`<path d="M-56 -44 Q0 -30 56 -44" stroke="#fff" stroke-width="3" stroke-dasharray="6 5" fill="none"/>`}<path d="M-20 -150 Q0 -160 20 -150 L24 -120 Q50 -70 56 -44 Q0 -30 -56 -44 Q-50 -70 -24 -120Z" fill="none" stroke="${BK}" stroke-width="2.6"/></g>`;
const BSTARS=(pts,c='#ffcf4a')=>pts.map(([x,y,r=9])=>`<path d="M${x} ${y-r*2} Q${x+r*.35} ${y-r*.35} ${x+r*2} ${y} Q${x+r*.35} ${y+r*.35} ${x} ${y+r*2} Q${x-r*.35} ${y+r*.35} ${x-r*2} ${y} Q${x-r*.35} ${y-r*.35} ${x} ${y-r*2}Z" fill="${c}"/>`).join('');
const BPINS=(pts)=>pts.map(([x,y,r,c])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 V26" stroke="#a8acb8" stroke-width="2.5"/><circle r="6" fill="${c}" stroke="${BK}" stroke-width="1.6"/></g>`).join('');
// backgrounds (600x420)
// Kat's painted Bobbin characters and things (PROPIMG bobbin_*). Each keeps the old function's anchor and about its old size; the old code drawings are kept as *_old.
const BBIM=(k,x,y,w,ex='')=>{const I=PROPIMG['bobbin_'+k];return `<image href="${I.u}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${(w*I.r).toFixed(1)}"${ex}/>`};
const BBZ=(x,y)=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="24" fill="#6a5ab8" stroke="#fff" stroke-width="4" paint-order="stroke">z Z</text>`;
function BOB(x,y,s=1,mood='happy',rot=0){
 const h=118,w=h/PROPIMG.bobbin_bobbin.r,img=by=>BBIM('bobbin',-w*.36,by-h,w);
 if(mood==='roll')return `<g transform="translate(${x} ${y-55*s}) scale(${s})"><g stroke="#c8b8e8" stroke-width="5" stroke-linecap="round"><path d="M-130 -20 H-70 M-150 0 H-74 M-124 20 H-70"/></g><g transform="rotate(${rot||-70})">${img(59)}</g></g>`;
 return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot} 0 -55)">${img(2)}${mood==='tangle'?BTANGLE(0,-40,.9):''}</g>`;
}
function SNIP(x,y,s=1,mood='cross'){const h=135,w=h/PROPIMG.bobbin_snip.r;return `<g transform="translate(${x} ${y}) scale(${s})">${BBIM('snip',-w/2,2-h,w)}</g>`}
function PENNY(x,y,s=1,mood='sleep'){const w=124,h=w*PROPIMG.bobbin_penny.r;return `<g transform="translate(${x} ${y}) scale(${s})">${BBIM('penny',-w/2,4-h,w)}${mood==='sleep'?BBZ(44,-h+10):''}</g>`}
function THIM(x,y,s=1,mood='happy',lean=0){const I=PROPIMG.bobbin_tim_tam,W=480,H=W*I.r,w=56,h=w*H/(W/2);return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${lean})"><svg x="${-w/2}" y="${(3-h).toFixed(1)}" width="${w}" height="${h.toFixed(1)}" viewBox="${lean>0?W/2:0} 0 ${W/2} ${H.toFixed(1)}" preserveAspectRatio="none"><image href="${I.u}" width="${W}" height="${H.toFixed(1)}"/></svg></g>`}
const BBSEG={'#ff8a1c':[9,152],'#ffcf4a':[167,149],'#4a9ae8':[321,150],'#3fb06a':[478,151],'#a86ae0':[637,154]};
function BTN(x,y,r,c,mood='happy',apron=false){
 if(apron){const w=r*2.2;return BBIM('mrs_button',x-w/2,y+2-w*PROPIMG.bobbin_mrs_button.r,w)}
 const g=BBSEG[c];if(!g)return BTN_old(x,y,r,c,mood,apron);
 const I=PROPIMG.bobbin_button_babies,W=800,H=W*I.r,w=r*2.6,h=w*H/g[1];
 return `<svg x="${(x-w/2).toFixed(1)}" y="${(y+2-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" viewBox="${g[0]} 0 ${g[1]} ${H.toFixed(1)}" preserveAspectRatio="none"><image href="${I.u}" width="${W}" height="${H.toFixed(1)}"/></svg>`;
}
function NORA(x,y,s=1){const h=170,w=h/PROPIMG.bobbin_nora.r;return `<g transform="translate(${x} ${y}) scale(${s})">${BBIM('nora',-w/2,2-h,w)}</g>`}
function TAPE(x,y,s=1,mood='happy'){const h=110,w=h/PROPIMG.bobbin_tape.r;return `<g transform="translate(${x} ${y}) scale(${s})">${BBIM('tape',15-w/2,2-h,w)}</g>`}
function MITTENS(x,y,s=1,mood='play'){
 let k,w,cx=0;if(mood==='sleep'){k='mittens_sleep';w=300;cx=20}else if(mood==='pounce'){k='mittens_pounce';w=330}else{k='mittens_sit';w=250/PROPIMG.bobbin_mittens_sit.r}
 const h=w*PROPIMG['bobbin_'+k].r;return `<g transform="translate(${x} ${y}) scale(${s})">${BBIM(k,cx-w/2,10-h,w)}${mood==='sleep'?BBZ(cx+w/2-50,-h+20):''}</g>`;
}
const BFEATHER=(x,y,s=1,r=-30)=>{const w=72,h=w*PROPIMG.bobbin_feather.r;return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})"><g transform="rotate(-45 0 -46)">${BBIM('feather',-w/2,-46-h/2,w)}</g></g>`};
const BCUSH=(x,y,s=1,r=0)=>{const w=118,h=w*PROPIMG.bobbin_cushion.r;return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})">${BBIM('cushion',-w/2,-h/2,w)}</g>`};
const BWOOL=(x,y,r=50)=>{const w=2*r/.78,h=w*PROPIMG.bobbin_wool.r;return BBIM('wool',x-w*.42,y+2-h,w)};
const BCUP=(x,y,s=1)=>{const w=92,h=w*PROPIMG.bobbin_teacup.r;return `<g transform="translate(${x} ${y}) scale(${s})">${BBIM('teacup',-w/2,9-h,w)}</g>`};
const BDRESS=(x,y,s=1,done=1)=>{const h=165,w=h/PROPIMG.bobbin_dress.r;return `<g transform="translate(${x} ${y}) scale(${s})">${BBIM('dress',-w/2,3-h,w)}</g>`};
const BBG={
 table:()=>bgImg('bobbin_table'),
 box:()=>bgImg('bobbin_drawers'),
 jar:()=>bgImg('bobbin_jar'),
 cushions:()=>bgImg('bobbin_quilt'),
 floor:()=>bgImg('bobbin_floor'),
 runway:()=>bgImg('bobbin_catwalk'),
};
const BBMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#fbe8ff" stroke="#ff7ab0" stroke-width="10"/>${Array.from({length:60},(_,i)=>`<circle cx="${30+(i*97)%940}" cy="${30+(i*53)%560}" r="7" fill="#f4d4fa"/>`).join('')}
<g transform="translate(150 470)"><rect x="-110" y="-70" width="220" height="120" rx="14" fill="#e0a868" stroke="${BK}" stroke-width="4"/>${BSPOOL(-60,30,.5,'#4a9ae8')}${BSPOOL(60,30,.5,'#ffcf4a')}</g>
<g transform="translate(380 260)"><rect x="-95" y="-70" width="190" height="130" rx="16" fill="#e8c890" stroke="${BK}" stroke-width="4"/><rect x="-80" y="-56" width="70" height="100" rx="8" fill="#ffc0dc" stroke="${BK}" stroke-width="2"/><rect x="10" y="-56" width="70" height="100" rx="8" fill="#c8e8ff" stroke="${BK}" stroke-width="2"/></g>
<g transform="translate(620 470)"><rect x="-130" y="-60" width="260" height="110" rx="40" fill="#a86ae0" stroke="${BK}" stroke-width="4"/>${BCUSH(-60,-6,.8,-8)}${BCUSH(60,-6,.8,8,'#ffe27a','#ff9ac4')}</g>
<g transform="translate(860 250)"><ellipse cx="0" cy="0" rx="100" ry="60" fill="#c87a3a" stroke="${BK}" stroke-width="4"/><ellipse cx="0" cy="-6" rx="76" ry="40" fill="#ff9ac4" stroke="${BK}" stroke-width="3"/>${BWOOL(-110,90,30)}</g>
<g transform="translate(860 500)"><rect x="-90" y="-20" width="180" height="40" rx="10" fill="#ff7ab0" stroke="${BK}" stroke-width="4"/>${[-70,-35,0,35,70].map(v=>`<circle cx="${v}" cy="-34" r="9" fill="#ffcf4a" stroke="${BK}" stroke-width="2"/>`).join('')}</g>
<g transform="translate(560 120)"><rect x="-60" y="-60" width="120" height="120" rx="30" fill="#e8f8ff" stroke="${BK}" stroke-width="4"/>${Array.from({length:9},(_,i)=>`<circle cx="${-30+(i%3)*30}" cy="${-20+Math.floor(i/3)*24}" r="11" fill="${['#ff8a1c','#4a9ae8','#e0405a'][i%3]}" stroke="${BK}" stroke-width="1.6"/>`).join('')}</g>
<path d="M150 470 Q260 330 380 290 Q520 280 620 470 Q740 360 860 250 Q930 380 860 478" stroke="#ff7ab0" stroke-width="10" fill="none" stroke-dasharray="20 16" stroke-linecap="round"/>`;
const BBLV=[{n:'The Great Tangle',x:150,y:470},{n:'Button Hide-and-Seek',x:380,y:290},{n:'The Pillow Fight',x:620,y:470},{n:'The Giant Cat',x:850,y:250},{n:'The Grand Fashion Show',x:860,y:478}];
const ITEM_BTN={n:'buttons',pet:'Bobbin',vb:'0 0 40 40',svg:'<circle cx="20" cy="20" r="17" fill="#ff8ab8" stroke="#2a1240" stroke-width="2"/><circle cx="20" cy="20" r="12" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><g fill="#fff" stroke="#2a1240" stroke-width="1.2"><circle cx="15" cy="15" r="3"/><circle cx="25" cy="15" r="3"/><circle cx="15" cy="25" r="3"/><circle cx="25" cy="25" r="3"/></g>',
 add:(a,b)=>`Bobbin has ${a} ${a===1?'button':'buttons'}. It finds ${b} more. How many buttons now?`,sub:(a,b)=>`There are ${a} buttons. Bobbin hides ${b}. How many are left?`,subTip:'Bobbin hid the faded buttons! Count the ones that are left!'};
// reward art (also rendered to pictures for the dress-up room)
const BBREW={
 bb_bow:`<svg viewBox="-50 -40 100 80">${BBOW(0,0,1)}</svg>`,
 bb_btnneck:`<svg viewBox="-60 -10 120 80"><path d="M-48 0 Q0 70 48 0" stroke="#ff7ab0" stroke-width="3" fill="none"/>${[[-40,14,'#ff8a1c'],[-24,34,'#4a9ae8'],[0,44,'#ff8ab8'],[24,34,'#3fb06a'],[40,14,'#ffcf4a']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="${x===0?11:8}" fill="${c}" stroke="#2a1240" stroke-width="1.8"/><circle cx="${x-2.5}" cy="${y-2.5}" r="1.6" fill="#fff"/><circle cx="${x+2.5}" cy="${y-2.5}" r="1.6" fill="#fff"/><circle cx="${x-2.5}" cy="${y+2.5}" r="1.6" fill="#fff"/><circle cx="${x+2.5}" cy="${y+2.5}" r="1.6" fill="#fff"/>`).join('')}</svg>`,
 bb_crown:`<svg viewBox="-60 -50 120 70"><path d="M-46 10 L-50 -26 L-28 -6 L-14 -40 L0 -8 L14 -40 L28 -6 L50 -26 L46 10Z" fill="#e4e8f0" stroke="#2a1240" stroke-width="2.4" stroke-linejoin="round"/><rect x="-48" y="4" width="96" height="14" rx="4" fill="#c8ced8" stroke="#2a1240" stroke-width="2"/>${[[-50,-30,'#e0405a'],[-14,-44,'#4a9ae8'],[14,-44,'#ffcf4a'],[50,-30,'#3fb06a']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="6" fill="${c}" stroke="#2a1240" stroke-width="1.6"/>`).join('')}${[-30,-10,10,30].map(x=>`<circle cx="${x}" cy="11" r="2.4" fill="#a0a8b8"/>`).join('')}</svg>`,
 bb_bag:`<svg viewBox="-40 -64 80 96"><path d="M-20 -34 Q-20 -60 0 -60 Q20 -60 20 -34" stroke="#ff7ab0" stroke-width="4" fill="none"/><rect x="-30" y="-36" width="60" height="10" rx="4" fill="#d8a46a" stroke="#2a1240" stroke-width="2"/><rect x="-30" y="16" width="60" height="10" rx="4" fill="#d8a46a" stroke="#2a1240" stroke-width="2"/><rect x="-24" y="-26" width="48" height="42" fill="#ff7ab0" stroke="#2a1240" stroke-width="2"/><circle cx="-8" cy="-10" r="6" fill="#fff" stroke="#2a1240" stroke-width="1.6"/><circle cx="8" cy="-10" r="6" fill="#fff" stroke="#2a1240" stroke-width="1.6"/><circle cx="-7" cy="-9" r="2.6" fill="#2a1240"/><circle cx="9" cy="-9" r="2.6" fill="#2a1240"/><path d="M-7 3 Q0 10 7 3" stroke="#2a1240" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
 bb_shoes:`<svg viewBox="-70 -40 140 50">${[-34,34].map(x=>`<g transform="translate(${x} 0)"><path d="M-28 0 Q-32 -22 -14 -26 Q0 -28 10 -18 Q26 -14 30 -6 Q32 0 28 0Z" fill="#ff9ac4" stroke="#2a1240" stroke-width="2.2"/><path d="M-26 -14 H-4 V0 H-26Z" fill="#8ad0f8"/><path d="M-4 -20 H14 V0 H-4Z" fill="#ffe27a" opacity=".9"/><path d="M-26 -14 H28 M-4 -26 V0" stroke="#2a1240" stroke-width="1.4" stroke-dasharray="3 3"/><circle cx="-10" cy="-24" r="4" fill="#e0405a" stroke="#2a1240" stroke-width="1.4"/></g>`).join('')}</svg>`
};
const BBRW=id=>()=>BBREW[id];
// guide symbol markup (300x470 box)
const BOBSYM=`<symbol id="bobbinS" viewBox="0 0 300 470" style="overflow:visible">${BOB(150,236,2.2,'happy')}</symbol><symbol id="thimS" viewBox="-40 -66 80 70" style="overflow:visible">${THIM(0,0,1)}</symbol>`;
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+BOBSYM+'</svg>');
Object.assign(art,{
 bt1:()=>`${BBG.table()}${BLIV(90,100)}${BOB(380,392,1.4,'cheeky')}${BBTXT(330,200,'Hello!','#e0405a',32)}`,
 bt2:()=>`${BBG.table()}${BTHREAD('M40 360 Q150 300 260 370 Q360 420 470 350',)}${BOB(500,392,1.3,'roll')}${BLIV(60,92)}${BBTXT(230,250,'Wheee!','#e0405a',38)}`,
 bt3:()=>`${BBG.table()}${SNIP(140,396,1.1,'shock')}${PENNY(320,396,1,'grump')}${BTANGLE(150,320,1.3)}${BTANGLE(330,330,1.1)}${BOB(480,396,1.2,'tangle')}${BBTXT(400,200,'Oops!','#e0405a',36)}`,
 bt4:()=>`${BBG.table()}${BLIV(70,98)}${BTHREAD('M170 260 Q240 220 300 300 Q340 360 420 300')}${SNIP(430,396,1.1,'happy')}${BBTXT(420,180,'Snip, snip!','#2a6ab0',30)}`,
 bt5:()=>`${BBG.table()}${SNIP(150,396,1.1,'cross')}${BOB(330,394,1.3,'cheeky')}${BLIV(450,92)}`,
 bh1:()=>`${BBG.box()}${MUM(150,396,46,'cross')}${BABIES(240,396,22,'happy',4)}${BOB(500,394,1.1,'laugh')}${BBTXT(240,200,'1, 2, 3, 4...','#a8306a',30)}`,
 bh2:()=>`${BBG.box()}${BOB(150,394,1.3,'cheeky')}${MUM(380,396,46,'cross')}${BBTXT(320,190,'Where are they?','#a8306a',28)}`,
 bh3:()=>`${BBG.jar()}${BCUP(100,390,1.3)}${BTN(100,350,14,BBCOL[0],'laugh')}${BSHOE(250,392,1.1)}${BTN(260,368,14,BBCOL[1],'laugh')}${BLIV(380,98)}`,
 bh4:()=>`${BBG.jar()}${PENNY(150,396,1,'grump')}${BTN(120,316,13,BBCOL[3],'laugh')}${BLIV(250,96)}${BTN(390,232,13,BBCOL[4],'laugh')}${BBTXT(70,170,'Ouch!','#e0405a',34)}`,
 bh5:()=>`${BBG.box()}${BABIES(28,396,17,'laugh')}${MUM(270,396,46,'happy')}${BOB(400,394,1.2,'sorry')}${BLIV(490,90)}${BBTXT(40,200,'Again! Again!','#a8306a',28)}`,
 bp1:()=>`${BBG.cushions()}${PENNY(220,396,1.3,'sleep')}${BOB(440,394,1.2,'cheeky')}${BFEATHER(380,300,1,-50)}`,
 bp2:()=>`${BBG.cushions()}${BPINS([[90,140,-30,'#4a7ad8'],[150,90,20,'#ffcf4a'],[300,70,-10,'#3fb06a'],[420,110,40,'#b388eb'],[520,160,-20,'#ff8a1c']])}${PENNY(220,396,1.3,'sneeze')}${SNIP(470,396,1,'shock')}${BBTXT(140,210,'AH-CHOO!','#e0405a',40)}`,
 bp3:()=>`${BBG.cushions()}${BOB(130,394,1.1,'laugh')}${BCUSH(210,260,.6,-30)}${TWINS(80,396,1.3,'laugh')}${SNIP(420,396,1,'happy')}${BCUSH(350,250,.6,20,'#ffe27a','#ff9ac4')}${TAPE(510,396,1.1)}${BBTXT(240,170,'Bop!','#a86ae0',40)}`,
 bp4:()=>`${BBG.cushions()}${BFEATHER(80,120,.5,30)}${BFEATHER(500,90,.5,-20)}${BFEATHER(300,60,.45,60)}${BOB(250,330,1,'laugh',-60)}${SNIP(330,370,.9,'happy')}${TWINS(190,396,1.1,'laugh')}${TAPE(410,396,.95)}${BLIV(470,88)}`,
 bp5:()=>`${BBG.cushions()}${PENNY(180,396,1.2,'happy')}${BLIV(300,92)}${BOB(460,394,1.1,'sorry')}`,
 bc1:()=>`${BBG.floor()}${BOB(130,394,1.1,'happy')}${MITTENS(470,300,.6,'play')}${BBTXT(160,200,'Thump, thump!','#7a3fa0',30)}`,
 bc2:()=>`${BBG.floor()}${BOB(190,394,1,'roll',-80)}${MITTENS(390,396,.9,'pounce')}${BBTXT(40,180,'Help!','#e0405a',40)}`,
 bc3:()=>`${BBG.floor()}${BLIV(90,96)}${BWOOL(300,396,60)}${MITTENS(500,330,.45,'play')}`,
 bc4:()=>`${BBG.floor()}${MITTENS(260,390,.75,'sleep')}${BWOOL(470,396,40)}${BOB(80,394,.9,'happy')}`,
 bc5:()=>`${BBG.floor()}${BLIV(170,100)}${BOB(330,394,1.3,'cheeky')}${MITTENS(520,320,.4,'sleep')}`,
 bf1:()=>`${BBG.box()}${BOB(150,394,1.3,'sorry')}${BLIV(350,98)}${BBTXT(220,190,'Sorry, everyone!','#a8306a',28)}`,
 bf2:()=>`${BBG.table()}${SNIP(70,396,.9,'happy')}${NORA(190,396,1.3)}${BDRESS(300,396,1.1,0)}${BLIV(380,88)}${TAPE(520,396,1)}`,
 bf3:()=>`${BBG.table()}${BLIV(150,116)}${BDRESS(380,398,1.6,1)}${BSTARS([[120,120,10],[300,90,8],[500,130,8],[290,300,7]])}`,
 bf4:()=>`${BBG.runway()}${PENNY(100,396,.9,'happy')}${TWINS(500,396,1.1,'laugh')}${NORA(410,370,1.1)}${BLIV(250,96)}${BABIES(30,290,16,'laugh')}`,
 bf5:()=>`${BBG.runway()}${BOB(300,370,1.2,'laugh',30)}${BTHREAD('M300 380 Q360 400 420 380')}${SNIP(120,396,.9,'happy')}${BLIV(440,92)}${BBTXT(230,180,'Bump!','#ffcf4a',40)}`
});
const BBL=(o)=>Object.assign({addN:3,addMin:8,addMax:20,countStyle:'button',item:ITEM_BTN},o);
const BBLEVELS=[
 BBL({title:'The Great Tangle',count:30,winText:'You counted all<br>the buttons!',
  pages:[{game:'phon'},
   {t:'Livia finds a tiny door in Grandma\'s sewing box. She opens it, and whoosh! She shrinks down, as small as a button. "Hello!" says a pink cotton reel with a big grin. "I am Bobbin. Want to see a trick?"',a:'bt1'},
   {t:'Before Livia can say no, Bobbin starts to roll. Round and round the sewing table it goes, leaving a long pink thread behind it. "Wheee!" shouts Bobbin.',a:'bt2'},
   {game:'count'},{game:'add'},
   {t:'Soon everyone is tied up in knots! Snip the scissors is stuck. Penny Pincushion is wrapped up like a present. Even Bobbin is tangled up. "Oops," says Bobbin. "That did not go to plan."',a:'bt3'},
   {game:'spell'},
   {t:'Livia gets to work. She finds the end of the thread and pulls it gently. She undoes one knot, then another, and another. "Free at last!" says Snip, and he snaps his blades. Snip, snip!',a:'bt4'},
   {t:'Snip is very cross. "No more tricks, Bobbin!" he says. Bobbin gives a cheeky wink. "Who, me? I would never!" Livia giggles. She knows Bobbin will play another trick very soon.',a:'bt5'},
   {fact:true,t:'Did you know? Some big cotton reels hold so much thread that it could stretch all the way around a football field!',a:'bt2'}],
  countTip:'Bobbin knocked over the buttons! Count them down from 30.',countWin:'You counted all the buttons! Now let\'s do some button sums.',addTip:'Count the buttons, then tap the answer.',addWin:'Super sums! Tap Next. Uh oh, what has Bobbin done?',
  phon:{pat:'kn',sound:'kn, as in knot',rule:'When k and n are together at the start of a word, the k is silent! You only hear the n. Like in knot and knee.',words:['knot','knee','knock','knit'],check:[['knot','not','note'],['knee','key','keen'],['knock','neck','sock']]},
  spell:['knot','knock','Bobbin'],starTip:'Bobbin has a double b in the middle. Listen: Bob... bin.',starDone:'You spelled Bobbin! Hee hee, that tickles!',spellNext:'You spelled all three words! Tap Next to untangle everyone.',
  end:'You untangled everyone, Princess Livia!',endArt:'bt5',reward:'bb_bow',rewardArt:BBRW('bb_bow'),rewardText:'You unlocked the<br>Big Pink Bow!'}),
 BBL({title:'Button Hide-and-Seek',count:40,winText:'You found all<br>the buttons!',
  pages:[{game:'phon'},
   {t:'Mrs Button is counting her five button babies. "One, two, three, four... where is number five?" Bobbin is hiding behind a spool, trying very hard not to laugh. Hee hee hee!',a:'bh1'},
   {t:'Bobbin has hidden the button babies all over the sewing box! "Let\'s play hide-and-seek!" says Bobbin. "But you did not ask me first!" cries Mrs Button. "That is wrong, Bobbin!"',a:'bh2'},
   {game:'count'},{game:'add'},
   {t:'Livia looks everywhere. She finds a yellow button in a teacup and a blue one in a red shoe. A green button is wrapped up in a scarf, wriggling and giggling.',a:'bh3'},
   {game:'spell'},
   {t:'The last two buttons are the hardest to find. One is right at the top of the button jar, and one is stuck in Penny Pincushion\'s pins! "Ouch!" says Penny, as Livia lifts it out very carefully.',a:'bh4'},
   {t:'Mrs Button hugs all her babies. Bobbin looks at the floor. "Sorry, Mrs Button. Next time I will ask first." Then the button babies shout, "Again! Again!" and everyone laughs.',a:'bh5'},
   {fact:true,t:'Did you know? Long, long ago, buttons were not used to do up clothes. People wore them just to look pretty, like jewels!',a:'bh3'}],
  countTip:'Bobbin hid 40 buttons! Count them down from 40.',countWin:'You found all the buttons! Now let\'s do some button sums.',addTip:'Count the buttons, then tap the answer.',addWin:'Super sums! Tap Next to find the button babies.',
  phon:{pat:'wr',sound:'wr, as in wrap',rule:'When w and r are together at the start of a word, the w is silent! You only hear the r. Like in wrap and wrong.',words:['wrap','wrong','write','wriggle'],check:[['wrap','rap','map'],['wrong','long','ring'],['write','white','kite']]},
  spell:['wrap','wrong','button'],starTip:'Button has a double t in the middle. Listen: but... ton.',starDone:'You spelled button! Mrs Button is so proud!',spellNext:'You spelled all three words! Tap Next to find the last buttons.',
  end:'You found all the button babies, Princess Livia!',endArt:'bh5',reward:'bb_btnneck',rewardArt:BBRW('bb_btnneck'),rewardText:'You unlocked the<br>Button Necklace!'}),
 BBL({title:'The Pillow Fight',count:50,winText:'You counted all<br>the buttons!',addMin:10,
  pages:[{game:'phon'},
   {t:'Penny Pincushion is fast asleep. Zzzz. Bobbin has a fluffy white feather and a very cheeky smile. "Watch this," whispers Bobbin, and it tickles Penny\'s nose.',a:'bp1'},
   {t:'Tickle, tickle... "AH-CHOO!" Penny sneezes so hard that her pins fly everywhere. One lands right next to Snip. "Hey!" shouts Snip. "Who did that?"',a:'bp2'},
   {game:'count'},{game:'add'},
   {t:'Bobbin grabs a soft cushion. Bop! Snip grabs one too. Bop, bop! Soon there is a giant pillow fight. Tim and Tam join Bobbin\'s team, and Tape joins Snip\'s team.',a:'bp3'},
   {game:'spell'},
   {t:'Feathers float everywhere like snow. Everyone is giggling so much that they all fall over in a big, wobbly pile. "Who won?" asks Tim. "Nobody!" says Livia. "And everybody!"',a:'bp4'},
   {t:'Then they all help Penny pick up her pins, one by one. Penny gives a big yawn. "Next time, Bobbin, tickle someone else," she grumbles. But she is smiling, just a little bit.',a:'bp5'},
   {fact:true,t:'Did you know? In some cities, there is a big pillow fight day, when lots and lots of people all have a pillow fight at the same time!',a:'bp4'}],
  countTip:'Penny\'s pins knocked over 50 buttons! Count them down from 50.',countWin:'You counted all the buttons! Now let\'s do some button sums.',addTip:'Count the buttons, then tap the answer.',addWin:'Super sums! Tap Next. Let the pillow fight begin!',
  phon:{pat:'le',skip:'lemon|left|leg|let|less|lesson|lead|leaf|leave|learn|led|level|lean|leap|least',sound:'le, as in tickle',rule:'When a word ends in l and e, you hear a soft l sound at the end, like in tickle and giggle.',words:['tickle','giggle','wiggle','wobble'],check:[['tickle','tick','ticket'],['giggle','gig','gift'],['wobble','web','wolf']]},
  spell:['tickle','giggle','wobble'],starTip:'Giggle: gig... gle.',starDone:'You spelled giggle! Hee hee hee!',spellNext:'You spelled all three words! Tap Next. Who will win?',
  end:'You stopped the pillow fight, Princess Livia!',endArt:'bp4',reward:'bb_crown',rewardArt:BBRW('bb_crown'),rewardText:'You unlocked the<br>Thimble Crown!'}),
 BBL({title:'The Giant Cat',count:60,winText:'You counted all<br>the buttons!',addMin:10,
  pages:[{game:'phon'},
   {t:'Bobbin rolls off the table to explore the floor. "Look how big everything is!" Then the floor starts to shake. Thump, thump. Something huge and fluffy is coming. It is Mittens the cat!',a:'bc1'},
   {t:'Mittens sees Bobbin and wiggles her bottom. Then she pounces! Bobbin rolls away as fast as it can. "Help!" it shouts. "I am not a toy!"',a:'bc2'},
   {game:'count'},{game:'add'},
   {t:'Livia has an idea. She runs to a big ball of blue wool and gives it a huge push. The ball rolls across the floor, and its loose end bounces and jiggles.',a:'bc3'},
   {game:'spell'},
   {t:'Mittens sniffs the wool. Then she forgets all about Bobbin! She chases the wool round and round until she is puffed out. Then she curls up into a fluffy ball for a nap.',a:'bc4'},
   {t:'Bobbin gives Livia a big hug. "You saved me!" it says. "I will be good from now on." Livia smiles. "Really?" Bobbin grins. "Well... maybe a little bit good!"',a:'bc5'},
   {fact:true,t:'Did you know? Cats sleep for about twelve to sixteen hours every day. That is more than half of the whole day!',a:'bc4'}],
  countTip:'Mittens knocked 60 buttons on the floor! Count them down from 60.',countWin:'You counted all the buttons! Now let\'s do some button sums.',addTip:'Count the buttons, then tap the answer.',addWin:'Super sums! Tap Next. Can Livia save Bobbin?',
  phon:{pat:'ff',sound:'ff, as in fluff',rule:'At the end of a short word, f is often doubled: ff! It still says f, like in fluff and puff.',words:['fluff','puff','sniff','stuff'],check:[['fluff','flap','flip'],['puff','pup','pull'],['sniff','snip','snap']]},
  spell:['fluff','puff','sniff'],starTip:'Sniff: s... n... i... ff.',starDone:'You spelled sniff! Sniff, sniff!',spellNext:'You spelled all three words! Tap Next. Will Mittens stop?',
  end:'You saved Bobbin from the giant cat, Princess Livia!',endArt:'bc5',reward:'bb_bag',rewardArt:BBRW('bb_bag'),rewardText:'You unlocked the<br>Bobbin Handbag!'}),
 BBL({title:'The Grand Fashion Show',count:80,winText:'You counted all<br>the buttons!',addMin:12,
  pages:[{game:'phon'},
   {t:'Bobbin wants to say sorry to everyone for all the tricks. "I know!" says Bobbin. "Let\'s make Livia a special dress and have a fashion show!"',a:'bf1'},
   {t:'Snip cuts out patches of pink, blue and yellow. Snip, snip! Nora Needle dances in and out, sewing them all together. Bobbin gives all its pink thread, and Tape measures Livia. "Perfect!" says Tape.',a:'bf2'},
   {game:'count'},{game:'add'},
   {t:'The dress is ready! It has bright patches, a big pink bow and tiny buttons all down the front. Livia twirls, and the patches swirl around like a rainbow.',a:'bf3'},
   {game:'spell'},
   {t:'Everyone walks down the ribbon catwalk. Penny waddles, Tim and Tam skip, and Nora does a ballet leap. The button babies clap and cheer. Then Livia walks tall and proud.',a:'bf4'},
   {t:'At the end, Bobbin takes a bow and trips over its own thread! Bump! Everyone laughs, even Snip. "Thank you, Livia," says Bobbin. "You are the best friend a cotton reel could ever have!"',a:'bf5'},
   {fact:true,t:'Did you know? Patchwork means sewing lots of little pieces of cloth together. Long ago, people used old clothes to make beautiful patchwork quilts!',a:'bf3'}],
  countTip:'The catwalk has 80 button lights! Count them down from 80.',countWin:'You counted all the lights! Now let\'s do some button sums.',addTip:'Count the buttons, then tap the answer.',addWin:'Super sums! Tap Next to see the dress.',
  phon:{pat:'all',skip:'shall|allow|ally',sound:'all, as in tall',rule:'When a comes before ll, it makes an or sound: all! Like in tall and ball.',words:['tall','small','ball','wall'],check:[['tall','tell','till'],['small','smell','smile'],['ball','bell','bill']]},
  spell:['tall','small','ball'],starTip:'Small: s... m... all.',starDone:'You spelled small! As small as a button!',spellNext:'You spelled all three words! Tap Next for the fashion show.',
  end:'You were the star of the fashion show, Princess Livia!',endArt:'bf5',reward:'bb_shoes',rewardArt:BBRW('bb_shoes'),rewardText:'You unlocked the<br>Patchwork Shoes!'})
];

