const art={
 palace:(extra='')=>`<rect width="600" height="420" fill="#f6dca8"/><rect y="300" width="600" height="120" fill="#e3a45a"/><rect y="300" width="600" height="10" fill="#c98742"/>
  ${[70,530].map(x=>`<rect x="${x-24}" y="40" width="48" height="262" fill="#f3e5c4"/><rect x="${x}" y="40" width="24" height="262" fill="#dcc79c"/><rect x="${x-24}" y="90" width="48" height="10" fill="#2ec4b6"/><rect x="${x-24}" y="104" width="48" height="6" fill="#ffcf4a"/><rect x="${x-24}" y="250" width="48" height="10" fill="#1f3a93"/><path d="M${x-40} 40 Q${x} 0 ${x+40} 40Z" fill="#7fc48a"/><path d="M${x} 40 Q${x+20} 14 ${x+40} 40Z" fill="#5aa86a"/>`).join('')}
  <path d="M150 0 H450 V40 Q300 70 150 40Z" fill="#1f3a93"/><path d="M150 0 H450 V12 Q300 42 150 12Z" fill="#ffcf4a" opacity=".8"/>${extra}`,
 p1:()=>art.palace(`<ellipse cx="200" cy="372" rx="70" ry="10" fill="#b97a3a" opacity=".5"/><use href="#catS" x="140" y="232" width="120" height="140"/><ellipse cx="400" cy="395" rx="95" ry="12" fill="#b97a3a" opacity=".5"/><use href="#cleoS" x="320" y="100" width="190" height="298"/>`),
 p2:()=>art.palace(`<ellipse cx="300" cy="360" rx="190" ry="40" fill="#c2334a"/><ellipse cx="300" cy="356" rx="170" ry="32" fill="#e0405a"/><ellipse cx="300" cy="356" rx="150" ry="24" fill="none" stroke="#ffcf4a" stroke-width="5" stroke-dasharray="12 8"/>
  <g transform="translate(300 330)"><ellipse rx="70" ry="30" fill="#1c1830"/><circle cx="-50" cy="-12" r="26" fill="#1c1830"/><path d="M-70 -30 L-72 -54 L-56 -38Z M-34 -30 L-30 -54 L-44 -38Z" fill="#1c1830"/><path d="M-62 -12 Q-56 -8 -50 -12 M-46 -12 Q-40 -8 -34 -12" stroke="#ffd34a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M60 0 Q100 10 80 30" stroke="#1c1830" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-30 6 Q0 16 30 6" stroke="#ffcf4a" stroke-width="5" fill="none"/></g>
  <g font-family="Nunito,sans-serif" font-weight="900" fill="#1f3a93"><text x="230" y="250" font-size="30">z</text><text x="252" y="220" font-size="38">z</text><text x="280" y="184" font-size="48">Z</text></g>`),
 p3:()=>`<rect width="600" height="420" fill="#f2d39a"/><rect y="300" width="600" height="120" fill="#d99a52"/>
  ${PROP('prop_chest_egypt',55,175,170)}
  ${PROP('prop_vase',272,140,106)}
  <use href="#livS" x="410" y="150" width="110" height="206"/><use href="#cleoS" x="470" y="120" width="150" height="235"/>
  <g font-family="Nunito,sans-serif" font-weight="900" fill="#e0405a" font-size="56"><text x="130" y="150">?</text><text x="320" y="130">?</text></g>`,
 p4:()=>`<defs><linearGradient id="sk4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f0"/><stop offset="1" stop-color="#fde3a7"/></linearGradient></defs>
  <rect width="600" height="420" fill="url(#sk4)"/><circle cx="500" cy="70" r="40" fill="#fff0b0"/>
  
  <rect y="200" width="600" height="90" fill="#3d86c6"/><path d="M40 230 H120 M300 250 H400 M460 222 H520" stroke="#cfeeff" stroke-width="5" stroke-linecap="round"/>
  ${PROP('prop_boat',250,60,250)}
  <path d="M0 290 Q300 270 600 295 V420 H0Z" fill="#f4c27a"/>
  <use href="#livS" x="40" y="230" width="100" height="188"/><use href="#cleoS" x="110" y="200" width="140" height="219"/>`,
 p5:()=>`<rect width="600" height="420" fill="#9fdcf5"/><rect y="250" width="600" height="170" fill="#3d86c6"/>
  <path d="M-20 300 Q300 400 620 300 L620 420 H-20Z" fill="#a8622c"/><path d="M-20 300 Q300 400 620 300" stroke="#ffcf4a" stroke-width="8" fill="none"/>
  <path d="M480 300 V40" stroke="#5a2e14" stroke-width="10"/><path d="M488 46 Q600 140 488 260Z" fill="#fff6e0"/>
  <use href="#livS" x="120" y="110" width="150" height="282"/>
  <use href="#catS" x="270" y="232" width="120" height="140"/>
  <g transform="translate(370 330) rotate(-20)"><ellipse rx="34" ry="14" fill="#7ec8e3"/><path d="M30 0 L52 -14 L52 14Z" fill="#5aa9c8"/><circle cx="-20" cy="-3" r="3.5" fill="#1c1830"/></g>
  <g fill="#e0405a"><path d="M250 110 q-12 -16 0 -24 q12 8 0 24Z"/><path d="M250 110 q12 -16 0 -24" fill="#c2334a"/></g>
  <path d="M236 100 q-14 -14 -2 -26 q8 0 14 10 q6 -10 14 -10 q12 12 -2 26 l-12 12Z" fill="#f06292"/>`,
 p6:()=>`<rect width="600" height="420" fill="#2a1b5e"/><g fill="#fff6d6">${[[60,50],[140,90],[520,60],[460,120],[90,160],[560,190],[300,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>
  ${PROP('prop_catstatue',205,40,190)}
  <g fill="#ffcf4a" opacity=".85"><path d="M120 300 l8 -20 l8 20 l-8 -6Z"/><path d="M470 260 l8 -20 l8 20 l-8 -6Z"/></g>`
};
Object.assign(art,{
 q1:()=>`<defs><linearGradient id="skq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f0"/><stop offset="1" stop-color="#fde3a7"/></linearGradient></defs><rect width="600" height="420" fill="url(#skq)"/><circle cx="80" cy="70" r="36" fill="#fff0b0"/>
  <path d="M110 330 L320 50 L440 330Z" fill="#f7c66d"/><path d="M320 50 L440 330 L570 330Z" fill="#c47a3c"/><path d="M320 50 L305 72 L335 72Z" fill="#ffe9a8"/>
  <g stroke="#e3a95a" stroke-width="3"><path d="M260 130 H345"/><path d="M215 190 H370"/><path d="M170 250 H395"/></g>
  ${PROP('prop_tombdoor',245,214,132)}
  <path d="M0 318 Q300 298 600 322 V420 H0Z" fill="#f4c27a"/>
  <use href="#catS" x="215" y="262" width="70" height="82"/><path d="M190 300 H160 M196 318 H150" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  <use href="#livS" x="400" y="200" width="96" height="180"/><use href="#cleoS" x="460" y="168" width="130" height="204"/>`,
 q2:()=>`<defs><radialGradient id="glw" cx="0.55" cy="0.75" r="0.6"><stop offset="0" stop-color="#ffd76a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient></defs>
  <rect width="600" height="420" fill="#2a1b30"/><path d="M0 0 L220 120 V260 L0 420Z" fill="#8a6a4a"/><path d="M600 0 L380 120 V260 L600 420Z" fill="#75573c"/><path d="M0 420 L220 260 H380 L600 420Z" fill="#5a3e2e"/><path d="M0 0 H600 L380 120 H220Z" fill="#4a3426"/>
  <g fill="#ffcf4a" opacity=".55"><ellipse cx="70" cy="150" rx="18" ry="9"/><circle cx="70" cy="150" r="5" fill="#2a1b30"/><path d="M120 200 v40 M106 206 h28" stroke="#ffcf4a" stroke-width="6"/><ellipse cx="120" cy="196" rx="9" ry="11" fill="none" stroke="#ffcf4a" stroke-width="5"/><path d="M500 160 q20 -20 40 0 q-20 8 -40 0Z"/><path d="M470 240 l20 -30 l20 30Z"/></g>
  <g fill="#ffd34a"><ellipse cx="290" cy="225" rx="5" ry="6"/><ellipse cx="308" cy="225" rx="5" ry="6"/></g>
  <rect width="600" height="420" fill="url(#glw)"/>
  <use href="#livS" x="220" y="200" width="115" height="216"/>
  <g transform="translate(345 330)"><path d="M-30 6 Q0 22 30 6 L34 0 Q0 4 -26 2Z" fill="#c4783a"/><path d="M32 0 L48 -6 L44 4Z" fill="#a8622c"/><path d="M47 -8 Q42 -22 48 -32 Q55 -20 47 -8Z" fill="#ffcf4a"/><path d="M47 -10 Q45 -17 48 -24 Q51 -17 47 -10Z" fill="#fff3a0"/></g>`,
 q3:()=>`<rect width="600" height="420" fill="#c9955a"/><rect y="300" width="600" height="120" fill="#8a5a34"/><rect width="600" height="26" fill="#1f3a93"/><rect y="26" width="600" height="8" fill="#ffcf4a"/>
  <g fill="#7a4f2a" opacity=".5"><path d="M440 90 l18 -24 l18 24Z"/><circle cx="510" cy="80" r="12"/><path d="M540 70 v34 M528 78 h24" stroke="#7a4f2a" stroke-width="6"/></g>
  ${PROP('prop_tombdoor',-30,80,250)}
  ${PROP('prop_chest_egypt',232,196,190)}
  <use href="#catS" x="280" y="108" width="92" height="108"/>
  <use href="#livS" x="455" y="160" width="100" height="188"/>`,
 q4:()=>`<rect width="600" height="420" fill="#c9955a"/><rect y="300" width="600" height="120" fill="#8a5a34"/><circle cx="270" cy="230" r="170" fill="#ffd76a" opacity=".35"/>
  ${PROP('prop_chest_egypt',140,215,260)}
  ${PROP('prop_mask',203,66,140)}
  ${PROP('prop_ring',138,276,62)}
  ${PROP('prop_goblet',336,246,70)}
  ${[[110,120],[440,110],[200,80],[350,60],[470,230]].map(([x,y])=>star(x,y,2)).join('')}
  <use href="#livS" x="470" y="170" width="100" height="188"/>`,
 q5:()=>`<rect width="600" height="420" fill="#c9955a"/><rect y="300" width="600" height="120" fill="#8a5a34"/><rect width="600" height="26" fill="#1f3a93"/><rect y="26" width="600" height="8" fill="#ffcf4a"/>
  <use href="#cleoS" x="40" y="110" width="170" height="266"/>
  ${PROP('prop_mask',250,168,100)}
  <rect x="250" y="300" width="100" height="20" fill="#6b4a2e"/>
  <use href="#catS" x="410" y="160" width="110" height="128"/>
  ${PROP('prop_bowl',388,262,154)}`,
 q6:()=>`<defs><linearGradient id="skf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c4f9e"/><stop offset=".7" stop-color="#f07f7a"/><stop offset="1" stop-color="#ffc95c"/></linearGradient></defs>
  <rect width="600" height="420" fill="url(#skf)"/><circle cx="470" cy="250" r="50" fill="#fff0b0"/>
  <path d="M80 330 L300 60 L420 330Z" fill="#f7c66d"/><path d="M300 60 L420 330 L540 330Z" fill="#c47a3c"/>
  <path d="M0 325 Q300 305 600 330 V420 H0Z" fill="#eba862"/>
  <g transform="translate(120 340)" fill="#5a2e14"><ellipse cx="0" cy="-14" rx="18" ry="9"/><path d="M-8 -22 q4 -12 10 0Z"/><rect x="-14" y="-8" width="3" height="16"/><rect x="10" y="-8" width="3" height="16"/><path d="M16 -18 Q24 -34 30 -30" stroke="#5a2e14" stroke-width="5" fill="none"/><circle cx="31" cy="-31" r="4"/></g>`
});
const SHIP=(sail=true)=>`<path d="M-200 0 Q0 70 200 0 Q210 -16 230 -30 Q200 -6 0 -6 Q-200 -6 -230 -30 Q-210 -16 -200 0Z" fill="#8a4c1f"/><path d="M-200 0 Q0 50 200 0" stroke="#ffcf4a" stroke-width="7" fill="none"/><path d="M-230 -30 Q-250 -50 -236 -66 M230 -30 Q250 -50 236 -66" stroke="#ffcf4a" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="60" y="-50" width="90" height="44" fill="#f3e5c4"/><rect x="60" y="-56" width="90" height="8" fill="#2ec4b6"/>${sail?'<path d="M-10 -6 V-230" stroke="#5a2e14" stroke-width="8"/><path d="M-4 -222 Q90 -140 -4 -40Z" fill="#b388eb"/><path d="M-4 -222 Q40 -140 -4 -40Z" fill="#9c6fd8"/>':''}`;
const PALM_old=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q-6 -60 10 -120" stroke="#7b4a24" stroke-width="12" fill="none" stroke-linecap="round"/><g fill="#2f7a3e"><path d="M10 -120 Q-30 -140 -66 -110 Q-30 -126 10 -116Z"/><path d="M10 -120 Q50 -146 86 -108 Q46 -126 10 -116Z"/><path d="M10 -120 Q-10 -160 -46 -160 Q-10 -146 8 -118Z"/><path d="M10 -120 Q36 -166 66 -158 Q30 -146 12 -118Z"/></g></g>`;
const CROC=`<path d="M-180 10 Q-80 -26 40 -16 L170 -12 Q196 -4 170 8 L40 14 Q-80 30 -180 10Z" fill="#4f8f3a"/><g fill="#3f7a2e">${[-140,-110,-80,-50,-20,10].map(x=>`<circle cx="${x}" cy="-14" r="9"/>`).join('')}</g><circle cx="40" cy="-24" r="13" fill="#4f8f3a"/><circle cx="42" cy="-26" r="7" fill="#fff"/><circle cx="44" cy="-26" r="3.5" fill="#1c1830"/><path d="M60 0 Q115 8 170 -2" stroke="#2f5a22" stroke-width="3" fill="none"/><g fill="#fff">${[80,100,120,140].map(x=>`<path d="M${x} 1 l6 7 l6 -7Z"/>`).join('')}</g><circle cx="160" cy="-10" r="2.5" fill="#1c1830"/>`;
const SKY=id=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f0"/><stop offset="1" stop-color="#fde3a7"/></linearGradient></defs><rect width="600" height="420" fill="url(#${id})"/>`;
const WAVES_old=y=>`<g stroke="#cfeeff" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M40 ${y} h60 M260 ${y+30} h90 M470 ${y+8} h70 M140 ${y+60} h50"/></g>`;
Object.assign(art,{
 r1:()=>`${SKY('sk1')}<circle cx="520" cy="70" r="34" fill="#fff0b0"/><path d="M0 250 Q150 230 300 245 T600 240 V300 H0Z" fill="#7fcf6a"/>${PALM(60,262,.8)}${PALM(540,256,.7)}
  <rect y="280" width="600" height="140" fill="#3d86c6"/>
  <use href="#cleoS" x="150" y="180" width="102" height="160"/><use href="#livS" x="225" y="232" width="58" height="110"/>
  <g transform="translate(300 345) scale(.9)">${SHIP()}</g><use href="#catS" x="372" y="246" width="44" height="52"/>${WAVES(380)}`,
 r2:()=>`${SKY('sk2')}<path d="M0 250 Q150 232 300 246 T600 238 V300 H0Z" fill="#7fcf6a"/>
  <g stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"><path d="M40 120 Q100 100 160 120"/><path d="M70 170 Q140 150 210 170"/><path d="M30 210 Q90 196 140 210"/></g>
  <rect y="280" width="600" height="140" fill="#3d86c6"/>
  <use href="#cleoS" x="240" y="215" width="70" height="110"/><use href="#livS" x="305" y="245" width="44" height="82"/>
  <g transform="translate(400 330) scale(.75)">${SHIP()}</g>
  <path d="M110 320 Q150 220 200 318" stroke="#cfeeff" stroke-width="4" stroke-dasharray="4 10" fill="none"/>
  <g transform="translate(152 248) rotate(-20) scale(1.5)"><path d="M-22 0 Q-4 -18 16 0 Q-4 18 -22 0Z" fill="#ffb74d"/><path d="M14 0 L28 -12 L28 12Z" fill="#ff8a65"/><circle cx="-12" cy="-3" r="2.6" fill="#1c1830"/></g>
  <g fill="#cfeeff"><path d="M110 320 Q100 290 86 284 Q104 296 110 320Z"/><path d="M110 320 Q120 288 136 282 Q116 298 110 320Z"/><circle cx="92" cy="300" r="5"/><circle cx="132" cy="298" r="5"/></g>${WAVES(370)}`,
 r3:()=>`<rect width="600" height="130" fill="#9fdcf5"/><rect y="120" width="600" height="300" fill="#3d86c6"/>
  <g data-swap="fish"><g fill="#ffb74d"><path d="M-22 0 Q-4 -18 16 0 Q-4 18 -22 0Z"/><path d="M14 0 L28 -12 L28 12Z" fill="#ff8a65"/></g><g transform="translate(520 380) scale(-1.3 1.3)"><path d="M-22 0 Q-4 -18 16 0 Q-4 18 -22 0Z"/><path d="M14 0 L28 -12 L28 12Z" fill="#ff8a65"/></g></g></g>
  <g fill="none" stroke="#7cc0ea" stroke-width="4"><ellipse cx="430" cy="250" rx="40" ry="10"/><ellipse cx="430" cy="250" rx="70" ry="18"/></g>
  <path d="M0 236 H342 L300 420 H0Z" fill="#a8622c"/><path d="M0 236 H342" stroke="#8a4c1f" stroke-width="6"/><path d="M342 236 L300 420" stroke="#ffcf4a" stroke-width="12"/>
  <g stroke="#8a4c1f" stroke-width="3"><path d="M0 290 H330 M0 350 H316"/></g>
  <use href="#livS" x="40" y="150" width="110" height="206"/><use href="#catS" x="250" y="122" width="100" height="117"/>`,
 r4:()=>`<rect width="600" height="150" fill="#9fdcf5"/><rect y="140" width="600" height="280" fill="#3d86c6"/>
  <g transform="translate(110 200) scale(.8)">${SHIP(false)}</g>
  <use href="#catS" x="140" y="20" width="84" height="98"/><g stroke="#e0405a" stroke-width="5" stroke-linecap="round"><path d="M130 30 l-14 -12 M128 60 l-18 0 M234 30 l14 -12"/></g>
  <text x="250" y="70" font-family="Nunito,sans-serif" font-weight="900" font-size="60" fill="#e0405a">!</text>
  <g transform="translate(380 300)"><g data-swap="crocodile">${CROC}</g></g>
  <path d="M0 304 Q150 292 300 306 T600 300 V420 H0Z" fill="#3d86c6" opacity=".85"/>${WAVES(360)}`,
 r5:()=>`${SKY('sk5')}<rect y="250" width="600" height="170" fill="#3d86c6"/>
  <path d="M250 300 Q400 268 600 278 V420 H230 Q260 360 250 300Z" fill="#f4c27a"/>
  <g transform="translate(450 110)"><path d="M-130 180 L-110 0 H-20 L-10 180Z" fill="#e8c48a"/><path d="M130 180 L110 0 H20 L10 180Z" fill="#d9b070"/><rect x="-14" y="60" width="28" height="120" fill="#3a2212"/><rect x="-120" y="-2" width="240" height="14" fill="#ffcf4a"/><g fill="#b98a5a"><path d="M-90 50 l12 -18 l12 18Z"/><circle cx="-60" cy="90" r="8"/><path d="M70 40 v30 M60 48 h20" stroke="#b98a5a" stroke-width="5"/><ellipse cx="80" cy="110" rx="14" ry="7"/></g></g>
  <use href="#livS" x="290" y="200" width="96" height="180"/><path d="M372 230 l18 -26" stroke="#f1cdb6" stroke-width="12" stroke-linecap="round"/>
  <use href="#catS" x="390" y="296" width="62" height="72"/>
  <g transform="translate(120 330) scale(.6)"><g data-swap="crocodile">${CROC}</g></g><path d="M0 336 Q120 328 240 338 V420 H0Z" fill="#3d86c6" opacity=".85"/>`,
 r6:()=>`${PROP('prop_nilemap',118,6,364)}`
});
const CAMEL=`<path d="M-60 -10 Q-58 -50 -10 -50 Q0 -80 24 -54 Q56 -52 60 -14 Q30 4 -60 -10Z" fill="#c98a4a"/><path d="M50 -30 Q80 -50 76 -90 L92 -92 Q96 -60 66 -18Z" fill="#c98a4a"/><ellipse cx="92" cy="-94" rx="17" ry="10" fill="#c98a4a"/><circle cx="96" cy="-97" r="2.5" fill="#1c1830"/><path d="M82 -102 l-4 -8 l8 4Z" fill="#a8703a"/><g fill="#a8703a"><rect x="-48" y="-14" width="10" height="52" rx="4"/><rect x="-30" y="-12" width="10" height="50" rx="4"/><rect x="28" y="-14" width="10" height="52" rx="4"/><rect x="44" y="-16" width="10" height="54" rx="4"/></g><rect x="-30" y="-66" width="52" height="18" rx="7" fill="#e0405a"/><path d="M-30 -48 h52" stroke="#ffcf4a" stroke-width="4" stroke-dasharray="3 4"/>`;
const SUNDOOR=`${PROP('prop_sundoor',-82,-232,164)}<circle cx="0" cy="-150" r="8" fill="#e0405a" stroke="#fff" stroke-width="2"/>`;
const upper=(id,x,y,w,h,vb)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}"><use href="#${id}"/></svg>`;
Object.assign(art,{
 t1:()=>`${SKY('sk7')}<circle cx="90" cy="80" r="34" fill="#fff0b0"/><path d="M0 250 Q120 150 240 230 Q360 130 480 220 Q560 170 600 200 V300 H0Z" fill="#b98a5a"/><path d="M0 280 Q300 250 600 285 V420 H0Z" fill="#f4c27a"/>
  ${upper('cleoS',140,166,80,86,'0 0 300 320')}<g transform="translate(180 310)"><g data-swap="camel">${CAMEL}</g></g>
  ${upper('livS',388,202,60,76,'0 0 160 200')}<g transform="translate(420 330) scale(.9)"><g data-swap="camel">${CAMEL}</g></g><use href="#catS" x="350" y="236" width="40" height="47"/>`,
 t2:()=>`<defs><linearGradient id="nsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1240"/><stop offset="1" stop-color="#4b3a8c"/></linearGradient></defs><rect width="600" height="420" fill="url(#nsk)"/><circle cx="500" cy="60" r="26" fill="#fff6d6"/><g fill="#fff6d6">${[[60,40],[140,80],[250,30],[350,70],[420,40],[560,120],[30,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g><path d="M0 320 L0 120 Q150 40 300 90 Q450 30 600 110 V320Z" fill="#b98a5a"/><path d="M180 320 V120 Q300 70 420 120 V320Z" fill="#9a6e44"/>
  <g transform="translate(300 320) scale(.85)">${SUNDOOR}</g><path d="M0 316 Q300 300 600 318 V420 H0Z" fill="#f4c27a"/>
  <use href="#livS" x="70" y="230" width="84" height="158"/><use href="#cleoS" x="130" y="200" width="118" height="185"/><use href="#catS" x="470" y="300" width="60" height="70"/>`,
 t3:()=>`<rect width="600" height="420" fill="#9a6e44"/><g transform="translate(300 400) scale(1.9)">${SUNDOOR}</g>
  <use href="#catS" x="400" y="250" width="130" height="152"/><path d="M420 300 Q380 300 340 306" stroke="#1c1830" stroke-width="16" stroke-linecap="round" fill="none"/>
  <text x="200" y="250" font-family="Nunito,sans-serif" font-weight="900" font-size="54" fill="#fff" stroke="#e0405a" stroke-width="3">Click!</text>`,
 t4:()=>`<rect width="600" height="420" fill="#7a4f2a"/><circle cx="300" cy="240" r="260" fill="#ffd76a" opacity=".35"/><rect y="320" width="600" height="100" fill="#5a3a20"/>
  <g fill="#ffcf4a">${[[80,330,90],[220,350,120],[420,340,110],[540,330,80]].map(([x,y,w])=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="34"/>`).join('')}</g>
  <g fill="#e8a52a">${[[60,320],[100,330],[200,338],[240,344],[400,330],[440,340],[530,322]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="14" ry="6"/>`).join('')}</g>
  ${PROP('prop_goldvase',72,178,76)}
  ${PROP('prop_goldvase',442,160,92)}
  ${[[150,120],[300,90],[420,160],[250,200],[560,250],[50,140]].map(([x,y])=>star(x,y,2.2)).join('')}
  <use href="#livS" x="250" y="150" width="110" height="206"/>`,
 t5:()=>`<rect width="600" height="420" fill="#7a4f2a"/><circle cx="300" cy="200" r="200" fill="#ffd76a" opacity=".35"/><rect y="320" width="600" height="100" fill="#5a3a20"/>
  ${PROP('wings',140,40,320)}
  ${PROP('prop_chest_wings',168,200,264)}
  ${[[150,110],[450,100],[300,60],[500,220],[100,240]].map(([x,y])=>star(x,y,2)).join('')}
  <use href="#catS" x="440" y="250" width="80" height="94"/>`,
 t6:()=>`<rect width="600" height="420" fill="#c9955a"/><rect y="320" width="600" height="100" fill="#8a5a34"/><circle cx="355" cy="250" r="170" fill="#fff3a0" opacity=".3"/>
  <use href="#cleoS" x="50" y="120" width="165" height="258"/>
  <g transform="translate(271 134) scale(.7)">${ART.wings()}</g><use href="#livS" x="300" y="160" width="110" height="206"/>
  <g stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"><path d="M250 120 Q230 160 250 200"/><path d="M460 120 Q480 160 460 200"/></g>
  <use href="#catS" x="470" y="280" width="70" height="82"/>${[[280,90],[430,80],[520,180]].map(([x,y])=>star(x,y,2)).join('')}`,
 t7:()=>`<rect width="600" height="420" fill="#1f3a93"/><rect x="20" y="20" width="560" height="380" rx="20" fill="#2a4aa8" stroke="#ffcf4a" stroke-width="6"/>
  <g transform="translate(300 200) scale(1.25) translate(-120 -190)">${ART.wings()}</g>
  <path d="M286 170 Q270 300 262 360 H338 Q330 300 314 170Z" fill="#fbf6ea"/><circle cx="300" cy="150" r="24" fill="#d49563"/><path d="M276 146 Q276 120 300 118 Q324 120 324 146 L330 190 Q300 196 270 190Z" fill="#1b1530"/><circle cx="300" cy="150" r="22" fill="#d49563"/><path d="M278 140 Q300 124 322 140 L322 132 Q300 116 278 132Z" fill="#1b1530"/><circle cx="300" cy="96" r="18" fill="#e0405a"/><path d="M284 112 Q300 120 316 112" stroke="#ffcf4a" stroke-width="5" fill="none"/>
  <g fill="#ffcf4a" opacity=".7"><path d="M70 340 v40 M56 350 h28" stroke="#ffcf4a" stroke-width="6"/><ellipse cx="70" cy="336" rx="10" ry="12" fill="none" stroke="#ffcf4a" stroke-width="5"/><ellipse cx="530" cy="356" rx="20" ry="10"/><circle cx="530" cy="356" r="5" fill="#2a4aa8"/></g>`
});
const L1P=[
 {game:'phon'},
 {t:'Cleopatra is the queen of Egypt. She has a black cat. The cat is Max.',a:'p1'},
 {t:'Max naps on a big red mat in the palace. Then Max jumps up and runs off, quick!',a:'p2'},
 {game:'count'},
 {game:'add'},
 {t:'Cleopatra and Livia must find Max. They check in the box. They check in the pot. No Max!',a:'p3'},
 {t:'They run to the Nile. A ship sits on the sand. Is Max on the ship?',a:'p4'},
 {game:'spell'},
 {t:'Yes! Max is on the deck with a fish. He licks his lips. Livia hugs Max.',a:'p5'},
 {fact:true,t:'Did you know? Cats were very special in Ancient Egypt. Families loved their cats, and kept them to chase away mice and snakes.',a:'p6'}
];
const LEVELS=[
 {title:"Cleopatra's Lost Cat",pages:L1P,count:10,
  countTip:'Max ran past the pyramid builders! Help them count down from 10 to open the secret door.',countWin:'Amazing counting! Now Max is hungry. Let\'s do some fish sums.',
  addN:3,addMin:4,addMax:10,addSub:false,addTip:'Max is hungry for fish! Count the fish, then tap the answer.',addWin:'Great sums! Tap Next to keep looking for Max.',
  phon:{pat:'ck',sound:'k, as in duck',rule:'c and k are best friends! At the end of a short word, they team up to make one sound: ck, like in duck.',words:['back','duck','sock','kick'],check:[['back','bag','bat'],['duck','dug','dust'],['sock','sob','soft']]},
  spell:['ship','sand','Egypt'],starTip:"Here's a big one! You love talking about Egypt. Can you spell it?",starDone:'You spelled Egypt! Wait until you tell your class!',spellNext:'You spelled all three words! Tap Next to see if Max is on the ship.',
  end:'You found Max, Princess Livia!',endArt:'p5',reward:'tiara',rewardArt:()=>TIARA,rewardText:'You unlocked the Golden Lotus Tiara<br>and the Design Studio!'},
 {title:'Secrets of the Pyramid',count:25,
  pages:[
   {game:'phon'},
   {t:'Cleopatra and Livia go to the biggest pyramid in Egypt. It is as tall as a hill! Max the cat runs in with them. He wants to see what is inside.',a:'q1'},
   {t:'It is dim and chilly in the pyramid. Livia has a lamp to help them see. They step along a long, thin path. Drip, drip! Max does not like it much.',a:'q2'},
   {game:'count'},
   {game:'add'},
   {t:'At the end of the path, a door opens! Inside is a chest with a gold latch. Max jumps up and sits on top. Then he has a munch of his lunch, a fish snack!',a:'q3'},
   {t:'Livia lifts the lid of the chest. Gold! There is a mask, a ring and a cup. Such a lot of gold! It shines so much that it makes Livia blink.',a:'q4'},
   {game:'spell'},
   {t:'"This mask is from a pharaoh," says Cleopatra. "He was a king of Egypt long ago." Livia picks up the cup to check it. Max hops in and sits in it! They all giggle.',a:'q5'},
   {fact:true,t:'Did you know? Pyramids were built as tombs for pharaohs. The biggest one is the Great Pyramid. It took about 20 years to build!',a:'q6'}
  ],
  countTip:'The secret door has a number lock! Count down from 25 to open it. Be careful when you get to 20!',countWin:'The door is open! Max wants a snack first. Let\'s do some fish sums.',
  addN:3,addMin:5,addMax:12,addTip:'Count the fish, then tap the answer. Some fish might get eaten!',addWin:'Great sums! Tap Next to see what is inside.',
  phon:{pat:'ch',sound:'ch, as in chest',rule:'c and h hold hands and make a brand new sound: ch! It sounds like a little train: ch, ch, ch.',words:['chest','chip','lunch','much'],check:[['chip','ship','tip'],['lunch','lump','luck'],['chin','shin','tin']]},
  spell:['lamp','chest','pyramid'],starTip:'Pyramid is a big word! Listen carefully: pyr... a... mid.',starDone:'You spelled pyramid! That is a real explorer word!',spellNext:'You spelled all three words! Tap Next to see the treasure.',
  end:'You found the secret treasure, Princess Livia!',endArt:'q4',reward:'slippers',rewardArt:()=>`<svg viewBox="82 380 76 30">${ART.slippers()}</svg>`,rewardText:'You unlocked the<br>Jewelled Slippers!'},
 {title:'Sailing the Nile',count:55,winText:'We got away from<br>the crocodile!',
  pages:[
   {game:'phon'},
   {t:'Cleopatra has a royal ship with a big purple sail. Livia, Max and Cleopatra hop on and sail along the Nile. The sun is hot, but the wind is cool. Livia sits on the deck and waves to the fish.',a:'r1'},
   {t:'The wind fills the sail and the ship rushes along. Splash! A big fish jumps up out of the water. It shines in the sun, then dips back down with a splish and a splosh.',a:'r2'},
   {game:'add'},
   {t:'Max wants that fish! He sits at the edge of the ship and looks down into the water. His tail swishes from side to side. "Be careful, Max!" shouts Livia. "Do not fall in!"',a:'r3'},
   {t:'Just then, a crocodile swims up next to the ship. It has a long tail and lots of sharp teeth. Max dashes back in a rush and hides under a sheet! Cleopatra steers the ship away.',a:'r4'},
   {game:'count'},
   {t:'At last, the ship stops at a temple by the river. Livia and Max hop off onto the sand. The crocodile is still in the water, grinning. "Shoo, crocodile!" they shout, and it swims off with a splash.',a:'r5'},
   {game:'spell'},
   {fact:true,t:'Did you know? The Nile is one of the longest rivers in the world. Farmers grew food on the rich land next to it, and crocodiles lived in the water!',a:'r6'}
  ],
  phon:{pat:'sh',sound:'sh, as in ship',rule:'s and h together say sh, like when you ask someone to be quiet: shhh!',words:['ship','fish','shop','splash'],check:[['ship','sip','chip'],['fish','fist','fit'],['shed','sled','red']]},
  addMin:6,addMax:15,addTip:'The fish are jumping! Help Max count them, then tap the right answer.',addWin:'You did all the sums! Tap Next to see what Max does.',
  countTip:'Row away from the crocodile! Count the oars down from 55. Watch out when you get to 50!',countWin:'Phew! We got away. Tap Next to see where the ship stops.',
  spell:['fish','splash','temple'],starTip:'Temple is a big word. Listen: tem... ple.',starDone:'You spelled temple! Super spelling!',spellNext:'You spelled all three words! Tap Next for a Nile fact.',
  end:'You sailed the Nile, Princess Livia!',endArt:'r5',reward:'rainbow',rewardArt:()=>`<svg viewBox="40 152 160 216">${ART.rainbow()}</svg>`,rewardText:'You unlocked the<br>Sparkle Rainbow Dress!'},
 {title:'The Golden Tomb',count:100,winText:'The magic door opens!',
  pages:[
   {game:'phon'},
   {t:'One morning, Cleopatra and Livia ride camels high into the hills. The camels sway from side to side as they walk. Max sits on a camel too, and he holds on tight! The sun is hot and the sand is bright.',a:'t1'},
   {t:'They ride all day until it is night. The moon is out and the stars are shining. In the hills is a tomb with a big gold door. On the door is a bright gold sun with a red gem in the middle.',a:'t2'},
   {game:'read'},
   {t:'Livia pushes the door, but it is shut tight. "We need to find the right way in," says Cleopatra. Max sniffs the door. Then he taps the red gem with his paw. Click! Something is happening...',a:'t3'},
   {game:'count'},
   {game:'add'},
   {t:'The door swings open, and a light shines in. The tomb is full of gold! There are gold coins, gold pots and gold jars. Everything sparkles in the light. Livia has never seen such a sight!',a:'t4'},
   {t:'In the middle of the tomb is a big box. Livia lifts the lid with all her might. Inside it are golden wings, as bright as the sun! They have blue and green feathers on the tips.',a:'t5'},
   {game:'spell'},
   {t:'"These wings are for you, my clever girl," says Cleopatra with a smile. Livia puts them on and flaps them with all her might. She spins round and round. She feels like she can fly up to the sky!',a:'t6'},
   {fact:true,t:'Did you know? The Ancient Egyptians had a goddess called Isis. She was often painted with big, beautiful wings. Cleopatra liked people to think of her as Isis!',a:'t7'}
  ],
  readTip:'Read the words, then tap the picture that matches!',readWin:'You read them all! Tap Next to see the door.',
  countTip:'The gold door has a magic number lock. Count down from 100! This is a big one.',countWin:'You counted down from 100! Now some quick fish sums for Max.',
  addN:3,addMin:8,addMax:20,addTip:'Max found some fish in the hills! Count them, then tap the answer.',addWin:'Great sums! Tap Next to open the door.',
  phon:{pat:'igh',sound:'igh, as in night',rule:'When i, g and h are together, the g and h are quiet. They make the i say its name: igh! Like in night.',words:['night','light','high','bright'],check:[['light','lit','lift'],['night','nit','net'],['right','rat','rip']]},
  spell:['night','gold','Cleopatra'],starTip:'The biggest word of all... Cleopatra! Listen: Cle... o... pa... tra.',starDone:'You spelled Cleopatra! I am SO proud of you!',spellNext:'You spelled all three words! Tap Next to see the wings.',
  end:'You finished all of Ancient Egypt, Princess Livia!',endArt:'t6',reward:'wings',rewardArt:()=>`<svg viewBox="0 100 240 160">${ART.wings()}</svg>`,rewardText:'You unlocked the<br>Golden Goddess Wings!'}
];

const LV=[{n:"Cleopatra's Lost Cat",x:170,y:470},{n:'Secrets of the Pyramid',x:410,y:300},{n:'Sailing the Nile',x:640,y:430},{n:'The Golden Tomb',x:860,y:200}];
const EGMAP=$('msvg').innerHTML.replace('<g id="nodes"></g>','');
