const SHADNAMES=['gilddragon','skulk','troll','orc','goblin','rider','warg','babydragon','wyvern','firedragon'];
const ITEM_TREAS=Object.assign({},ITEM_GEM,{n:'gems',pet:'Bram',add:(a,b)=>`Bram finds ${a} ${a===1?'gem':'gems'}. Then he finds ${b} more. How many gems now?`,sub:(a,b)=>`Bram has ${a} gems. He drops ${b}. How many are left?`,subTip:'Bram dropped the faded gems. Count the ones that are left!'});
const SCAVE_old=()=>`<defs><radialGradient id="scg" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#4a4a5a"/><stop offset="1" stop-color="#14141c"/></radialGradient></defs><rect width="600" height="420" fill="url(#scg)"/><path d="M0 0 H600 V50 Q520 90 440 50 Q360 100 280 50 Q200 90 120 50 Q60 80 0 50Z" fill="#2a2a34"/><path d="M0 340 Q300 310 600 340 V420 H0Z" fill="#3a3a44"/><circle cx="300" cy="200" r="160" fill="#ffe98a" opacity=".06"/>`;
const BRAM=(x,y,w)=>`<use href="#bramS" x="${x}" y="${y}" width="${w}" height="${w*.85}"/>`;
Object.assign(art,{
 mt1:()=>`<rect width="600" height="420" fill="#8aa0c0"/><path d="M0 420 L120 120 L240 300 L360 80 L480 260 L600 140 V420Z" fill="#5a5a6a"/>${PROP('rprop_tent',390,233,160)}<path d="M0 340 Q300 320 600 340 V420 H0Z" fill="#6a7a5a"/>${BRAM(200,170,220)}`,
 mt2:()=>`${SCAVE()}${D('skulk',260,140,240,{size:1.4})}${BRAM(40,210,150)}<text x="380" y="110" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#c8d8e8">My shiny!</text>`,
 mt3:()=>`${SCAVE()}${D('skulk',300,180,200,{size:1.4})}${BRAM(130,190,160)}<g fill="#9ad8ff" opacity=".7"><circle cx="120" cy="80" r="4"/><circle cx="480" cy="70" r="4"/></g><text x="420" y="300" font-family="Nunito,sans-serif" font-weight="900" font-size="26" fill="#9ad8ff">drip, drip</text>`,
 mt4:()=>`${SCAVE()}${D('troll',150,40,330,{size:1.1})}<text x="380" y="90" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#c8d8e8">Snore!</text>${BRAM(430,250,110)}${D('skulk',500,280,90,{size:1.4})}`,
 mt5:()=>`${SCAVE()}<circle cx="300" cy="320" r="40" fill="#ffe98a" opacity=".3"/>${PROP('rprop_ring',272,296,56)}${D('skulk',180,140,240,{size:1.4})}${BRAM(380,200,150)}`,
 mt6:()=>`<rect width="600" height="420" fill="#ffd8a8"/><path d="M0 330 Q300 300 600 330 V420 H0Z" fill="#7a8a6a"/>${D('troll',120,60,300,{size:1.1,col:'#9a9a9a'})}<text x="390" y="300" font-family="Nunito,sans-serif" font-weight="900" font-size="28" fill="#5a4a3a">Stone!</text>`
});
const MLEVEL1={title:"Skulk's Cave",count:30,countStyle:'gem',winText:'You found all<br>the gems!',item:ITEM_TREAS,noBig:true,pet:{id:'skulkS',n:'Skulk',w:76,h:60},names:['skulk','troll','orc','goblin','rider','warg','babydragon','wyvern','firedragon'],
  pages:[
   {t:'Meet Bram the dwarf! He has a big red beard.',a:'mt1'},
   {t:'"My shiny! Where is my shiny?" It is Skulk!',a:'mt2'},
   {game:'count'},{game:'add'},
   {t:'"I lost my ring," says Skulk. They creep down a dark tunnel.',a:'mt3'},
   {game:'name'},
   {t:'A big troll is asleep. Snore! They tiptoe past.',a:'mt4'},
   {game:'read'},
   {t:'"My shiny!" Skulk finds his ring. He does a little dance!',a:'mt5'},
   {fact:true,t:'Did you know? In old stories, trolls turn to stone in the sun!',a:'mt6'}
  ],
  countTip:'Bram dropped his bag of gems! Count them down from 30.',countWin:'You found the gems! Now let\'s do some treasure sums.',
  addN:3,addMin:1,addMax:9,addTip:'Count the gems, then tap the answer.',addWin:'Great sums! Tap Next to look for the shiny ring.',
  nameTip:'Which creature is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your creatures! Tap Next. What is that stomping?',
  readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
  end:'You found the shiny ring, Ronan!',endArt:'mt5',reward:'dino-dragon',rewardArt:()=>`<svg viewBox="40 40 260 180">${drawDino('babydragon',{size:1.5})}</svg>`,rewardText:'You hatched a<br>baby dragon!'};

const FORT_old=()=>`<rect width="600" height="420" fill="#9aa8c0"/><path d="M0 330 Q300 310 600 330 V420 H0Z" fill="#6a7a5a"/><g fill="#7a5a3a">${[...Array(14)].map((_,i)=>`<path d="M${160+i*20} 330 V170 l10 -16 l10 16 V330Z"/>`).join('')}</g><rect x="250" y="250" width="80" height="80" fill="#4a3a2a"/><path d="M180 200 h40 M380 200 h40" stroke="#5a4a3a" stroke-width="6"/>`;
const NIGHTHILL_old=(fire=false)=>`<rect width="600" height="420" fill="#1a2040"/><circle cx="90" cy="70" r="30" fill="#e8e8f8"/><g fill="#fff" opacity=".7">${[[200,40],[320,80],[460,50],[540,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g><path d="M0 420 L0 300 Q200 220 360 260 Q480 200 600 280 V420Z" fill="#2a3048"/>${fire?`<g transform="translate(470 220)"><path d="M-30 30 h60 l-10 -20 h-40Z" fill="#5a4a3a"/><path d="M0 10 Q-40 -40 -10 -90 Q0 -60 14 -96 Q40 -40 0 10Z" fill="#ff8a2a"/><path d="M0 6 Q-18 -30 0 -60 Q18 -30 0 6Z" fill="#ffe14a"/><circle cy="-30" r="120" fill="#ffb84a" opacity=".18"/></g>`:`<g transform="translate(470 230)"><path d="M-30 30 h60 l-10 -20 h-40Z" fill="#5a4a3a"/><path d="M-20 10 l40 0 M-10 0 l20 0" stroke="#7a5a3a" stroke-width="6"/></g>`}`;
const BIGCAVE_old=()=>`${SCAVE()}<circle cx="300" cy="300" r="220" fill="#ffd34a" opacity=".08"/>`;
Object.assign(art,{
 mt7:()=>`${FORT()}${D('orc',40,170,180,{size:.9})}${D('orc',440,170,170,{size:.9})}${BRAM(200,270,120)}${D('skulk',330,300,90,{size:1.4})}<text x="200" y="90" font-family="Nunito,sans-serif" font-weight="900" font-size="32" fill="#2a2a34">Stomp, stomp!</text>`,
 mt8:()=>`${FORT()}${D('goblin',120,230,120,{size:1})}${D('goblin',380,240,110,{size:1})}${BRAM(220,230,150)}`,
 mt9:()=>`<rect width="600" height="420" fill="#5a4a3a"/><rect y="320" width="600" height="100" fill="#3a2a1a"/>${PROP('prop_table',190,191,220)}${D('orc',190,60,240,{size:.9})}${PROP('prop_sword',402,158,44,' transform="rotate(25 424 206)"')}<text x="400" y="100" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#f4e8d8">Snore!</text>${D('skulk',40,250,110,{size:1.4})}`,
 mt10:()=>`${FORT()}${D('skulk',200,220,140,{size:1.4})}${PROP('prop_sword',332,210,42,' transform="rotate(25 353 256)"')}${D('goblin',460,230,110,{size:1})}<text x="440" y="200" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#2a2a34">Hey!</text>${BRAM(40,250,120)}`,
 mt11:()=>`<rect width="600" height="420" fill="#c8a878"/><rect y="320" width="600" height="100" fill="#8a6a4a"/>${[80,520].map(x=>`<rect x="${x-20}" y="60" width="40" height="260" fill="#a8885a"/>`).join('')}${BRAM(160,180,170)}${D('skulk',330,210,150,{size:1.4})}<text x="200" y="90" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#5a3a1a">Hooray!</text>`,
 mt12:()=>`${NIGHTHILL()}${D('rider',300,120,180,{size:.95})}${D('rider',430,140,150,{size:.95})}${BRAM(60,260,120)}${D('skulk',170,290,90,{size:1.4})}`,
 mt13:()=>`${NIGHTHILL()}<circle cx="140" cy="300" r="80" fill="#ffe98a" opacity=".25"/>${BRAM(80,250,130)}${D('rider',360,130,170,{size:.95})}<text x="300" y="90" font-family="Nunito,sans-serif" font-weight="900" font-size="28" fill="#9ad8ff">Whooo goes there?</text>`,
 mt14:()=>`${NIGHTHILL()}${D('warg',250,170,280,{size:1.1})}${BRAM(60,260,120)}${D('skulk',170,300,80,{size:1.4})}`,
 mt15:()=>`${NIGHTHILL(true)}${BRAM(260,230,130)}${D('warg',60,240,200,{size:1.1})}<text x="40" y="120" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="#ffb84a">WHOOSH!</text>`,
 mt16:()=>`${NIGHTHILL(true)}${D('warg',60,200,240,{size:1.1})}${D('skulk',300,260,100,{size:1.4})}<text x="250" y="120" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#e8e8f8">Awoooo!</text>`,
 mt17:()=>`${BIGCAVE()}${GOLD(300,360,480)}${D('firedragon',90,90,440,{size:1,sleep:1})}<text x="420" y="100" font-family="Nunito,sans-serif" font-weight="900" font-size="28" fill="#e8e8f0">Snore...</text>`,
 mt18:()=>`${BIGCAVE()}${GOLD(380,360,360)}${BRAM(60,240,140)}${D('skulk',200,270,110,{size:1.4})}<text x="200" y="120" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#e8e8f0">Shhh!</text>`,
 mt19:()=>`${BIGCAVE()}${GOLD(300,360,480)}${D('firedragon',150,60,420,{size:1})}${BRAM(30,260,110)}`,
 mt20:()=>`${BIGCAVE()}${GOLD(380,360,360)}${PROP('prop_goldegg',229,271,62)}${BRAM(60,230,150)}${D('skulk',360,260,110,{size:1.4})}`,
 mt21:()=>`${BIGCAVE()}${D('gilddragon',220,160,220,{size:1.2})}${BRAM(40,230,150)}${D('skulk',430,260,120,{size:1.4})}<text x="240" y="120" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="#ffd34a">Achoo!</text>`,
 mt22:()=>`<rect width="600" height="420" fill="#cfeac0"/><g transform="translate(260 200)"><ellipse rx="40" ry="10" fill="#8a7a4a"/><path d="M-10 0 Q-60 -30 -90 0 Q-60 20 -10 6Z M10 0 Q60 -30 90 0 Q60 20 10 6Z" fill="#e8a84a"/><circle cx="44" cy="-4" r="8" fill="#8a7a4a"/></g><path d="M0 330 H600 V420 H0Z" fill="#8ac070"/>`
});
const MLEVEL2={title:'The Orc Fort',count:35,countStyle:'gem',winText:'You found all<br>the gems!',item:ITEM_TREAS,noBig:true,pet:{id:'skulkS',n:'Skulk',w:76,h:60},names:['orc','goblin','troll','skulk','warg','rider','wyvern','gilddragon'],pages:[
 {t:'Bram and Skulk find the Orc Fort. Stomp, stomp!',a:'mt7'},
 {t:'"The Orc Chief has the king\'s gold axe," says Bram.',a:'mt8'},
 {game:'count'},{game:'add'},
 {t:'Skulk is sneaky. The Orc Chief is asleep in his chair.',a:'mt9'},
 {game:'name'},
 {t:'Skulk grabs the axe! "Hey!" says a goblin. Run!',a:'mt10'},
 {game:'read'},
 {t:'The dwarf king cheers. "Hooray for Bram and Skulk!"',a:'mt11'},
 {fact:true,t:'Did you know? Long ago, forts had tall walls to keep people safe.',a:'mt7'}],
 countTip:'Count the gems in the fort, from 35 down!',countWin:'You found the gems! Now let\'s do some treasure sums.',addN:3,addMin:1,addMax:9,addTip:'Count the gems, then tap the answer.',addWin:'Great sums! Tap Next. Can Skulk sneak in?',
 nameTip:'Which creature is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your creatures! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You got the golden axe back, Ronan!',endArt:'mt11',reward:'dino-troll',rewardArt:()=>`<svg viewBox="60 40 180 180">${drawDino('goblin')}</svg>`,rewardText:'You found a<br>goblin!'};
const MLEVEL3={title:'The Shadow Riders',count:40,countStyle:'gem',winText:'You found all<br>the gems!',item:ITEM_TREAS,noBig:true,pet:{id:'skulkS',n:'Skulk',w:76,h:60},names:['rider','warg','orc','troll','goblin','skulk','babydragon','firedragon'],pages:[
 {t:'It is night. Shadow Riders stand on the hill!',a:'mt12'},
 {t:'Bram holds up his lamp. The riders do not like the light!',a:'mt13'},
 {game:'count'},{game:'add'},
 {t:'A big grey wolf runs up. "I will help you!"',a:'mt14'},
 {game:'name'},
 {t:'They climb the hill. Spark! Whoosh! A big fire!',a:'mt15'},
 {game:'read'},
 {t:'The riders fade away. Awoooo! The wolf howls.',a:'mt16'},
 {fact:true,t:'Did you know? Long ago, people lit fires on hills to send messages.',a:'mt15'}],
 countTip:'Count the gems shining in the dark, from 40 down!',countWin:'You found the gems! Now let\'s do some treasure sums.',addN:3,addMin:1,addMax:9,addTip:'Count the gems, then tap the answer.',addWin:'Great sums! Tap Next. Who is running up?',
 nameTip:'Which creature is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your creatures! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You chased away the Shadow Riders, Ronan!',endArt:'mt16',reward:'dino-wolf',rewardArt:()=>`<svg viewBox="20 40 300 180">${drawDino('warg',{size:1.4})}</svg>`,rewardText:'You found a<br>giant wolf!'};
const MLEVEL4={title:"The Dragon's Gold",count:50,countStyle:'gem',winText:'You found all<br>the gems!',item:ITEM_TREAS,noBig:true,pet:{id:'skulkS',n:'Skulk',w:76,h:60},names:['firedragon','wyvern','babydragon','gilddragon','troll','orc','rider','skulk'],pages:[
 {t:'A huge fire dragon sleeps on a pile of gold. Snore!',a:'mt17'},
 {t:'"My shiny!" says Skulk. "Shhh!" says Bram.',a:'mt18'},
 {game:'count'},{game:'add'},
 {t:'The dragon opens one eye. "Who is in my cave?"',a:'mt19'},
 {game:'name'},
 {t:'The dragon laughs. It gives Bram a gold egg!',a:'mt20'},
 {game:'read'},
 {t:'Crack! Out pops a baby dragon. Achoo! A puff of fire!',a:'mt21'},
 {fact:true,t:'Did you know? A real lizard called the flying dragon can glide!',a:'mt22'}],
 countTip:'The dragon has so many gems! Count them down from 50.',countWin:'You counted the gems! Now let\'s do some treasure sums.',addN:3,addMin:1,addMax:9,addTip:'Count the gems, then tap the answer.',addWin:'Great sums! Tap Next. Is the dragon waking up?',
 nameTip:'Which creature is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your creatures! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You finished The Dragon\'s Gold, Ronan!',endArt:'mt21',reward:'dino-gold',rewardArt:()=>`<svg viewBox="40 40 260 180">${drawDino('gilddragon',{size:1.5})}</svg>`,rewardText:'You hatched a<br>golden dragon!'};
const CAVEART=()=>`<g opacity=".75" fill="none" stroke="#b8582a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M60 120 Q90 80 130 96 Q150 70 170 92 L190 84 L180 104 Q200 120 170 132 Q130 140 100 128 Z"/><path d="M110 130 l-6 22 M150 130 l6 22 M128 96 l-8 -18 l14 8"/><path d="M420 90 q20 -16 40 0 l10 -12 l2 18 q16 10 0 24 q-26 8 -50 -2 z M430 120 l-4 16 M462 120 l4 16"/></g><g fill="#b8582a" opacity=".6">${[[250,70],[290,60],[330,74]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(.9)" d="M0 14 q-10 -2 -10 -14 q0 -8 6 -6 l2 -12 q2 -6 6 0 l1 10 l3 -14 q3 -5 6 0 l0 14 l4 -10 q4 -4 6 1 l-2 14 q8 -6 10 0 q-4 16 -18 18 z"/>`).join('')}</g>`;
const BERRIES=(x,y)=>`${PROP('prop_berries',x-55,y+14-110*PROPIMG.prop_berries.r,110)}`;
const POTS=(x,y)=>`${PROP('prop_paintpots',x-62,y+32-124*PROPIMG.prop_paintpots.r,124)}`;
const COLWALL=()=>`<g opacity=".85" stroke-linecap="round" fill="none" stroke-width="7">${[['#e0303a','M60 80 Q120 40 180 90'],['#1c9ad8','M220 70 Q300 30 380 80'],['#ffd21c','M420 60 Q480 40 540 90'],['#3cc04a','M80 140 Q160 110 240 150'],['#e05aa8','M330 130 Q420 100 520 150']].map(([c,d])=>`<path d="${d}" stroke="${c}"/>`).join('')}</g>`;
const CHEST=(x,y,open)=>`${PROP(open?'prop_chest_open':'prop_chest_closed',x-62,y+36-124*PROPIMG.prop_chest_closed.r,124)}`;
Object.assign(art,{
 mt23:()=>`${SCAVE()}${CAVEART()}${BRAM(60,230,150)}${D('skulk',340,190,190,{size:1.4})}<text x="300" y="370" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#ffe0a8">Look!</text>`,
 mt24:()=>`${SCAVE()}${D('skulk',220,170,210,{size:1.4})}${BERRIES(120,340)}${BERRIES(460,350)}<text x="380" y="110" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#ffe0a8">Squish!</text>`,
 mt25:()=>`${SCAVE()}<g opacity=".9" fill="none" stroke="#e0303a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M200 140 Q260 80 330 110 Q360 70 390 100 L420 90 L404 120 Q430 150 380 160 Q300 170 240 150 Z"/><path d="M270 150 l-8 30 M340 156 l8 30"/></g>${POTS(300,330)}${BRAM(30,230,150)}${D('skulk',420,200,170,{size:1.4})}`,
 mt26:()=>`${SCAVE()}${CAVEART()}${D('warg',230,110,330,{size:1})}${D('skulk',40,220,170,{size:1.4})}<text x="380" y="90" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#ffe0a8">That's me!</text>`,
 mt27:()=>`${SCAVE()}${COLWALL()}${POTS(300,350)}${BRAM(40,230,150)}${D('skulk',400,210,170,{size:1.4})}`,
 mt28:()=>`${SCAVE()}${CHEST(330,320,false)}${D('skulk',80,200,200,{size:1.4})}<text x="300" y="120" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#ffe0a8">My shiny!</text>`,
 mt29:()=>`${SCAVE()}${CHEST(300,320,true)}<g fill="#ffe98a">${[[200,200],[400,190],[250,150],[360,140]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -10 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3Z"/>`).join('')}</g>${BRAM(20,230,150)}${D('skulk',420,210,170,{size:1.4})}`,
 mt30:()=>`${SCAVE()}${D('orc',250,60,320,{size:1})}${CHEST(140,330,true)}${D('skulk',10,220,160,{size:1.4})}<text x="420" y="90" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#ffe0a8">Mine!</text>`,
 mt31:()=>`${SCAVE()}${D('orc',280,60,300,{size:1})}${D('skulk',90,200,190,{size:1.4})}<text x="260" y="230" font-size="40">⭐</text><text x="400" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="28" fill="#ffe0a8">Thank you!</text>`,
 mt32:()=>`${SCAVE()}${CHEST(300,330,true)}<g font-size="34">${[[60,90,'⭐'],[180,60,'💎'],[420,70,'👑'],[520,120,'🌟'],[120,170,'⚡'],[470,200,'🔥']].map(([x,y,e])=>`<text x="${x}" y="${y}">${e}</text>`).join('')}</g>${BRAM(30,230,150)}${D('skulk',420,210,170,{size:1.4})}${D('orc',190,120,180,{size:1})}`
});
const MLEVEL5={title:'The Painted Cave',count:40,countStyle:'gem',winText:'You found all<br>the gems!',item:ITEM_TREAS,noBig:true,pet:{id:'skulkS',n:'Skulk',w:76,h:60},names:['firedragon','wyvern','babydragon','gilddragon','troll','orc','rider','skulk'],pages:[
 {t:'Skulk finds a secret cave. It has old paintings on the walls!',a:'mt23'},
 {t:'Skulk squishes berries. "We can make paint!"',a:'mt24'},
 {game:'count'},{game:'add'},
 {t:'Bram paints a red dragon. Splat! Paint on their noses!',a:'mt25'},
 {game:'name'},
 {t:'A wolf sees a wolf painting. "That\'s me!"',a:'mt26'},
 {game:'read'},
 {t:'Bram hands you magic paint. "Paint your creatures, Ronan!"',a:'mt27'},
 {fact:true,t:'Did you know? Long ago, people painted animals on cave walls.',a:'mt23'}],
 countTip:'Count the shiny gems down from 40!',countWin:'You counted the gems! Now let\'s do some sums.',addN:3,addMin:1,addMax:9,addTip:'Count the gems, then tap the answer.',addWin:'Great sums! Tap Next. Time to paint!',
 nameTip:'Which creature is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your creatures! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You finished The Painted Cave, Ronan!',endArt:'mt27',reward:'art-paint',rewardArt:()=>`<svg viewBox="0 0 200 140"><path d="M60 50 h80 l-10 70 h-60 z" fill="#8a5a3a" stroke="#4a2a10" stroke-width="4"/><ellipse cx="100" cy="50" rx="40" ry="12" fill="#e0303a"/><path d="M130 20 L160 -10 L172 2 L140 30Z" fill="#ffcf4a" transform="translate(0 30)"/><circle cx="60" cy="30" r="8" fill="#1c9ad8"/><circle cx="150" cy="110" r="8" fill="#3cc04a"/><circle cx="40" cy="100" r="7" fill="#ffd21c"/></svg>`,rewardText:'You got the<br>magic paints!'};
const MLEVEL6={title:"Skulk's Shiny Box",count:50,countStyle:'gem',winText:'You found all<br>the gems!',item:ITEM_TREAS,noBig:true,pet:{id:'skulkS',n:'Skulk',w:76,h:60},names:['firedragon','wyvern','babydragon','gilddragon','troll','orc','rider','skulk'],pages:[
 {t:'Skulk has a secret box of shiny things.',a:'mt28'},
 {t:'Stars, gems and crowns! Pull, pull. Pop! The box comes out.',a:'mt29'},
 {game:'count'},{game:'add'},
 {t:'Oh no! A grumpy orc stomps in. "Mine!"',a:'mt30'},
 {game:'name'},
 {t:'Skulk gives the orc a star. The orc smiles. Sharing is best!',a:'mt31'},
 {game:'read'},
 {t:'Skulk shares his shiny stickers with you, Ronan!',a:'mt32'},
 {fact:true,t:'Did you know? Gold never goes rusty!',a:'mt29'}],
 countTip:'Count Skulk\'s gems down from 50!',countWin:'You counted the gems! Now let\'s do some sums.',addN:3,addMin:1,addMax:9,addTip:'Count the gems, then tap the answer.',addWin:'Great sums! Tap Next. Who is that stomping?',
 nameTip:'Which creature is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your creatures! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You finished the Shadow Mountains, Ronan!',endArt:'mt32',reward:'art-stickers',rewardArt:()=>`<svg viewBox="0 0 200 140"><g font-size="44" text-anchor="middle"><text x="60" y="70">⭐</text><text x="140" y="70">👑</text><text x="100" y="125">💎</text></g></svg>`,rewardText:'You got Skulk\'s<br>shiny stickers!'};
const MLEVELS=[MLEVEL1,MLEVEL2,MLEVEL3,MLEVEL4,MLEVEL5,MLEVEL6];
const MLV=[{n:"Skulk's Cave",x:130,y:470},{n:'The Orc Fort',x:290,y:250},{n:'The Shadow Riders',x:450,y:470},{n:"The Dragon's Gold",x:610,y:250},{n:'The Painted Cave',x:770,y:470},{n:"Skulk's Shiny Box",x:890,y:250}];
const MMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#8a9ab0" stroke="#4a4a60" stroke-width="10"/><path d="M8 612 L8 300 L160 120 L300 320 L460 80 L620 300 L780 100 L992 320 V612Z" fill="#5a5a6a"/><path d="M430 140 L460 80 L490 140Z M750 160 L780 100 L810 160Z" fill="#fff"/><circle cx="400" cy="250" r="22" fill="#2a2a34"/>
<path d="M130 470 Q200 300 290 250 Q390 270 450 470 Q520 290 610 250 Q710 270 770 470 Q830 300 890 250" stroke="#e8e8f0" stroke-width="16" fill="none" stroke-dasharray="4 24" stroke-linecap="round" opacity=".85"/>`;

