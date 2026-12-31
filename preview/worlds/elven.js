const ITEM_GLEAF={n:'golden leaves',pet:'Princess Elowen',vb:'0 0 40 40',svg:'<path d="M20 4 Q34 14 30 28 Q22 36 20 36 Q18 36 10 28 Q6 14 20 4Z" fill="#e8b84a" stroke="#c8941a" stroke-width="2"/><path d="M20 8 V36" stroke="#c8941a" stroke-width="1.5"/>',
 add:(a,b)=>`Elowen finds ${a} golden leaves. Then she finds ${b} more. How many golden leaves now?`,sub:(a,b)=>`Elowen has ${a} golden leaves. The wind blows ${b} away. How many are left?`,subTip:'The wind blew the faded leaves away. Count the ones that are left!'};
const ROBJ_E={
 toadstool:{rels:['on','by'],top:84,d:`<rect x="-10" y="96" width="20" height="46" rx="6" fill="#f4f0e8"/><path d="M-50 100 Q-50 62 0 60 Q50 62 50 100Z" fill="#e03a3a"/>${[[-26,80],[6,72],[28,88]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#fff"/>`).join('')}`},
 tree:{rels:['in','by'],top:70,d:`<path d="M0 144 V90" stroke="#7a5a3a" stroke-width="12"/><ellipse cx="0" cy="80" rx="46" ry="30" fill="#5aa06a"/>${[[-20,72],[14,66],[24,86]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#ffe98a"/>`).join('')}`},
 basket:{rels:['in','by'],top:100,d:`<path d="M-40 104 H40 L32 140 H-32Z" fill="#c8945a"/><path d="M-36 116 H36 M-34 128 H34" stroke="#a8743a" stroke-width="3"/><path d="M-30 104 Q0 70 30 104" stroke="#a8743a" stroke-width="5" fill="none"/>`},
 pond:{rels:['in','by'],top:112,d:`<ellipse cx="0" cy="132" rx="70" ry="18" fill="#5aa0c8"/><ellipse cx="0" cy="128" rx="58" ry="11" fill="#9adcf0"/><ellipse cx="-36" cy="132" rx="12" ry="5" fill="#5aa06a"/>`}
};
const FOREST_old=()=>`<rect width="600" height="420" fill="#cfeac0"/>${[[50,10],[200,-10],[400,0],[560,20]].map(([x,y])=>`<path d="M${x} ${y+340} V${y+60}" stroke="#e8e4dc" stroke-width="20"/><ellipse cx="${x}" cy="${y+60}" rx="70" ry="50" fill="#7ab86a"/><ellipse cx="${x-30}" cy="${y+90}" rx="40" ry="28" fill="#5aa06a"/>`).join('')}<path d="M0 320 Q300 300 600 320 V420 H0Z" fill="#8ac070"/><g fill="#ffe98a">${[[120,140],[300,90],[480,160],[220,220],[380,240],[80,260]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/><circle cx="${x}" cy="${y}" r="12" opacity=".3"/>`).join('')}</g>`;
const ELO=(x,y,w)=>`<use href="#elowenS" x="${x}" y="${y}" width="${w}" height="${w*470/300}"/>`;
const EQ=(x,y,w)=>`<use href="#queenElfS" x="${x}" y="${y}" width="${w}" height="${w*470/300}"/>`;
const MTN_old=()=>`<rect width="600" height="420" fill="#4a3a5a"/><path d="M0 420 L0 120 Q150 40 300 60 Q450 40 600 120 V420Z" fill="#3a2a3a"/><path d="M60 420 Q300 300 540 420Z" fill="#2a1a2a"/>`;
Object.assign(art,{
 ev1:()=>`${FOREST()}<use href="#livS2" x="250" y="150" width="100" height="188"/>`,
 ev2:()=>`${FOREST()}${ELO(260,50,180)}<use href="#livS2" x="90" y="160" width="96" height="180"/><use href="#foxS" x="440" y="290" width="90" height="75"/>`,
 ev3:()=>`<rect width="600" height="420" fill="#e8f4e0"/>${[60,160,440,540].map(x=>`<path d="M${x} 420 V60 Q${x} 0 ${x+40} 0" stroke="#f4f0e8" stroke-width="18" fill="none"/>`).join('')}<path d="M0 340 H600 V420 H0Z" fill="#cfe4c4"/>${PROP('prop_icepedestal',240,250,120)}${EQ(230,40,150)}${ELO(400,110,120)}<use href="#livS2" x="100" y="180" width="86" height="161"/>`,
 ev4:()=>`${MTN()}${GOLD(300,330,420)}<g data-swap="dragon_red">${DRAG(300,250,1.1,false)}</g><use href="#livS2" x="40" y="220" width="70" height="131"/>${ELO(100,200,90)}<path d="M460 220 q30 -20 50 -10" stroke="#ccc" stroke-width="10" fill="none" opacity=".5"/>`,
 ev5:()=>`${MTN()}${GOLD(330,330,380)}<g data-swap="dragon_red">${DRAG(330,250,1,true)}</g><use href="#livS2" x="60" y="190" width="80" height="150"/><g transform="translate(150 230)"><path d="M0 40 Q-10 0 20 -20 L40 40Z" fill="#ffd34a" stroke="#c8941a" stroke-width="2"/><path d="M6 36 L24 -14 M14 38 L30 -6" stroke="#c8941a" stroke-width="1.5"/></g>${[[200,140],[240,110],[280,150]].map(([x,y])=>`<text x="${x}" y="${y}" font-size="26" fill="#ffe98a">♪</text>`).join('')}`,
 ev6:()=>`${MTN()}${GOLD(300,340,460)}${PROP('prop_goldcoin',235,90,130)}`
});
const EROOM=`<rect width="400" height="500" fill="#f4faf0"/><g fill="#dcefd6">${[0,1,2,3,4,5].map(i=>`<rect x="${i*70}" y="0" width="30" height="380"/>`).join('')}</g><rect width="400" height="30" fill="#1a3a2a"/><rect y="380" width="400" height="120" fill="#8ac070"/>${[40,360].map(x=>`<path d="M${x} 380 V120 Q${x} 80 ${x+(x<200?30:-30)} 70" stroke="#e8e4dc" stroke-width="14" fill="none"/>`).join('')}`;
const ELEVEL1={title:'The Elven Forest',count:85,countStyle:'coin',winText:'You found all<br>the gold!',item:ITEM_GLEAF,
  pages:[
   {game:'phon'},
   {t:'Livia steps through a door made of silver leaves, into a forest where the trees glow softly. Tiny lights float in the air like fireflies. This is the Elven Kingdom!',a:'ev1'},
   {t:'An elf princess with long golden hair and pointy ears skips up to her, with a little white fox at her feet. "Hello! I am Princess Elowen," she says. "My mother, the Elf Queen, has a big problem."',a:'ev2'},
   {game:'count'},
   {game:'add'},
   {t:'In a palace made of white branches, the Elf Queen sits on a silver throne. "A dragon has taken our golden harp," she says. "Without its music, the forest lights will fade away."',a:'ev3'},
   {game:'spell'},
   {t:'Livia and Elowen climb the mountain. At the top is a cave full of gold, and on top of the gold sits a big red dragon! His name is Ember. He stretches his claws and yawns a huge, smoky yawn.',a:'ev4'},
   {t:'Livia sings a soft, sleepy song, and Ember\'s eyes slowly close. Quietly, quietly, she picks up the golden harp. Back at the palace, the Elf Queen plays it, and the whole forest glows!',a:'ev5'},
   {fact:true,t:'Did you know? Gold never goes rusty, even after thousands of years! That is why old gold treasure still shines when people dig it up.',a:'ev6'}
  ],
  phon:{pat:'aw',skip:'awake|away|aware|award',sound:'aw, as in claw',rule:'When a and w are together, they say aw! Like when you see something cute. Aww! Like in claw and yawn.',words:['claw','yawn','draw','dawn'],check:[['claw','clay','clue'],['dawn','den','dine'],['draw','drew','dry']]},
  countTip:'The dragon\'s gold coins rolled down the mountain! Count them down from 85.',countWin:'You found the gold! Now let\'s count some golden leaves.',
  addN:3,addMin:12,addMax:20,addTip:'Count the golden leaves, then tap the answer.',addWin:'Shiny sums! Tap Next to meet the Elf Queen.',
  spell:['claw','yawn','dragon'],starTip:'Dragon is a big word. Listen: drag... on.',starDone:'You spelled dragon! Roar!',spellNext:'You spelled all three words! Tap Next to climb the mountain.',
  end:'You brought back the golden harp, Princess Livia!',endArt:'ev5',reward:'elfgown',rewardArt:()=>`<svg viewBox="40 152 160 216">${ART.elfgown()}</svg>`,rewardText:'You unlocked the<br>Elven Leaf Gown!'};

const RIVERS_old=()=>`${FOREST()}<path d="M0 300 Q150 270 300 300 T600 290 V350 Q450 370 300 340 T0 350Z" fill="#9adcf0"/><path d="M60 320 h40 M300 320 h50 M480 310 h40" stroke="#fff" stroke-width="3" opacity=".7"/>`;
const EBALL_old=()=>`<rect width="600" height="420" fill="#1a3a2a"/><circle cx="480" cy="80" r="46" fill="#fff4c8"/>${[60,160,440,540].map(x=>`<path d="M${x} 420 V60 Q${x} 0 ${x+40} 0" stroke="#e8e4dc" stroke-width="16" fill="none" opacity=".8"/>`).join('')}<path d="M0 340 H600 V420 H0Z" fill="#2a5a3a"/><g fill="#ffe98a">${[[120,100],[220,60],[320,120],[400,70],[260,200],[360,220]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/><circle cx="${x}" cy="${y}" r="13" opacity=".3"/>`).join('')}</g>`;
const SWAN=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="40" ry="18" fill="#fff"/><path d="M30 -6 Q50 -60 30 -70 Q14 -70 20 -56" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M18 -66 L4 -62 L18 -58Z" fill="#ff9a3a"/><path d="M-40 0 Q-60 -20 -30 -14Z" fill="#f4f4f4"/></g>`;
Object.assign(art,{
 ev7:()=>`${RIVERS()}${ELO(260,60,160)}<use href="#livS2" x="120" y="150" width="90" height="169"/><g data-swap="swan">${SWAN(470,310,1)}</g>`,
 ev8:()=>`${RIVERS()}${PROP('prop_swanboat',210,230,220)}<use href="#livS2" x="260" y="200" width="60" height="113"/>${ELO(330,200,70)}`,
 ev9:()=>`${RIVERS()}${[[120,120],[200,90],[300,110],[420,80]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M-14 0 Q0 -14 14 0 Q0 6 -14 0Z" fill="#5aa0e8"/><path transform="translate(${x} ${y})" d="M-14 0 l-10 -8 M14 0 l10 -8" stroke="#3a80c8" stroke-width="3"/>`).join('')}${ELO(380,120,150)}<use href="#livS2" x="200" y="160" width="90" height="169"/>`,
 ev10:()=>`${RIVERS()}<path d="M280 260 q40 -60 80 0Z" fill="#ffe98a" opacity=".6"/><g transform="translate(320 300)"><path d="M-30 0 Q0 -30 30 0 Q0 10 -30 0Z" fill="#e8b84a"/><circle r="8" fill="#ffd34a"/></g>${ELO(100,80,150)}<use href="#livS2" x="420" y="160" width="90" height="169"/>`,
 ev11:()=>`${EBALL()}${EQ(250,60,160)}<use href="#livS2" x="100" y="160" width="90" height="169"/>${ELO(420,110,130)}`,
 ev12:()=>`${EBALL()}<use href="#livS2" x="180" y="160" width="90" height="169"/>${ELO(300,90,150)}<g fill="#ffe98a">${[[200,130],[330,80],[420,160]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -10 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3Z"/>`).join('')}</g><text x="40" y="380" font-family="Nunito,sans-serif" font-size="30" fill="#ffe98a">♪ ♫ ♪</text>`,
 ev13:()=>`${EBALL()}${PROP('prop_icepedestal',240,240,120)}${EQ(240,40,130)}<use href="#livS2" x="80" y="160" width="90" height="169"/><use href="#foxS" x="420" y="300" width="80" height="66"/>`,
 ev14:()=>`${MTN()}${GOLD(330,340,380)}<g data-swap="dragon_red">${DRAG(330,260,1,false)}</g>${ELO(40,160,130)}<use href="#livS2" x="150" y="210" width="76" height="143"/>`,
 ev15:()=>`${MTN()}${GOLD(330,340,380)}<g data-swap="dragon_red">${DRAG(330,260,1,false)}</g><g transform="translate(200 270)"><path d="M0 -20 l6 12 l13 2 l-9 9 l2 13 l-12 -6 l-12 6 l2 -13 l-9 -9 l13 -2Z" fill="#e8f8ff" stroke="#7ad8e8" stroke-width="2"/></g><use href="#livS2" x="80" y="200" width="80" height="150"/>`,
 ev16:()=>`<rect width="600" height="420" fill="#ffd8a8"/><circle cx="500" cy="80" r="40" fill="#ffe14a"/><path d="M0 330 Q300 300 600 330 V420 H0Z" fill="#8ac070"/><g data-swap="dragon_red">${DRAG(380,200,.9,false)}</g>${EQ(60,60,120)}${ELO(160,110,110)}<use href="#livS2" x="240" y="180" width="80" height="150"/>`
});
const ELEVEL2={title:'The Silver River',count:92,countStyle:'coin',winText:'You found all<br>the coins!',item:ITEM_GLEAF,pages:[
 {game:'phon'},
 {t:'The next morning, Princess Elowen takes Livia down to the Silver River. The water sparkles like a mirror, and white swans glide along it. "Let\'s go for a boat ride," says Elowen.',a:'ev7'},
 {t:'They climb into a little boat shaped like a swan. As they float along, a bluebird lands on the side. "Tweet! The river fairies need help," it chirps. "Their first magic flower is lost!"',a:'ev8'},
 {game:'count'},{game:'add'},
 {t:'The girls follow the bird past swirling water and twirling ferns. Birds of every colour sing in the trees. "Look!" says Livia. "Something is shining under the water."',a:'ev9'},
 {game:'spell'},
 {t:'Livia reaches into the cool water and lifts out a golden flower. It glows in her hand! The river fairies dance with joy, and the whole river begins to shimmer.',a:'ev10'},
 {t:'"Thank you, Livia," say the fairies. They give her a pair of silver leaf wings. When she puts them on, she floats just a little off the ground. What a magical day!',a:'ev10'},
 {fact:true,t:'Did you know? A group of swans swimming together is called a bevy! And baby swans are called cygnets. They ride on their mum\'s back to keep warm.',a:'ev7'}],
 phon:{pat:'ir',skip:'iron|irate|siren|spirit|miracle',sound:'ir, as in bird',rule:'When i and r are together, they say ir, just like ur! Like in bird and girl.',words:['bird','girl','first','swirl'],check:[['bird','bed','bud'],['girl','gill','goal'],['first','fist','fast']]},
 countTip:'Count the gold coins in the river, from 92 down!',countWin:'You found the coins! Now let\'s count some golden leaves.',
 addN:3,addMin:12,addMax:20,addTip:'Count the golden leaves, then tap the answer.',addWin:'Lovely sums! Tap Next to follow the bird.',
 spell:['bird','girl','first'],starTip:'First: f... ir... st.',starDone:'You spelled first! You came first!',spellNext:'You spelled all three words! Tap Next to look in the river.',
 end:'You found the golden flower, Princess Livia!',endArt:'ev10',reward:'elfwings',rewardArt:()=>`<svg viewBox="0 100 240 160">${ART.elfwings()}</svg>`,rewardText:'You unlocked the<br>Silver Leaf Wings!'};
const ELEVEL3={title:'The Moonlit Ball',count:97,countStyle:'gem',winText:'You found all<br>the gems!',item:ITEM_GLEAF,pages:[
 {game:'phon'},
 {t:'Tonight is the Moonlit Ball in the Elven Kingdom! Lights glow in every tree, and the Elf Queen has a brand new silver gown. "You must come too, Livia," says Elowen.',a:'ev11'},
 {t:'Livia and Elowen dance under the moon. The elves play soft music on flutes and harps. Tiny fireflies twirl around them like stars.',a:'ev12'},
 {game:'count'},{game:'add'},
 {t:'Then the Queen claps her hands. "Oh no! A few of the dew drop jewels have gone from my crown!" Livia looks all around the ballroom. Frost the fox sniffs the grass.',a:'ev13'},
 {game:'spell'},
 {t:'Frost finds the dew drops hiding in a flower, glittering like new. Livia puts them back in the Queen\'s crown, and they shine even brighter than before.',a:'ev12'},
 {t:'"You are a true friend of the elves," says the Queen. She gives Livia a pair of green elven slippers, soft as moss. They dance until the moon goes down.',a:'ev13'},
 {fact:true,t:'Did you know? Fireflies make their own light! They glow to say hello to other fireflies. Some fireflies even flash at the same time, like twinkly lights.',a:'ev12'}],
 phon:{pat:'ew',skip:'sew|sewn',sound:'ew, as in new',rule:'When e and w are together, they say ew! Like in new and dew.',words:['new','few','dew','grew'],check:[['new','now','nap'],['few','fun','fan'],['grew','grow','grey']]},
 countTip:'Count the sparkly gems on the dance floor, from 97 down!',countWin:'You found the gems! Now let\'s do some leaf sums.',
 addN:3,addMin:12,addMax:20,addTip:'Count the golden leaves, then tap the answer.',addWin:'Dancing sums! Tap Next.',
 spell:['new','grew','dew'],starTip:'Dew: d... ew.',starDone:'You spelled dew! Like drops on the grass!',spellNext:'You spelled all three words! Tap Next to find the jewels.',
 end:'You saved the Queen\'s crown, Princess Livia!',endArt:'ev13',reward:'elfslippers',rewardArt:()=>`<svg viewBox="70 366 100 44">${ART.elfslippers()}</svg>`,rewardText:'You unlocked the<br>Elven Slippers!'};
const ELEVEL4={title:"Ember's Mountain",count:100,countStyle:'coin',winText:'You counted all<br>the gold!',item:ITEM_GLEAF,pages:[
 {game:'phon'},
 {t:'One morning, the elves hear a loud, sad roar from the mountain. It is Ember the dragon! Livia and Elowen climb up the stairs to his cave to see what is wrong.',a:'ev14'},
 {t:'Ember is sitting on his gold with a sad face. "I am lonely," he says. "Everyone is scared of me. I took the harp because I wanted someone to play music for me."',a:'ev14'},
 {game:'count'},{game:'add'},
 {t:'Livia has an idea. "Come to the palace with us," she says. "You can hear the harp every day!" Ember lifts his head. In his gold is a sparkly star pendant. "Take this," he says.',a:'ev15'},
 {game:'spell'},
 {t:'They fly back on Ember\'s back, through the warm air, all the way to the palace. The elves are scared at first, but then they see Ember smile.',a:'ev16'},
 {t:'The Queen plays the golden harp, and Ember curls up and listens. "Thank you, Livia," he rumbles. "Now I have friends." What a fair and happy ending!',a:'ev16'},
 {fact:true,t:'Did you know? People all over the world tell stories about dragons. In China, dragons are kind and bring good luck and rain!',a:'ev16'}],
 phon:{pat:'air',sound:'air, as in hair',rule:'When a, i and r are together, they say air! Like in hair and chair.',words:['hair','chair','fair','stairs'],check:[['hair','her','hare'],['chair','cheer','char'],['fair','far','fur']]},
 countTip:'Ember has 100 gold coins! Count them down from 100.',countWin:'You counted all of Ember\'s gold! Now let\'s count some leaves.',
 addN:3,addMin:12,addMax:20,addTip:'Count the golden leaves, then tap the answer.',addWin:'Super sums! Tap Next. What will Ember do?',
 spell:['hair','chair','fair'],starTip:'Chair: ch... air.',starDone:'You spelled chair! Take a seat!',spellNext:'You spelled all three words! Tap Next to fly with Ember.',
 end:'You made friends with a dragon, Princess Livia!',endArt:'ev16',reward:'elfpendant',rewardArt:()=>`<svg viewBox="92 166 56 48">${ART.elfpendant()}</svg>`,rewardText:'You unlocked the<br>Starlight Pendant!'};
const ELEVELS=[ELEVEL1,ELEVEL2,ELEVEL3,ELEVEL4];
const ELV=[{n:'The Elven Forest',x:220,y:470},{n:'The Silver River',x:430,y:320},{n:'The Moonlit Ball',x:650,y:460},{n:"Ember's Mountain",x:860,y:250}];
const EMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#cfeac0" stroke="#4a8a5a" stroke-width="10"/><path d="M700 300 L840 60 L980 300Z" fill="#6a5a7a"/><path d="M800 130 L840 60 L880 130Z" fill="#c0402a"/>${[[80,150],[180,120],[280,160],[120,260]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="60" ry="44" fill="#7ab86a"/>`).join('')}<path d="M8 380 Q300 340 520 400 Q760 460 992 400 V440 Q760 500 520 440 Q300 380 8 420Z" fill="#9adcf0"/><g fill="#ffe98a">${[[400,120],[560,180],[300,520],[700,560]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6"/>`).join('')}</g>
<path d="M220 470 Q320 360 430 320 Q560 300 650 460 Q740 330 860 250" stroke="#e8b84a" stroke-width="16" fill="none" stroke-dasharray="4 24" stroke-linecap="round"/>`;
