const ANIMNAMES=['arcticfox','reindeer','leopard','elephant','lion','tiger','cheetah','giraffe','zebra','rhino','hippo','polar','panda'];
const ITEM_BANANA={n:'bananas',pet:'Bongo',vb:'0 0 50 40',svg:'<path d="M6 8 Q10 36 44 32 Q44 28 40 28 Q18 28 14 6Z" fill="#ffe14a" stroke="#d8a82a" stroke-width="2"/><path d="M6 8 l-3 -4 l7 0Z" fill="#7a5a2a"/>',
 add:(a,b)=>`Bongo has ${a} ${a===1?'banana':'bananas'}. He finds ${b} more. How many bananas now?`,sub:(a,b)=>`Bongo has ${a} bananas. He eats ${b}. How many are left?`,subTip:'Bongo ate the faded bananas. Count the ones that are left!'};
const AJUNGLE_old=()=>`<rect width="600" height="420" fill="#d8f0c0"/>${[[50,0],[220,-20],[400,0],[560,-10]].map(([x,y])=>`<path d="M${x} ${y+330} V${y+60}" stroke="#7a4f2a" stroke-width="22"/><circle cx="${x}" cy="${y+60}" r="60" fill="#3f8a46"/><circle cx="${x-30}" cy="${y+90}" r="36" fill="#2f7a3e"/>`).join('')}<path d="M0 310 Q300 290 600 310 V420 H0Z" fill="#8ab858"/>`;
const BONGO=(x,y,w)=>`<use href="#gorS" x="${x}" y="${y}" width="${w}" height="${w*.85}"/>`;
const MUD=()=>`${PROP('prop_mud',100,255,400)}`;
Object.assign(art,{
 an1:()=>`${AJUNGLE()}${BONGO(170,130,270)}<text x="40" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="36" fill="#2a3a1a">Thump, thump!</text>`,
 an2:()=>`${AJUNGLE()}${MUD()}${D('babyele',190,170,240,{size:1.5})}<ellipse cx="300" cy="370" rx="150" ry="22" fill="#6a4a2a"/>${BONGO(20,200,160)}<text x="420" y="120" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#2a3a1a">Help!</text>`,
 an3:()=>`${AJUNGLE()}${MUD()}${D('giraffe',20,0,260,{size:1})}${D('rhino',370,200,220,{size:1.2})}${D('babyele',220,220,170,{size:1.5})}${BONGO(140,240,110)}<text x="420" y="110" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="#2a3a1a">Pop!</text>`,
 an4:()=>`<rect width="600" height="420" fill="#d8f0c0"/><path d="M0 230 Q300 200 600 230 V420 H0Z" fill="#8ab858"/><path d="M0 290 Q300 270 600 300 V420 H0Z" fill="#5aa0c8"/>${D('hippo',30,200,280,{size:1.2})}${D('lion',330,110,250,{size:1.25})}<text x="420" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="#8a3a1a">Roar!</text>`,
 an5:()=>`${AJUNGLE()}${D('elephant',230,60,360,{size:1.2})}${D('babyele',120,230,170,{size:1.5})}${BONGO(10,220,140)}`,
 an6:()=>`${AJUNGLE()}${BONGO(160,90,320)}${[0,1,2,3,4,5,6,7,8,9].map(i=>`<g transform="translate(${30+i*56} 380)"><circle cy="-22" r="9" fill="#f4d2b8"/><path d="M-8 -12 H8 V10 H-8Z" fill="${['#e05050','#5a8ac0','#7aa050','#e8b84a'][i%4]}"/></g>`).join('')}`
});
const ALEVEL1={title:"Bongo's Jungle",count:25,countStyle:'banana',winText:'You found all<br>the bananas!',item:ITEM_BANANA,noBig:true,pet:{id:'tinyS',n:'Tiny',w:96,h:66},names:['elephant','giraffe','rhino','hippo','lion','tiger','cheetah','zebra','polar','panda'],
  pages:[
   {t:'Meet Bongo the gorilla! He loves bananas. Thump, thump!',a:'an1'},
   {t:'A baby elephant is stuck in the mud! "Help! I am Tiny."',a:'an2'},
   {game:'count'},{game:'add'},
   {t:'A giraffe and a rhino help. They all pull. Pop! Tiny is free!',a:'an3'},
   {game:'name'},
   {t:'Tiny washes in the river. A hippo yawns. A lion roars!',a:'an4'},
   {game:'read'},
   {t:'Tiny\'s mum gives her a big hug. Bongo does a dance!',a:'an5'},
   {fact:true,t:'Did you know? Gorillas are the biggest apes. Elephants hug with their trunks!',a:'an6'}
  ],
  countTip:'Bongo dropped his bananas! Count them down from 25.',countWin:'You found the bananas! Now let\'s do some banana sums.',
  addN:3,addMin:1,addMax:9,addTip:'Count the bananas, then tap the answer.',addWin:'Great sums! Tap Next. Can they get Tiny out?',
  nameTip:'Which animal is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your animals! Tap Next to go to the river.',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You saved Tiny, Ronan!',endArt:'an5',reward:'dino-bigcat',rewardArt:()=>`<svg viewBox="20 40 300 180">${drawDino('cheetah',{size:1.5})}</svg>`,rewardText:'You found a<br>cheetah!'};

const SAVANNA_old=()=>`<rect width="600" height="420" fill="#ffe2a8"/><circle cx="480" cy="90" r="46" fill="#ffd34a"/><path d="M0 280 Q300 250 600 280 V420 H0Z" fill="#e8c070"/>${[[120,280],[440,270]].map(([x,y])=>`<path d="M${x} ${y} V${y-90}" stroke="#7a5a3a" stroke-width="12"/><ellipse cx="${x}" cy="${y-96}" rx="70" ry="18" fill="#6a8a3a"/>`).join('')}`;
const ICE_old=()=>`<rect width="600" height="420" fill="#d8ecfa"/><path d="M0 250 L80 150 L160 230 L260 120 L360 220 L460 140 L600 240 V420 H0Z" fill="#f4faff"/><path d="M0 330 Q300 310 600 330 V420 H0Z" fill="#ffffff"/><g fill="#fff">${[[60,40],[200,80],[380,50],[520,90],[300,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>`;
const ANIGHT_old=()=>`<rect width="600" height="420" fill="#1a1a40"/><circle cx="480" cy="80" r="40" fill="#f4f0d0"/><g fill="#fff">${[[60,40],[200,70],[330,40],[120,120],[400,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g><path d="M0 300 Q300 270 600 300 V420 H0Z" fill="#2a3a2a"/>${[[100,300],[460,290]].map(([x,y])=>`<path d="M${x} ${y} V${y-110}" stroke="#2a1a10" stroke-width="12"/><ellipse cx="${x}" cy="${y-116}" rx="70" ry="20" fill="#1a2a1a"/>`).join('')}`;
const NOWL=(x,y)=>`<use href="#owlS" x="${x}" y="${y}" width="50" height="55"/>`;
Object.assign(art,{
 an7:()=>`${SAVANNA()}${D('zebra',60,190,220,{size:1.1})}${D('giraffe',320,40,260,{size:1})}${BONGO(240,260,110)}`,
 an8:()=>`${SAVANNA()}${D('cheetah',60,200,260,{size:1.2})}<g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"><path d="M20 260 h50 M10 290 h60"/></g>${D('babyele',380,230,150,{size:1.5})}<text x="320" y="90" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#8a4a1a">Zoom!</text>`,
 an9:()=>`${SAVANNA()}${D('lion',60,160,280,{size:1.25})}${D('cheetah',350,250,130,{size:1.2})}${D('cheetah',430,260,110,{size:1.2})}`,
 an10:()=>`${SAVANNA()}${PROP('prop_waterhole',150,235,300)}${D('elephant',40,120,280,{size:1.2})}${D('zebra',330,200,170,{size:1.1})}${D('babyele',220,260,120,{size:1.5})}`,
 an11:()=>`${SAVANNA()}${D('elephant',200,80,320,{size:1.2})}${D('giraffe',20,40,200,{size:1})}${BONGO(420,250,140)}`,
 an12:()=>`${ICE()}${BONGO(200,200,200)}<g fill="#fff"><circle cx="300" cy="230" r="6"/></g><text x="40" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#3a5a8a">Brrr!</text>`,
 an13:()=>`${ICE()}${D('polar',260,190,180,{size:.9})}${BONGO(40,230,140)}<text x="400" y="140" font-family="Nunito,sans-serif" font-weight="900" font-size="32" fill="#3a5a8a">Help!</text>`,
 an14:()=>`${ICE()}${D('arcticfox',60,250,150,{size:1.3})}${D('reindeer',300,160,260,{size:1.1})}`,
 an15:()=>`${ICE()}${D('polar',120,110,380,{size:1.1})}${D('polar',380,250,150,{size:.9})}`,
 an16:()=>`${ICE()}<g opacity=".7">${['#6ae0a0','#6ac0ff','#b88aff'].map((c,i)=>`<path d="M0 ${60+i*30} Q300 ${0+i*30} 600 ${60+i*30}" stroke="${c}" stroke-width="20" fill="none"/>`).join('')}</g>${D('polar',300,230,160,{size:.9})}${BONGO(60,220,150)}`,
 an17:()=>`${ANIGHT()}${BONGO(200,200,200)}<text x="40" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#e8e8f8">Shhh...</text>`,
 an18:()=>`${ANIGHT()}<g data-swap="owl_spooky">${NOWL(80,150)}</g><g data-swap="owl_spooky">${NOWL(450,140)}</g><use href="#batS" x="250" y="80" width="90" height="60"/>${BONGO(200,250,130)}`,
 an19:()=>`${ANIGHT()}${D('leopard',240,40,280,{size:1.1})}${PROP('prop_log',180,149,340)}${BONGO(40,250,130)}`,
 an20:()=>`${ANIGHT()}${D('hippo',60,220,240,{size:1.2})}${D('elephant',320,120,260,{size:1.2})}<g fill="#ffe14a">${[[200,200],[240,180],[520,220],[300,240]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/><circle cx="${x}" cy="${y}" r="8" opacity=".3"/>`).join('')}</g>`,
 an21:()=>`${ANIGHT()}${D('leopard',260,180,220,{size:1.1})}${BONGO(60,210,160)}${D('babyele',430,260,120,{size:1.5})}`
});
const ALEVEL2={title:'The Savanna',count:30,countStyle:'banana',winText:'You found all<br>the bananas!',item:ITEM_BANANA,noBig:true,pet:{id:'tinyS',n:'Tiny',w:96,h:66},names:['zebra','giraffe','lion','cheetah','elephant','rhino','hippo','leopard'],pages:[
 {t:'Bongo and Tiny go to the savanna. Zebras munch the grass.',a:'an7'},
 {t:'Zoom! A cheetah runs past. It is so fast!',a:'an8'},
 {game:'count'},{game:'add'},
 {t:'A lion rests under a tree. "Shhh! The cubs are asleep."',a:'an9'},
 {game:'name'},
 {t:'Tiny sprays water with her trunk. Splash! Everyone laughs.',a:'an10'},
 {game:'read'},
 {t:'The sun goes down. Tiny waves goodbye.',a:'an11'},
 {fact:true,t:'Did you know? The cheetah is the fastest land animal!',a:'an8'}],
 countTip:'Count the bananas, from 30 down!',countWin:'You found the bananas! Now let\'s do some banana sums.',addN:3,addMin:1,addMax:9,addTip:'Count the bananas, then tap the answer.',addWin:'Great sums! Tap Next. Who is resting under the tree?',
 nameTip:'Which animal is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your animals! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You explored the savanna, Ronan!',endArt:'an11',reward:'dino-gentle',rewardArt:()=>`<svg viewBox="20 40 300 180">${drawDino('zebra',{size:1.3})}</svg>`,rewardText:'You found a<br>zebra!'};
const ALEVEL3={title:'The Icy North',count:35,countStyle:'banana',winText:'You found all<br>the bananas!',item:ITEM_BANANA,noBig:true,pet:{id:'tinyS',n:'Tiny',w:96,h:66},names:['polar','arcticfox','reindeer','panda','tiger','elephant','rhino','zebra'],pages:[
 {t:'Brrr! Bongo goes to the icy north. He puts on a hat.',a:'an12'},
 {t:'A polar bear cub is lost. "I am Snowball," she says.',a:'an13'},
 {game:'count'},{game:'add'},
 {t:'A white fox trots by. A reindeer says, "I saw a big bear!"',a:'an14'},
 {game:'name'},
 {t:'There is Snowball\'s mum! Big bear hug!',a:'an15'},
 {game:'read'},
 {t:'Green lights dance in the sky. So pretty!',a:'an16'},
 {fact:true,t:'Did you know? A polar bear has black skin under its white fur!',a:'an15'}],
 countTip:'Count the bananas, from 35 down!',countWin:'You found the bananas! Now let\'s do some banana sums.',addN:3,addMin:1,addMax:9,addTip:'Count the bananas, then tap the answer.',addWin:'Great sums! Tap Next to look for Snowball\'s mum.',
 nameTip:'Which animal is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your animals! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You helped Snowball find her mum, Ronan!',endArt:'an16',reward:'dino-north',rewardArt:()=>`<svg viewBox="40 60 260 160">${drawDino('arcticfox',{size:1.6})}</svg>`,rewardText:'You found an<br>arctic fox!'};
const ALEVEL4={title:'Night Safari',count:40,countStyle:'banana',winText:'You found all<br>the bananas!',item:ITEM_BANANA,noBig:true,pet:{id:'tinyS',n:'Tiny',w:96,h:66},names:['leopard','lion','tiger','hippo','elephant','giraffe','zebra','cheetah'],pages:[
 {t:'It is night in the jungle. Shhh! Bongo and Tiny tiptoe out.',a:'an17'},
 {t:'Hoot, hoot! Owls look down. Bats flap past.',a:'an18'},
 {game:'count'},{game:'add'},
 {t:'Two eyes shine in a tree. It is a leopard!',a:'an19'},
 {game:'name'},
 {t:'A hippo munches grass. Fireflies blink.',a:'an20'},
 {game:'read'},
 {t:'"Night is the best!" says the leopard. Bongo yawns.',a:'an21'},
 {fact:true,t:'Did you know? Leopards carry their food up into trees!',a:'an19'}],
 countTip:'Count the bananas in the moonlight, from 40 down!',countWin:'You found the bananas! Now let\'s do some banana sums.',addN:3,addMin:1,addMax:9,addTip:'Count the bananas, then tap the answer.',addWin:'Great sums! Tap Next. What is up in that tree?',
 nameTip:'Which animal is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your animals! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You finished Night Safari, Ronan!',endArt:'an21',reward:'dino-night',rewardArt:()=>`<svg viewBox="20 40 300 180">${drawDino('leopard',{size:1.3})}</svg>`,rewardText:'You found a<br>leopard!'};
Object.assign(art,{
 an22:()=>`${bgImg('monkey_treetops')}${BONGO(40,176,170)}${D('monkey1',280,133,260,{size:2.4})}<text x="40" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#2a3a1a">Chitter chatter!</text>`,
 an23:()=>`${bgImg('monkey_treetops')}${D('monkey2',230,84,330,{size:1.9})}${BONGO(40,192,150)}${D('monkey1',20,110,150,{size:2.4})}`,
 an24:()=>`${bgImg('monkey_treetops')}${D('monkey3',250,91,320,{size:1.5})}${BONGO(30,192,150)}<text x="40" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#2a3a1a">Swing!</text>`,
 an25:()=>`${bgImg('monkey_treetops')}${D('monkey4',220,64,360,{size:1})}${BONGO(30,200,140)}<text x="40" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#2a3a1a">Thump, thump!</text>`,
 an26:()=>`${bgImg('monkey_treetops')}${D('monkey4',370,133,260,{size:1})}${D('monkey3',270,160,220,{size:1.3})}${D('monkey2',110,181,190,{size:1.6})}${D('monkey1',240,222,130,{size:2.2})}${BONGO(0,200,140)}`
});
const ALEVEL5={title:'Monkey Treetops',count:40,countStyle:'banana',winText:'You found all<br>the bananas!',item:ITEM_BANANA,noBig:true,pet:{id:'tinyS',n:'Tiny',w:96,h:66},names:['leopard','lion','tiger','hippo','elephant','giraffe','zebra','cheetah'],pages:[
 {t:'A tiny squirrel monkey is lost. "Can you help me?"',a:'an22'},
 {t:'A leaf monkey has white rings around its eyes, like glasses.',a:'an23'},
 {game:'count'},{game:'add'},
 {t:'Swing! A clever chimp uses a stick to find bugs.',a:'an24'},
 {game:'name'},
 {t:'Thump, thump! It is Big Bo the gorilla, with a banana!',a:'an25'},
 {game:'read'},
 {t:'The little monkey finds its family. Everyone shares bananas!',a:'an26'},
 {fact:true,t:'Did you know? Squirrel monkeys are so small they fit in your hands!',a:'an25'}],
 countTip:'Count the bananas in the treetops, from 40 down!',countWin:'You found the bananas! Now let\'s do some banana sums.',addN:3,addMin:1,addMax:9,addTip:'Count the bananas, then tap the answer.',addWin:'Great sums! Tap Next. Who is swinging in the trees?',
 nameTip:'Which animal is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your animals! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You finished Animal World, Ronan!',endArt:'an26',reward:'dino-monkey',rewardArt:()=>`<svg viewBox="20 40 300 180">${drawDino('monkey1',{size:1.6})}</svg>`,rewardText:'You made a<br>monkey friend!'};
const ALEVELS=[ALEVEL1,ALEVEL2,ALEVEL3,ALEVEL4,ALEVEL5];
const ALV=[{n:"Bongo's Jungle",x:140,y:450},{n:'The Savanna',x:330,y:290},{n:'The Icy North',x:540,y:450},{n:'Night Safari',x:720,y:290},{n:'Monkey Treetops',x:890,y:460}];
const AMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#f2d8a6" stroke="#b8741a" stroke-width="10"/><g fill="#3f8a46">${[[80,120],[160,90],[250,130],[100,220],[200,230]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="56"/>`).join('')}</g><path d="M560 600 Q620 480 760 470 Q900 470 990 380 V612 Z" fill="#f4faff"/><path d="M700 520 l30 -40 l30 40Z" fill="#e8f4ff"/><circle cx="880" cy="110" r="40" fill="#2a2a5a"/><circle cx="866" cy="100" r="36" fill="#f2d8a6"/><g fill="#5a8a3a">${[[420,160],[560,200],[480,520]].map(([x,y])=>`<path d="M${x} ${y} v-40 M${x-30} ${y-40} h60" stroke="#7a5a3a" stroke-width="8"/><ellipse cx="${x}" cy="${y-46}" rx="40" ry="12"/>`).join('')}</g>
<g fill="#3f8a46">${[[960,520],[830,560],[950,380]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="50"/>`).join('')}</g><path d="M140 450 Q230 330 330 290 Q470 280 540 450 Q620 330 720 290 Q840 300 890 460" stroke="#fff" stroke-width="16" fill="none" stroke-dasharray="4 24" stroke-linecap="round" opacity=".85"/>`;

