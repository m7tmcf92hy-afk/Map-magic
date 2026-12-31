// ---------- Ronan: Myth Island (the Minotaur and the mythical beasts) ----------
// Prepared 25 Dec, before the art exists. Picture names match "Ronan Myth Island Minotaur world prompts.txt".
// Wire-up on arrival: BGIMG myth_island/cliffs/volcano/cave/labyrinth/cove, PROPIMG myth_* props + theo (guide symbol theoS),
// SPECIES/IMG/CHAINS for minotaur, griffin, phoenix, cerberus, kraken (+ cyclops as a battle foe),
// world hooks (GNAME, nameTip, PET baby Minotaur, guide Theo, wkey 'myl', RON_W, WKEY, WORLDS, card, pieceSvg 'mcoin', theme).
// Check art keys mya1..mye5 don't clash (grep 'mya1:'). Check battleGame copes with foes of one species.
const ITEM_MCOIN={n:'coins',pet:'Baby Minotaur',vb:'0 0 40 40',svg:'<circle cx="20" cy="20" r="16" fill="#e8b840" stroke="#a87a18" stroke-width="2.4"/><circle cx="20" cy="20" r="11" fill="none" stroke="#fff0b0" stroke-width="1.8"/><path d="M14 22 q6 -10 12 0 M15 17 l-3 -4 M25 17 l3 -4" stroke="#7a5410" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
 add:(a,b)=>`Baby Minotaur has ${a} gold ${a===1?'coin':'coins'}. Theo gives him ${b} more. How many coins now?`,sub:(a,b)=>`Baby Minotaur has ${a} coins. He drops ${b} in the maze. How many are left?`,subTip:'The faded coins fell in the maze. Count the ones that are left!'};
const MYTHNAMES=['chimera1','chimera3','minotaur1','minotaur3','griffin1','griffin3','phoenix1','phoenix3','cerberus1','cerberus3','kraken1','kraken3'];
const MYB=n=>bgImg('myth_'+n);
const THEO=(x,w=130,b=398)=>`<use href="#theoS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const MYT=(t,x,y,c='#8a2a1a')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#fff" stroke-width="6" paint-order="stroke">${t}</text>`;
const MYP=(n,x,y,w)=>PROP(n,x,y,w);
const MYM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
Object.assign(art,{
 mya1:()=>`${MYB('island')}${THEO(70,140)}${MYT('Myth Island!',250,90,'#1f5a8a')}`,
 mya2:()=>`${MYB('labyrinth')}${MYP('myth_door',180,60,300)}${MYT('Sniff, sniff...',40,90)}`,
 mya3:()=>`${MYB('labyrinth')}${MYP('myth_door',300,60,260)}${MYM('minotaur1',120,170,200)}`,
 mya4:()=>`${MYB('labyrinth')}${MYM('minotaur1',260,170,200)}${MYP('myth_thread',100,300,90)}${THEO(40,120)}`,
 mya5:()=>`${MYB('island')}${MYM('minotaur1',270,170,200)}${THEO(80,130)}${MYT('Friends!',260,90,'#1f5a8a')}`,
 myb1:()=>`${MYB('cliffs')}${THEO(40,130)}${MYM('minotaur1',380,200,170)}${MYT('So high!',220,80,'#1f5a8a')}`,
 myb2:()=>`${MYB('cliffs')}${MYP('myth_egg',250,240,130)}${MYT('Wobble!',380,110)}`,
 myb3:()=>`${MYB('cliffs')}${MYM('griffin3',150,10,380)}`,
 myb4:()=>`${MYB('cliffs')}${MYM('minotaur1',60,190,180)}${MYP('myth_egg',300,250,120)}`,
 myb5:()=>`${MYB('cliffs')}${MYM('griffin1',300,200,190)}${MYM('griffin3',60,30,300)}`,
 myc1:()=>`${MYB('volcano')}${THEO(40,130)}${MYM('minotaur1',380,200,170)}${MYT('It is hot!',220,80,'#fff')}`,
 myc2:()=>`${MYB('volcano')}${MYM('phoenix1',240,220,150)}${MYT('Cheep!',380,120,'#fff')}`,
 myc3:()=>`${MYB('volcano')}${MYM('phoenix2',180,100,280)}`,
 myc4:()=>`${MYB('volcano')}${MYM('phoenix3',100,0,420)}${MYT('WHOOSH!',380,330,'#fff')}`,
 myc5:()=>`${MYB('volcano')}${MYM('phoenix3',260,10,300)}${THEO(40,120)}${MYM('minotaur1',160,230,150)}`,
 myd1:()=>`${MYB('cave')}${THEO(40,130)}${MYT('Grrr...',300,120,'#fff')}`,
 myd2:()=>`${MYB('cave')}${MYM('cerberus3',160,60,360)}`,
 myd3:()=>`${MYB('cave')}${MYP('myth_ball',120,300,70)}${MYP('myth_ball',260,300,70)}${MYP('myth_ball',400,300,70)}${MYT('Woof! Woof! Woof!',90,100,'#fff')}`,
 myd4:()=>`${MYB('island')}${MYM('cerberus3',230,90,330)}${MYM('minotaur1',40,200,170)}`,
 myd5:()=>`${MYB('island')}${MYM('cerberus1',300,220,180)}${MYM('cerberus3',40,90,300)}`,
 mye1:()=>`${MYB('labyrinth')}${MYP('myth_map',200,90,220)}${THEO(40,130)}`,
 mye2:()=>`${MYB('labyrinth')}${MYM('minotaur3',180,20,320)}${MYT('MOOO!',40,100)}`,
 mye3:()=>`${MYB('labyrinth')}${MYM('cyclops',230,20,340,true)}${MYT('Oh no!',40,90)}`,
 mye4:()=>`${MYB('cove')}${MYM('kraken3',200,40,360)}${MYP('myth_boat',30,250,220)}`,
 mye5:()=>`${MYB('cove')}${MYP('myth_trophy',250,180,120)}${MYM('minotaur3',380,60,220)}${THEO(60,130)}`
});
const MYL=o=>Object.assign({addN:4,addMin:10,addMax:19,countStyle:'mcoin',item:ITEM_MCOIN,names:MYTHNAMES,noBig:true,winText:'You found all<br>the gold coins!',nameTip:'Which beast is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your myth beasts! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',countWin:'You found all the gold coins! Now some coin sums.',addTip:'Count the coins, then tap the answer.'},o);
const MYLEVELS=[
 MYL({title:'The Lost Minotaur',count:20,addWin:'Super sums! Tap Next. Who is crying?',pages:[
  {t:'Ronan sails to Myth Island. Theo the hero waves hello!',a:'mya1'},
  {t:'In the middle of the island is a big maze. Sniff, sniff. Who is crying?',a:'mya2'},
  {game:'count'},{game:'add'},
  {t:'It is a baby Minotaur! He is lost.',a:'mya3'},
  {game:'name'},
  {t:'Theo gives him a ball of gold thread. Now he can find his way.',a:'mya4'},
  {game:'read'},
  {t:'Baby Minotaur hugs Ronan. Now they are friends!',a:'mya5'},
  {fact:true,t:'Did you know? The Minotaur is from old Greek stories. He was half man and half bull!',a:'mya3'}],
  countTip:'Count the gold coins at the maze door!',end:'You found baby Minotaur, Ronan!',endArt:'mya5',reward:'dino-minotaur',rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino('minotaur1',{size:1.6})}</svg>`,rewardText:'Baby Minotaur<br>joins your Den!'}),
 MYL({title:'The Griffin\'s Nest',count:30,addWin:'Great sums! Tap Next. What is wobbling?',pages:[
  {t:'Ronan and Theo climb the high cliffs. It is so high!',a:'myb1'},
  {t:'A big gold egg is on the path. Wobble, wobble!',a:'myb2'},
  {game:'count'},{game:'add'},
  {t:'Swoosh! A giant griffin flies down. She has an eagle head and a lion body.',a:'myb3'},
  {game:'name'},
  {t:'Baby Minotaur pushes the egg back up the hill. Push, push!',a:'myb4'},
  {game:'read'},
  {t:'Crack! A fluffy griffin chick pops out. Hello, little griffin!',a:'myb5'},
  {fact:true,t:'Did you know? Eagles build the biggest nests of any bird. Some are as big as a car!',a:'myb3'}],
  countTip:'Count the coins on the cliff!',end:'You saved the griffin egg, Ronan!',endArt:'myb5',reward:'dino-griffin',rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino('griffin1',{size:1.6})}</svg>`,rewardText:'A griffin chick<br>joins your Den!'}),
 MYL({title:'The Fire Bird',count:40,addWin:'Hot sums! Tap Next. What is that glow?',pages:[
  {t:'Next they go up the big volcano. It is hot, hot, hot!',a:'myc1'},
  {t:'A tiny chick is glowing like a spark. Cheep, cheep!',a:'myc2'},
  {game:'count'},{game:'add'},
  {t:'The chick grows and grows. Its tail is made of fire!',a:'myc3'},
  {game:'name'},
  {t:'WHOOSH! It is the Phoenix! Its big wings blaze red and gold.',a:'myc4'},
  {game:'read'},
  {t:'The Phoenix gives Ronan a warm, glowing feather. Thank you!',a:'myc5'},
  {fact:true,t:'Did you know? In old stories, the Phoenix was a fire bird that could be born again from its ashes!',a:'myc4'}],
  countTip:'Count the coins on the volcano!',end:'You met the Phoenix, Ronan!',endArt:'myc5',reward:'dino-phoenix',rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino('phoenix1',{size:1.6})}</svg>`,rewardText:'An ember chick<br>joins your Den!'}),
 MYL({title:'The Three-Headed Puppy',count:50,addWin:'Super sums! Tap Next. Who is in the cave?',pages:[
  {t:'Ronan and Theo find a dark cave. Grrr! Something is in there!',a:'myd1'},
  {t:'It is Cerberus, a big dog with three heads!',a:'myd2'},
  {game:'count'},{game:'add'},
  {t:'Cerberus is not mean. He just wants to play. Throw the balls! One, two, three!',a:'myd3'},
  {game:'name'},
  {t:'Cerberus runs and fetches all three balls. Then he licks baby Minotaur. Slurp!',a:'myd4'},
  {game:'read'},
  {t:'Cerberus has a puppy with three heads too. So cute!',a:'myd5'},
  {fact:true,t:'Did you know? A dog\'s nose is so good, it can smell things that are far, far away!',a:'myd2'}],
  countTip:'Count the coins in the cave!',end:'You made friends with Cerberus, Ronan!',endArt:'myd5',reward:'dino-cerberus',rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino('cerberus1',{size:1.6})}</svg>`,rewardText:'A three-headed puppy<br>joins your Den!'}),
 MYL({title:'Into the Labyrinth',count:60,addMin:10,team:['minotaur3','griffin3','cerberus3'],foes:['cyclops','cyclops','cyclops'],teamName:'The Beasts',foeName:'The Cyclops',coin:10,addWin:'Great sums! Tap Next. Into the maze!',pages:[
  {t:'Theo has a map of the big maze. Into the Labyrinth they go!',a:'mye1'},
  {t:'In the middle is the Mighty Minotaur. It is Baby Minotaur\'s dad! MOOO!',a:'mye2'},
  {game:'count'},{game:'add'},
  {t:'Oh no! A giant Cyclops with one big eye blocks the way out!',a:'mye3'},
  {game:'battle'},
  {t:'They get to the sea. A giant Kraken waves its arms. It will help them sail home!',a:'mye4'},
  {t:'Everyone cheers. Ronan wins the Myth Island cup!',a:'mye5'},
  {fact:true,t:'Did you know? The giant squid is a real sea creature. Its eyes are as big as dinner plates!',a:'mye4'}],
  countTip:'Count the coins in the maze!',end:'You got through the Labyrinth, Ronan!',endArt:'mye5',reward:'dino-kraken',rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino('kraken1',{size:1.6})}</svg>`,rewardText:'A little Kraken<br>joins your Den!'})
];
const MYLV=[{n:'The Lost Minotaur',x:470,y:250},{n:'The Griffin\'s Nest',x:870,y:120},{n:'The Fire Bird',x:280,y:110},{n:'The Three-Headed Puppy',x:180,y:470},{n:'Into the Labyrinth',x:790,y:470}];

SPECIES.gold_minotaur3=Object.assign({},SPECIES.minotaur3,{n:'Golden Mighty Minotaur',gold:1});
Object.assign(art,{
 myf1:()=>`${MYB('lair')}${THEO(40,120)}${MYM('minotaur1',150,230,140)}${MYT('Smoke!',360,90,'#fff')}`,
 myf2:()=>`${MYB('lair')}${MYM('chimera1',170,90,300)}${MYT('Hiss! Grrr!',40,90,'#fff')}`,
 myf3:()=>`${MYB('lair')}${MYM('chimera1',260,110,260)}${MYM('minotaur1',40,220,150,true)}${MYT('Puff!',420,100,'#fff')}`,
 myf4:()=>`${MYB('lair')}${MYM('chimera1',280,140,230)}${THEO(60,120)}${MYT('Purr...',380,90,'#fff')}`,
 myg1:()=>`${MYB('lair')}${THEO(40,120)}${MYM('minotaur1',170,230,130)}${MYT('ROAR!',330,110,'#ffb020')}`,
 myg2:()=>`${MYB('lair')}${MYM('chimera3',90,10,460)}`,
 myg3:()=>`${MYB('lair')}${MYM('chimera3',230,30,360)}${MYT('Run!',40,100,'#fff')}`,
 myg4:()=>`${MYB('ruins')}${MYM('minotaur3',150,10,380)}${MYT('I will battle!',40,90,'#fff')}`,
 myh1:()=>`${MYB('ruins')}${MYM('minotaur3',0,40,300)}${MYM('chimera3',290,50,310,true)}${MYT('VS',265,110,'#c0301a')}`,
 myh2:()=>`${MYB('ruins')}${MYM('chimera3',250,80,300,true)}${MYM('minotaur3',20,30,270)}`,
 myh3:()=>`${MYB('ruins')}${MYM('gold_minotaur3',150,10,360)}${THEO(40,120)}${MYT('Hooray!',380,90,'#fff')}`
});
MYLEVELS.push(
 MYL({title:'The Chimera\'s Lair',count:70,addWin:'Super sums! Tap Next. What is in the cave?',pages:[
  {t:'Smoke comes out of the dark mountain. Theo looks scared.',a:'myf1'},
  {t:'Hiss! Grrr! A Chimera cub pops out. It has a lion head, a goat head and a snake tail!',a:'myf2'},
  {game:'count'},{game:'add'},
  {t:'Puff! The cub blows hot sparks. Baby Minotaur jumps back.',a:'myf3'},
  {game:'name'},
  {t:'The cub is lost and hungry. Ronan gives it a snack. Purr!',a:'myf4'},
  {game:'read'},
  {fact:true,t:'Did you know? In the old Greek stories, the Chimera was a fire-breathing monster with three heads: a lion, a goat and a snake!',a:'myf2'}],
  countTip:'Count down the coins in the lair!',end:'You found a Chimera cub, Ronan!',endArt:'myf4',reward:'dino-chimera',rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino('chimera1',{size:1.6})}</svg>`,rewardText:'A Chimera cub<br>joins your Den!'}),
 MYL({title:'The Fire Beast',count:80,addWin:'Hot sums! Tap Next. What made that roar?',pages:[
  {t:'The ground shakes. ROAR! Something big is in the cave.',a:'myg1'},
  {t:'It is the Mighty Chimera! Fire blasts from its mouth!',a:'myg2'},
  {game:'count'},{game:'add'},
  {t:'The goat head bleats. The snake tail hisses. Run!',a:'myg3'},
  {game:'name'},
  {t:'The Mighty Minotaur stomps in. He snorts. "I will battle the Chimera!"',a:'myg4'},
  {game:'read'},
  {fact:true,t:'Did you know? A lion\'s roar is so loud, you can hear it eight kilometres away!',a:'myg2'}],
  countTip:'Count down the coins as the ground shakes!',end:'You were brave, Ronan! The Minotaur will fight!',endArt:'myg4',reward:'my-fire',rewardArt:()=>`<svg viewBox="0 0 200 200"><image href="${PROPIMG.prop_medal_gold.u}" x="30" y="10" width="140" height="${Math.min(180,140*PROPIMG.prop_medal_gold.r)}"/></svg>`,rewardText:'You won a<br>Brave Hero medal!'}),
 MYL({title:'Minotaur vs Chimera',count:90,addMin:10,bg:'myth_ruins',team:['minotaur3','minotaur2','griffin3'],foes:['chimera1','chimera2','chimera3'],pick:1,teamName:'Team Minotaur',foeName:'The Chimeras',coin:12,addWin:'Great sums! Tap Next. Battle time!',pages:[
  {t:'The big battle! The Mighty Minotaur against the Chimera!',a:'myh1'},
  {game:'count'},{game:'battle'},
  {t:'The Chimera is too tired to fight. It bows its three heads.',a:'myh2'},
  {t:'You win! The Mighty Minotaur turns to gold!',a:'myh3'},
  {fact:true,t:'Did you know? Real bulls can run as fast as a horse!',a:'myh1'}],
  countTip:'Count down the coins before the battle!',end:'You beat the Chimera, Ronan!',endArt:'myh3',reward:'dino-gold_minotaur3',rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino('gold_minotaur3',{size:1.6})}</svg>`,rewardText:'The golden Mighty Minotaur<br>joins your Den!'})
);
MYLV.push({n:'The Chimera\'s Lair',x:862,y:290},{n:'The Fire Beast',x:624,y:84},{n:'Minotaur vs Chimera',x:556,y:463});
const MYMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#bfe8f8" stroke="#a8743a" stroke-width="10"/><image href="${PROPIMG.myth_mapimg?PROPIMG.myth_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/><path d="M470 250 Q680 120 870 120 Q560 40 280 110 Q120 300 180 470 Q480 600 790 470" stroke="#fff" stroke-width="12" fill="none" stroke-dasharray="4 22" stroke-linecap="round" opacity=".9"/><path d="M790 470 Q880 400 862 290 Q800 120 624 84 Q500 300 556 463" stroke="#ffd27a" stroke-width="12" fill="none" stroke-dasharray="4 22" stroke-linecap="round" opacity=".95"/>`;

