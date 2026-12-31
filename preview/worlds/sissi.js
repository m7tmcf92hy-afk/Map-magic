const SIMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#cdeebf" stroke="#f7b6c8" stroke-width="10"/>
<path d="M14 150 L120 60 L210 140 L330 40 L450 140 L560 60 L690 150 L820 50 L986 150 V170 H14Z" fill="#b9c8dc"/><path d="M330 40 L304 66 L356 66Z M560 60 L536 84 L584 84Z M820 50 L794 76 L846 76Z M120 60 L100 78 L140 78Z" fill="#fff"/>
<g transform="translate(380 80)"><rect x="0" y="50" width="420" height="100" fill="#f7d774"/><rect x="150" y="20" width="120" height="130" fill="#f9dd84"/><path d="M140 22 L210 -6 L280 22Z" fill="#8a9a9a"/><rect x="-6" y="44" width="432" height="10" fill="#8a9a9a"/><g fill="#fff">${[20,60,100,300,340,380].map(x=>`<rect x="${x}" y="70" width="18" height="26" rx="8"/><rect x="${x}" y="108" width="18" height="26" rx="8"/>`).join('')}${[170,210,240].map(x=>`<rect x="${x}" y="40" width="16" height="24" rx="7"/><rect x="${x}" y="80" width="16" height="30" rx="7"/>`).join('')}</g><rect x="196" y="118" width="28" height="32" rx="12" fill="#6b4a2e"/></g>
<path d="M270 470 Q360 380 450 320 Q560 300 660 460 Q760 330 870 250" stroke="#f3e2c0" stroke-width="44" fill="none" stroke-linecap="round"/>
<path d="M270 470 Q360 380 450 320 Q560 300 660 460 Q760 330 870 250" stroke="#e6cfa4" stroke-width="6" fill="none" stroke-dasharray="2 20" stroke-linecap="round"/><path d="M870 250 Q960 380 880 500" stroke="#f3e2c0" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M870 250 Q960 380 880 500" stroke="#e6cfa4" stroke-width="6" fill="none" stroke-dasharray="2 20" stroke-linecap="round"/>
<g transform="translate(560 520)"><ellipse rx="70" ry="22" fill="#5fa8d9"/><ellipse rx="56" ry="15" fill="#9fd4f0"/><rect x="-8" y="-46" width="16" height="44" fill="#e8eef5"/><path d="M0 -50 Q-20 -66 -30 -40 M0 -50 Q20 -66 30 -40" stroke="#9fd4f0" stroke-width="5" fill="none"/></g>
<g>${[[150,250],[960,560],[760,560],[930,420],[740,190],[260,200]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="30" fill="#4fa257"/><circle cx="${x-14}" cy="${y+8}" r="20" fill="#3f8a46"/>`).join('')}</g>
<g>${[[430,596],[830,540],[110,560],[880,130]].map(([x,y])=>`<rect x="${x-40}" y="${y-14}" width="80" height="28" rx="14" fill="#56a85a"/>${[0,16,32,48,64].map((d,i)=>`<circle cx="${x-32+d}" cy="${y-2}" r="6" fill="${['#f48fb1','#e0405a','#fff6f0','#ffcf4a','#f48fb1'][i]}"/>`).join('')}`).join('')}</g>
<use href="#sissiS" x="40" y="330" width="120" height="188"/>`;

const BALL_old=()=>`<rect width="600" height="420" fill="#fff3dc"/>${[30,190,350,510].map(x=>`<rect x="${x}" y="40" width="60" height="230" rx="30" fill="#cfe6f5" stroke="#ffcf4a" stroke-width="6"/><rect x="${x+27}" y="40" width="6" height="230" fill="#ffcf4a" opacity=".6"/>`).join('')}${[120,280,440].map(x=>`<rect x="${x}" y="30" width="20" height="260" fill="#ffe7a8"/>`).join('')}<rect y="290" width="600" height="130" fill="#c98a4a"/><g stroke="#b37638" stroke-width="3">${[0,60,120,180,240,300,360,420,480,540].map(x=>`<path d="M${x} 290 L${x+40} 420"/>`).join('')}</g>`;
const CHAND_old=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -40 V0" stroke="#ffcf4a" stroke-width="3"/><path d="M-50 10 Q0 40 50 10" stroke="#ffcf4a" stroke-width="5" fill="none"/><path d="M-30 0 Q0 22 30 0" stroke="#ffcf4a" stroke-width="4" fill="none"/><g fill="#fff6c8">${[-50,-25,0,25,50].map(d=>`<circle cx="${d}" cy="${Math.abs(d)==50?10:Math.abs(d)==25?20:24}" r="6"/>`).join('')}</g><circle r="9" fill="#ffcf4a"/></g>`;
const CHAIR=(x,y)=>PROP('prop_chair',x-13,y+22-62*PROPIMG.prop_chair.r,62);
const TRAIN=`<path d="M330 300 Q420 320 470 370 Q520 400 590 404 L560 418 Q440 420 330 390Z" fill="#fffaf5" stroke="#eadde2" stroke-width="2"/>`;
Object.assign(art,{
 w1:()=>`<rect width="600" height="420" fill="#fbe3ec"/><g fill="#f7cfe0">${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${i*80}" y="0" width="34" height="300"/>`).join('')}</g><rect y="300" width="600" height="120" fill="#c98a4a"/>
  
  
  <use href="#dogS" x="40" y="300" width="90" height="90"/>
  <use href="#sissiS" x="210" y="70" width="210" height="329"/><use href="#livS2" x="370" y="170" width="110" height="206"/><path d="M380 220 Q360 190 350 160" stroke="#fbe1cf" stroke-width="12" stroke-linecap="round" fill="none"/>`,
 w2:()=>`${BALL()}${CHAND(300,40)}${TRAIN}${''+[[400,340],[460,370],[520,395],[370,320],[490,388]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(1.2)" d="M0 -6 L1.6 -1.6 6 0 1.6 1.6 0 6 -1.6 1.6 -6 0 -1.6 -1.6Z" fill="#ffcf4a"/>`).join('')}
  <use href="#sissiS" x="200" y="70" width="210" height="329"/>
  <g stroke="#f48fb1" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"><path d="M190 150 Q170 200 190 250"/><path d="M420 150 Q440 200 420 250"/></g>
  <use href="#livS2" x="40" y="180" width="110" height="206"/><g fill="#ffcf4a"><path transform="translate(170 120) scale(2)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#ffcf4a"/><path transform="translate(440 110) scale(2)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#ffcf4a"/></g>`,
 w3:()=>`<rect width="600" height="420" fill="#8a97ad"/><g fill="#6f7d95"><ellipse cx="120" cy="60" rx="110" ry="40"/><ellipse cx="300" cy="40" rx="130" ry="44"/><ellipse cx="500" cy="64" rx="120" ry="40"/></g>
  <g transform="translate(160 120)"><rect x="0" y="50" width="300" height="100" fill="#e8c96a"/><rect x="110" y="20" width="80" height="130" fill="#ebd078"/><path d="M100 22 L150 -4 L200 22Z" fill="#7a8686"/><g fill="#f4f4f4">${[20,60,220,260].map(x=>`<rect x="${x}" y="70" width="18" height="26" rx="8"/>`).join('')}</g></g>
  <rect y="270" width="600" height="150" fill="#6fae6a"/>
  <g stroke="#cfe3f5" stroke-width="3" stroke-linecap="round">${Array.from({length:44},(_,i)=>`<path d="M${(i*53)%600} ${(i*37)%300+20} l-6 16"/>`).join('')}</g>
  <use href="#dogS" x="250" y="280" width="110" height="110"/><g stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M240 330 h-40 M244 350 h-50"/></g>
  <g fill="#7a4f2a">${[[270,392],[300,396],[330,392]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="5"/>`).join('')}</g>`,
 w4:()=>`${BALL()}${CHAND(300,40)}${CHAIR(60,330)}${CHAIR(130,330)}${CHAIR(520,330)}${TRAIN}
  <g fill="#8a5a34">${[[420,350],[470,380],[440,372]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="12" ry="7"/>`).join('')}</g>
  <use href="#sissiS" x="200" y="70" width="210" height="329"/>
  <use href="#dogS" x="430" y="270" width="100" height="100"/><g stroke="#7cc0ea" stroke-width="4" stroke-linecap="round"><path d="M420 290 l-16 -10 M418 320 l-20 0 M540 290 l16 -10 M542 320 l20 0"/></g>
  <g fill="#7cc0ea">${[[400,270],[560,270],[410,340],[566,346],[470,250]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>
  <use href="#livS2" x="70" y="180" width="110" height="206"/><rect x="160" y="270" width="40" height="26" rx="4" fill="#fff" transform="rotate(-15 180 283)"/>`,
 w5:()=>`${BALL()}${CHAND(160,40,.8)}${CHAND(440,40,.8)}${CHAIR(500,330)}<use href="#dogS" x="490" y="320" width="70" height="70"/>
  <g transform="rotate(-6 300 230)"><use href="#sissiS" x="250" y="70" width="210" height="329"/></g><g transform="rotate(8 180 280)"><use href="#livS2" x="140" y="170" width="110" height="206"/></g>
  <path d="M232 260 Q262 250 290 270" stroke="#fbe1cf" stroke-width="12" stroke-linecap="round" fill="none"/>
  <g font-family="Nunito,sans-serif" font-weight="900" fill="#b0306a" font-size="40"><text x="100" y="130">♪</text><text x="470" y="150">♫</text><text x="380" y="80">♪</text></g>
  <g stroke="#f48fb1" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"><path d="M120 200 Q100 260 130 320"/><path d="M470 200 Q490 260 460 320"/></g>`,
 w6:()=>`${BALL()}${CHAND(300,40)}<g data-swap="dancers">${[[120,'#f48fb1','#3b1f4a'],[300,'#b388eb','#1f3a93'],[480,'#7cc0ea','#3b1f4a']].map(([x,c1,c2],i)=>`<g transform="translate(${x} 300) rotate(${i%2?6:-6})"><circle cx="-18" cy="-130" r="14" fill="#f6d4c0"/><path d="M-32 -116 L-40 -60 L-58 0 H6 L-4 -60 L-6 -116Z" fill="${c1}"/><circle cx="20" cy="-140" r="14" fill="#f6d4c0"/><rect x="8" y="-126" width="26" height="70" rx="8" fill="${c2}"/><rect x="10" y="-60" width="9" height="60" fill="${c2}"/><rect x="23" y="-60" width="9" height="60" fill="${c2}"/><path d="M-6 -100 L10 -104" stroke="#f6d4c0" stroke-width="7" stroke-linecap="round"/></g>`).join('')}</g>
  <g font-family="Nunito,sans-serif" font-weight="900" fill="#b0306a" font-size="36"><text x="30" y="120">♪</text><text x="540" y="110">♫</text></g>`
});
pics.rain=`<rect width="200" height="150" fill="#9aa7bd"/><g fill="#eef2f8"><ellipse cx="80" cy="50" rx="44" ry="26"/><ellipse cx="120" cy="44" rx="40" ry="28"/><ellipse cx="100" cy="62" rx="56" ry="22"/></g><g stroke="#5fa8d9" stroke-width="5" stroke-linecap="round">${[60,85,110,135,72,98,124].map((x,i)=>`<path d="M${x} ${i<4?94:114} l-6 14"/>`).join('')}</g>`;
pics.chain=`<rect width="200" height="150" fill="#fdf0f5"/><g fill="none" stroke="#ffcf4a" stroke-width="7">${[30,58,86,114,142,170].map((x,i)=>`<ellipse cx="${x}" cy="${60+Math.sin(i/5*Math.PI)*30}" rx="15" ry="9" transform="rotate(${i%2?90:0} ${x} ${60+Math.sin(i/5*Math.PI)*30})"/>`).join('')}</g><circle cx="100" cy="112" r="10" fill="#e0405a" stroke="#ffcf4a" stroke-width="4"/>`;
pics.vienna=`<rect width="200" height="150" fill="#bfe6f7"/><rect y="118" width="200" height="32" fill="#8fd18a"/><g transform="translate(150 70)"><circle r="40" fill="none" stroke="#c0392b" stroke-width="4"/>${[0,30,60,90,120,150].map(a=>`<path d="M${Math.cos(a*Math.PI/180)*40} ${Math.sin(a*Math.PI/180)*40} L${-Math.cos(a*Math.PI/180)*40} ${-Math.sin(a*Math.PI/180)*40}" stroke="#c0392b" stroke-width="2"/>`).join('')}<path d="M-20 48 L0 0 L20 48" stroke="#c0392b" stroke-width="4" fill="none"/></g><rect x="10" y="70" width="90" height="50" fill="#f7d774"/><rect x="40" y="50" width="30" height="70" fill="#f9dd84"/><path d="M36 52 L55 38 L74 52Z" fill="#8a9a9a"/>`;
const ITEM_ROSE={n:'roses',pet:'Fluff',vb:'0 0 50 60',svg:'<path d="M25 30 V58" stroke="#3f8a46" stroke-width="4"/><path d="M25 46 Q14 40 10 46 Q18 52 25 48Z" fill="#56a85a"/><circle cx="25" cy="20" r="15" fill="#e0405a"/><path d="M18 18 Q25 8 32 18 Q25 26 18 18Z" fill="#c2334a"/><path d="M14 24 Q25 34 36 24" stroke="#c2334a" stroke-width="2" fill="none"/>',
 add:(a,b)=>`${a} ${a===1?'rose is':'roses are'} in the vase. Livia puts in ${b} more. How many roses now?`,sub:(a,b)=>`There are ${a} roses in the vase. Fluff knocks out ${b}. How many are left?`};

const HORSE=(c,m,d)=>`<path d="M-68 -40 Q-98 -30 -90 12" stroke="${m}" stroke-width="12" fill="none" stroke-linecap="round"/><g fill="${d}"><rect x="-56" y="-14" width="11" height="54" rx="4"/><rect x="34" y="-14" width="11" height="54" rx="4"/></g><g fill="#2b1640"><rect x="-57" y="36" width="13" height="7" rx="2"/><rect x="33" y="36" width="13" height="7" rx="2"/></g><path d="M-70 -20 Q-70 -60 -20 -58 Q30 -62 60 -40 Q72 -30 64 -10 Q20 4 -60 0Z" fill="${c}"/><g fill="${c}"><rect x="-38" y="-14" width="11" height="54" rx="4"/><rect x="50" y="-16" width="11" height="56" rx="4"/></g><g fill="#2b1640"><rect x="-39" y="36" width="13" height="7" rx="2"/><rect x="49" y="36" width="13" height="7" rx="2"/></g><path d="M44 -44 Q60 -80 72 -100 L96 -94 Q84 -64 64 -20Z" fill="${c}"/><path d="M70 -104 Q100 -118 120 -92 Q122 -80 104 -82 Q88 -80 76 -86Z" fill="${c}"/><path d="M80 -106 l2 -14 l8 10Z" fill="${c}"/><circle cx="98" cy="-98" r="3.5" fill="#1c1830"/><path d="M48 -50 Q58 -86 78 -110" stroke="${m}" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="-26" y="-66" width="52" height="16" rx="6" fill="#e0405a"/>`;
const GOAT=`<path d="M-40 -10 Q-40 -40 0 -40 Q34 -40 36 -14 Q20 0 -36 0Z" fill="#fffaf4"/><g fill="#e8dccf"><rect x="-32" y="-6" width="8" height="34" rx="3"/><rect x="-16" y="-6" width="8" height="34" rx="3"/><rect x="14" y="-6" width="8" height="34" rx="3"/><rect x="26" y="-8" width="8" height="36" rx="3"/></g><path d="M28 -34 Q40 -56 56 -54 Q66 -46 60 -34 Q50 -26 34 -26Z" fill="#fffaf4"/><path d="M44 -54 Q40 -70 30 -72 M52 -54 Q54 -70 64 -72" stroke="#a08060" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="54" cy="-44" r="3" fill="#1c1830"/><path d="M58 -30 Q60 -18 54 -14" stroke="#e8dccf" stroke-width="6" fill="none"/><path d="M-40 -26 l-10 -6" stroke="#fffaf4" stroke-width="6" stroke-linecap="round"/>`;
const WOODS_old=()=>`<rect width="600" height="420" fill="#cfeaf7"/>${[[40,150,90],[150,120,100],[280,140,90],[420,110,110],[560,150,90]].map(([x,y,r])=>`<rect x="${x-10}" y="${y}" width="20" height="160" fill="#7a4f2a"/><circle cx="${x}" cy="${y}" r="${r*.7}" fill="#3f8a46"/><circle cx="${x-r*.35}" cy="${y+16}" r="${r*.45}" fill="#2f7a3e"/><circle cx="${x+r*.35}" cy="${y+10}" r="${r*.45}" fill="#4fa257"/>`).join('')}<rect y="290" width="600" height="130" fill="#7fbf6a"/><path d="M0 380 Q300 320 600 360 L600 400 Q300 360 0 420Z" fill="#b98a5a"/>`;
Object.assign(art,{
 x1:()=>`${WOODS()}${upper('sissiS',135,163,110,121,'0 0 300 330')}<g transform="translate(190 330)"><g data-swap="horse_black">${HORSE('#2b2230','#14101a','#1e1824')}</g></g>${upper('livS2',375,230,70,88,'0 0 160 200')}<g transform="translate(410 350) scale(.75)"><g data-swap="pony_grey">${HORSE('#b9b4c2','#6e6878','#9e98a8')}</g></g>`,
 x2:()=>`${WOODS()}<g fill="#8a6a4a" opacity=".7">${[[120,400],[250,372],[400,366],[520,374]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="26" ry="8"/>`).join('')}</g>
  ${upper('sissiS',240,190,100,110,'0 0 300 330')}<g transform="translate(290 340) scale(.9)"><g data-swap="horse_black">${HORSE('#2b2230','#14101a','#1e1824')}</g></g>${upper('livS2',440,257,60,75,'0 0 160 200')}<g transform="translate(470 360) scale(.65)"><g data-swap="pony_grey">${HORSE('#b9b4c2','#6e6878','#9e98a8')}</g></g>
  <use href="#dogS" x="80" y="300" width="80" height="80"/><text x="200" y="120" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#7a4f2a">clip clop!</text>`,
 x3:()=>`${WOODS()}<g transform="translate(300 370) scale(1.5)">${GOAT}</g>
  ${upper('livS2',57,228,66,82,'0 0 160 200')}<g transform="translate(90 340) scale(.7)"><g data-swap="pony_grey">${HORSE('#b9b4c2','#6e6878','#9e98a8')}</g></g><use href="#dogS" x="460" y="290" width="90" height="90"/>
  <g stroke="#e0405a" stroke-width="5" stroke-linecap="round"><path d="M450 300 l-16 -10 M448 324 h-20"/></g><text x="380" y="240" font-family="Nunito,sans-serif" font-weight="900" font-size="36" fill="#e0405a">Woof!</text>`,
 x4:()=>`<rect width="600" height="420" fill="#cfeaf7"/>${[[60,140],[540,140]].map(([x,y])=>`<rect x="${x-10}" y="${y}" width="20" height="130" fill="#7a4f2a"/><circle cx="${x}" cy="${y}" r="60" fill="#3f8a46"/>`).join('')}<rect y="250" width="600" height="40" fill="#7fbf6a"/><rect y="280" width="600" height="140" fill="#5fa8d9"/>
  <path d="M0 320 h600 M0 370 h600" stroke="#9fd4f0" stroke-width="4" stroke-dasharray="40 30"/>
  <g transform="translate(300 330)"><path d="M-90 -10 Q0 40 90 -10 Z" fill="#8a4c1f"/><path d="M-90 -10 H90" stroke="#ffcf4a" stroke-width="5"/></g>
  <use href="#livS2" x="220" y="180" width="80" height="150"/><use href="#sissiS" x="290" y="140" width="110" height="172"/>
  <use href="#dogS" x="460" y="300" width="80" height="80"/><g transform="translate(130 330) scale(.6)"><g data-swap="horse_black">${HORSE('#2b2230','#14101a','#1e1824')}</g></g>
  <path d="M0 336 Q300 320 600 338 V420 H0Z" fill="#5fa8d9" opacity=".7"/>`,
 x5:()=>`<rect width="600" height="420" fill="#cfeaf7"/><rect x="250" y="60" width="50" height="240" fill="#6b4226"/><circle cx="275" cy="70" r="140" fill="#3f8a46"/><circle cx="180" cy="100" r="80" fill="#2f7a3e"/><circle cx="380" cy="90" r="90" fill="#4fa257"/><rect y="290" width="600" height="130" fill="#7fbf6a"/>
  ${PROP('prop_picnic',175,229,250,' data-flat="1"')}
  <use href="#sissiS" x="110" y="150" width="140" height="219"/><use href="#livS2" x="350" y="200" width="90" height="170"/><use href="#dogS" x="440" y="310" width="70" height="70"/>`,
 x6:()=>`<rect width="600" height="420" fill="#cfeaf7"/><rect y="300" width="600" height="120" fill="#7fbf6a"/>${PROP('prop_jump',300,191,180)}
  <g transform="translate(300 230) rotate(-18)">${upper('sissiS',-105,-177,110,121,'0 0 300 330')}<g transform="translate(-50 -10)"><g data-swap="horse_black">${HORSE('#2b2230','#14101a','#1e1824')}</g></g></g>
  <g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M120 200 h-50 M130 230 h-60"/></g>`
});
pics.goat=`<rect width="200" height="150" fill="#cfeaf7"/><rect y="112" width="200" height="38" fill="#7fbf6a"/><g transform="translate(90 112) scale(1.3)">${GOAT}</g>`;
pics.boat=`<rect width="200" height="150" fill="#cfeaf7"/><rect y="90" width="200" height="60" fill="#5fa8d9"/><path d="M40 92 Q100 130 160 92Z" fill="#8a4c1f"/><path d="M40 92 H160" stroke="#ffcf4a" stroke-width="5"/><path d="M60 92 L130 60" stroke="#7a4f2a" stroke-width="5"/>`;
pics.horse=`<rect width="200" height="150" fill="#cfeaf7"/><rect y="118" width="200" height="32" fill="#7fbf6a"/><g transform="translate(80 108) scale(.75)"><g data-swap="horse_black">${HORSE('#8a5a34','#3a2212','#734a2a')}</g></g>`;
const ITEM_APPLE={n:'apples',pet:'Pip the pony',vb:'0 0 50 52',svg:'<path d="M25 14 Q10 6 6 22 Q4 44 20 48 Q25 46 30 48 Q46 44 44 22 Q40 6 25 14Z" fill="#e0405a"/><path d="M25 14 Q25 6 29 2" stroke="#6b4226" stroke-width="3" fill="none"/><path d="M28 8 Q38 2 40 10 Q32 12 28 8Z" fill="#56a85a"/><ellipse cx="16" cy="22" rx="4" ry="6" fill="#fff" opacity=".4"/>',
 add:(a,b)=>`Livia has ${a} ${a===1?'apple':'apples'} for the horses. Sissi gives her ${b} more. How many apples now?`,sub:(a,b)=>`There are ${a} apples. Pip the pony eats ${b}. How many are left?`};

const CASTLE=`<rect x="-180" y="-60" width="360" height="90" fill="#fff6e0"/><rect x="-60" y="-110" width="120" height="140" fill="#fffaf0"/><path d="M-60 -110 Q0 -170 60 -110Z" fill="#8a9a9a"/><circle cx="0" cy="-160" r="8" fill="#ffcf4a"/><path d="M-190 -60 L-180 -76 H180 L190 -60Z" fill="#c0503a"/><g fill="#9fc8e8">${[-160,-130,-100,80,110,140].map(x=>`<rect x="${x}" y="-44" width="16" height="26" rx="7"/>`).join('')}${[-40,-12,16].map(x=>`<rect x="${x}" y="-90" width="16" height="28" rx="7"/><rect x="${x}" y="-44" width="16" height="28" rx="7"/>`).join('')}</g><rect x="-14" y="0" width="28" height="30" rx="12" fill="#6b4a2e"/>`;
const LAMB=`<g fill="#fffaf4"><circle cx="-14" cy="0" r="14"/><circle cx="4" cy="-4" r="15"/><circle cx="20" cy="2" r="13"/><circle cx="2" cy="8" r="14"/></g><ellipse cx="-30" cy="4" rx="10" ry="8" fill="#3a3040"/><path d="M-36 0 Q-34 6 -28 6" stroke="#fff" stroke-width="1.5" fill="none"/><path d="M-26 -2 l3 2" stroke="#fff" stroke-width="2"/>`;
const NIGHT=id=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14103a"/><stop offset="1" stop-color="#3b2a7a"/></linearGradient></defs><rect width="600" height="420" fill="url(#${id})"/>`;
const SKYSTARS=n=>Array.from({length:n},(_,i)=>`<circle cx="${(i*97)%600}" cy="${(i*53)%240+10}" r="${i%3?1.6:2.6}" fill="#fff6d6"/>`).join('');
Object.assign(art,{
 y1:()=>`${SKY('sky1')}<path d="M0 230 Q150 180 300 220 T600 200 V300 H0Z" fill="#a8d48f"/><rect y="280" width="600" height="140" fill="#8fc87a"/><path d="M0 360 Q300 320 600 350 V390 Q300 360 0 400Z" fill="#c9a872"/>
  <g data-swap="carriage"><g transform="translate(150 350) scale(.55)"><g>${HORSE('#f3efe8','#c8bfb0','#ddd6cc')}</g></g><g transform="translate(230 352) scale(.55)"><g>${HORSE('#f3efe8','#c8bfb0','#ddd6cc')}</g></g>
  <g transform="translate(380 300)"><rect x="-80" y="-80" width="160" height="90" rx="30" fill="#fff6e0" stroke="#ffcf4a" stroke-width="7"/><rect x="-40" y="-64" width="56" height="44" rx="12" fill="#cfe6f5"/>${upper('livS2',-36,-66,48,48,'20 20 120 120')}<path d="M-90 -86 Q0 -120 90 -86" stroke="#ffcf4a" stroke-width="6" fill="none"/><circle cx="-50" cy="18" r="24" fill="#6b4226"/><circle cx="-50" cy="18" r="8" fill="#ffcf4a"/><circle cx="50" cy="18" r="24" fill="#6b4226"/><circle cx="50" cy="18" r="8" fill="#ffcf4a"/><path d="M-80 -10 L-150 20" stroke="#6b4226" stroke-width="5"/></g></g>
  <use href="#dogS" x="470" y="220" width="56" height="56"/><g font-family="Nunito,sans-serif" font-weight="900" fill="#3b1f4a"><text x="350" y="186" font-size="22">z</text><text x="366" y="168" font-size="28">z</text></g>`,
 y2:()=>`${SKY('sky2')}<g transform="translate(300 200) scale(.9)">${CASTLE}</g><rect y="230" width="600" height="190" fill="#8fc87a"/>
  <g transform="translate(520 240)"><rect x="-40" y="-30" width="80" height="60" fill="#c0392b"/><path d="M-48 -30 L0 -64 L48 -30Z" fill="#8a2a20"/><rect x="-14" y="0" width="28" height="30" fill="#7a2018"/></g>
  <ellipse cx="110" cy="300" rx="80" ry="22" fill="#5fa8d9"/>${[[60,380],[180,390],[420,390]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#f48fb1"/><circle cx="${x+14}" cy="${y+4}" r="7" fill="#e0405a"/><circle cx="${x+28}" cy="${y}" r="7" fill="#fff6f0"/>`).join('')}
  <g transform="rotate(-8 300 290)"><use href="#livS2" x="250" y="200" width="100" height="188"/></g><use href="#dogS" x="370" y="300" width="80" height="80"/><g stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M240 280 h-40 M236 310 h-30"/></g>`,
 y3:()=>`${NIGHT('ng3')}${SKYSTARS(30)}<circle cx="500" cy="70" r="30" fill="#fff6d6"/><rect y="280" width="600" height="140" fill="#2f5a3a"/><g transform="translate(110 260) scale(.7)">${CASTLE}</g>
  <circle cx="330" cy="250" r="110" fill="#ffd76a" opacity=".25"/><use href="#sissiS" x="260" y="110" width="160" height="251"/><g transform="translate(410 250)"><path d="M-12 0 H12 L8 22 H-8Z" fill="#ffcf4a"/><circle cy="-6" r="10" fill="#fff3a0"/></g>
  <use href="#livS2" x="430" y="200" width="100" height="188"/><text x="420" y="180" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#fff3a0">Fluff!</text>`,
 y4:()=>`<rect width="600" height="420" fill="#8a2a20"/><g stroke="#6e2018" stroke-width="4">${[60,130,200,270,340,410,480,550].map(x=>`<path d="M${x} 0 V300"/>`).join('')}</g><rect y="300" width="600" height="120" fill="#c9a050"/><circle cx="300" cy="260" r="200" fill="#ffd76a" opacity=".22"/>
  <path d="M170 360 Q220 270 300 280 Q380 270 430 360Z" fill="#e8c060"/><g stroke="#c9a050" stroke-width="3">${[200,240,280,320,360,400].map(x=>`<path d="M${x} 360 l10 -40"/>`).join('')}</g>
  <use href="#dogS" x="230" y="270" width="80" height="80"/><g transform="translate(350 316) scale(1.3)"><g data-swap="lamb">${LAMB}</g></g><g font-family="Nunito,sans-serif" font-weight="900" fill="#fff3a0"><text x="400" y="270" font-size="22">z</text><text x="414" y="252" font-size="28">z</text></g>
  <use href="#livS2" x="60" y="180" width="110" height="206"/><use href="#sissiS" x="460" y="130" width="140" height="219"/>`,
 y5:()=>`${NIGHT('ng5')}${SKYSTARS(60)}<path transform="translate(470 80) scale(3)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff3a0"/><circle cx="470" cy="80" r="40" fill="#fff3a0" opacity=".2"/>
  <rect y="300" width="600" height="120" fill="#1f3a2a"/><g transform="translate(120 300) scale(.6)" opacity=".85">${CASTLE}</g>
  <use href="#sissiS" x="250" y="110" width="170" height="266"/><path d="M380 170 Q420 130 450 100" stroke="#fde0d0" stroke-width="11" stroke-linecap="round" fill="none"/>
  <use href="#livS2" x="170" y="190" width="100" height="188"/><use href="#dogS" x="440" y="320" width="70" height="70"/>`,
 y6:()=>`${SKY('sky6')}<g transform="translate(300 250)">${CASTLE}</g><rect y="280" width="600" height="140" fill="#8fc87a"/>
  <g transform="translate(300 60)"><rect x="-1" y="0" width="3" height="60" fill="#6b4a2e"/><rect x="2" y="2" width="48" height="10" fill="#c0392b"/><rect x="2" y="12" width="48" height="10" fill="#fff"/><rect x="2" y="22" width="48" height="10" fill="#3f8a46"/></g>
  ${[[60,340],[160,360],[400,350],[500,340]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#f48fb1"/><circle cx="${x+18}" cy="${y+4}" r="9" fill="#e0405a"/><circle cx="${x+36}" cy="${y}" r="9" fill="#fff6f0"/>`).join('')}`
});
pics.star=`<rect width="200" height="150" fill="#1b1240"/><path transform="translate(100 75) scale(5)" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff3a0"/>${SKYSTARS(14).replace(/cx="(\d+)"/g,(m,x)=>`cx="${x/3}"`).replace(/cy="(\d+)"/g,(m,y)=>`cy="${y/2}"`)}`;
pics.farm=`<rect width="200" height="150" fill="#bfe6f7"/><rect y="104" width="200" height="46" fill="#8fc87a"/><g transform="translate(100 96)"><rect x="-44" y="-34" width="88" height="62" fill="#c0392b"/><path d="M-52 -34 L0 -72 L52 -34Z" fill="#8a2a20"/><rect x="-16" y="-4" width="32" height="32" fill="#7a2018"/><path d="M-16 -4 L16 28 M16 -4 L-16 28" stroke="#fff" stroke-width="3"/></g><g transform="translate(160 124) scale(.6)"><g data-swap="lamb">${LAMB}</g></g>`;
pics.garden=`<rect width="200" height="150" fill="#bfe6f7"/><rect y="90" width="200" height="60" fill="#8fc87a"/>${[30,70,110,150].map((x,i)=>`<path d="M${x} 130 V100" stroke="#3f8a46" stroke-width="4"/><circle cx="${x}" cy="96" r="12" fill="${['#f48fb1','#e0405a','#ffcf4a','#b388eb'][i]}"/><circle cx="${x}" cy="96" r="4" fill="#fff6d6"/>`).join('')}<rect x="168" y="70" width="10" height="60" fill="#7a4f2a"/><circle cx="173" cy="60" r="24" fill="#4fa257"/>`;
const ITEM_STAR={n:'stars',pet:'A cloud',subTip:'A cloud covered the faded stars. Count the ones that are left!',vb:'0 0 40 40',svg:'<path d="M20 2 L25 14 L38 15 L28 24 L31 37 L20 30 L9 37 L12 24 L2 15 L15 14Z" fill="#ffcf4a" stroke="#e89a1c" stroke-width="2" stroke-linejoin="round"/>',
 add:(a,b)=>`${a} ${a===1?'star is':'stars are'} shining in the sky. ${b} more come out. How many stars now?`,sub:(a,b)=>`There are ${a} stars in the sky. A cloud covers ${b}. How many can Livia still see?`};
const SLV=[{n:"Sissi's Star Pins",x:270,y:470},{n:'The Palace Ball',x:450,y:320},{n:'Riding in the Woods',x:660,y:460},{n:'The Summer Castle',x:870,y:250},{n:'The Royal Painter',x:880,y:500}];
const SLEVELS=[
 {title:"Sissi's Star Pins",count:20,countStyle:'pins',winText:'You found all<br>the pins!',item:ITEM_CAKE,
  pages:[
   {game:'phon'},
   {t:'Sissi is the empress of Austria. She lives in a palace with lots of big rooms and gold mirrors. Sissi has long, long hair. It is so long that it goes all the way down to her feet!',a:'u1'},
   {t:'Every morning, Sissi puts star pins in her hair. They twinkle like real stars. But today, the wind is strong. Swish! It blows the pins out of her hair and into the green garden. "Oh no!" says Sissi.',a:'u2'},
   {game:'count'},
   {game:'add'},
   {t:'Livia and Fluff the dog run into the garden to help. They look under a big tree. Fluff sniffs the grass with his little black nose. Then he sees something shiny by his feet. It is a star pin!',a:'u3'},
   {t:'Next, they peek in a deep pond. The water is cool and still. Livia sees three pins sitting on a green reed! She reaches out very carefully and picks them up. "Got them!" she says.',a:'u4'},
   {game:'spell'},
   {t:'Livia runs back to Sissi with all the star pins. She puts them back in Sissi\'s long hair, one by one. "You are so sweet!" says Sissi, and she gives Livia a big hug. Fluff wags his tail.',a:'u5'},
   {fact:true,t:'Did you know? Empress Sissi had hair so long it reached her feet. It took about three hours to brush and style it every day! She wore diamond stars in it.',a:'u6'}
  ],
  phon:{pat:'ee',sound:'ee, as in tree',rule:'Two e letters side by side make one long sound: ee! It sounds like a happy squeal: eeee!',words:['tree','green','feet','sweet'],check:[['feet','fat','fit'],['seen','sun','sin'],['sweet','swat','swim']]},
  countTip:'Swish! The pins fell in a heap. Count down from 20 to find them all!',countWin:'You found the pins! Now it is picnic time. Let\'s do some cake sums.',
  addN:3,addMin:8,addMax:20,addTip:'Sissi is having a picnic! Count the cakes, then tap the answer.',addWin:'Yummy sums! Tap Next to look for more pins.',
  spell:['tree','queen','Sissi'],starTip:'Can you spell Sissi? Listen: Sis... si. It has a double s!',starDone:'You spelled Sissi! She is so happy!',spellNext:'You spelled all three words! Tap Next to give back the pins.',
  end:'You found all of Sissi\'s star pins, Princess Livia!',endArt:'u5',reward:'stars',rewardArt:()=>`<svg viewBox="70 20 100 66">${ART.stars()}</svg>`,rewardText:'You unlocked the<br>Diamond Star Hairpins!'},
 {title:'The Palace Ball',count:43,countStyle:'clock',winText:'Bong! The ball<br>can begin!',item:ITEM_ROSE,
  pages:[
   {game:'phon'},
   {t:'Tonight there is a grand ball at the palace in Vienna. Sissi is getting ready in her room. Livia helps her put the star pins in her long hair. Fluff waits by the door and wags his tail.',a:'w1'},
   {t:'Sissi puts on her gown. It is white, with gold stars painted on it, and it has a long train that trails along the floor. "You look like a fairy queen!" says Livia. Sissi smiles and twirls.',a:'w2'},
   {game:'count'},
   {game:'add'},
   {t:'But oh no! It starts to rain. Drip, drip, drip! The rain falls on the garden, and all the guests run inside. Fluff runs in from the rain too, with a wet tail and muddy paws.',a:'w3'},
   {t:'Fluff shakes himself dry, and drops of rain spray all over the gold chairs! Splat! Some mud lands on Sissi\'s long train. "Oh, Fluff!" says Sissi. Livia gets a cloth and wipes the stain away.',a:'w4'},
   {game:'spell'},
   {t:'At last the music starts, and everyone begins to dance. Sissi and Livia twirl round and round in a waltz. Fluff waits under a chair, wagging his tail. It is the best ball in all of Vienna!',a:'w5'},
   {fact:true,t:'Did you know? Vienna is famous for a dance called the waltz. People spin round and round in pairs. Balls in Vienna can go on all night long, and people still go to them today!',a:'w6'}
  ],
  phon:{pat:'ai',skip:'air',sound:'ai, as in rain',rule:'When a and i are side by side, the i is quiet. It helps the a say its name: ai! Like in rain.',words:['rain','train','tail','paint'],check:[['rain','ran','rat'],['tail','tall','tell'],['wait','wet','what']]},
  countTip:'The palace clocks are about to strike! Put the clocks in order, counting down from 43, to start the ball. Watch out when you get to 40!',countWin:'Bong! The ball can begin. First, let\'s help with the roses.',
  addN:3,addMin:9,addMax:20,addTip:'Livia is putting roses in a vase. Count them, then tap the answer.',addWin:'Lovely sums! Tap Next to see what happens at the ball.',
  spell:['rain','chain','Vienna'],starTip:'Vienna is where Sissi lives. Listen: Vi... en... na. It has a double n!',starDone:'You spelled Vienna! Sissi is so proud!',spellNext:'You spelled all three words! Tap Next to start the dancing.',
  end:'You danced at the palace ball, Princess Livia!',endArt:'w5',reward:'stargown',rewardArt:()=>`<svg viewBox="40 152 160 216">${ART.stargown()}</svg>`,rewardText:'You unlocked<br>Sissi\'s Star Gown!'},
 {title:'Riding in the Woods',count:62,countStyle:'shoe',winText:'Clip clop!<br>We made it!',item:ITEM_APPLE,
  pages:[
   {game:'phon'},
   {t:'Sissi loves to ride horses more than anything. Today she takes Livia riding in the woods. Sissi rides her big black horse, and Livia rides Pip, a little grey pony. They both wear warm coats.',a:'x1'},
   {t:'They trot along a long road under the tall oak trees. The road is soaked and muddy from the rain. Clip clop, clip clop! Fluff runs behind them, barking with joy.',a:'x2'},
   {game:'count'},
   {game:'add'},
   {t:'Suddenly, a goat stands in the middle of the road! It will not move. "Shoo, goat!" says Livia, but the goat just munches the grass. Then Fluff barks, and the goat trots off into the woods.',a:'x3'},
   {t:'Next they come to a stream. There is a little boat tied to a post. Sissi helps Livia float across in the boat, while the horses splash through the water. Fluff floats too, paddling hard!',a:'x4'},
   {game:'spell'},
   {t:'At last they reach a big oak tree and stop for a picnic. They have hot toast with jam, and the horses munch on oats. Sissi smiles. "Riding in the woods is the best!" she says.',a:'x5'},
   {fact:true,t:'Did you know? Empress Sissi was one of the best horse riders in all of Europe. She rode for hours every day and even jumped over big fences. She loved her horses very much!',a:'x6'}
  ],
  phon:{pat:'oa',sound:'oa, as in boat',rule:'When o and a are side by side, the a is quiet. It helps the o say its name: oa! Like in boat.',words:['boat','goat','road','coat'],check:[['boat','bat','bit'],['road','rod','red'],['coat','cot','cat']]},
  countTip:'The horses need new horseshoes! Count the horseshoes down from 62 to get ready for the woods. Watch out when you get to 60!',countWin:'Clip clop, we made it! Now let\'s feed the horses some apples.',
  addN:3,addMin:9,addMax:20,addTip:'Count the apples, then tap the answer.',addWin:'Great sums! Tap Next to keep riding.',
  spell:['goat','boat','horse'],starTip:'Horse has a quiet e at the end. Listen: h... or... s.',starDone:'You spelled horse! Sissi would love that!',spellNext:'You spelled all three words! Tap Next for the picnic.',
  end:'You went riding with Sissi, Princess Livia!',endArt:'x5',reward:'petcrown',rewardArt:()=>`<svg viewBox="0 0 120 100"><image href="${PARTIMG.petcrown.u}" x="10" y="10" width="100" height="80"/></svg>`,rewardText:'You unlocked the<br>Little Gold Crown!'},
 {title:'The Summer Castle',count:78,countStyle:'flower',winText:'You made it to<br>the garden!',item:ITEM_STAR,
  pages:[
   {game:'phon'},
   {t:'Every summer, Sissi goes to her castle in Hungary. This year she takes Livia and Fluff with her. They ride in a royal coach pulled by four white horses. The castle is far, far away, so Livia has a nap.',a:'y1'},
   {t:'The castle has a big park with a lovely garden. There are tall trees, a pond, and a farm with a red barn. "Let\'s play in the park!" says Livia, and she starts to run. Fluff darts after her, barking.',a:'y2'},
   {game:'count'},
   {game:'add'},
   {t:'But when it starts to get dark, Fluff is not there! "Fluff! Fluff!" calls Livia. They look in the garden and by the pond. Sissi gets a lamp, and they walk to the farm to look in the barn.',a:'y3'},
   {t:'In the barn, they hear a soft bark. There is Fluff, curled up in the hay next to a little lamb! The lamb is fast asleep. Livia gives Fluff a big hug. "You gave me such a fright!" she says.',a:'y4'},
   {game:'spell'},
   {t:'Back at the castle, they sit outside in the dark. The sky is full of stars. Sissi points up. "Look, Livia, that star is the brightest one. It is our star." It is the best summer ever!',a:'y5'},
   {fact:true,t:'Did you know? Empress Sissi loved Hungary so much that she learned to speak Hungarian. The people of Hungary gave her a castle called Gödöllő, and she spent many happy summers there.',a:'y6'}
  ],
  phon:{pat:'ar',sound:'ar, as in star',rule:'When a and r are together, they make a new sound: ar! It sounds like a pirate saying arrr. Like in star.',words:['star','park','farm','dark'],check:[['star','stir','stay'],['park','pack','peek'],['farm','firm','fan']]},
  countTip:'Plant the flowers in the castle garden, counting down from 78. Watch out when you get to 70!',countWin:'You made it to the garden! Now let\'s count the stars.',
  addN:3,addMin:10,addMax:20,addTip:'The stars are coming out! Count them, then tap the answer.',addWin:'Starry sums! Tap Next to see what happens.',
  spell:['star','farm','garden'],starTip:'Garden has the ar sound in it. Listen: gar... den.',starDone:'You spelled garden! You are a super speller!',spellNext:'You spelled all three words! Tap Next to see the stars.',
  end:'You had the best summer ever with Sissi, Princess Livia!',endArt:'y5',reward:'cape',rewardArt:()=>`<svg viewBox="20 160 200 250">${ART.cape()}</svg>`,rewardText:'You unlocked the<br>Starry Night Cape!'},
 {title:'The Royal Painter',count:50,countStyle:'star',winText:'You found all<br>the stars!',item:ITEM_ROSE,
  pages:[
   {game:'phon'},
   {t:'Today is a big day at the palace. The royal painter is coming to paint a picture of Empress Sissi. But oh no! The painter is sick in bed. "Achoo!" he sneezes. "I cannot come today!"',a:'pa1'},
   {t:'Sissi looks sad. "Who will paint my picture now?" Livia jumps up. "I can paint!" she says. She gets a big brush and lots of paint pots, red and blue and yellow, and sets up the easel.',a:'pa2'},
   {game:'count'},
   {game:'add'},
   {t:'Then Fluff wags his tail, and splash! He knocks over the blue paint. Fluff runs across the floor and leaves blue paw prints everywhere. "Oh, Fluff!" laughs Livia. "Now you are a painter too!"',a:'pa3'},
   {t:'Sissi sits on a red chair and waits very still. Livia paints her long brown hair, her white dress, and the twinkly stars in her hair. She paints a big smile, too. It takes a long time, but Livia does not give up.',a:'pa4'},
   {game:'spell'},
   {t:'At last, the painting is done! Sissi claps her hands. "It is the best painting in the whole palace!" She puts it in a gold frame on the wall. Even Fluff\'s blue paw print is in the corner.',a:'pa5'},
   {fact:true,t:'Did you know? A painter called Franz Winterhalter painted a famous picture of Empress Sissi in a white dress with diamond stars in her hair. You can still see it in Vienna today!',a:'u6'}
  ],
  phon:{pat:'ai',sound:'ai, as in paint',rule:'When a and i are together, they say their name: ai! Like in paint and rain.',words:['paint','wait','tail','rain'],check:[['paint','pant','point'],['wait','wit','want'],['tail','tall','tell']]},
  countTip:'Count the stars for Sissi\'s hair, all the way to 50!',countWin:'You found all the stars! Now let\'s count the paint pots.',
  addN:3,addMin:8,addMax:20,addTip:'Count the paint pots, then tap the answer.',addWin:'Super sums! Tap Next to see what Fluff does.',
  spell:['paint','tail','wait'],starTip:'Paint has ai in the middle. Listen: p... ai... n... t.',starDone:'You spelled paint! What a clever painter!',spellNext:'You spelled all three words! Tap Next to see the painting.',
  end:'You painted Empress Sissi, Princess Livia!',endArt:'pa5',reward:'art-livpaint',rewardArt:()=>`<svg viewBox="0 0 200 140"><g font-size="56" text-anchor="middle"><text x="70" y="90">🎨</text><text x="140" y="96">🖌️</text></g></svg>`,rewardText:'You unlocked the<br>magic paints! Find them<br>in the dress-up room.'}
];

