const ITEM_CANDY={n:'lollies',pet:'Willow',vb:'0 0 50 50',svg:'<path d="M25 30 V48" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="25" cy="20" r="16" fill="#ff7ab0"/><path d="M25 20 m-10 0 a10 10 0 1 1 10 10 a6 6 0 1 1 -6 -6" stroke="#fff" stroke-width="3" fill="none"/>',
 add:(a,b)=>`Willow has ${a} lollies. Livia gives her ${b} more. How many lollies now?`,sub:(a,b)=>`Willow has ${a} lollies. Squeak eats ${b}. How many are left?`,subTip:'Squeak ate the faded lollies. Count the ones that are left!'};
const ROBJ_H={
 cauldron:{rels:['in','by'],top:104,d:`<ellipse cx="0" cy="104" rx="52" ry="10" fill="#2a2a3a"/><path d="M-50 104 Q-54 140 -20 144 H20 Q54 140 50 104Z" fill="#2a2a3a"/><ellipse cx="0" cy="104" rx="44" ry="7" fill="#7af06a"/>${[[-20,96],[6,92],[24,98]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#a8ff9a" opacity=".8"/>`).join('')}<path d="M-30 144 l-6 0 M30 144 l6 0" stroke="#2a2a3a" stroke-width="6"/>`},
 pumpkin:{rels:['on','by'],top:92,d:`<path d="M0 94 Q0 80 8 74" stroke="#3f8a46" stroke-width="6" fill="none"/><ellipse cx="-26" cy="118" rx="30" ry="26" fill="#ff8a1c"/><ellipse cx="26" cy="118" rx="30" ry="26" fill="#ff8a1c"/><ellipse cx="0" cy="118" rx="32" ry="28" fill="#ffa03a"/><path d="M-20 110 l8 -8 l8 8Z M4 110 l8 -8 l8 8Z" fill="#5a2a00"/><path d="M-20 126 Q0 140 20 126 L14 130 L8 126 L2 132 L-4 126 L-10 132Z" fill="#5a2a00"/>`},
 bucket:{rels:['in','by'],top:100,d:`<path d="M-30 100 Q-30 70 0 68 Q30 70 30 100" stroke="#2a1240" stroke-width="4" fill="none"/><path d="M-40 100 H40 L32 142 H-32Z" fill="#7a4ab8"/><ellipse cx="0" cy="100" rx="40" ry="7" fill="#5a2a8a"/><path d="M-12 116 l6 -6 l6 6Z M6 116 l6 -6 l6 6Z" fill="#ffcf4a"/><path d="M-12 128 Q0 136 12 128" stroke="#ffcf4a" stroke-width="3" fill="none"/>`},
 broom:{rels:['on','by'],top:112,d:`<path d="M-70 118 L40 112" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/><path d="M36 104 L76 96 L80 136 L38 124Z" fill="#e8b84a"/><path d="M44 108 L78 104 M44 116 L80 116 M42 122 L80 128" stroke="#c8942a" stroke-width="2"/><path d="M34 104 L40 126" stroke="#a14a00" stroke-width="5"/>`}
};
const SPOOK_old=(moon=true)=>`<defs><linearGradient id="skg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a5a"/><stop offset="1" stop-color="#8a5ab8"/></linearGradient></defs><rect width="600" height="420" fill="url(#skg)"/>${moon?'<circle cx="490" cy="90" r="56" fill="#fff4c8"/><circle cx="470" cy="76" r="8" fill="#f0e4a8"/><circle cx="508" cy="104" r="6" fill="#f0e4a8"/>':''}<g fill="#fff" opacity=".8">${[[60,40],[140,90],[260,30],[340,70],[90,150],[400,30],[570,180]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g><path d="M0 330 Q150 300 300 320 Q450 340 600 310 V420 H0Z" fill="#3a2a4a"/><path d="M40 330 Q50 220 30 160 M30 230 Q0 210 -10 190 M36 200 Q70 180 80 150" stroke="#1d1430" stroke-width="10" fill="none" stroke-linecap="round"/>`;
const PUMP=(x,y,k=1)=>{const n=(Math.round(x/10)+Math.round(y/10))%3?'prop_jackolantern':'prop_pumpkin',w=70*k;return PROP(n,x-w/2,y+22*k-w*PROPIMG[n].r,w)};
const BATS=(x,y)=>`<g>${[[0,0,1],[50,24,.7],[-40,30,.6]].map(([dx,dy,k])=>`<use href="#batS" x="${x+dx}" y="${y+dy}" width="${60*k}" height="${40*k}"/>`).join('')}</g>`;
const LIVH=(x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w*300/160}" viewBox="0 0 160 300" style="overflow:visible"><use href="#livP_witchdress" width="160" height="300"/></svg>`;
const OWL=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="22" ry="28" fill="#7a5a3a"/><path d="M-18 -20 L-14 -34 L-6 -24Z M18 -20 L14 -34 L6 -24Z" fill="#7a5a3a"/><circle cx="-9" cy="-8" r="9" fill="#ffe97a"/><circle cx="9" cy="-8" r="9" fill="#ffe97a"/><circle cx="-9" cy="-8" r="4" fill="#1d1030"/><circle cx="9" cy="-8" r="4" fill="#1d1030"/><path d="M-4 2 L0 8 L4 2Z" fill="#ffab4a"/><ellipse cx="0" cy="14" rx="12" ry="10" fill="#a8885a"/></g>`;
const HOUSE_old=()=>`<g transform="translate(330 120)"><path d="M0 200 V60 L80 0 L160 60 V200Z" fill="#2a1a3a"/><path d="M40 20 V-20 H60 V6Z" fill="#2a1a3a"/><rect x="24" y="80" width="30" height="36" fill="#ffd34a"/><rect x="106" y="80" width="30" height="36" fill="#ffd34a"/><path d="M60 200 V140 Q80 120 100 140 V200Z" fill="#7a4ab8"/><circle cx="80" cy="40" r="12" fill="#ffd34a"/></g>`;
Object.assign(art,{
 sp1:()=>`${SPOOK()}${LIVH(240,140,110)}${PUMP(120,330,1.2)}${PUMP(470,340,.9)}<g data-swap="bats">${BATS(380,150)}</g>`,
 sp2:()=>`${SPOOK()}<use href="#witchS" x="250" y="40" width="210" height="329"/>${LIVH(80,150,110)}${PUMP(520,350,1)}<text x="440" y="60" font-family="Nunito,sans-serif" font-weight="900" font-size="40" fill="#ffe97a">Boo!</text>`,
 sp3:()=>`${SPOOK(false)}${PROP('prop_spookytree',360,50,250)}<g data-swap="owl_spooky">${OWL(500,130)}</g>${LIVH(110,150,100)}<use href="#witchS" x="220" y="70" width="180" height="282"/><use href="#batS" x="80" y="60" width="90" height="60"/>`,
 sp4:()=>`${SPOOK()}${HOUSE()}<use href="#vampS" x="390" y="200" width="90" height="180"/>${LIVH(90,160,100)}<use href="#witchS" x="180" y="80" width="170" height="266"/><text x="40" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#ffe97a">Creak!</text>`,
 sp5:()=>`${SPOOK()}${PROP('prop_broom',130,40,300,' transform="rotate(-30 280 190) scale(-1 1) translate(-560 0)"')}<use href="#witchS" x="150" y="40" width="160" height="250"/>${LIVH(290,80,90)}<use href="#batS" x="420" y="60" width="90" height="60"/><g stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"><path d="M60 230 h80 M40 260 h90"/></g>`,
 sp6:()=>`${SPOOK()}${PUMP(170,260,2.4)}<g transform="translate(420 270)"><ellipse cx="0" cy="0" rx="46" ry="40" fill="#efe0c0"/><path d="M0 -40 Q-6 -60 6 -70" stroke="#6a8a3a" stroke-width="6" fill="none"/><path d="M-20 -10 l8 -8 l8 8Z M6 -10 l8 -8 l8 8Z" fill="#5a3a1a"/><path d="M-18 12 Q0 24 18 12" stroke="#5a3a1a" stroke-width="4" fill="none"/></g><text x="380" y="350" font-family="Nunito,sans-serif" font-weight="800" font-size="20" fill="#fff">turnip</text>`
});
const HROOM=`<rect width="400" height="500" fill="#e8dcf6"/><g fill="#dccbf2">${[0,1,2,3,4,5].map(i=>`<rect x="${i*70}" y="0" width="30" height="380"/>`).join('')}</g><rect width="400" height="34" fill="#22103a"/><rect y="34" width="400" height="8" fill="#ff9f2e"/><rect y="380" width="400" height="120" fill="#5a3a6a"/><circle cx="330" cy="110" r="40" fill="#fff4c8"/>${PUMP(60,360,1)}${PUMP(340,362,.8)}<use href="#batS" x="40" y="70" width="70" height="46"/>`;
const HLEVEL1={title:"Willow's Lost Broom",count:52,countStyle:'pumpkin',winText:'You found all<br>the pumpkins!',item:ITEM_CANDY,
  pages:[
   {game:'phon'},
   {t:'It is Halloween night. The moon is big and round. Livia puts on her witch hat and her black cloak. Tonight she is going to visit the witches in Spooky Wood!',a:'sp1'},
   {t:'At the edge of the wood she meets a young witch with a tall purple hat and long, dark hair. "Boo!" says the witch, and then she giggles. "I am Willow. Will you help me? My broom is lost!"',a:'sp2'},
   {game:'count'},
   {game:'add'},
   {t:'Livia and Willow creep into the wood to look for the broom. Hoot, hoot! An owl looks down at them with big yellow eyes. A little bat called Squeak swoops by and squeaks hello.',a:'sp3'},
   {game:'spell'},
   {t:'Then they come to a dark house on a hill. Creak! The door swings open. In the doorway stands a tall vampire in a long black cape. "Good evening," he says with a bow. "I am Count Batley. Is this your broom?"',a:'sp4'},
   {t:'"My broom!" Willow claps her hands. She hops on and pulls Livia up behind her. Whoosh! They zoom up past the moon, with Squeak flapping beside them. What an ooky, spooky night!',a:'sp5'},
   {fact:true,t:'Did you know? The first jack-o\'-lanterns were not pumpkins! Long ago in Ireland, people carved spooky faces into turnips and potatoes. Pumpkins came later, in America.',a:'sp6'}
  ],
  phon:{pat:'oo',sound:'oo, as in moon',rule:'Two o letters side by side make a long sound: oo! It sounds like a ghost saying ooooo. Like in moon.',words:['moon','broom','boo','spoon'],check:[['moon','man','mine'],['broom','brim','bream'],['boot','bat','bit']]},
  countTip:'Oh no! Willow\'s pumpkins rolled away! Count down from 52 to find them all.',countWin:'You found the pumpkins! Now let\'s count some lollies.',
  addN:3,addMin:10,addMax:20,addTip:'Trick or treat! Count the lollies, then tap the answer.',addWin:'Sweet sums! Tap Next to look for the broom.',
  spell:['moon','broom','pumpkin'],starTip:'Pumpkin is a big word. Listen: pump... kin.',starDone:'You spelled pumpkin! Willow is so impressed!',spellNext:'You spelled all three words! Tap Next. Where can the broom be?',
  end:'You found Willow\'s broom, Princess Livia!',endArt:'sp5',reward:'witchhat',rewardArt:()=>`<svg viewBox="50 -70 140 110">${ART.witchhat()}</svg>`,rewardText:'You unlocked the<br>Purple Witch Hat!'};

const ITEM_TAPPLE=Object.assign({},ITEM_APPLE,{n:'toffee apples',pet:'Willow',add:(a,b)=>`Willow makes ${a} toffee apples. Then she makes ${b} more. How many toffee apples now?`,sub:(a,b)=>`Willow has ${a} toffee apples. The scarecrow eats ${b}. How many are left?`,subTip:'The scarecrow ate the faded apples. Count the ones that are left!'});
const SCARE=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -10 V140" stroke="#8a5a34" stroke-width="8"/><path d="M-70 30 H70" stroke="#8a5a34" stroke-width="8"/><path d="M-30 20 H30 L36 100 H-36Z" fill="#5a8ac0"/><rect x="-14" y="20" width="10" height="80" fill="#c0503a" opacity=".6"/><path d="M-70 24 L-40 20 L-40 40 L-70 36Z M70 24 L40 20 L40 40 L70 36Z" fill="#5a8ac0"/><path d="M-76 30 l-8 -6 M-76 30 l-8 6 M76 30 l8 -6 M76 30 l8 6" stroke="#e8c84a" stroke-width="4"/><circle cx="0" cy="-6" r="26" fill="#e8c88a"/><circle cx="-9" cy="-10" r="3.5" fill="#3a2a1a"/><circle cx="9" cy="-10" r="3.5" fill="#3a2a1a"/><path d="M-10 4 Q0 12 10 4" stroke="#3a2a1a" stroke-width="3" fill="none"/><ellipse cx="0" cy="-30" rx="40" ry="8" fill="#8a6a3a"/><path d="M-22 -32 Q-20 -62 0 -60 Q22 -62 22 -32Z" fill="#8a6a3a"/><path d="M-22 -36 H22" stroke="#c0503a" stroke-width="5"/></g>`;
const CROWS=(x,y)=>PROP('prop_crows',x-26,y-12-65*PROPIMG.prop_crows.r,130);
const PATCH_old=()=>`${SPOOK()}<path d="M0 300 Q300 280 600 300 V420 H0Z" fill="#5a3a2a"/><path d="M0 300 H600" stroke="#7a5a3a" stroke-width="4"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M${i*70+10} 300 V270 M${i*70} 278 H${i*70+70}" stroke="#7a5a3a" stroke-width="5"/>`).join('')}`;
const SPARK=(x,y)=>`<g fill="#ffe97a">${[[0,0,1],[24,-20,.7],[44,8,.8],[14,24,.6]].map(([dx,dy,k])=>`<path transform="translate(${x+dx} ${y+dy}) scale(${k})" d="M0 -10 L2.6 -2.6 10 0 2.6 2.6 0 10 -2.6 2.6 -10 0 -2.6 -2.6Z"/>`).join('')}</g>`;
Object.assign(art,{
 sq1:()=>`${PATCH()}${PUMP(90,360,1.2)}${PUMP(250,380,.9)}${PUMP(520,370,1.3)}<g data-swap="owl_spooky">${OWL(380,250)}</g><use href="#witchS" x="150" y="90" width="150" height="235"/>${LIVH(40,170,90)}`,
 sq2:()=>`${PATCH()}<g data-swap="scarecrow">${SCARE(300,190,1.2)}</g>${CROWS(400,90)}<use href="#witchS" x="40" y="130" width="130" height="204"/>${LIVH(460,190,80)}`,
 sq3:()=>`${PATCH()}${PROP('prop_spookytree',380,90,220)}<g data-swap="owl_spooky">${OWL(300,150)}</g><path d="M300 172 l-12 14 h24Z" fill="#c8a06a"/><use href="#witchS" x="80" y="110" width="150" height="235"/>${SPARK(220,110)}${LIVH(400,200,80)}`,
 sq4:()=>`${PATCH()}${[80,180,280,380,480].map(x=>`<path d="M${x} 340 q-6 -20 0 -30 q8 10 0 30" fill="#6fbf5a"/><path d="M${x} 330 q14 -8 18 -20 q-14 2 -18 20" fill="#8fd06a"/>`).join('')}<use href="#witchS" x="220" y="70" width="150" height="235"/>${SPARK(330,80)}${SPARK(120,240)}<text x="40" y="90" font-family="Nunito,sans-serif" font-weight="900" font-size="36" fill="#ffe97a">Pop, pop!</text>`,
 sq5:()=>`${PATCH()}${[[70,360],[170,380],[270,355],[440,380],[540,360]].map(([x,y])=>PUMP(x,y,1.1)).join('')}<g data-swap="scarecrow">${SCARE(330,190,1)}</g><use href="#witchS" x="60" y="110" width="140" height="219"/>${LIVH(450,170,80)}`,
 sq6:()=>`${SPOOK()}${PUMP(220,280,4)}<g transform="translate(470 330)"><rect x="-50" y="-26" width="100" height="40" rx="10" fill="#e05050"/><circle cx="-30" cy="16" r="10" fill="#333"/><circle cx="30" cy="16" r="10" fill="#333"/><rect x="-24" y="-46" width="50" height="24" rx="6" fill="#e05050"/></g>`
});
const HLEVEL2={title:'The Pumpkin Patch',count:67,countStyle:'candle',winText:'You lit all<br>the candles!',item:ITEM_TAPPLE,
  pages:[
   {game:'phon'},
   {t:'The next night, Willow flies Livia to the pumpkin patch. The pumpkins are big and orange, and some have spooky faces. Hoo, hoo! A brown owl sits on the fence and blinks at them.',a:'sq1'},
   {t:'In the middle of the patch stands a scarecrow with a floppy hat. "Help!" he calls. "The black birds took all my pumpkin seeds. Now there will be no pumpkins for Halloween!"',a:'sq2'},
   {game:'count'},
   {game:'add'},
   {t:'Willow waves her wand. "Owl of the night, please help us find the seeds!" Down swoops the brown owl. She flies to an old tree and comes back with the bag of seeds in her beak.',a:'sq3'},
   {game:'spell'},
   {t:'Livia and Willow plant the seeds in long rows. Willow says a magic spell: "Pumpkins, pumpkins, big and round, grow up quickly from the ground!" Pop, pop, pop! Little green shoots come up all over the patch.',a:'sq4'},
   {t:'By the time the moon is high, the patch is full of fat orange pumpkins. The scarecrow does a happy dance. "Thank you!" he shouts. "Now everyone can carve a jack-o\'-lantern for Halloween!"',a:'sq5'},
   {fact:true,t:'Did you know? A pumpkin is a fruit, because it has seeds inside. The biggest pumpkin ever grown was as heavy as a small car!',a:'sq6'}
  ],
  phon:{pat:'ow',skip:'crow|grow|yellow|slow|glow|snow|below|know|show|blow|willow|hallow|window|tomorrow|flow',sound:'ow, as in owl',rule:'When o and w are together, they can say ow! Like when you bump your knee. Ow! Like in owl.',words:['owl','howl','down','brown'],check:[['owl','all','oil'],['howl','hall','hill'],['down','den','dune']]},
  countTip:'Willow lit lots of candles to light up the patch! Count them down from 67.',countWin:'You lit up the patch! Now let\'s count some toffee apples.',
  addN:3,addMin:11,addMax:20,addTip:'Willow is making toffee apples! Count them, then tap the answer.',addWin:'Yummy sums! Tap Next. Can the owl help?',
  spell:['owl','howl','spider'],starTip:'Spider is a big word. Listen: spi... der.',starDone:'You spelled spider! Eek, a spooky word!',spellNext:'You spelled all three words! Tap Next to plant the seeds.',
  end:'You saved the pumpkin patch, Princess Livia!',endArt:'sq5',reward:'witchdress',rewardArt:()=>`<svg viewBox="40 152 160 216">${ART.witchdress()}</svg>`,rewardText:'You unlocked the<br>Midnight Witch Dress!'};

const ITEM_BCAKE=Object.assign({},ITEM_CAKE,{n:'cupcakes',pet:'Count Batley',add:(a,b)=>`Count Batley bakes ${a} spooky cupcakes. Then he bakes ${b} more. How many cupcakes now?`,sub:(a,b)=>`There are ${a} cupcakes. The mouse eats ${b}. How many are left?`,subTip:'The mouse nibbled the faded cupcakes. Count the ones that are left!'});
const BCASTLE=(x,y,k=1)=>`${PROP('prop_spookycastle',x-95*(k||1),y-150*(k||1),190*(k||1))}`;
const HMOUSE=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="18" ry="13" fill="#9a9aa8"/><circle cx="16" cy="-8" r="10" fill="#9a9aa8"/><circle cx="12" cy="-18" r="6" fill="#c8c8d0"/><circle cx="22" cy="-17" r="6" fill="#c8c8d0"/><circle cx="20" cy="-9" r="1.8" fill="#222"/><circle cx="26" cy="-5" r="2" fill="#f48fb1"/><path d="M-18 2 Q-34 4 -30 -10" stroke="#c8a0a8" stroke-width="2.5" fill="none"/></g>`;
const TCUP=(x,y,k=1)=>`${PROP('prop_teacup',x-32*(k||1),y-34*(k||1),64*(k||1))}`;
const BHALL_old=()=>`<rect width="600" height="420" fill="#3a2a5a"/><g fill="#2a1a4a">${[0,1,2,3,4,5].map(i=>`<rect x="${i*110}" y="0" width="50" height="420"/>`).join('')}</g><rect y="330" width="600" height="90" fill="#5a2a3a"/><path d="M0 330 H600" stroke="#ffcf4a" stroke-width="4"/>${[[90,90],[490,90]].map(([x,y])=>`<g transform="translate(${x} ${y})"><rect x="-36" y="-44" width="72" height="88" fill="#7a5a3a"/><rect x="-28" y="-36" width="56" height="72" fill="#5a4a7a"/><circle cx="0" cy="-8" r="14" fill="#efe0d0"/><circle cx="-5" cy="-10" r="2" fill="#222"/><circle cx="5" cy="-10" r="2" fill="#222"/><path d="M-14 36 Q0 0 14 36Z" fill="#1a1020"/></g>`).join('')}${[200,400].map(x=>`<g transform="translate(${x} 200)"><rect x="-6" y="0" width="12" height="40" fill="#f4eefc"/><path d="M0 -18 Q8 -6 0 0 Q-8 -6 0 -18Z" fill="#ffb84a"/><circle cy="-8" r="16" fill="#ffe97a" opacity=".25"/></g>`).join('')}`;
Object.assign(art,{
 sc1:()=>`${SPOOK()}<g fill="#efe4fb" opacity=".8"><ellipse cx="160" cy="250" rx="90" ry="22"/><ellipse cx="420" cy="280" rx="110" ry="24"/></g>${BCASTLE(440,230,1)}${PROP('prop_letter',40,70,130,' transform="rotate(-10 105 120)"')}<use href="#witchS" x="150" y="150" width="120" height="188"/>${LIVH(260,210,70)}`,
 sc2:()=>`${BHALL()}<use href="#vampS" x="300" y="100" width="120" height="240"/><use href="#witchS" x="60" y="110" width="140" height="219"/>${LIVH(190,170,90)}${TCUP(500,320)}`,
 sc3:()=>`${BHALL()}${[0,1,2,3,4,5].map(i=>`<rect x="${200+i*50}" y="${330-i*36}" width="60" height="16" fill="#7a5a3a"/>`).join('')}<use href="#witchS" x="300" y="80" width="120" height="188"/>${LIVH(220,170,80)}<text x="440" y="120" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#ffe97a">squeak!</text>`,
 sc4:()=>`${BHALL()}<path d="M180 0 Q160 200 200 330 H60 Q90 200 60 0Z" fill="#8a2040"/>${PROP('prop_teatower',328,177,104)}${TCUP(470,320,1.6)}<g data-swap="mouse">${HMOUSE(470,300,1.2)}</g>${LIVH(240,180,80)}`,
 sc5:()=>`${BHALL()}${PROP('prop_teatable',80,130,440)}<g data-swap="mouse">${HMOUSE(330,250,.8)}</g><use href="#vampS" x="420" y="100" width="90" height="180"/><use href="#witchS" x="10" y="100" width="110" height="172"/>${LIVH(120,140,64)}`,
 sc6:()=>`<rect width="600" height="420" fill="#2a1a5a"/><circle cx="480" cy="80" r="44" fill="#fff4c8"/><g transform="translate(220 210) scale(.55)"><path d="M0 0 Q-60 -70 -180 -50 Q-140 -20 -150 20 Q-100 14 -90 50 Q-40 30 -10 60Z" fill="#5a4a5a"/><path d="M0 0 Q60 -70 180 -50 Q140 -20 150 20 Q100 14 90 50 Q40 30 10 60Z" fill="#4a3a4a"/><ellipse cx="0" cy="20" rx="30" ry="38" fill="#6a5a6a"/><path d="M-22 -10 L-18 -36 L-6 -14Z M22 -10 L18 -36 L6 -14Z" fill="#6a5a6a"/><circle cx="-10" cy="8" r="6" fill="#fff"/><circle cx="10" cy="8" r="6" fill="#fff"/><circle cx="-10" cy="9" r="3" fill="#222"/><circle cx="10" cy="9" r="3" fill="#222"/></g><g transform="translate(440 230)"><path d="M-50 100 V0 Q-50 -16 -38 -16 Q-26 -16 -26 0 V-50 Q-26 -64 -14 -64 Q-2 -64 -2 -50 V-60 Q-2 -74 10 -74 Q22 -74 22 -60 V-46 Q22 -60 34 -60 Q46 -60 46 -46 V40 Q46 100 0 110 Z" fill="#f8d6c4" stroke="#e0b8a0" stroke-width="3"/></g><text x="420" y="390" font-family="Nunito,sans-serif" font-weight="800" font-size="18" fill="#fff">your hand</text>`
});
const HLEVEL3={title:"Count Batley's Castle",count:84,countStyle:'bat',winText:'You found all<br>the bats!',item:ITEM_BCAKE,
  pages:[
   {game:'phon'},
   {t:'A letter comes for Livia, sealed with purple wax. "You are invited to tea at my castle. From Count Batley." Willow grins. "Let\'s go!" They fly out over the clouds to a tall castle on a mountain.',a:'sc1'},
   {t:'Count Batley opens the big front door with a bow. "Welcome!" he says. "But I have a problem. A mouse has made a house in my castle, and she keeps hiding all my teacups!"',a:'sc2'},
   {game:'count'},
   {game:'add'},
   {t:'Livia and Willow search the castle. They creep up a long, twisty staircase. Candles flicker, and spooky paintings stare down at them. Then they hear a tiny sound. Squeak!',a:'sc3'},
   {game:'spell'},
   {t:'Behind a red curtain they find a little grey mouse, curled up in a teacup! All the other cups are stacked around her like a tower. "Sorry," she says. "I just wanted a cosy place to sleep."',a:'sc4'},
   {t:'Count Batley smiles, and Livia can see his little fangs. "You may stay," he says, "if you give back my cups." So they all sit down for tea and spooky cupcakes, and the mouse gets her own tiny cup. What a lovely, spooky party!',a:'sc5'},
   {fact:true,t:'Did you know? Vampire bats are real! They are only about as big as your hand, and they live in Central and South America. Most other bats eat bugs or fruit, and some help flowers to grow.',a:'sc6'}
  ],
  phon:{pat:'ou',skip:'you|could|would|should|touch|young|through|four|pour|soup|group|cousin|enough|tough|tour|journey|ous\\b|country|double|trouble|thought|brought|course',sound:'ou, as in house',rule:'When o and u are together, they say ow, just like ow in owl! Like in house.',words:['house','mouse','out','shout'],check:[['house','horse','hose'],['out','oat','at'],['mouse','moss','mess']]},
  countTip:'The castle is full of bats! Count them down from 84.',countWin:'You counted all the bats! Now let\'s count some cupcakes.',
  addN:3,addMin:12,addMax:20,addTip:'Count Batley is baking spooky cupcakes! Count them, then tap the answer.',addWin:'Delicious sums! Tap Next to search the castle.',
  spell:['out','mouse','vampire'],starTip:'Vampire is a big word. Listen: vam... pire.',starDone:'You spelled vampire! Count Batley gives you a bow!',spellNext:'You spelled all three words! Tap Next. Who is squeaking?',
  end:'You solved the mystery of the missing cups, Princess Livia!',endArt:'sc5',reward:'batwings',rewardArt:()=>`<svg viewBox="0 100 240 160">${ART.batwings()}</svg>`,rewardText:'You unlocked the<br>Sparkly Bat Wings!'};

const ITEM_MSTAR=Object.assign({},ITEM_STAR,{n:'magic stars',pet:'Willow',add:(a,b)=>`Willow has ${a} magic stars. The Witch Queen gives her ${b} more. How many stars now?`,sub:(a,b)=>`Willow has ${a} magic stars. She throws ${b} into the cauldron. How many are left?`,subTip:'The faded stars went into the cauldron. Count the ones that are left!'});
const BTREE_old=()=>`<defs><linearGradient id="btg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1440"/><stop offset="1" stop-color="#5a3a8a"/></linearGradient></defs><rect width="600" height="420" fill="url(#btg)"/><circle cx="520" cy="70" r="40" fill="#fff4c8"/><path d="M0 340 H600 V420 H0Z" fill="#3a2a4a"/><path d="M0 120 Q150 60 300 90 Q450 60 600 120" stroke="#2a1a3a" stroke-width="22" fill="none"/>${[60,150,240,330,420,510].map((x,i)=>`<path d="M${x} ${100-i%2*10} v24" stroke="#2a1a3a" stroke-width="2"/><g transform="translate(${x} ${130-i%2*10})"><rect x="-10" y="-8" width="20" height="24" rx="5" fill="${['#ff9f2e','#b388eb','#7ae06a'][i%3]}"/><circle r="16" fill="${['#ff9f2e','#b388eb','#7ae06a'][i%3]}" opacity=".25"/></g>`).join('')}`;
const CAULDRON=(x,y,k=1,lit=false)=>`${PROP('prop_cauldron',x-78*(k||1),y-40*(k||1),156*(k||1))}`;
const WFLY=(x,y,k=1)=>`${PROP('prop_broom',x-60*(k||1),y-58*(k||1),120*(k||1))}`;
Object.assign(art,{
 sb1:()=>`${SPOOK()}<use href="#witchS" x="110" y="80" width="170" height="266"/><svg x="300" y="120" width="140" height="262" viewBox="0 0 160 300" style="overflow:visible"><g transform="translate(-10 10) scale(.75)">${ART.batwings()}</g><use href="#livP_witchdress" width="160" height="300"/></svg>${SPARK(450,140)}`,
 sb2:()=>`${BTREE()}${WFLY(140,220,1.2)}${WFLY(330,180,1)}${WFLY(480,250,.9)}<use href="#batS" x="250" y="280" width="70" height="46"/>`,
 sb3:()=>`${BTREE()}<use href="#queenS" x="220" y="60" width="180" height="282"/><use href="#vampS" x="440" y="170" width="80" height="160"/><g data-swap="mouse">${HMOUSE(120,330,1)}</g><use href="#batS" x="40" y="180" width="70" height="46"/>${CAULDRON(110,300,.6)}`,
 sb4:()=>`${BTREE()}${CAULDRON(330,300,1.2,true)}${LIVH(120,150,100)}<path d="M200 200 L250 160" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/>${SPARK(250,140)}<text x="380" y="120" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="#e8e0ff">Whoosh!</text>`,
 sb5:()=>`${BTREE()}<use href="#queenS" x="420" y="90" width="150" height="235"/><use href="#witchS" x="30" y="110" width="140" height="219"/>${LIVH(200,150,100)}<use href="#vampS" x="320" y="170" width="80" height="160"/>${CAULDRON(320,360,.5,true)}${[[80,60],[300,40],[540,40]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -8 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2Z" fill="#ffe97a"/>`).join('')}`,
 sb6:()=>`${SPOOK()}<svg x="200" y="130" width="200" height="233" viewBox="0 0 120 140"><use href="#catS" width="120" height="140"/></svg>${[[120,120],[480,240],[160,300]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(2)" d="M0 -8 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2Z" fill="#ffe97a"/>`).join('')}<text x="300" y="400" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="26" fill="#ffe97a">Good luck!</text>`
});
// ---------- Light the Witch's Lanterns: an igh sound game for The Witches' Ball ----------
// A witch lantern, hanging from its hook at 0,0. Add the class "lit" to light it.
const LTN=(id='')=>`<g class="ltn"${id?` id="${id}"`:''}><circle class="lth" cx="0" cy="48" r="48" fill="url(#ltglo)"/><path d="M0 0 V8" stroke="#3a2a1a" stroke-width="3"/><circle cx="0" cy="12" r="5" fill="none" stroke="#d8a444" stroke-width="3"/><path d="M-14 27 Q0 11 14 27Z" fill="#d8a444"/><circle cx="0" cy="17" r="2.5" fill="#f4d27a"/><rect x="-18" y="25" width="36" height="6" rx="2.5" fill="#a8742a"/><path class="glass" d="M-15 31 H15 L12 66 H-12Z"/><g class="flame"><path d="M0 61 Q-9 52 0 37 Q9 52 0 61Z" fill="#ff9a2a"/><path d="M0 59 Q-4.5 53 0 45 Q4.5 53 0 59Z" fill="#fff6c0"/></g><path d="M-5 31 L-4 66 M5 31 L4 66" stroke="#a8742a" stroke-width="2.4"/><path d="M-15 31 H15 L12 66 H-12Z" fill="none" stroke="#d8a444" stroke-width="3" stroke-linejoin="round"/><rect x="-16" y="65" width="32" height="6" rx="2.5" fill="#a8742a"/><path d="M-6 71 L0 79 L6 71Z" fill="#d8a444"/></g>`;
const LTGLO='<radialGradient id="ltglo"><stop offset="0" stop-color="#fff0a0" stop-opacity=".85"/><stop offset=".45" stop-color="#ffcf4a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb02a" stop-opacity="0"/></radialGradient>';
// the string of six lanterns over the dance floor, for the game and its story page
const LTHOOK=[[70,30,26],[160,24,48],[250,36,20],[350,46,44],[440,36,22],[530,24,42]];
const LTSKY=()=>`<defs><linearGradient id="ltsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1440"/><stop offset=".7" stop-color="#5a3a8a"/><stop offset="1" stop-color="#8a5ab8"/></linearGradient>${LTGLO}</defs><rect width="600" height="210" fill="url(#ltsk)"/><circle cx="298" cy="172" r="22" fill="#fff4c8" opacity=".9"/><g fill="#fff" opacity=".85">${[[40,90],[110,150],[205,110],[290,80],[395,120],[480,160],[575,100],[20,180],[560,190]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8"/>`).join('')}</g><path d="M0 210 Q150 186 300 198 Q450 210 600 188 V210Z" fill="#3a2a5a"/><use href="#batS" x="90" y="160" width="42" height="28"/><use href="#batS" x="470" y="150" width="36" height="24"/><path d="M-12 40 Q110 12 240 34 Q370 58 470 32 Q545 14 612 24" stroke="#4a3020" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M-12 36 Q110 8 240 30 Q370 54 470 28 Q545 10 612 20" stroke="#7a5236" stroke-width="4" fill="none" stroke-linecap="round"/><g>${[[20,30,-20],[95,18,30],[200,28,-10],[300,44,20],[395,46,-30],[500,24,15],[585,20,-15]].map(([x,y,r])=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0 Q9 -12 0 -24 Q-9 -12 0 0Z" fill="#e89a2a"/><path transform="translate(${x+8} ${y+2}) rotate(${r+70})" d="M0 0 Q7 -9 0 -18 Q-7 -9 0 0Z" fill="#c8741a"/>`).join('')}</g>${LTHOOK.map(([x,y,d],i)=>`<path d="M${x} ${y} V${y+d}" stroke="#3a2a1a" stroke-width="2.5"/><g transform="translate(${x} ${y+d})"><g class="sway" style="animation-delay:-${i*.7}s">${LTN('ltL'+i)}</g></g>`).join('')}`;
Object.assign(art,{
 sb2l:()=>`${SPOOK()}<path d="M70 92 Q300 160 530 92" stroke="#3a2a1a" stroke-width="3" fill="none"/>${[[120,104],[200,124],[300,132],[400,124],[480,104]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) scale(.9)">${LTN()}</g>`).join('')}<use href="#witchS" x="50" y="150" width="150" height="235"/>${LIVH(420,200,90)}<use href="#batS" x="250" y="230" width="70" height="46"/>`
});
// the igh words, each with two look-alike words that do not have igh
const LTW=[['night','nit','net'],['light','lit','let'],['high','hit','hay'],['bright','brick','bring'],['fright','frog','fret'],['sight','sit','set'],['tight','tip','tent'],['flight','flag','flat']];
const ltMark=w=>esc(w).replace(/igh/i,m=>`<span class="ph">${m}</span>`);
const ltBtn=(o,label)=>`<button class="phw ltb" type="button" data-o="${o}"><svg viewBox="-30 -2 60 86" aria-hidden="true"><defs>${LTGLO}</defs>${LTN()}</svg><span>${label}</span></button>`;
function lanternGame(pg){
 const LL=LVL(),R=6,pick=shuf(LTW),lit=new Set();let r=0,tm=0;
 // the lesson first, like the other sound lessons
 pg.innerHTML=`<div class="ad"><p class="prompt">Light the Witch's Lanterns!</p><div class="phbig">igh</div><p class="phrule">The lanterns have gone dark! Find the igh words to light them. When i, g and h are together, the g and h are quiet, and they say "eye", like in night.</p>
  <div class="phwords">${['night','light','high','bright'].map(w=>`<button class="phw" type="button" data-w="${w}">${ltMark(w)}</button>`).join('')}</div>
  <div class="pbtns"><button class="hear ic" id="lts" type="button" aria-label="Hear the sound">🔊</button><button class="big ic" id="ltgo" type="button" aria-label="Next">➜</button></div></div>`;
 $('tip').textContent=`${GN()} needs igh words to light the lanterns! Tap each word to hear it, then tap the arrow.`;
 const rule='The lanterns have gone dark! To light them, we need words with i, g, h. When i, g and h are together, the g and h are quiet, and they say eye. Like in night.';
 $('lts').onclick=()=>say(rule,.85);later(()=>say(rule,.9,false,true),300);
 pg.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{say(b.dataset.w,.75);b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')});
 $('ltgo').onclick=()=>{chime([784,988]);round()};
 function round(){
  const fill=r>=4,set=pick[r],w=set[0];let miss=0;
  // rounds 1 to 4: listen and find the igh word. Rounds 5 and 6: pick the letters that finish the word.
  const i=w.indexOf('igh'),pre=w.slice(0,i),post=w.slice(i+3),opts=fill?shuf(['igh',...shuf(['ee','oa','ai','oo']).slice(0,2)]):shuf(set);
  pg.innerHTML=`<div class="ad lt"><p class="prompt">${fill?'Which lantern finishes the word?':'Listen, then light the lantern with that word.'}</p>
   <svg class="ltsky" id="ltsky" viewBox="0 0 600 210" aria-hidden="true">${LTSKY()}</svg>
   ${fill?`<div class="ltgap">${esc(pre)}<span class="ltslot" id="ltslot">?</span>${esc(post)}</div>`:''}
   <div class="ltopts">${opts.map(o=>ltBtn(o,esc(o))).join('')}</div>
   <div class="adf"><button class="hear ic" id="lth" type="button" aria-label="Hear the word">🔊</button><span>Lantern ${r+1} of ${R}</span></div></div>`;
  lit.forEach(k=>{const L=$('ltL'+k);if(L)L.classList.add('lit')});
  $('tip').textContent=fill?`Listen: ${w}. Which letters say "eye"?`:r===0?'Listen carefully, then tap the lantern with the word you hear!':'Listen... which lantern says the word?';
  const hear=()=>say(w,.75,true),hearQ=()=>say(w,.75,true,true);$('lth').onclick=hear;later(hearQ,r===0?600:400);
  pg.querySelectorAll('.ltb').forEach(b=>b.onclick=()=>{
   const o=b.dataset.o;
   if(fill?o==='igh':o===w){
    pg.querySelectorAll('.ltb').forEach(x=>x.onclick=null);tm+=Math.min(miss,2);noteWord(w,miss>0);noteStat('snd','igh',miss===0);
    b.classList.add('ok');b.querySelector('.ltn').classList.add('lit');if(fill){const s=$('ltslot');s.innerHTML='<span class="ph">igh</span>';s.classList.add('f')}else b.querySelector('span').innerHTML=ltMark(w);
    okFx(b);say(w,.8);
    later(()=>{const L=$('ltL'+r);if(L){L.classList.add('lit');const rc=L.getBoundingClientRect();sparkle(rc.left+rc.width/2,rc.top+rc.height/2,14)}lit.add(r);chime([660+r*80,880+r*80],.12);r++;
     if(r<R){$('tip').textContent=`Yes! ${w} has the igh sound. ${R-r} ${R-r===1?'lantern':'lanterns'} to go!`;later(round,1500)}
     else{$('ltsky').classList.add('all');chime([784,988,1175,1568]);$('tip').textContent='You lit every lantern! What a bright night!';say('You lit all the lanterns! What a bright night!',.9,false,true);later(()=>gWin(LL.lanternWin||'You lit every lantern! Tap Next. The ball can begin!',null,tm),1600)}
    },700);
   } else {
    miss++;noFx(b);
    $('tip').textContent=fill?`Not that one. Listen: ${w}. Which letters say "eye"?`:`That one says ${o}. Listen again for the igh word!`;
    if(!fill)say(o,.75);later(hearQ,fill?300:1100);
    if(miss>=2){const h=pg.querySelector(`.ltb[data-o="${fill?'igh':w}"]`);if(h)h.classList.add('hint')}
   }
  });
 }
}
GUARDED.push('lantern');
const HLEVEL4={title:"The Witches' Ball",count:100,countStyle:'potion',winText:'You counted all<br>the potions!',item:ITEM_MSTAR,
  pages:[
   {game:'phon'},
   {t:'Tonight is the Witches\' Ball! Willow wears her best purple dress, and Livia twirls in her sparkly bat wings. "We must fly to the ball before midnight," says Willow. "Hurry!"',a:'sb1'},
   {t:'The ball is in a huge old tree in the middle of Spooky Wood. Lanterns hang from every branch. Witches fly in from all over, with black cats on their brooms and capes that swirl and curl.',a:'sb2'},
   {t:'Willow points up. A long string of witch lanterns hangs over the dance floor, but every one is dark. "We need light for the ball tonight," says Willow. "Can you make them shine bright?"',a:'sb2l'},
   {game:'lantern'},
   {game:'count'},
   {game:'add'},
   {t:'Count Batley is there, with the little mouse and Squeak the bat. Then the Witch Queen floats in. Her hair is silver, and her gown sparkles like the night sky. "Who will light the midnight cauldron?" she asks.',a:'sb3'},
   {game:'spell'},
   {t:'Willow gives Livia a wand. Livia waves it and says the magic words: "Turn, turn, purple and blue, light the cauldron, shine right through!" Whoosh! The cauldron bursts into purple and silver sparkles.',a:'sb4'},
   {t:'Everyone cheers! The music starts, and they all dance under the moon. The Witch Queen gives Livia a pair of pointy purple boots. "You are a true Halloween witch now," she says. What a magical, spooky night!',a:'sb5'},
   {fact:true,t:'Did you know? In some places, black cats are lucky! In Scotland and Japan, lots of people think a black cat is a sign of good luck.',a:'sb6'}
  ],
  phon:{pat:'ur',skip:'bury|sure|cure|pure|during|your|four|tour|hour|flour|pour|our\\b',sound:'ur, as in purple',rule:'When u and r are together, they say ur! Like a cat purring. Ur! Like in purple.',words:['turn','curl','fur','purple'],check:[['turn','tan','ten'],['curl','call','coil'],['fur','far','fir']]},
  countTip:'The Witch Queen has a shelf of 100 potions! Count them down from 100.',countWin:'You counted all the potions! Now let\'s count some magic stars.',
  addN:3,addMin:12,addMax:20,addTip:'Count the magic stars, then tap the answer.',addWin:'Magical sums! Tap Next. Who is coming to the ball?',
  spell:['turn','fur','midnight'],starTip:'Midnight is a big word. Listen: mid... night. It has igh, like night!',starDone:'You spelled midnight! The clock is about to strike twelve!',spellNext:'You spelled all three words! Tap Next to light the cauldron.',
  end:'You lit the midnight cauldron, Princess Livia!',endArt:'sb5',reward:'witchboots',rewardArt:()=>`<svg viewBox="70 366 100 44">${ART.witchboots()}</svg>`,rewardText:'You unlocked the<br>Pointy Witch Boots!'};
const HLEVELS=[HLEVEL1,HLEVEL2,HLEVEL3,HLEVEL4];
const HLV=[{n:"Willow's Lost Broom",x:220,y:470},{n:'The Pumpkin Patch',x:430,y:320},{n:"Count Batley's Castle",x:650,y:460},{n:"The Witches' Ball",x:860,y:250}];
const HMAP=`<defs><linearGradient id="hmg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a5a"/><stop offset="1" stop-color="#7a4ab8"/></linearGradient></defs><rect x="8" y="8" width="984" height="604" rx="34" fill="url(#hmg)" stroke="#b388eb" stroke-width="10"/><circle cx="140" cy="120" r="60" fill="#fff4c8"/><g fill="#fff" opacity=".8">${[[300,60],[420,110],[560,50],[700,90],[900,60],[250,200]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>
<g transform="translate(760 40) scale(.9)"><path d="M0 200 V60 L80 0 L160 60 V200Z" fill="#1d1430"/><rect x="24" y="80" width="30" height="36" fill="#ffd34a"/><rect x="106" y="80" width="30" height="36" fill="#ffd34a"/><path d="M60 200 V140 Q80 120 100 140 V200Z" fill="#7a4ab8"/></g>
<path d="M220 470 Q320 360 430 320 Q560 300 650 460 Q740 330 860 250" stroke="#ffcf4a" stroke-width="16" fill="none" stroke-dasharray="4 24" stroke-linecap="round" opacity=".85"/>
<g stroke="#1d1430" stroke-width="12" fill="none" stroke-linecap="round"><path d="M60 600 Q70 470 50 400 M54 470 Q20 450 14 430 M58 440 Q90 420 100 400"/><path d="M560 600 Q570 520 556 470"/></g>
${[[330,540],[520,560],[760,560],[130,560]].map(([x,y])=>`<g transform="translate(${x} ${y})"><ellipse cx="-14" cy="0" rx="18" ry="16" fill="#ff8a1c"/><ellipse cx="14" cy="0" rx="18" ry="16" fill="#ff8a1c"/><ellipse cx="0" cy="0" rx="18" ry="18" fill="#ffa03a"/></g>`).join('')}`;

