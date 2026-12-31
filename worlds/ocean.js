const SEANAMES=['isopod','tripod','frilledshark','vampire','barreleye','blobfish','angler','spermwhale','bluewhale','gulper','dumbo','goblinshark','giantsquid','platecarpus','tylo','krono','dunk','whaleshark','tigershark','plesio','elasmo','lio','mosa','ichthyo','megalodon','gwhite','thresher','cookie','squid','orca','archelon'];
const ITEM_SEAFISH=Object.assign({},ITEM_FISH,{pet:'Pip',add:(a,b)=>`Pip has ${a} ${a===1?'fish':'fish'}. He catches ${b} more. How many fish now?`,sub:(a,b)=>`Pip has ${a} fish. He eats ${b}. How many are left?`,subTip:'Pip ate the faded fish. Count the ones that are left!'});
const ROBJ_O={
 weed:{rels:['in','by'],top:84,d:`${[-40,-20,0,20,40].map((x,i)=>`<path d="M${x} 140 Q${x-14} 116 ${x} 96 Q${x+12} 76 ${x-4} ${56+i%2*12}" stroke="${i%2?'#3f9a5a':'#5fb86a'}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}`},
 rock:{rels:['on','by'],top:84,d:`<path d="M-60 140 Q-66 100 -26 86 Q20 76 52 96 Q70 118 60 140Z" fill="#8a96a8"/><path d="M8 140 Q30 112 52 96 Q70 118 60 140Z" fill="#6e7a8c"/><circle cx="-20" cy="110" r="6" fill="#f48fb1"/><circle cx="-8" cy="104" r="4" fill="#ffb74d"/>`},
 shell:{rels:['on','by'],top:96,d:`<path d="M0 140 L-56 108 Q-40 82 0 80 Q40 82 56 108Z" fill="#f7c8b8" stroke="#d98a7a" stroke-width="3"/><path d="M0 140 L-30 86 M0 140 L0 80 M0 140 L30 86 M0 140 L-48 98 M0 140 L48 98" stroke="#e8a898" stroke-width="3"/>`},
 wreck:{rels:['in','by'],top:104,d:`<path d="M-70 106 L70 106 L56 140 L-56 140Z" fill="#8a5a34"/><path d="M-70 106 L70 106" stroke="#6b4226" stroke-width="5"/><path d="M-60 118 H60 M-58 128 H58" stroke="#6b4226" stroke-width="3"/><path d="M-30 106 L-24 60 L-18 106Z" fill="#6b4226"/><path d="M-24 64 L10 74 L-24 88Z" fill="#e8e0d0" opacity=".8"/>`}
};
const SEABG=`<defs><linearGradient id="seag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd4f2"/><stop offset="1" stop-color="#2f7ab0"/></linearGradient></defs><rect width="400" height="300" fill="url(#seag)"/><g fill="#fff" opacity=".18"><path d="M60 0 L100 0 L40 300 L20 300Z"/><path d="M200 0 L230 0 L180 300 L160 300Z"/></g><path d="M0 250 Q200 230 400 250 V300 H0Z" fill="#f3e2b0"/><g stroke="#3f9a5a" stroke-width="8" fill="none" stroke-linecap="round"><path d="M30 260 Q20 220 34 190 Q44 160 30 130"/><path d="M370 260 Q384 220 368 190"/></g><g fill="none" stroke="#fff" stroke-width="2" opacity=".6"><circle cx="320" cy="80" r="8"/><circle cx="334" cy="56" r="5"/><circle cx="80" cy="60" r="6"/></g>`;
const SEA_old=()=>`<defs><linearGradient id="seag2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9adcf5"/><stop offset="1" stop-color="#2f7ab0"/></linearGradient></defs><rect width="600" height="420" fill="url(#seag2)"/><g fill="#fff" opacity=".15"><path d="M90 0 L150 0 L70 420 L40 420Z"/><path d="M330 0 L370 0 L300 420 L270 420Z"/></g><path d="M0 370 Q300 340 600 370 V420 H0Z" fill="#f3e2b0"/><g stroke="#3f9a5a" stroke-width="10" fill="none" stroke-linecap="round"><path d="M40 380 Q24 330 44 290 Q60 250 40 210"/><path d="M70 384 Q86 340 70 300"/><path d="M560 380 Q576 330 556 290"/></g><g fill="none" stroke="#fff" stroke-width="3" opacity=".6"><circle cx="500" cy="90" r="10"/><circle cx="520" cy="60" r="6"/><circle cx="140" cy="80" r="7"/></g>`;
const SHELLY=(x,y,w)=>`<use href="#turtS" x="${x}" y="${y}" width="${w}" height="${w*.85}"/>`;
Object.assign(art,{
 o1:()=>`${SEA()}${SHELLY(180,140,240)}<text x="60" y="110" font-family="Nunito,sans-serif" font-weight="900" font-size="36" fill="#fff">Splash!</text>`,
 o2:()=>`${SEA()}${D('plesio',240,120,320,{size:1.45})}${SHELLY(30,220,170)}`,
 o3:()=>`${SEA()}${D('plesio',260,180,260,{size:1.45})}${SHELLY(70,200,170)}<g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M300 60 v50 M300 110 l-14 -14 M300 110 l14 -14"/></g>`,
 o4:()=>`${SEA()}${D('mosa',170,40,420,{size:1.35})}<g stroke="#3f9a5a" stroke-width="12" fill="none" stroke-linecap="round">${[60,90,120,150].map(x=>`<path d="M${x} 380 Q${x-14} 330 ${x} 290"/>`).join('')}</g>${D('plesio',50,280,120,{size:1.45})}<use href="#turtS" x="120" y="300" width="80" height="68"/>`,
 o5:()=>`${SEA()}${D('elasmo',190,50,390,{size:1.35})}${D('plesio',40,240,190,{size:1.45})}${SHELLY(430,280,120)}`,
 o6:()=>`${SEA()}${D('elasmo',60,10,500,{size:1.35})}${PROP('prop_car',415,291,120)}`
});
const OLEVEL1={title:'The Deep Blue Sea',count:20,countStyle:'shell',winText:'You found all<br>the shells!',item:ITEM_SEAFISH,noBig:true,pet:{id:'pipS',n:'Pip',w:100,h:62},names:['plesio','elasmo','lio','mosa','ichthyo','megalodon','gwhite','squid','orca','archelon'],
  pages:[
   {t:'Shelly the sea turtle swims in the sea. Splash!',a:'o1'},
   {t:'She meets Pip the Plesiosaurus. He has four flippers.',a:'o2'},
   {game:'count'},
   {game:'add'},
   {t:'"I am lost," says Pip. They swim down to find his mum.',a:'o3'},
   {game:'name'},
   {t:'A big Mosasaurus swims up! Pip and Shelly hide in the weeds.',a:'o4'},
   {game:'read'},
   {t:'"Mum!" says Pip. She is an Elasmosaurus. Big hug!',a:'o5'},
   {fact:true,t:'Did you know? Elasmosaurus had a neck longer than a car!',a:'o6'}
  ],
  countTip:'Pip dropped his shells! Count them down from 20 to find them all.',countWin:'You found the shells! Now let\'s count some fish with Pip.',
  addN:3,addMin:1,addMax:9,addTip:'Pip loves fish! Count the fish, then tap the answer.',addWin:'Great sums! Tap Next. Can they find Pip\'s mum?',
  nameTip:'Which sea creature is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your sea creatures! Tap Next. Who is coming?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You found a sea reptile, Ronan!',endArt:'o5',reward:'dino-plesio',rewardArt:()=>`<svg viewBox="10 20 290 180">${drawDino('plesio',{size:1.45})}</svg>`,rewardText:'You found a<br>Plesiosaurus!'};

const ITEM_SHRIMP={n:'shrimp',pet:'Cookie',vb:'0 0 50 40',svg:'<path d="M8 22 Q10 6 28 6 Q44 8 44 22 Q40 30 30 28 Q34 20 26 16 Q18 16 18 26 Q12 30 8 22Z" fill="#ff8a6a"/><path d="M14 18 Q20 10 30 12 M18 24 Q24 18 32 20" stroke="#e05a3a" stroke-width="2" fill="none"/><circle cx="38" cy="14" r="2.5" fill="#2a1a10"/><path d="M42 10 Q50 2 48 0 M44 12 Q52 8 50 4" stroke="#e05a3a" stroke-width="1.5" fill="none"/><path d="M8 22 L0 18 L2 30Z" fill="#ff8a6a"/>',
 add:(a,b)=>`Cookie has ${a} shrimp. She finds ${b} more. How many shrimp now?`,sub:(a,b)=>`Cookie has ${a} shrimp. She eats ${b}. How many are left?`,subTip:'Cookie ate the faded shrimp. Count the ones that are left!'};
const CORAL=()=>`${[[110,370,'#ff7a8a'],[180,380,'#ff9f2e'],[430,372,'#f48fb1'],[520,380,'#ff7a5a']].map(([x,y,c])=>`<g fill="${c}"><path d="M${x} ${y} q-6 -40 -26 -60 q14 4 22 22 q-2 -30 10 -50 q6 20 0 44 q12 -24 30 -30 q-10 22 -26 44 q2 14 0 30Z"/></g>`).join('')}<g fill="#ffd34a">${[[300,384],[250,388]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10"/>`).join('')}</g>`;
const REEF_old=()=>SEA()+CORAL();
const FISHES=(x,y)=>`<g>${[[0,0,'#ffcf4a'],[40,20,'#5aa9e6'],[16,44,'#ff7a5a']].map(([dx,dy,c])=>`<g transform="translate(${x+dx} ${y+dy})"><ellipse cx="0" cy="0" rx="14" ry="8" fill="${c}"/><path d="M-12 0 L-24 -8 L-24 8Z" fill="${c}"/><circle cx="7" cy="-2" r="2" fill="#222"/></g>`).join('')}</g>`;
Object.assign(art,{
 rf1:()=>`${REEF()}${SHELLY(60,170,200)}${D('plesio',300,150,250,{size:1.45})}<g data-swap="fish">${FISHES(330,80)}</g>`,
 rf2:()=>`${REEF()}${D('cookie',140,90,360,{size:1.7})}${SHELLY(20,250,140)}`,
 rf3:()=>`<rect width="600" height="420" fill="#123a5a"/><g fill="#fff" opacity=".7">${[[60,60],[520,80],[300,40],[450,300],[100,330]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g><ellipse cx="300" cy="250" rx="200" ry="70" fill="#7cf0ff" opacity=".25"/>${D('cookie',130,110,360,{size:1.7})}<text x="230" y="90" font-family="Nunito,sans-serif" font-weight="900" font-size="40" fill="#bff6ff">Chomp!</text>`,
 rf4:()=>`${REEF()}${D('gwhite',160,40,420,{size:1.3})}${D('thresher',-40,200,260,{size:1.4})}`,
 rf5:()=>`${REEF()}${D('cookie',60,200,200,{size:1.7})}${D('plesio',250,180,220,{size:1.45})}${SHELLY(440,250,130)}${D('gwhite',430,30,170,{size:1.3})}<text x="210" y="120" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="#fff">Phew!</text>`,
 rf6:()=>`${SEA()}${D('megalodon',40,40,520,{size:1.3})}${PROP('prop_bus',345,294,170)}`
});
const OLEVEL2={title:'Shark Reef',count:25,countStyle:'star',winText:'You found all<br>the starfish!',item:ITEM_SHRIMP,noBig:true,pet:{id:'cookieS',n:'Cookie',w:104,h:52},names:['megalodon','gwhite','thresher','cookie','whaleshark','tigershark','orca','squid','mosa','lio'],
  pages:[
   {t:'Shelly and Pip swim to the reef. The coral is pink and red.',a:'rf1'},
   {t:'They meet Cookie the cookiecutter shark.',a:'rf2'},
   {game:'count'},
   {game:'add'},
   {t:'Cookie\'s belly can glow in the dark! Chomp!',a:'rf3'},
   {game:'name'},
   {t:'A great white shark swims up! They all hide in the coral.',a:'rf4'},
   {game:'read'},
   {t:'The shark swims off. "Phew!" says Pip.',a:'rf5'},
   {fact:true,t:'Did you know? Megalodon was longer than a bus. Its tooth was bigger than your hand!',a:'rf6'}
  ],
  countTip:'The starfish are hiding in the reef! Count them down from 25 to find them all.',countWin:'You found the starfish! Now let\'s count some shrimp with Cookie.',
  addN:3,addMin:1,addMax:9,addTip:'Cookie loves shrimp! Count the shrimp, then tap the answer.',addWin:'Great sums! Tap Next to see Cookie glow.',
  nameTip:'Which sea creature is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your sharks! Tap Next. Who is swimming past?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You found a shark, Ronan!',endArt:'rf5',reward:'dino-shark',rewardArt:()=>`<svg viewBox="0 50 300 150">${drawDino('cookie',{size:1.7})}</svg>`,rewardText:'You found a<br>cookiecutter shark!'};

const ITEM_ZIPFISH=Object.assign({},ITEM_FISH,{pet:'Zip',add:(a,b)=>`Zip has ${a} fish. He catches ${b} more. How many fish now?`,sub:(a,b)=>`Zip has ${a} fish. He eats ${b}. How many are left?`,subTip:'Zip ate the faded fish. Count the ones that are left!'});
const KELP_old=()=>`<defs><linearGradient id="kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9adcc8"/><stop offset="1" stop-color="#2f7a7a"/></linearGradient></defs><rect width="600" height="420" fill="url(#kg)"/><g fill="#fff" opacity=".14"><path d="M120 0 L170 0 L90 420 L60 420Z"/><path d="M400 0 L440 0 L370 420 L340 420Z"/></g><path d="M0 370 Q300 345 600 370 V420 H0Z" fill="#e8d4a0"/><g stroke="#6a8a2a" stroke-width="12" fill="none" stroke-linecap="round" opacity=".85">${[30,70,520,565].map((x,i)=>`<path d="M${x} 400 Q${x+20} 300 ${x} 200 Q${x-20} 100 ${x+6} 10"/>`).join('')}</g><g fill="#8aa83a">${[30,70,520,565].map(x=>[90,170,250,330].map(y=>`<ellipse cx="${x+14}" cy="${y}" rx="14" ry="6"/>`).join('')).join('')}</g>`;
Object.assign(art,{
 b1:()=>`${KELP()}${SHELLY(100,200,160)}${D('plesio',240,190,200,{size:1.45})}${D('cookie',370,120,160,{size:1.7})}<g data-swap="fish">${FISHES(300,70)}</g>`,
 b2:()=>`${KELP()}${D('platecarpus',120,160,380,{size:1.6})}${SHELLY(400,270,120)}`,
 b3:()=>`${KELP()}${D('platecarpus',200,140,340,{size:1.6})}<g stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"><path d="M120 210 h70 M100 250 h90 M130 290 h60"/></g><text x="240" y="110" font-family="Nunito,sans-serif" font-weight="900" font-size="42" fill="#fff">Zoom!</text>`,
 b4:()=>`${KELP()}${D('tylo',150,20,400,{size:1.35})}${D('dunk',110,210,320,{size:1.3})}`,
 b5:()=>`${KELP()}${D('mosa',100,90,440,{size:1.35})}${D('platecarpus',380,270,160,{size:1.6})}${SHELLY(60,280,110)}`,
 b6:()=>`${SEA()}${D('mosa',40,60,520,{size:1.35})}<g transform="translate(470 330)"><path d="M-60 10 Q-20 -14 40 -6 Q70 0 76 10 Q40 20 -60 14Z" fill="#7a7a5a"/><path d="M-60 12 Q-90 14 -110 22" stroke="#7a7a5a" stroke-width="8" stroke-linecap="round"/><circle cx="60" cy="2" r="3" fill="#222"/><path d="M76 10 l12 -2 m-12 2 l12 3" stroke="#e05050" stroke-width="2"/></g>`
});
const OLEVEL3={title:'Mosasaur Bay',count:30,countStyle:'bubble',winText:'You popped all<br>the bubbles!',item:ITEM_ZIPFISH,noBig:true,pet:{id:'zipS',n:'Zip',w:110,h:46},names:['mosa','tylo','platecarpus','krono','dunk','lio','elasmo','ichthyo','archelon','whaleshark'],
  pages:[
   {t:'The pals swim to a warm bay. Fish swim in the kelp.',a:'b1'},
   {t:'They meet Zip the Platecarpus. He has a long tail.',a:'b2'},
   {game:'count'},
   {game:'add'},
   {t:'"I am the fastest!" says Zip. Zoom!',a:'b3'},
   {game:'name'},
   {t:'A Tylosaurus swims up. Then a Dunkleosteus glides past.',a:'b4'},
   {game:'read'},
   {t:'A huge Mosasaurus comes. "That is my sister!" says Zip.',a:'b5'},
   {fact:true,t:'Did you know? Mosasaurus was a sea lizard, not a dinosaur!',a:'b6'}
  ],
  countTip:'Zip blew lots of bubbles! Count them down from 30.',countWin:'You counted the bubbles! Now let\'s count some fish with Zip.',
  addN:3,addMin:1,addMax:9,addTip:'Zip loves fish! Count the fish, then tap the answer.',addWin:'Great sums! Tap Next to see Zip zoom.',
  nameTip:'Which sea creature is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your sea creatures! Tap Next. Who is coming?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You found a sea lizard, Ronan!',endArt:'b5',reward:'dino-mosa',rewardArt:()=>`<svg viewBox="0 70 300 120">${drawDino('platecarpus',{size:1.6})}</svg>`,rewardText:'You found a<br>Platecarpus!'};

const ITEM_LANTERN=Object.assign({},ITEM_FISH,{n:'lanternfish',pet:'Glow',add:(a,b)=>`Glow sees ${a} lanternfish. ${b} more swim up. How many lanternfish now?`,sub:(a,b)=>`Glow sees ${a} lanternfish. ${b} swim away. How many are left?`,subTip:'The faded lanternfish swam away. Count the ones that are left!'});
const DARK_old=()=>`<defs><radialGradient id="dkg" cx=".5" cy=".3" r=".9"><stop offset="0" stop-color="#16285a"/><stop offset="1" stop-color="#030714"/></radialGradient></defs><rect width="600" height="420" fill="url(#dkg)"/><g fill="#9adcff" opacity=".6">${[[50,60],[130,300],[220,90],[330,340],[420,60],[520,250],[560,120],[90,180],[470,370]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>`;
Object.assign(art,{
 m1:()=>`<defs><linearGradient id="mzg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ab8e8"/><stop offset=".5" stop-color="#16407a"/><stop offset="1" stop-color="#030714"/></linearGradient></defs><rect width="600" height="420" fill="url(#mzg)"/>${SHELLY(250,170,150)}${D('plesio',90,150,170,{size:1.45})}${D('cookie',400,200,130,{size:1.7})}<g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"><path d="M520 60 v70 M520 130 l-14 -14 M520 130 l14 -14"/></g>`,
 m2:()=>`${DARK()}${D('angler',150,80,320,{size:1.5})}<use href="#turtS" x="30" y="280" width="110" height="94" opacity=".7"/>`,
 m3:()=>`${DARK()}${D('spermwhale',60,40,500,{size:1.1})}${D('angler',40,280,150,{size:1.5})}`,
 m4:()=>`${DARK()}${D('squid',250,110,360,{size:1.2})}${D('spermwhale',-60,60,360,{size:1.1})}<text x="190" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#ffe97a">Tug!</text>`,
 m5:()=>`<defs><linearGradient id="upg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#16407a"/><stop offset="1" stop-color="#9adcf5"/></linearGradient></defs><rect width="600" height="420" fill="url(#upg)"/><circle cx="500" cy="40" r="50" fill="#fff6a0" opacity=".7"/>${SHELLY(250,140,160)}${D('plesio',60,180,170,{size:1.45})}${D('angler',420,230,140,{size:1.5})}${D('cookie',120,300,120,{size:1.7})}`,
 m6:()=>`${DARK()}${D('squid',20,40,560,{size:1.1})}<g transform="translate(470 330)"><circle r="30" fill="#fff"/><circle r="30" fill="none" stroke="#ccc" stroke-width="3"/><path d="M-20 0 h40 M0 -20 v40" stroke="#ddd" stroke-width="2"/></g><text x="400" y="390" font-family="Nunito,sans-serif" font-weight="800" font-size="18" fill="#fff">dinner plate</text>`
});
const OLEVEL4={title:'The Midnight Zone',count:35,countStyle:'glow',winText:'You found all<br>the lights!',item:ITEM_LANTERN,noBig:true,pet:{id:'glowS',n:'Glow',w:96,h:80},names:['squid','giantsquid','angler','spermwhale','bluewhale','gulper','dumbo','goblinshark','orca','megalodon'],
  pages:[
   {t:'The pals swim down, down, down. It gets very dark.',a:'m1'},
   {t:'They see a light. It is Glow the anglerfish!',a:'m2'},
   {game:'count'},
   {game:'add'},
   {t:'"My light helps me find a snack," says Glow.',a:'m3'},
   {game:'name'},
   {t:'A sperm whale and a colossal squid have a tug of war!',a:'m4'},
   {game:'read'},
   {t:'The squid zooms off. The pals swim up to the sun.',a:'m5'},
   {fact:true,t:'Did you know? The colossal squid has eyes as big as plates!',a:'m6'}
  ],
  countTip:'Glow wants to find her friends\' lights! Count them down from 35.',countWin:'You found the lights! Now let\'s count some lanternfish with Glow.',
  addN:3,addMin:1,addMax:9,addTip:'Lanternfish glow in the dark! Count them, then tap the answer.',addWin:'Great sums! Tap Next. Who is diving down?',
  nameTip:'Which sea creature is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your deep sea creatures! Tap Next. What is in the dark?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You found a deep sea fish, Ronan!',endArt:'m2',reward:'dino-deep',rewardArt:()=>`<svg viewBox="40 0 240 200">${drawDino('angler',{size:1.5})}</svg>`,rewardText:'You found an<br>anglerfish!'};

const ITEM_SNOW={n:'snowflakes',pet:'Crunch',vb:'0 0 40 40',svg:'<g stroke="#e8f4ff" stroke-width="4" stroke-linecap="round"><path d="M20 4 V36 M6 12 L34 28 M6 28 L34 12"/></g><circle cx="20" cy="20" r="5" fill="#fff"/>',
 add:(a,b)=>`Crunch finds ${a} bits of sea snow. ${b} more float down. How many now?`,sub:(a,b)=>`Crunch has ${a} bits of sea snow. He eats ${b}. How many are left?`,subTip:'Crunch ate the faded snow. Count the ones that are left!'};
const ABYSS_old=()=>`<defs><radialGradient id="abg" cx=".5" cy=".2" r="1"><stop offset="0" stop-color="#0e1a3a"/><stop offset="1" stop-color="#010309"/></radialGradient></defs><rect width="600" height="420" fill="url(#abg)"/><g fill="#dfefff" opacity=".5">${[[40,40],[110,120],[200,60],[300,150],[380,40],[460,110],[540,60],[250,230],[520,200],[80,240]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g><path d="M0 350 Q150 330 300 345 Q450 360 600 340 V420 H0Z" fill="#3a332e"/><g fill="#5a5048">${[[90,372],[330,380],[500,368]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="30" ry="8"/>`).join('')}</g>`;
const VENT=(x)=>`${PROP('prop_vent',x-80,362-160*PROPIMG.prop_vent.r,160)}`;
Object.assign(art,{
 a1:()=>`<defs><linearGradient id="a1g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e2a5a"/><stop offset="1" stop-color="#010309"/></linearGradient></defs><rect width="600" height="420" fill="url(#a1g)"/><path d="M0 360 Q300 340 600 360 V420 H0Z" fill="#3a332e"/>${SHELLY(240,170,150)}${D('plesio',80,160,170,{size:1.45})}${D('angler',400,190,140,{size:1.5})}<g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"><path d="M520 50 v70 M520 120 l-14 -14 M520 120 l14 -14"/></g>`,
 a2:()=>`${ABYSS()}${D('isopod',150,140,320,{size:1.6})}<use href="#turtS" x="30" y="190" width="120" height="102" opacity=".85"/>`,
 a3:()=>`${ABYSS()}${D('tripod',20,150,280,{size:1.2})}${D('frilledshark',260,40,340,{size:1.2})}${D('isopod',380,290,130,{size:1.6})}`,
 a4:()=>`${ABYSS()}${VENT(170)}${D('vampire',330,90,230,{size:1.5})}${D('isopod',40,300,130,{size:1.6})}`,
 a5:()=>`${ABYSS()}${D('isopod',210,220,220,{size:1.6})}${SHELLY(60,170,170)}${D('plesio',380,140,180,{size:1.45})}${D('angler',420,40,120,{size:1.5})}${D('barreleye',220,60,140,{size:1.4})}`,
 a6:()=>`${ABYSS()}${D('isopod',60,90,460,{size:1.6})}<g transform="translate(500 60)"><rect x="-50" y="-30" width="100" height="70" rx="10" fill="#fff8e6"/><text x="0" y="-8" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="18" fill="#a14a00">5 years</text><text x="0" y="22" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="#a14a00">no food!</text></g>`
});
const OLEVEL5={title:'The Abyssal Zone',count:40,countStyle:'pearl',winText:'You found all<br>the pearls!',item:ITEM_SNOW,noBig:true,pet:{id:'crunchS',n:'Crunch',w:110,h:58},names:['isopod','tripod','frilledshark','vampire','barreleye','blobfish','dumbo','gulper','angler','goblinshark'],
  pages:[
   {t:'The pals swim to the very bottom of the sea. It is so cold!',a:'a1'},
   {t:'They meet Crunch the giant isopod. He has lots of legs.',a:'a2'},
   {game:'count'},
   {game:'add'},
   {t:'A tripod fish stands on three fins. A frilled shark swims past.',a:'a3'},
   {game:'name'},
   {t:'Hot water bubbles up from a vent. Crabs and worms live there.',a:'a4'},
   {game:'read'},
   {t:'"You are so brave!" says Crunch. Then they swim home.',a:'a5'},
   {fact:true,t:'Did you know? A giant isopod did not eat for five years!',a:'a6'}
  ],
  countTip:'Crunch hid his pearls in the mud! Count them down from 40.',countWin:'You found the pearls! Now let\'s count some sea snow with Crunch.',
  addN:3,addMin:1,addMax:9,addTip:'Sea snow is food that floats down from above. Count it, then tap the answer.',addWin:'Great sums! Tap Next. Who lives down here?',
  nameTip:'Which sea creature is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know the deep sea! Tap Next. What is bubbling up?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You reached the bottom of the sea, Ronan!',endArt:'a5',reward:'dino-abyss',rewardArt:()=>`<svg viewBox="20 60 290 150">${drawDino('isopod',{size:1.6})}</svg>`,rewardText:'You found a<br>giant isopod!'};

const ESB=()=>bgImg('ocean_seal_beach');
const EST=(t,x,y,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#1a3a5a" stroke-width="7" paint-order="stroke">${t}</text>`;
const ESM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
Object.assign(art,{
 es1:()=>`${ESB()}${SHELLY(60,250,150)}${EST('Brrr! So windy!',220,90)}`,
 es2:()=>`${ESB()}${ESM('eseal1',180,190,260)}${EST('Hello!',60,100)}`,
 es3:()=>`${ESB()}${ESM('eseal3',100,30,420)}${EST('ROAR!',420,110)}`,
 es4:()=>`${ESB()}${ESM('eseal3',0,80,310)}${ESM('eseal3',290,90,300,true)}${EST('VS',265,120,'#ffd040')}`,
 es5:()=>`${ESB()}${ESM('eseal1',300,210,220)}${ESM('eseal3',20,60,320)}${EST('Snuggle!',300,100)}`,
 es6:()=>`${ESB()}${ESM('eseal2',150,120,320)}`
});
const OLEVEL6={title:'Seal Beach',count:50,countStyle:'pearl',winText:'You found all<br>the pearls!',item:ITEM_SNOW,noBig:true,pet:{id:'crunchS',n:'Crunch',w:110,h:58},names:['eseal1','eseal3','isopod','megalodon','mosa','squid','frilledshark','blobfish','angler','dumbo'],
  bg:'ocean_seal_beach',team:['eseal3','eseal2','megalodon'],foes:['eseal2','eseal3','eseal3'],teamName:'Big Boss Bull',foeName:'The Rival Bulls',coin:10,
  pages:[
   {t:'The pals swim up to a cold, windy beach. Brrr!',a:'es1'},
   {t:'A chubby elephant seal pup waves a flipper. Hello!',a:'es2'},
   {game:'count'},
   {game:'add'},
   {t:'ROAR! Its dad is the beach-master. Look at his big floppy nose!',a:'es3'},
   {game:'name'},
   {t:'A rival bull wants the beach. The two giants rear up. VS!',a:'es4'},
   {game:'battle'},
   {t:'The beach-master wins! The pup snuggles up to its dad.',a:'es5'},
   {game:'read'},
   {fact:true,t:'Did you know? A big elephant seal bull can weigh as much as a car, and it can dive deeper than a submarine!',a:'es6'}
  ],
  countTip:'The seals hid pearls in the sand! Count them down from 50.',countWin:'You found the pearls! Now some sums on the beach.',
  addN:3,addMin:5,addMax:15,addTip:'Count the sea snow, then tap the answer.',addWin:'Great sums! Tap Next. Who is roaring?',
  nameTip:'Which sea creature is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your sea creatures! Tap Next.',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You met the elephant seals, Ronan!',endArt:'es5',reward:'dino-eseal',rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino('eseal1',{size:1.6})}</svg>`,rewardText:'An elephant seal pup<br>joins your Den!'};
const OLEVELS=[OLEVEL1,OLEVEL2,OLEVEL3,OLEVEL4,OLEVEL5,OLEVEL6];
const OLV=[{n:'The Deep Blue Sea',x:150,y:450},{n:'Shark Reef',x:330,y:300},{n:'Mosasaur Bay',x:520,y:440},{n:'The Midnight Zone',x:690,y:260},{n:'The Abyssal Zone',x:870,y:420},{n:'Seal Beach',x:880,y:150}];
const OMAP=`<defs><linearGradient id="omg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd4f2"/><stop offset="1" stop-color="#2f7ab0"/></linearGradient></defs><rect x="8" y="8" width="984" height="604" rx="34" fill="url(#omg)" stroke="#7cc0ea" stroke-width="10"/>
<g fill="#f3e2b0"><ellipse cx="120" cy="120" rx="90" ry="40"/><ellipse cx="880" cy="520" rx="110" ry="46"/></g><g stroke="#3f8a46" stroke-width="10" fill="none" stroke-linecap="round"><path d="M110 100 Q100 60 130 40"/><path d="M130 40 l-30 -6 M130 40 l24 -16 M130 40 l10 22"/></g>
<g stroke="#3f9a5a" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"><path d="M520 600 Q500 540 520 500 Q540 460 520 420"/><path d="M300 600 Q320 550 300 510"/><path d="M960 360 Q940 320 960 280"/></g>
<path d="M150 450 Q240 340 330 300 Q440 290 520 440 Q600 300 690 260 Q800 290 870 420" stroke="#fff" stroke-width="16" fill="none" stroke-dasharray="4 24" stroke-linecap="round" opacity=".8"/>
<g fill="none" stroke="#fff" stroke-width="3" opacity=".5"><circle cx="700" cy="120" r="14"/><circle cx="724" cy="90" r="8"/><circle cx="300" cy="160" r="10"/></g>`;

