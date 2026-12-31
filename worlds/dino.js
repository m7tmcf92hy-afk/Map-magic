const ITEM_BONE={n:'bones',pet:'Rex',subTip:'Rex buried the faded bones. Count the ones that are left!',vb:'0 0 60 30',svg:'<g fill="#f6efdc" stroke="#c9b48a" stroke-width="2"><circle cx="10" cy="9" r="7"/><circle cx="10" cy="21" r="7"/><circle cx="50" cy="9" r="7"/><circle cx="50" cy="21" r="7"/></g><rect x="10" y="10" width="40" height="10" fill="#f6efdc"/><path d="M12 10 H48 M12 20 H48" stroke="#c9b48a" stroke-width="2"/>',

 add:(a,b)=>`Rex has ${a} ${a===1?'bone':'bones'}. He digs up ${b} more. How many bones now?`,sub:(a,b)=>`Rex has ${a} bones. He buries ${b}. How many are left?`};
const JUNGLE_old=()=>`<rect width="600" height="420" fill="#cfeef7"/><path d="M380 260 L470 90 L520 90 L600 260Z" fill="#8a6a5a"/><path d="M470 90 Q495 110 520 90 L505 130 L490 110 L480 140Z" fill="#ff6a2e"/><g fill="#d8d0cc" opacity=".9"><circle cx="495" cy="60" r="22"/><circle cx="520" cy="34" r="28"/></g><path d="M0 250 Q300 220 600 250 V420 H0Z" fill="#8fc87a"/><g fill="#3f8a46">${[[40,250],[120,240],[560,250]].map(([x,y])=>`<path d="M${x} ${y} Q${x-40} ${y-110} ${x+30} ${y-150} Q${x-10} ${y-80} ${x+20} ${y}Z"/><path d="M${x+10} ${y} Q${x+60} ${y-100} ${x+110} ${y-110} Q${x+40} ${y-60} ${x+30} ${y}Z"/>`).join('')}</g>`;
const NEST=(x,y,egg=true,crack=false)=>`${egg?PROP(crack?'prop_egg_hatch':'prop_egg_nest',x-75,y+18-150*PROPIMG.prop_egg_nest.r,150):PROP('prop_eggshells',x-65,y+10-130*PROPIMG.prop_eggshells.r,130)}`;
Object.assign(art,{
 d1:()=>`${JUNGLE()}<use href="#dinoS" x="150" y="150" width="300" height="255"/>`,
 d2:()=>`${JUNGLE()}${NEST(400,350)}<use href="#dinoS" x="40" y="190" width="240" height="204"/>`,
 d3:()=>`${JUNGLE()}${NEST(300,360,true,true)}<g fill="#fff"><path d="M250 260 l-12 -14 M350 260 l12 -14 M300 250 v-18" stroke="#5a3a20" stroke-width="5" stroke-linecap="round"/></g><text x="380" y="230" font-family="Nunito,sans-serif" font-weight="900" font-size="44" fill="#e0503a">Crack!</text><use href="#dinoS" x="20" y="230" width="190" height="162"/>`,
 d4:()=>`${JUNGLE()}${NEST(400,370,false)}<svg x="290" y="200" width="230" height="170" viewBox="0 0 300 220">${drawDino('archaeo',{size:1.3})}</svg><g fill="#f6efdc" stroke="#c9b48a" stroke-width="2"></g><use href="#dinoS" x="20" y="200" width="230" height="196"/>`,
 d5:()=>`<rect width="600" height="420" fill="#ffe7a8"/><circle cx="480" cy="90" r="60" fill="#fff3b0"/><path d="M0 260 Q300 230 600 260 V420 H0Z" fill="#8fc87a"/><use href="#dinoS" x="40" y="160" width="280" height="238"/><svg x="300" y="220" width="220" height="162" viewBox="0 0 300 220">${drawDino('archaeo',{size:1.3})}</svg><g font-family="Nunito,sans-serif" font-weight="900" fill="#1f3d24"><text x="470" y="250" font-size="24">z</text><text x="486" y="230" font-size="30">z</text></g>`,
 d6:()=>`<rect width="600" height="420" fill="#dff3f9"/><path d="M0 300 Q300 280 600 300 V420 H0Z" fill="#8fc87a"/><svg x="60" y="60" width="480" height="352" viewBox="0 0 300 220">${drawDino('archaeo',{size:1.35})}</svg><g transform="translate(470 250)"><circle r="40" fill="none" stroke="#5a3a20" stroke-width="6"/><circle r="6" fill="#5a3a20"/><path d="M-40 0 H40 M0 -40 V40" stroke="#5a3a20" stroke-width="3"/><path d="M-40 40 L-70 90 M40 40 L70 90" stroke="#5a3a20" stroke-width="6"/></g>`
});
const DIMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#c9e6a8" stroke="#8fcf72" stroke-width="10"/>
<path d="M620 300 L760 60 L830 60 L970 300Z" fill="#8a6a5a"/><path d="M760 60 Q795 90 830 60 L812 120 L795 90 L780 130Z" fill="#ff6a2e"/><g fill="#d8d0cc"><circle cx="800" cy="40" r="22"/><circle cx="830" cy="24" r="16"/></g>
<path d="M-10 520 C200 470 300 560 480 500 S760 380 1010 420" stroke="#5fa8d9" stroke-width="54" fill="none"/>
<path d="M150 450 Q240 340 330 300 Q440 290 520 440 Q600 300 690 250 Q800 290 870 400" stroke="#c9a872" stroke-width="40" fill="none" stroke-linecap="round"/>
<g fill="#3f8a46">${[[80,300],[300,180],[520,220],[920,520],[700,540]].map(([x,y])=>`<path d="M${x} ${y} Q${x-36} ${y-90} ${x+24} ${y-120} Q${x-8} ${y-60} ${x+18} ${y}Z"/><path d="M${x+8} ${y} Q${x+50} ${y-80} ${x+92} ${y-88} Q${x+34} ${y-48} ${x+26} ${y}Z"/>`).join('')}</g>
<g fill="#f6efdc" stroke="#c9b48a" stroke-width="3"><path d="M380 560 q20 -30 40 0Z"/><path d="M60 560 q20 -30 40 0Z"/></g>
<use href="#dinoS" x="20" y="360" width="170" height="145"/>`;

const ITEM_BUG={n:'bugs',pet:'Eddie',vb:'0 0 50 40',svg:'<path d="M12 16 l-8 -4 M11 24 l-9 0 M12 30 l-8 5 M38 16 l8 -4 M39 24 l9 0 M38 30 l8 5" stroke="#1c3a22" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="25" cy="23" rx="14" ry="12" fill="#2f9a5e"/><path d="M25 11 V35" stroke="#1c3a22" stroke-width="2"/><circle cx="25" cy="9" r="6" fill="#1c3a22"/><circle cx="19" cy="20" r="2.5" fill="#bff0cf"/>',
 add:(a,b)=>`Eddie has ${a} ${a===1?'bug':'bugs'}. He finds ${b} more. How many bugs now?`,sub:(a,b)=>`Eddie has ${a} bugs. He eats ${b}. How many are left?`};
const FERN_old=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#3f8a46"><path d="M0 0 Q-50 -60 -90 -50 Q-40 -40 0 0Z"/><path d="M0 0 Q-20 -90 10 -120 Q-4 -70 6 0Z"/><path d="M0 0 Q40 -80 90 -70 Q40 -50 4 0Z"/><path d="M0 0 Q-60 -20 -96 -6 Q-50 -10 0 0Z" fill="#4fa257"/><path d="M0 0 Q60 -30 100 -14 Q50 -14 0 0Z" fill="#4fa257"/></g>`;
const FLYERS=new Set(['griffin3','phoenix2','phoenix3','glowmoth2','glowmoth3','haastseagle','rhampho','pteranodon','tapejara','dimorpho','quetzal','goldquetz','firedragon','gilddragon']);
const D=(sp,x,y,w,cu={})=>`<svg${FLYERS.has(sp)?' data-fly="1"':''} x="${x}" y="${y}" width="${w}" height="${w*220/300}" viewBox="0 0 300 220">${drawDino(sp,Object.assign({size:1.5},cu))}</svg>`;
const ZIP=(x,y)=>`<g stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"><path d="M${x} ${y} h-60 M${x+6} ${y+24} h-80 M${x} ${y+48} h-50"/></g>`;
Object.assign(art,{
 e1:()=>`${JUNGLE()}<use href="#dinoS" x="30" y="190" width="220" height="187"/>${D('archaeo',200,250,160,{size:1.3})}${D('deino',420,230,170)}${ZIP(430,290)}<text x="440" y="220" font-family="Nunito,sans-serif" font-weight="900" font-size="40" fill="#e0503a">Zip!</text>`,
 e2:()=>`${JUNGLE()}${FERN(80,380)}${D('deino',150,90,330,{size:1.5})}<use href="#dinoS" x="20" y="250" width="150" height="128"/>${D('archaeo',440,290,140,{size:1.3})}`,
 e3:()=>`${JUNGLE()}<rect x="520" y="230" width="8" height="150" fill="#fff"/><rect x="560" y="230" width="8" height="150" fill="#fff"/><path d="M524 260 Q546 270 564 260" stroke="#e0503a" stroke-width="6" fill="none"/>${D('deino',360,240,180)}${ZIP(370,300)}${D('archaeo',200,280,150,{size:1.3})}${ZIP(210,320)}<use href="#dinoS" x="10" y="240" width="170" height="145"/>`,
 e4:()=>`${JUNGLE()}${D('allo',250,70,370,{size:1.4})}${FERN(120,400,1.4)}<svg x="30" y="250" width="120" height="88" viewBox="0 0 300 220">${drawDino('deino',{size:1.5})}</svg><use href="#dinoS" x="100" y="270" width="120" height="102"/>${FERN(60,410,1.1)}<g font-family="Nunito,sans-serif" font-weight="900" fill="#7a4f2a" font-size="34"><text x="300" y="80">STOMP!</text></g>`,
 e5:()=>`<rect width="600" height="420" fill="#ffe7a8"/><circle cx="500" cy="80" r="50" fill="#fff3b0"/><path d="M0 250 Q300 220 600 250 V420 H0Z" fill="#8fc87a"/>${D('allo',300,110,290,{size:1.3})}<use href="#dinoS" x="20" y="200" width="200" height="170"/>${D('deino',190,250,150)}${D('archaeo',150,300,120,{size:1.3})}<g font-family="Nunito,sans-serif" font-weight="900" fill="#e0503a" font-size="34"><text x="230" y="200">Tag!</text></g>`,
 e6:()=>`<rect width="600" height="420" fill="#dff3f9"/><path d="M0 300 Q300 280 600 300 V420 H0Z" fill="#8fc87a"/>${D('deino',60,40,480,{size:1.6})}${FERN(540,330,.8)}`
});
const DLEVEL2={title:'The Raptor Run',count:15,countStyle:'track',winText:'You followed<br>the tracks!',item:ITEM_BUG,noBig:true,pet:{id:'eddieS',n:'Eddie',w:104,h:60},names:['trex','velo','deino','allo','irri','spino','baryonyx','carno','giga','dilo','utah'],
  pages:[
   {t:'Zip! A little dino runs past Rex and Archie.',a:'e1'},
   {t:'It is Eddie the Deinonychus. He has a big claw on each foot.',a:'e2'},
   {game:'count'},
   {game:'add'},
   {t:'Eddie wants a race. Ready, set, go! Eddie wins!',a:'e3'},
   {game:'name'},
   {t:'Stomp, stomp! An Allosaurus! Rex and Eddie hide.',a:'e4'},
   {game:'read'},
   {t:'The Allosaurus just wants to play! They all play tag.',a:'e5'},
   {fact:true,t:'Did you know? Deinonychus had feathers. It could run very fast!',a:'e6'}
  ],
  countTip:'Eddie left footprints in the mud! Count them down from 15 to follow him.',countWin:'You found Eddie! Now let\'s help him count his bugs.',
  addN:3,addMin:1,addMax:9,addTip:'Eddie loves bugs! Count the bugs, then tap the answer.',addWin:'Great sums! Tap Next for the big race.',
  nameTip:'Which dino is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your dinos! Tap Next. What is that stomping?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You hatched a speedy raptor, Ronan!',endArt:'e5',reward:'dino-theo',rewardArt:()=>`<svg viewBox="40 60 260 150">${drawDino('deino',{size:1.5})}</svg>`,rewardText:'You hatched a<br>Deinonychus!'};

const ITEM_LEAF={n:'leaves',pet:'Chunky',vb:'0 0 40 40',svg:'<path d="M20 2 Q38 12 34 28 Q28 38 20 38 Q12 38 6 28 Q2 12 20 2Z" fill="#5fb85a" stroke="#3f8a46" stroke-width="2"/><path d="M20 6 V36" stroke="#3f8a46" stroke-width="2"/>',
 add:(a,b)=>`Chunky has ${a} ${a===1?'leaf':'leaves'}. He finds ${b} more. How many leaves now?`,sub:(a,b)=>`Chunky has ${a} leaves. He eats ${b}. How many are left?`};
const SWAMP_old=()=>`<rect width="600" height="420" fill="#cfe8d8"/>${[[60,120],[200,90],[420,110],[560,130]].map(([x,y])=>`<rect x="${x-8}" y="${y}" width="16" height="170" fill="#5a4a3a"/><circle cx="${x}" cy="${y}" r="50" fill="#4f7a4a"/><circle cx="${x-26}" cy="${y+14}" r="32" fill="#3f6a3e"/>`).join('')}<rect y="260" width="600" height="160" fill="#6f9a6a"/><ellipse cx="300" cy="350" rx="290" ry="50" fill="#5f8a8a"/><ellipse cx="300" cy="346" rx="250" ry="34" fill="#7aa8a0"/><g stroke="#3f7a3a" stroke-width="5" stroke-linecap="round">${[40,70,520,550].map(x=>`<path d="M${x} 330 q4 -40 -6 -70"/>`).join('')}</g><g fill="#6e4520">${[34,64,514,544].map(x=>`<ellipse cx="${x}" cy="262" rx="6" ry="14"/>`).join('')}</g>`;
Object.assign(art,{
 f1:()=>`${SWAMP()}<use href="#dinoS" x="30" y="190" width="200" height="170"/>${D('archaeo',220,250,140,{size:1.3})}${D('deino',360,230,170)}<g fill="#7a5a3a">${[[440,330],[470,340],[420,346]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g><text x="420" y="220" font-family="Nunito,sans-serif" font-weight="900" font-size="36" fill="#3a6aa0">Splash!</text>`,
 f2:()=>`${SWAMP()}${D('chung',150,110,320,{size:1.45})}<use href="#dinoS" x="10" y="250" width="150" height="128"/>${D('deino',440,270,150)}`,
 f3:()=>`${SWAMP()}${FERN(450,330,1.3)}${FERN(520,350)}${D('chung',150,140,300,{size:1.45})}<g font-family="Nunito,sans-serif" font-weight="900" fill="#1f3d24" font-size="30"><text x="380" y="180">munch!</text><text x="60" y="160">Swish!</text></g><g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M110 230 q-20 -20 -10 -50 M90 250 q-30 -10 -30 -40"/></g>`,
 f4:()=>`${SWAMP()}${D('kentro',200,60,400,{size:1.4})}${D('chung',40,260,180,{size:1.4})}<use href="#dinoS" x="20" y="200" width="120" height="102"/>`,
 f5:()=>`${SWAMP()}${D('kentro',120,80,400,{size:1.4})}<use href="#dinoS" x="260" y="80" width="110" height="94"/>${D('archaeo',200,160,100,{size:1.3})}${D('deino',350,150,100)}${D('chung',40,280,150,{size:1.4})}<g stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M100 330 h-40 M110 350 h-50"/></g>`,
 f6:()=>`<rect width="600" height="420" fill="#dff3f9"/><path d="M0 300 Q300 280 600 300 V420 H0Z" fill="#8fc87a"/>${D('kentro',40,30,520,{size:1.4})}`
});
const DLEVEL3={title:'The Spiky Swamp',count:20,countStyle:'leaf',winText:'You found all<br>the leaves!',item:ITEM_LEAF,noBig:true,pet:{id:'chunkyS',n:'Chunky',w:106,h:54},names:['stego','kentro','chung','tri','styraco','centro','spino','allo'],
  pages:[
   {t:'The dinos go to the swamp. Splash! Eddie gets mud on his tail.',a:'f1'},
   {t:'They meet Chunky the Chungkingosaurus. He has spikes on his back.',a:'f2'},
   {game:'count'},
   {game:'add'},
   {t:'Chunky munches ferns. Munch, munch! Then he swings his tail. Swish!',a:'f3'},
   {game:'name'},
   {t:'A big Kentrosaurus comes. "That is my mum!" says Chunky.',a:'f4'},
   {game:'read'},
   {t:'Chunky\'s mum gives them a ride. What a bumpy ride!',a:'f5'},
   {fact:true,t:'Did you know? Kentrosaurus means spiky lizard. Its spikes kept it safe.',a:'f6'}
  ],
  countTip:'Chunky dropped his leaves in the swamp! Count them down from 20 to find them all.',countWin:'You found the leaves! Now let\'s do some leaf sums with Chunky.',
  addN:3,addMin:1,addMax:9,addTip:'Chunky loves leaves! Count the leaves, then tap the answer.',addWin:'Great sums! Tap Next to see Chunky eat.',
  nameTip:'Which dino is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your dinos! Tap Next. Who is coming to the swamp?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next for the ride.',
  end:'You hatched a spiky dino, Ronan!',endArt:'f5',reward:'dino-thyreo',rewardArt:()=>`<svg viewBox="0 60 300 150">${drawDino('chung',{size:1.45})}</svg>`,rewardText:'You hatched a<br>Chungkingosaurus!'};

const ITEM_FRUIT=Object.assign({},ITEM_APPLE,{pet:'Stretch',add:(a,b)=>`Stretch has ${a} ${a===1?'apple':'apples'}. He finds ${b} more. How many apples now?`,sub:(a,b)=>`Stretch has ${a} apples. He eats ${b}. How many are left?`});
const TALL_old=()=>`<rect width="600" height="420" fill="#cfeef7"/>${[[70,20],[230,0],[400,10],[550,30]].map(([x,y])=>`<rect x="${x-14}" y="${y+80}" width="28" height="240" fill="#7a4f2a"/><circle cx="${x}" cy="${y+70}" r="70" fill="#3f8a46"/><circle cx="${x-36}" cy="${y+96}" r="44" fill="#2f7a3e"/><circle cx="${x+30}" cy="${y+50}" r="40" fill="#4fa257"/>`).join('')}<path d="M0 290 Q300 270 600 290 V420 H0Z" fill="#8fc87a"/>`;
Object.assign(art,{
 g1:()=>`${TALL()}<use href="#dinoS" x="40" y="220" width="180" height="153"/>${D('archaeo',210,280,120,{size:1.3})}${D('deino',300,260,130)}${D('chung',420,280,130,{size:1.4})}`,
 g2:()=>`${TALL()}${D('plateo',170,100,320,{size:1.5})}<use href="#dinoS" x="20" y="260" width="140" height="119"/>`,
 g3:()=>`${TALL()}${D('plateo',180,120,300,{size:1.5})}<g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M400 150 v-30 M420 160 v-34"/></g><text x="120" y="120" font-family="Nunito,sans-serif" font-weight="900" font-size="32" fill="#1f3d24">Up, up!</text>`,
 g4:()=>`${TALL()}${D('brachio',215,40,340,{size:1.35})}${D('plateo',60,250,180,{size:1.5})}`,
 g5:()=>`${TALL()}${D('plateo',170,140,280,{size:1.5})}<use href="#dinoS" x="20" y="230" width="170" height="145"/><g fill="#4fa257">${[[420,200],[436,214],[410,220]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="12" ry="7"/>`).join('')}</g><text x="430" y="170" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#1f3d24">Yum!</text>`,
 g6:()=>`<rect width="600" height="420" fill="#dff3f9"/><path d="M0 330 Q300 310 600 330 V420 H0Z" fill="#8fc87a"/>${D('brachio',130,50,420,{size:1.35})}${PROP('prop_building',52,161,95)}`
});
const DLEVEL4={title:'The Tall Trees',count:25,countStyle:'tree',winText:'You counted<br>the trees!',item:ITEM_FRUIT,noBig:true,pet:{id:'stretchS',n:'Stretch',w:100,h:64},names:['brachio','diplo','plateo','argentino','giga','carno','eoraptor','kentro'],
  pages:[
   {t:'The dinos go to the tall trees. The leaves are up high.',a:'g1'},
   {t:'They meet Stretch the Plateosaurus. He has a long neck.',a:'g2'},
   {game:'count'},
   {game:'add'},
   {t:'Stretch stretches up and up. He cannot reach the leaves!',a:'g3'},
   {game:'name'},
   {t:'A huge Brachiosaurus bends down. It gives Stretch some leaves.',a:'g4'},
   {game:'read'},
   {t:'Yum! "I will be tall too one day!" says Stretch.',a:'g5'},
   {fact:true,t:'Did you know? Brachiosaurus was as tall as a big building!',a:'g6'}
  ],
  countTip:'Stretch is looking for the biggest tree! Count the trees down from 25.',countWin:'You counted the trees! Now let\'s count some apples with Stretch.',
  addN:3,addMin:1,addMax:9,addTip:'Stretch loves apples! Count the apples, then tap the answer.',addWin:'Great sums! Tap Next. Can Stretch reach the leaves?',
  nameTip:'Which dino is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your dinos! Tap Next. Who is coming?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You hatched a long neck dino, Ronan!',endArt:'g5',reward:'dino-sauro',rewardArt:()=>`<svg viewBox="20 30 280 180">${drawDino('plateo',{size:1.5})}</svg>`,rewardText:'You hatched a<br>Plateosaurus!'};

const ITEM_BERRY={n:'berries',pet:'Bumpy',vb:'0 0 44 44',svg:'<path d="M22 10 Q22 4 28 2" stroke="#3f8a46" stroke-width="3" fill="none"/><circle cx="14" cy="22" r="9" fill="#7a3aa8"/><circle cx="30" cy="22" r="9" fill="#8a4ab8"/><circle cx="22" cy="34" r="9" fill="#6a2a98"/><circle cx="11" cy="19" r="2.5" fill="#fff" opacity=".5"/><circle cx="27" cy="19" r="2.5" fill="#fff" opacity=".5"/>',
 add:(a,b)=>`Bumpy has ${a} ${a===1?'berry':'berries'}. He finds ${b} more. How many berries now?`,sub:(a,b)=>`Bumpy has ${a} berries. He eats ${b}. How many are left?`};
if(ITEM_APPLE.unit)ITEM_BERRY.unit=ITEM_APPLE.unit;
const VALLEY_old=()=>`<rect width="600" height="420" fill="#f6e2c4"/><path d="M0 230 Q90 130 200 200 Q300 110 420 190 Q510 130 600 200 V420 H0Z" fill="#c8a070"/><path d="M0 290 Q300 260 600 290 V420 H0Z" fill="#b8c878"/>${[[60,310,40],[520,300,34],[300,350,26]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.6}" fill="#9a9aa8"/><ellipse cx="${x-r*.3}" cy="${y-r*.25}" rx="${r*.4}" ry="${r*.16}" fill="#c4c4d0"/>`).join('')}`;
Object.assign(art,{
 h1:()=>`${VALLEY()}<use href="#dinoS" x="30" y="220" width="170" height="145"/>${D('plateo',170,180,200,{size:1.5})}${D('deino',350,250,120)}${PROP('prop_rock',435,304,110)}<text x="440" y="300" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#5a3a20">?</text>`,
 h2:()=>`${VALLEY()}${D('minmi',200,150,300,{size:1.5})}<use href="#dinoS" x="20" y="250" width="150" height="128"/>`,
 h3:()=>`${VALLEY()}${D('carno',290,110,300,{size:1.4})}${D('minmi',40,260,200,{size:1.5})}<text x="340" y="100" font-family="Nunito,sans-serif" font-weight="900" font-size="32" fill="#7a2a1a">Stomp!</text>`,
 h4:()=>`${VALLEY()}${D('ankylo',40,170,330,{size:1.3})}${D('carno',400,170,170,{size:1.4})}<text x="40" y="130" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="#5a3a20">Thwack!</text>`,
 h5:()=>`${VALLEY()}${D('ankylo',230,140,340,{size:1.4})}${D('minmi',110,260,170,{size:1.5})}<use href="#dinoS" x="10" y="240" width="130" height="111"/>`,
 h6:()=>`<rect width="600" height="420" fill="#f3e8d6"/><path d="M0 320 Q300 300 600 320 V420 H0Z" fill="#b8c878"/>${D('ankylo',70,110,460,{size:1.15})}`
});
const DLEVEL5={title:'The Armoured Valley',count:30,countStyle:'rock',winText:'You found all<br>the rocks!',item:ITEM_BERRY,noBig:true,pet:{id:'bumpyS',n:'Bumpy',w:104,h:50},names:['ankylo','euoplo','minmi','edmonto','pachy','parasaur','corytho','iguano','carno','stego'],
  pages:[
   {t:'The dinos go to a rocky valley. "Look! That rock is moving!"',a:'h1'},
   {t:'It is not a rock! It is Bumpy the Minmi.',a:'h2'},
   {game:'count'},
   {game:'add'},
   {t:'Stomp! A Carnotaurus runs up. Bumpy hides under his hard back.',a:'h3'},
   {game:'name'},
   {t:'A huge Ankylosaurus swings its club tail. Thwack! The Carnotaurus runs off.',a:'h4'},
   {game:'read'},
   {t:'"That is my dad!" says Bumpy. Hooray!',a:'h5'},
   {fact:true,t:'Did you know? Ankylosaurus was like a tank. Even its eyelids had armour!',a:'h6'}
  ],
  countTip:'Which rock is Bumpy? Count the rocks down from 30 to find him.',countWin:'You found Bumpy! Now let\'s count some berries with him.',
  addN:3,addMin:1,addMax:9,addTip:'Bumpy loves berries! Count the berries, then tap the answer.',addWin:'Great sums! Tap Next. Who is stomping up?',
  nameTip:'Which dino is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your dinos! Tap Next. Who will save Bumpy?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You hatched an armoured dino, Ronan!',endArt:'h5',reward:'dino-anky',rewardArt:()=>`<svg viewBox="0 70 300 140">${drawDino('minmi',{size:1.5})}</svg>`,rewardText:'You hatched a<br>Minmi!'};

const DLV=[{n:"Rex's Big Egg",x:150,y:450},{n:'The Raptor Run',x:330,y:300},{n:'The Spiky Swamp',x:520,y:440},{n:'The Tall Trees',x:690,y:250},{n:'The Armoured Valley',x:870,y:400}];
const DLEVELS=[
 {title:"Rex's Big Egg",count:10,countStyle:'egg',winText:'The egg is<br>ready to hatch!',item:ITEM_BONE,noBig:true,
  pages:[
   {t:'Rex is a big green dino. He has a big grin.',a:'d1'},
   {t:'Rex finds a nest. It has a big egg in it!',a:'d2'},
   {game:'count'},
   {game:'add'},
   {t:'Tap, tap, tap! The egg cracks. Out pops a baby dino!',a:'d3'},
   {game:'name'},
   {t:'It is Archie the Archaeoceratops. He is small but fast!',a:'d4'},
   {game:'read'},
   {t:'Archie and Rex sit in the sun. Archie has a nap.',a:'d5'},
   {fact:true,t:'Did you know? Archaeoceratops had a beak like a parrot. It was as long as a big dog!',a:'d6'}
  ],
  countTip:'The egg is about to hatch! Count down from 10 to help it.',countWin:'The egg is wobbling! Now let\'s count some bones with Rex.',
  addN:3,addMin:1,addMax:9,addTip:'Rex loves bones! Count the bones, then tap the answer.',addWin:'Great sums! Tap Next to see the egg.',
  nameTip:'Which dino is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your dinos! Tap Next to meet the baby.',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You hatched a baby dino, Ronan!',endArt:'d5',reward:'dino-cera',rewardArt:()=>`<svg viewBox="0 70 300 140">${drawDino('archaeo',{size:1.35})}</svg>`,rewardText:'You hatched an<br>Archaeoceratops!'},
 DLEVEL2,
 DLEVEL3,
 DLEVEL4,
 DLEVEL5
];
