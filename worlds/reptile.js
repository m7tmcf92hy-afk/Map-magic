const REPNAMES=['boxturtle','snapper','greenturtle','lago','dimetro','titanoboa','anaconda','python','cobra','rattle','grasssnake','deino2','saltie','gator','gharial','komodo','frilled','chameleon','thorny','tortoise'];
const ITEM_RBUG=Object.assign({},ITEM_BUG,{pet:'Wiggle',add:(a,b)=>`Wiggle sees ${a} ${a===1?'bug':'bugs'}. ${b} more crawl up. How many bugs now?`,sub:(a,b)=>`Wiggle sees ${a} bugs. ${b} fly away. How many are left?`,subTip:'The faded bugs flew away. Count the ones that are left!'});
const RJUNGLE_old=()=>`<rect width="600" height="420" fill="#cfeec0"/>${[[40,0],[200,-20],[380,0],[560,-10]].map(([x,y])=>`<path d="M${x} ${y+330} V${y+60}" stroke="#7a4f2a" stroke-width="22"/>${[-1,1].map(d=>`<path d="M${x} ${y+90} q${d*60} -40 ${d*110} 10 q${d*-50} -10 ${d*-110} -10Z" fill="#3f8a46"/>`).join('')}`).join('')}<path d="M0 310 Q300 290 600 310 V420 H0Z" fill="#7aa850"/><path d="M380 420 Q420 360 600 350 V420Z" fill="#5aa0c8"/>${[[100,330],[300,340],[500,320]].map(([x,y])=>`<path d="M${x} ${y} q-20 -30 -40 -30 q30 -6 40 30 q10 -36 40 -30 q-20 0 -40 30" fill="#4fa257"/>`).join('')}`;
const RZIG=(x,y,w)=>`<use href="#chamS" x="${x}" y="${y}" width="${w}" height="${w*.85}"/>`;
Object.assign(art,{
 j1:()=>`${RJUNGLE()}${RZIG(170,140,260)}<text x="60" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#2a5a2a">Hello, Ronan!</text>`,
 j2:()=>`${RJUNGLE()}${D('grasssnake',230,180,280,{size:1.6})}<path d="M200 260 q60 -80 140 -60 q-40 30 -140 60Z" fill="#3f8a46"/>${RZIG(20,220,170)}<text x="380" y="140" font-family="Nunito,sans-serif" font-weight="900" font-size="32" fill="#2a5a2a">Hiss!</text>`,
 j3:()=>`${RJUNGLE()}${D('cobra',60,120,250,{size:1.4})}${D('rattle',300,190,270,{size:1.4})}${D('grasssnake',220,320,140,{size:1.6})}`,
 j4:()=>`${RJUNGLE()}${D('titanoboa',40,90,540,{size:1.2})}${RZIG(20,300,110)}<text x="380" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#2a5a2a">Rumble!</text>`,
 j5:()=>`${RJUNGLE()}${D('titanoboa',200,150,400,{size:1.2})}${D('grasssnake',60,300,160,{size:1.6})}${RZIG(40,180,130)}<text x="440" y="340" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#fff">Splash!</text>`,
 j6:()=>`${RJUNGLE()}${D('titanoboa',0,80,600,{size:1.2})}${PROP('prop_bus',365,293,180)}`
});
const RLEVEL1={title:'Snake Jungle',count:25,countStyle:'egg',winText:'You found all<br>the eggs!',item:ITEM_RBUG,noBig:true,pet:{id:'wiggleS',n:'Wiggle',w:104,h:58},names:['titanoboa','anaconda','python','cobra','rattle','grasssnake','saltie','frilled','komodo','dimetro','lago'],
  pages:[
   {t:'Meet Ziggy the chameleon! He can change colour.',a:'j1'},
   {t:'Hiss! A little green snake. "I am Wiggle," he says.',a:'j2'},
   {game:'count'},
   {game:'add'},
   {t:'They see a cobra and a rattlesnake. Rattle, rattle!',a:'j3'},
   {game:'name'},
   {t:'The ground shakes. A huge Titanoboa slides out of the river!',a:'j4'},
   {game:'read'},
   {t:'"That is my great granny!" says Wiggle. Splash!',a:'j5'},
   {fact:true,t:'Did you know? Titanoboa was as long as a school bus! Snakes smell with their tongues.',a:'j6'}
  ],
  countTip:'Wiggle\'s eggs rolled away! Count them down from 25.',countWin:'You found the eggs! Now let\'s count some bugs with Wiggle.',
  addN:3,addMin:1,addMax:9,addTip:'Count the bugs, then tap the answer.',addWin:'Great sums! Tap Next to meet Wiggle\'s cousins.',
  nameTip:'Which reptile is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your reptiles! Tap Next. What is shaking the ground?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You met a giant snake, Ronan!',endArt:'j5',reward:'dino-snake',rewardArt:()=>`<svg viewBox="0 40 300 170">${drawDino('grasssnake',{size:1.6})}</svg>`,rewardText:'You found a<br>grass snake!'};

const ITEM_RFISH=Object.assign({},ITEM_FISH,{pet:'Gully',add:(a,b)=>`Gully catches ${a} fish. Then she catches ${b} more. How many fish now?`,sub:(a,b)=>`Gully has ${a} fish. She eats ${b}. How many are left?`,subTip:'Gully ate the faded fish. Count the ones that are left!'});
const ITEM_CRICKET=Object.assign({},ITEM_BUG,{n:'ants',pet:'Prickles',add:(a,b)=>`Prickles sees ${a} ants. ${b} more march up. How many ants now?`,sub:(a,b)=>`Prickles sees ${a} ants. He eats ${b}. How many are left?`,subTip:'Prickles ate the faded ants. Count the ones that are left!'});
const ITEM_BERRY2=Object.assign({},ITEM_FRUIT,{pet:'Pebble',add:(a,b)=>`Pebble finds ${a} ${a===1?'apple':'apples'}. Then she finds ${b} more. How many apples now?`,sub:(a,b)=>`Pebble has ${a} apples. She munches ${b}. How many are left?`,subTip:'Pebble munched the faded apples. Count the ones that are left!'});
const RIVER_old=()=>`<rect width="600" height="420" fill="#d8f0c8"/><path d="M0 200 Q300 170 600 200 V420 H0Z" fill="#7a9a5a"/><path d="M0 240 Q300 220 600 250 V420 H0Z" fill="#6a8aa0"/><g stroke="#8a9a5a" stroke-width="6" stroke-linecap="round">${[30,60,540,570].map(x=>`<path d="M${x} 250 V180"/>`).join('')}</g><g fill="#fff" opacity=".25"><path d="M100 300 h80 M300 340 h100"/></g>${[[80,90],[480,70]].map(([x,y])=>`<path d="M${x} ${y+120} V${y}" stroke="#7a4f2a" stroke-width="16"/><circle cx="${x}" cy="${y}" r="46" fill="#3f8a46"/>`).join('')}`;
const DESERT_old=(sky='#ffe6b8')=>`<rect width="600" height="420" fill="${sky}"/><circle cx="480" cy="90" r="46" fill="#fff1a8"/><path d="M0 260 Q150 220 300 250 Q450 280 600 240 V420 H0Z" fill="#d8784a"/><path d="M0 320 Q300 290 600 320 V420 H0Z" fill="#e8a060"/><g fill="#a8583a">${[[90,290,50],[520,300,40]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.6}"/>`).join('')}</g><g fill="#5a8a3a"><path d="M300 310 V230 M300 260 h-20 v-20 M300 270 h20 v-24" stroke="#5a8a3a" stroke-width="14" stroke-linecap="round"/></g>`;
const ISLAND_old=()=>`<rect width="600" height="420" fill="#bfe6f7"/><circle cx="500" cy="80" r="40" fill="#fff1a8"/><path d="M0 250 H600 V420 H0Z" fill="#5ab8e8"/><path d="M60 300 Q300 200 540 300 Q300 340 60 300Z" fill="#f3e2b0"/><path d="M40 330 Q300 300 560 330 V420 H40Z" fill="#f3e2b0"/>${[[130,230],[470,240]].map(([x,y])=>`<path d="M${x} ${y+80} Q${x+10} ${y+20} ${x+4} ${y-40}" stroke="#8a5a34" stroke-width="12" fill="none"/>${[-1,1].map(d=>`<path d="M${x+4} ${y-40} q${d*40} -20 ${d*80} 10 q${d*-40} -6 ${d*-80} -10Z" fill="#3f8a46"/>`).join('')}`).join('')}`;
Object.assign(art,{
 k1:()=>`${RIVER()}<path d="M150 270 q100 -30 200 0 q-100 20 -200 0Z" fill="#4fa257"/>${RZIG(170,190,110)}${D('grasssnake',260,200,120,{size:1.6})}<rect x="420" y="280" width="120" height="30" rx="15" fill="#7a5a3a"/><circle cx="530" cy="288" r="6" fill="#fff"/><circle cx="531" cy="288" r="3" fill="#222"/>`,
 k2:()=>`${RIVER()}${D('gharial',120,160,400,{size:1.5})}${RZIG(40,140,110)}`,
 k3:()=>`${RIVER()}${D('saltie',30,120,320,{size:1.3})}${D('gator',300,230,300,{size:1.3})}`,
 k4:()=>`${RIVER()}${D('deino2',20,100,560,{size:1.25})}<g fill="#fff" opacity=".7">${[[100,250],[480,260],[300,240]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10"/>`).join('')}</g>`,
 k5:()=>`${RIVER()}${D('deino2',40,140,520,{size:1.25})}${RZIG(220,160,90)}${D('gharial',330,200,150,{size:1.5})}${D('grasssnake',160,200,90,{size:1.6})}<text x="40" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#2a5a2a">Wheee!</text>`,
 k6:()=>`${RIVER()}${D('saltie',40,80,520,{size:1.3})}<g transform="translate(480 330)"><text font-family="Nunito,sans-serif" font-weight="900" font-size="26" fill="#2a3a1a" text-anchor="middle">new teeth!</text></g>`,
 z1:()=>`${DESERT()}${RZIG(200,190,200)}<text x="40" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#8a3a1a">So hot!</text>`,
 z2:()=>`${DESERT()}${D('thorny',120,130,400,{size:1.8})}${RZIG(30,260,110)}<text x="380" y="120" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#8a3a1a">G'day!</text>`,
 z3:()=>`${DESERT()}${D('frilled',20,120,300,{size:1.3})}${D('komodo',280,200,320,{size:1.2})}`,
 z4:()=>`${DESERT()}${D('dimetro',60,60,400,{size:1.2})}${D('lago',380,190,200,{size:1.5})}<g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"><path d="M340 260 h40 M330 290 h50"/></g>`,
 z5:()=>`${DESERT('#f8b0a0')}${D('thorny',300,260,160,{size:1.8})}${RZIG(100,220,150)}${D('grasssnake',260,330,110,{size:1.6})}`,
 z6:()=>`${DESERT()}${D('komodo',20,80,560,{size:1.2})}<g transform="translate(470 340)"><rect x="-60" y="-14" width="120" height="30" rx="8" fill="#9ab8e8"/><rect x="-60" y="-30" width="30" height="20" rx="6" fill="#fff"/></g>`,
 ti1:()=>`${ISLAND()}${D('boxturtle',240,230,120,{size:1.7})}${RZIG(80,250,110)}<path d="M300 230 q20 -40 60 -40" stroke="#fff" stroke-width="3" fill="none"/>`,
 ti2:()=>`${ISLAND()}${D('boxturtle',150,120,320,{size:1.7})}${RZIG(40,260,100)}<text x="380" y="110" font-family="Nunito,sans-serif" font-weight="900" font-size="32" fill="#1d3f6a">Peekaboo!</text>`,
 ti3:()=>`${ISLAND()}${D('snapper',60,150,260,{size:1.5})}${[340,380,420,460].map((x,i)=>D('greenturtle',x,300-i*10,70,{size:1.3})).join('')}`,
 ti4:()=>`${ISLAND()}${D('tortoise',90,60,420,{size:1.4})}${D('boxturtle',440,300,100,{size:1.7})}`,
 ti5:()=>`<rect width="600" height="420" fill="#f8c8a0"/><circle cx="300" cy="250" r="80" fill="#ffd36a"/><path d="M0 260 H600 V420 H0Z" fill="#e8885a"/><path d="M40 320 Q300 290 560 320 V420 H40Z" fill="#f3e2b0"/>${D('tortoise',120,90,360,{size:1.4})}${RZIG(220,110,70)}${D('gharial',280,110,110,{size:1.5})}${D('thorny',370,120,70,{size:1.8})}`,
 ti6:()=>`${ISLAND()}${D('tortoise',40,60,460,{size:1.4})}<g transform="translate(500 120)"><circle r="44" fill="#fff8e6"/><text y="10" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#a14a00">150+</text></g>`
});
const RLEVEL2={title:'Croc River',count:30,countStyle:'leaf',winText:'You found all<br>the leaves!',item:ITEM_RFISH,noBig:true,pet:{id:'gullyS',n:'Gully',w:112,h:40},names:['gharial','saltie','gator','deino2','titanoboa','anaconda','komodo','dimetro','lago','frilled'],
  pages:[
   {t:'Ziggy and Wiggle float down a river. One log blinks!',a:'k1'},
   {t:'It is Gully the gharial. "I only eat fish!" she says.',a:'k2'},
   {game:'count'},{game:'add'},
   {t:'They see a big croc in the sun. An alligator hides in the reeds.',a:'k3'},
   {game:'name'},
   {t:'Up comes a giant Deinosuchus! It is as long as a bus.',a:'k4'},
   {game:'read'},
   {t:'The Deinosuchus gives them a ride. What a wild ride!',a:'k5'},
   {fact:true,t:'Did you know? A crocodile can grow thousands of teeth!',a:'k6'}
  ],
  countTip:'Leaves are floating down the river! Count them down from 30.',countWin:'You counted the leaves! Now let\'s count some fish with Gully.',
  addN:3,addMin:1,addMax:9,addTip:'Count the fish, then tap the answer.',addWin:'Great sums! Tap Next to meet Gully\'s cousins.',
  nameTip:'Which reptile is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your reptiles! Tap Next. What is bubbling up?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You rode a giant croc, Ronan!',endArt:'k5',reward:'dino-croc',rewardArt:()=>`<svg viewBox="0 90 320 110">${drawDino('gharial',{size:1.5})}</svg>`,rewardText:'You found a<br>gharial!'};
const RLEVEL3={title:'Lizard Desert',count:35,countStyle:'rock',winText:'You found all<br>the rocks!',item:ITEM_CRICKET,noBig:true,pet:{id:'pricklesS',n:'Prickles',w:104,h:50},names:['thorny','frilled','komodo','chameleon','dimetro','lago','saltie','cobra','rattle','tortoise'],
  pages:[
   {t:'The pals go to the hot red desert. Ziggy turns red too!',a:'z1'},
   {t:'They meet Prickles the thorny devil. He is covered in spikes.',a:'z2'},
   {game:'count'},{game:'add'},
   {t:'A frilled lizard opens its frill. A Komodo dragon licks the air.',a:'z3'},
   {game:'name'},
   {t:'A Dimetrodon has a big sail on its back. Zoom! A Lagosuchus zips past.',a:'z4'},
   {game:'read'},
   {t:'The sky turns pink. Ziggy turns pink too!',a:'z5'},
   {fact:true,t:'Did you know? The Komodo dragon is the biggest lizard in the world!',a:'z6'}
  ],
  countTip:'Prickles is hiding behind a rock! Count the rocks down from 35.',countWin:'You found Prickles! Now let\'s count some ants.',
  addN:3,addMin:1,addMax:9,addTip:'Prickles loves ants! Count them, then tap the answer.',addWin:'Great sums! Tap Next to meet Prickles\' friends.',
  nameTip:'Which reptile is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your reptiles! Tap Next. Who is behind the rock?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You explored the desert, Ronan!',endArt:'z5',reward:'dino-lizard',rewardArt:()=>`<svg viewBox="60 80 260 120">${drawDino('thorny',{size:1.8})}</svg>`,rewardText:'You found a<br>thorny devil!'};
const RLEVEL4={title:'Turtle Island',count:40,countStyle:'shell',winText:'You found all<br>the shells!',item:ITEM_BERRY2,noBig:true,pet:{id:'pebbleS',n:'Pebble',w:90,h:60},names:['boxturtle','snapper','greenturtle','tortoise','archelon','gharial','komodo','titanoboa','dimetro','thorny'],
  pages:[
   {t:'The pals sail to a little island. Something slow is on the sand.',a:'ti1'},
   {t:'It is Pebble the box turtle. Peekaboo! She hides in her shell.',a:'ti2'},
   {game:'count'},{game:'add'},
   {t:'A snapping turtle goes snap! Baby turtles run to the sea.',a:'ti3'},
   {game:'name'},
   {t:'A giant tortoise lives here. He is very, very old!',a:'ti4'},
   {game:'read'},
   {t:'The tortoise gives them all a ride. Slowly, slowly!',a:'ti5'},
   {fact:true,t:'Did you know? Giant tortoises can live for more than 150 years!',a:'ti6'}
  ],
  countTip:'Shells are all over the beach! Count them down from 40.',countWin:'You found the shells! Now let\'s count some apples with Pebble.',
  addN:3,addMin:1,addMax:9,addTip:'Pebble loves apples! Count them, then tap the answer.',addWin:'Great sums! Tap Next. Snap!',
  nameTip:'Which reptile is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your reptiles! Tap Next. Who lives at the top of the island?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You finished Reptile World, Ronan!',endArt:'ti5',reward:'dino-turtle',rewardArt:()=>`<svg viewBox="50 40 240 160">${drawDino('boxturtle',{size:1.7})}</svg>`,rewardText:'You found a<br>box turtle!'};
const RLEVELS=[RLEVEL1,RLEVEL2,RLEVEL3,RLEVEL4];
const RLV=[{n:'Snake Jungle',x:180,y:440},{n:'Croc River',x:400,y:290},{n:'Lizard Desert',x:620,y:440},{n:'Turtle Island',x:840,y:260}];
const RMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#bfe6a6" stroke="#c8b04a" stroke-width="10"/><path d="M8 300 Q300 260 520 330 Q760 400 992 330 V380 Q760 450 520 380 Q300 310 8 350Z" fill="#5aa0c8"/><g fill="#e8d8a0"><path d="M560 470 Q700 440 900 480 Q980 520 990 600 H560Z"/></g><g fill="#3f8a46">${[[80,120],[160,90],[250,130],[330,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="50"/>`).join('')}</g><g fill="#2f7a3e">${[[120,160],[210,170],[300,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="36"/>`).join('')}</g><ellipse cx="840" cy="150" rx="110" ry="60" fill="#e8d8a0"/><circle cx="840" cy="120" r="30" fill="#3f8a46"/>
<path d="M180 440 Q280 320 400 290 Q530 280 620 440 Q720 310 840 260" stroke="#fff" stroke-width="16" fill="none" stroke-dasharray="4 24" stroke-linecap="round" opacity=".85"/>`;

