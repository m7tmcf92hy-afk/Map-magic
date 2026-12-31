const ITEM_GEM={n:'gems',pet:'Opal',vb:'0 0 40 40',svg:'<path d="M20 4 L34 16 L20 36 L6 16Z" fill="#b8a8f0" stroke="#fff" stroke-width="2"/><path d="M6 16 H34 M20 4 L14 16 L20 36 L26 16Z" stroke="#e8e0ff" stroke-width="1.5" fill="none"/>',
 add:(a,b)=>`Opal finds ${a} gems. Then Moonbeam finds ${b} more. How many gems now?`,sub:(a,b)=>`Opal has ${a} gems. She puts ${b} in the Rainbow Crystal. How many are left?`,subTip:'The faded gems went into the crystal. Count the ones that are left!'};
const ROBJ_C={
 geode:{rels:['in','by'],top:96,d:`<path d="M-56 140 Q-60 96 0 92 Q60 96 56 140Z" fill="#7a6a6a"/><path d="M-44 140 Q-46 108 0 104 Q46 108 44 140Z" fill="#b8a8f0"/>${[-30,-14,2,18,32].map((x,i)=>`<path d="M${x-6} 140 L${x} ${116-i%2*8} L${x+6} 140Z" fill="${['#e8e0ff','#7ad8e8','#f0b8e8'][i%3]}"/>`).join('')}`},
 rock:{rels:['on','by'],top:84,d:`<path d="M-60 140 Q-66 100 -26 86 Q20 76 52 96 Q70 118 60 140Z" fill="#6a5a7a"/><path d="M-30 110 l10 -24 l10 24Z M14 116 l8 -20 l8 20Z" fill="#7ad8e8"/>`},
 cart:{rels:['in','by'],top:96,d:`<path d="M-54 100 H54 L44 132 H-44Z" fill="#8a5a34"/><path d="M-54 100 H54" stroke="#6b4226" stroke-width="5"/><circle cx="-30" cy="138" r="9" fill="#3a3a44"/><circle cx="30" cy="138" r="9" fill="#3a3a44"/>${[-24,-4,16].map((x,i)=>`<path d="M${x-8} 100 L${x} 84 L${x+8} 100Z" fill="${['#ffcf4a','#f0b8e8','#7ad8e8'][i]}"/>`).join('')}`},
 pool:{rels:['in','by'],top:112,d:`<ellipse cx="0" cy="132" rx="70" ry="18" fill="#4a3a8a"/><ellipse cx="0" cy="128" rx="58" ry="11" fill="#7ad8e8" opacity=".8"/><path d="M-30 126 q8 -4 16 0 M10 130 q8 -3 16 0" stroke="#fff" stroke-width="2" fill="none"/>`}
};
const CAVE_old=()=>`<defs><radialGradient id="cvg" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#4a3a8a"/><stop offset="1" stop-color="#14102e"/></radialGradient></defs><rect width="600" height="420" fill="url(#cvg)"/><path d="M0 0 H600 V40 Q500 80 420 40 Q320 90 220 40 Q120 80 0 40Z" fill="#2a2050"/><path d="M0 340 Q300 310 600 340 V420 H0Z" fill="#3a2e5a"/>${[[50,340,'#b8a8f0',70],[90,340,'#7ad8e8',100],[520,340,'#f0b8e8',90],[560,340,'#ffcf4a',60],[300,350,'#8ae07a',40]].map(([x,y,c,h])=>`<path d="M${x-18} ${y} L${x-14} ${y-h} L${x} ${y-h-20} L${x+14} ${y-h} L${x+18} ${y}Z" fill="${c}" stroke="#fff" stroke-width="2" opacity=".92"/>`).join('')}${[[150,90],[450,120],[260,60],[380,200]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -6 l1.6 4.4 4.4 1.6 -4.4 1.6 -1.6 4.4 -1.6 -4.4 -4.4 -1.6 4.4 -1.6Z" fill="#fff"/>`).join('')}`;
const OPAL=(x,y,w)=>`<use href="#opalS" x="${x}" y="${y}" width="${w}" height="${w*470/300}"/>`;
const DIGBY=(x,y,w)=>`<use href="#moleS" x="${x}" y="${y}" width="${w}" height="${w*100/120}"/>`;
Object.assign(art,{
 cv1:()=>`${CAVE()}<use href="#livS2" x="240" y="150" width="100" height="188"/>`,
 cv2:()=>`${CAVE()}${OPAL(250,60,170)}<use href="#livS2" x="90" y="160" width="96" height="180"/>`,
 cv3:()=>`${CAVE()}${PROP('prop_stone',405,160,130)}${OPAL(220,70,150)}${DIGBY(80,280,100)}<use href="#livS2" x="60" y="140" width="80" height="150"/>`,
 cv4:()=>`${CAVE()}${PROP('prop_crystaldoor',222,175,216)}${DIGBY(70,300,90)}<use href="#livS2" x="140" y="160" width="80" height="150"/>`,
 cv5:()=>`${CAVE()}<g opacity=".35">${['#ff7ab0','#ffcf4a','#8ae07a','#7ad8e8','#b8a8f0'].map((c,i)=>`<path d="M300 230 L${60+i*120} 0 L${110+i*120} 0Z" fill="${c}"/>`).join('')}</g>${PROP('prop_crystalpillar',255,160,90)}${OPAL(380,80,140)}<use href="#livS2" x="110" y="160" width="90" height="169"/>${DIGBY(40,320,80)}`,
 cv6:()=>`${CAVE()}${PROP('prop_diamond',190,120,220)}`
});
const CROOM=`<rect width="400" height="500" fill="#f4f2fe"/><g fill="#e2dcf8">${[0,1,2,3,4,5].map(i=>`<rect x="${i*70}" y="0" width="30" height="380"/>`).join('')}</g><rect width="400" height="30" fill="#1e1848"/><rect y="380" width="400" height="120" fill="#6a5a8a"/>${[[40,380,'#b8a8f0',80],[360,380,'#7ad8e8',100]].map(([x,y,c,h])=>`<path d="M${x-18} ${y} L${x-14} ${y-h} L${x} ${y-h-20} L${x+14} ${y-h} L${x+18} ${y}Z" fill="${c}" stroke="#fff" stroke-width="2"/>`).join('')}`;
const CLEVEL1={title:'The Glittering Cave',count:72,countStyle:'gem',winText:'You found all<br>the gems!',item:ITEM_GEM,
  pages:[
   {game:'phon'},
   {t:'Livia finds a little door hidden in a hill. When she opens it, the walls inside sparkle and glitter. Crystals of every colour grow out of the rock: pink, purple, blue and green!',a:'cv1'},
   {t:'A tiny fairy with see-through crystal wings flutters down. Her dress shimmers like silver. "Welcome!" she says. "I am Opal. Down here, every crystal glows with magic light."',a:'cv2'},
   {game:'count'},
   {game:'add'},
   {t:'"But the Rainbow Crystal has stopped glowing," says Opal. "Without it, all the crystals will go dark." Then a little unicorn trots out from behind a crystal. "I am Moonbeam," she says. "My horn can find the way!"',a:'cv3'},
   {game:'spell'},
   {t:'Moonbeam\'s horn glows and lights up a tunnel, deeper and deeper. At the bottom is a giant geode, like a rock egg. Livia taps it, and it cracks open. Inside is a ring of golden crystals, shining brighter than the sun!',a:'cv4'},
   {t:'Opal holds the golden crystals up to the Rainbow Crystal, and it bursts into colour. Pink, purple, blue, green and gold light fills the whole cave. "You did it, Livia!" cries Opal.',a:'cv5'},
   {fact:true,t:'Did you know? Diamonds are made deep under the ground, where it is very hot and the rock pushes very hard. A diamond is the hardest thing found in nature!',a:'cv6'}
  ],
  phon:{pat:'er',skip:'here|there|where|were|very|every|hero|berry|cherry|merry|ferry|sphere|interest|period|serious|zero|mysterious|area|everyone|everything',sound:'er, as in silver',rule:'When e and r are together at the end of a word, they say er! Like in silver and glitter.',words:['her','silver','glitter','under'],check:[['her','hem','hut'],['silver','solve','salve'],['under','undo','unit']]},
  countTip:'Opal dropped her gems! Count them down from 72.',countWin:'You found the gems! Now let\'s do some gem sums.',
  addN:3,addMin:10,addMax:20,addTip:'Count the gems, then tap the answer.',addWin:'Sparkly sums! Tap Next. Can anyone help Opal?',
  spell:['her','silver','crystal'],starTip:'Crystal is a big word. Listen: crys... tal. The y says i!',starDone:'You spelled crystal! It sparkles just for you!',spellNext:'You spelled all three words! Tap Next to explore with Moonbeam.',
  end:'You lit up the Crystal Caves, Princess Livia!',endArt:'cv5',reward:'crystaltiara',rewardArt:()=>`<svg viewBox="70 14 100 70">${ART.crystaltiara()}</svg>`,rewardText:'You unlocked the<br>Rainbow Crystal Tiara!'};
const MCART=(x,y,k=1)=>`${PROP('prop_minecart',x-66*(k||1),y-60*(k||1),132*(k||1))}`;
const TRACK_old=()=>`<path d="M0 360 Q300 330 600 360" stroke="#7a5a3a" stroke-width="10" fill="none"/><path d="M0 372 Q300 342 600 372" stroke="#7a5a3a" stroke-width="10" fill="none"/>`;
const LAKE_old=()=>`${CAVE()}<ellipse cx="300" cy="350" rx="300" ry="60" fill="#4ac8d8" opacity=".75"/><g fill="#a8ffe8">${[...Array(16)].map((_,i)=>`<circle cx="${(i*41)%600}" cy="${40+(i*23)%120}" r="2.5"/>`).join('')}</g>`;
Object.assign(art,{
 cv7:()=>`${CAVE()}${TRACK()}${MCART(300,320,1.4)}${DIGBY(80,280,100)}<use href="#livS2" x="420" y="170" width="80" height="150"/>`,
 cv8:()=>`${CAVE()}${TRACK()}${DIGBY(120,270,110)}${DIGBY(300,290,80)}${DIGBY(420,280,90)}<use href="#livS2" x="200" y="160" width="76" height="143"/>`,
 cv9:()=>`${CAVE()}${TRACK()}${MCART(300,300,1.4)}<use href="#livS2" x="270" y="140" width="60" height="113"/><g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"><path d="M120 300 h60 M100 330 h70"/></g><text x="40" y="90" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#ffe98a">Wheee!</text>`,
 cv10:()=>`${CAVE()}${PROP('prop_orb',240,170,120)}${OPAL(420,90,120)}<use href="#livS2" x="100" y="170" width="86" height="161"/>`,
 cv11:()=>`${CAVE()}${DIGBY(60,290,100)}${DIGBY(440,290,90)}${OPAL(250,70,150)}<use href="#livS2" x="160" y="170" width="80" height="150"/>`,
 cv12:()=>`${LAKE()}<use href="#livS2" x="140" y="170" width="86" height="161"/>${OPAL(340,90,130)}`,
 cv13:()=>`${LAKE()}${PROP('prop_raft',175,215,210)}<use href="#livS2" x="240" y="210" width="60" height="113"/>${DIGBY(310,270,60)}`,
 cv14:()=>`${LAKE()}<g transform="translate(300 330)"><path d="M-40 0 Q0 -30 40 0 Q0 30 -40 0Z" fill="#e8f8ff" stroke="#7ad8e8" stroke-width="3"/><path d="M-40 0 L-60 -16 L-60 16Z" fill="#c8f4ff"/><circle cx="20" cy="-4" r="4" fill="#3a2a8a"/></g>${OPAL(420,80,120)}<use href="#livS2" x="90" y="160" width="80" height="150"/>`,
 cv15:()=>`${LAKE()}<svg x="230" y="130" width="120" height="225" viewBox="0 0 160 300" style="overflow:visible"><g transform="translate(-40 0)">${ART.crystalwings()}</g><use href="#livS2" width="160" height="300"/></svg>${OPAL(420,90,110)}`,
 cv16:()=>`${CAVE()}<use href="#livS2" x="60" y="200" width="70" height="131"/>`,
 cv17:()=>`${CAVE()}${PROP('prop_mirror',240,170,120)}${OPAL(420,80,120)}<use href="#livS2" x="100" y="170" width="86" height="161"/>`,
 cv18:()=>`${CAVE()}${OPAL(250,60,150)}<g transform="translate(320 60)"><path d="M-30 30 L-20 0 L-10 20 L0 -10 L10 20 L20 0 L30 30Z" fill="#ffe98a"/></g><use href="#livS2" x="100" y="170" width="86" height="161"/>${DIGBY(440,300,90)}`,
 cv19:()=>`${CAVE()}<g opacity=".3">${['#ff7ab0','#ffcf4a','#8ae07a','#7ad8e8','#b8a8f0'].map((c,i)=>`<circle cx="300" cy="200" r="${200-i*30}" fill="${c}"/>`).join('')}</g>${OPAL(380,80,130)}<use href="#livS2" x="160" y="170" width="86" height="161"/>${DIGBY(60,300,90)}`
});
const CLEVEL2={title:'The Gold Mine',count:78,countStyle:'gem',winText:'You found all<br>the gems!',item:ITEM_GEM,pages:[
 {game:'phon'},
 {t:'Moonbeam takes Livia to the gold mine where her unicorn family lives. Little mine carts roll along the tracks, full of gold and shiny stones. Clickety clack!',a:'cv7'},
 {t:'Moonbeam\'s cousins toss their shiny manes. "We are so sad," they sigh. "The big fire opal is lost, and we have looked all day for it."',a:'cv8'},
 {game:'count'},{game:'add'},
 {t:'"I will help!" says Livia. She hops in a mine cart, and whoosh, down the track she goes, round and round, deeper and deeper. Wheee!',a:'cv9'},
 {game:'spell'},
 {t:'At the bottom, something glows orange and red, like a little fire. It is the fire opal! It is stuck behind a wire, but Livia wiggles it free.',a:'cv10'},
 {t:'The unicorns cheer and dance. Opal turns the fire opal into a necklace for Livia. "Now you will always have a little fire to keep you warm," she says.',a:'cv11'},
 {fact:true,t:'Did you know? Most of the opals in the whole world come from Australia! Opals can flash with every colour of the rainbow.',a:'cv10'}],
 phon:{pat:'ire',sound:'ire, as in fire',rule:'When i, r and e are together, they say ire! Like in fire and tired.',words:['fire','tired','wire','hire'],check:[['fire','far','fur'],['wire','war','wore'],['tired','toad','tried']]},
 countTip:'Count the gems in the mine cart, from 78 down!',countWin:'You found the gems! Now let\'s do some gem sums.',addN:3,addMin:12,addMax:20,addTip:'Count the gems, then tap the answer.',addWin:'Sparkly sums! Tap Next to ride the mine cart.',
 spell:['fire','wire','tired'],starTip:'Tired: t... ire... d.',starDone:'You spelled tired! Time for a rest!',spellNext:'You spelled all three words! Tap Next to find the fire opal.',
 end:'You found the fire opal, Princess Livia!',endArt:'cv11',reward:'firenecklace',rewardArt:()=>`<svg viewBox="92 166 56 48">${ART.firenecklace()}</svg>`,rewardText:'You unlocked the<br>Fire Opal Necklace!'};
const CLEVEL3={title:'The Underground Lake',count:88,countStyle:'gem',winText:'You found all<br>the gems!',item:ITEM_GEM,pages:[
 {game:'phon'},
 {t:'Deep under the ground there is a secret lake. Tiny glow worms twinkle on the roof, like a sky full of stars. It looks like a dream!',a:'cv12'},
 {t:'Livia and Moonbeam climb into a little crystal boat. They row across the clear, cool water. The lake gleams blue and green.',a:'cv13'},
 {game:'count'},{game:'add'},
 {t:'Then a fish made of crystal swims up beside the boat. "Please help," it says. "The glow worms are fading. They need the Moonstone, but it sank to the bottom of the lake."',a:'cv14'},
 {game:'spell'},
 {t:'Opal waves her wand, and Livia can breathe under the water! She swims down and finds the Moonstone. When she brings it up, the glow worms shine brighter than ever.',a:'cv14'},
 {t:'"You are as brave as a fairy," says Opal. She gives Livia a pair of crystal fairy wings. Livia flutters over the lake, and the glow worms twinkle just for her.',a:'cv15'},
 {fact:true,t:'Did you know? Glow worms are real! In some caves in New Zealand and Australia, thousands of glow worms light up the roof like stars.',a:'cv12'}],
 phon:{pat:'ea',skip:'bread|head|dead|ready|heavy|weather|feather|break|great|steak|earth|learn|heard|early|bear|wear|pear',sound:'ea, as in sea',rule:'When e and a are together, they often say ee! Like in sea and dream.',words:['sea','dream','read','gleam'],check:[['sea','say','sigh'],['read','red','rod'],['dream','drum','dram']]},
 countTip:'Count the gems in the lake, from 88 down!',countWin:'You found the gems! Now let\'s do some gem sums.',addN:3,addMin:12,addMax:20,addTip:'Count the gems, then tap the answer.',addWin:'Sparkly sums! Tap Next to cross the lake.',
 spell:['sea','read','dream'],starTip:'Dream: dr... ea... m.',starDone:'You spelled dream! Sweet dreams!',spellNext:'You spelled all three words! Tap Next to find the Moonstone.',
 end:'You saved the glow worms, Princess Livia!',endArt:'cv15',reward:'crystalwings',rewardArt:()=>`<svg viewBox="0 100 240 160">${ART.crystalwings()}</svg>`,rewardText:'You unlocked the<br>Crystal Fairy Wings!'};
const CLEVEL4={title:'The Crystal Palace',count:100,countStyle:'gem',winText:'You counted all<br>the gems!',item:ITEM_GEM,pages:[
 {game:'phon'},
 {t:'At the very heart of the caves stands the Crystal Palace. Its white towers sparkle with every colour. "This is my home," says Opal. "Welcome!"',a:'cv16'},
 {t:'Inside there is a big crystal ball. When Livia looks into it, she can see all the places she has been, the gold mine, the lake and the glittering cave.',a:'cv17'},
 {game:'count'},{game:'add'},
 {t:'"Tonight is the Crystal Ball," says Opal, "and you are our special guest!" Fairies and unicorns arrive from all over, in gowns that shimmer and shine.',a:'cv18'},
 {game:'spell'},
 {t:'The Fairy Queen gives Livia a pair of glass crystal slippers. They fit perfectly! Livia dances while the crystals spin and the music plays.',a:'cv19'},
 {t:'When the ball is over, Opal gives Livia a hug. "Thank you for everything," she says. "Whenever you see something sparkle, think of us!"',a:'cv19'},
 {fact:true,t:'Did you know? Crystals grow very, very slowly, a tiny bit at a time. Some giant crystals in a cave in Mexico are taller than a house!',a:'cv16'}],
 phon:{pat:'wh',sound:'wh, as in white',rule:'When w and h are together, they say wh, like a soft w! Like in white and wheel.',words:['white','wheel','when','whisper'],check:[['white','bite','kite'],['wheel','heel','feel'],['when','hen','pen']]},
 countTip:'The palace has 100 crystals! Count them down from 100.',countWin:'You counted all the crystals! Now let\'s do some gem sums.',addN:3,addMin:12,addMax:20,addTip:'Count the gems, then tap the answer.',addWin:'Sparkly sums! Tap Next. The ball is starting!',
 spell:['white','when','wheel'],starTip:'Wheel: wh... ee... l.',starDone:'You spelled wheel! Round and round!',spellNext:'You spelled all three words! Tap Next to dance.',
 end:'You were the star of the Crystal Ball, Princess Livia!',endArt:'cv19',reward:'crystalslippers',rewardArt:()=>`<svg viewBox="70 366 100 44">${ART.crystalslippers()}</svg>`,rewardText:'You unlocked the<br>Glass Crystal Slippers!'};
const CLEVELS=[CLEVEL1,CLEVEL2,CLEVEL3,CLEVEL4];
const CLV=[{n:'The Glittering Cave',x:220,y:470},{n:'The Gold Mine',x:430,y:320},{n:'The Underground Lake',x:650,y:460},{n:'The Crystal Palace',x:860,y:250}];
const CMAP=`<defs><radialGradient id="cmg" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#4a3a8a"/><stop offset="1" stop-color="#1e1848"/></radialGradient></defs><rect x="8" y="8" width="984" height="604" rx="34" fill="url(#cmg)" stroke="#b8a8f0" stroke-width="10"/>${[[80,560,'#b8a8f0',90],[130,560,'#7ad8e8',130],[900,560,'#f0b8e8',110],[600,560,'#ffcf4a',70],[400,560,'#8ae07a',60]].map(([x,y,c,h])=>`<path d="M${x-22} ${y} L${x-18} ${y-h} L${x} ${y-h-24} L${x+18} ${y-h} L${x+22} ${y}Z" fill="${c}" stroke="#fff" stroke-width="2"/>`).join('')}<ellipse cx="650" cy="540" rx="120" ry="30" fill="#7ad8e8" opacity=".6"/><g transform="translate(860 140)"><path d="M-60 60 V0 L-40 -40 L-20 0 L0 -60 L20 0 L40 -40 L60 0 V60Z" fill="#e8f8ff" stroke="#7ad8e8" stroke-width="3"/></g>
<path d="M220 470 Q320 360 430 320 Q560 300 650 460 Q740 330 860 250" stroke="#e8e0ff" stroke-width="16" fill="none" stroke-dasharray="4 24" stroke-linecap="round"/>`;
