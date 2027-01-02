// ---------- Ronan: Orangutan Jungle (Dr Sari, Peep the tarsier, baby Jambu and Raja) ----------
// Species keys here are new on purpose: Animal World already uses monkey1-monkey4.
// The final battle is a friendly long-call contest (call:1 in the level), never a fight.
const ITEM_OGCOIN={n:'rainforest coins',pet:'Peep',vb:'0 0 40 40',svg:'<circle cx="20" cy="20" r="16" fill="#f0c030" stroke="#a87a10" stroke-width="2.4"/><circle cx="20" cy="21" r="9.5" fill="#d8801a"/><ellipse cx="20" cy="23" rx="6" ry="4.6" fill="#f0b070"/><circle cx="17" cy="19" r="1.5" fill="#4a2a08"/><circle cx="23" cy="19" r="1.5" fill="#4a2a08"/><path d="M17.5 25 Q20 27 22.5 25" fill="none" stroke="#4a2a08" stroke-width="1"/>',
 add:(a,b)=>`Peep has ${a} rainforest ${a===1?'coin':'coins'}. Dr Sari gives Peep ${b} more. How many coins now?`,sub:(a,b)=>`Peep has ${a} rainforest coins. ${b} fall in the river. How many are left?`,subTip:'The faded coins fell in the river. Count the ones that are left!'};
const OGNAMES=['orangutan1','orangutan3','gibbon1','gibbon3','proboscis1','proboscis3','slowloris1','slowloris3'];
const OGB=n=>bgImg('rainforest_'+n);
const SARIG=(x,w=150,b=398)=>`<use href="#sariS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const PEEPG=(x,h=110,b=400)=>`<use href="#ogpeepS" x="${x}" y="${(b-h*170/134.4).toFixed(0)}" width="${(h*200/134.4).toFixed(0)}" height="${(h*170/134.4).toFixed(0)}"/>`;
const OGT=(t,x,y,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#1e3a1a" stroke-width="7" paint-order="stroke">${t}</text>`;
const OGP=(n,x,y,w)=>PROP(n,x,y,w);
const OGM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
Object.assign(art,{
 oga1:()=>`${OGB('rescue')}${SARIG(40)}${PEEPG(210,90)}${OGP('og_jambu',380,252,115)}${OGT('Hello!',330,100,'#ffe08a')}`,
 oga2:()=>`${OGB('rescue')}${OGP('og_jambu',150,150,240)}${OGP('og_milk',400,200,90)}${OGT('Glug, glug!',250,90,'#ffe08a')}`,
 oga3:()=>`${OGB('rescue')}${OGM('orangutan1',170,170,290)}${OGT('Hello!',60,100,'#ffe08a')}`,
 oga4:()=>`${OGB('rescue')}${OGM('orangutan2',170,130,280)}${OGT('Up I go!',340,100)}`,
 oga5:()=>`${OGB('rescue')}${OGM('orangutan3',60,90,480)}${OGT('WOW!',420,90,'#ffe08a')}`,
 oga6:()=>`${OGB('rescue')}${SARIG(40)}${OGM('orangutan1',260,210,220)}${OGP('og_jambu',450,265,105)}`,
 ogb1:()=>`${OGB('school')}${SARIG(40)}${OGP('og_jambu',260,252,115)}${PEEPG(420,90)}${OGT('Forest school!',250,90)}`,
 ogb2:()=>`${OGB('school')}${OGM('gibbon1',170,150,290)}${OGT('Hello!',60,100,'#ffe08a')}`,
 ogb3:()=>`${OGB('school')}${OGM('gibbon2',150,110,320)}${OGT('Whoosh!',380,100)}`,
 ogb4:()=>`${OGB('school')}${OGM('gibbon3',60,60,470)}${OGT('Ooo-WAAA!',330,90,'#ffe08a')}`,
 ogb5:()=>`${OGB('school')}${SARIG(40)}${OGM('gibbon1',250,200,220)}${OGP('og_jambu',450,265,105)}`,
 ogc1:()=>`${OGB('river')}${SARIG(40)}${OGP('og_fruit',230,250,170)}${OGP('og_jambu',420,252,115)}${OGT('Munch!',260,100,'#ffe08a')}`,
 ogc2:()=>`${OGB('river')}${OGM('proboscis1',170,150,290)}${OGT('Peekaboo!',40,100,'#ffe08a')}`,
 ogc3:()=>`${OGB('river')}${OGM('proboscis2',100,150,400)}${OGT('Splash!',380,100)}`,
 ogc4:()=>`${OGB('river')}${OGM('proboscis3',60,70,470)}${OGT('HONK!',420,90,'#ffe08a')}`,
 ogc5:()=>`${OGB('river')}${SARIG(40)}${OGM('proboscis1',260,200,220)}${PEEPG(440,90)}`,
 ogd1:()=>`${OGB('night')}${SARIG(40)}${PEEPG(260,130)}${OGT('Peep wakes up!',200,90,'#d8f0ff')}`,
 ogd2:()=>`${OGB('night')}${OGM('slowloris1',180,160,260)}${OGT('Blink!',60,100,'#d8f0ff')}`,
 ogd3:()=>`${OGB('night')}${OGM('slowloris2',120,160,360)}${OGT('Slowly...',340,100,'#d8f0ff')}`,
 ogd4:()=>`${OGB('night')}${OGM('slowloris3',190,150,230)}${PEEPG(430,90)}`,
 ogd5:()=>`${OGB('night')}${OGP('og_nest',160,250,280)}${OGP('og_jambu',250,180,110)}${OGT('Night night!',210,90,'#d8f0ff')}`,
 oge1:()=>`${OGB('wild')}${SARIG(40)}${OGP('og_jambu',260,252,115)}${PEEPG(420,90)}${OGT('The wild forest!',180,90)}`,
 oge2:()=>`${OGB('wild')}${OGM('raja',50,70,480,true)}`,
 oge3:()=>`${OGB('wild')}${OGM('raja',230,110,360,true)}${OGM('sumatran3',10,170,250)}${OGT('Aaa-OOOO!',40,100,'#ffe08a')}`,
 oge4:()=>`${OGB('wild')}${OGM('sumatran3',30,110,330)}${OGM('sumatran1',360,220,200)}${OGT('Hello!',380,100,'#ffe08a')}`,
 oge5:()=>`${OGB('wild')}${OGP('og_trophy',40,170,170)}${SARIG(240)}${OGP('og_jambu',430,252,115)}`
});
const OGLV=o=>Object.assign({addN:4,addMin:10,addMax:19,countStyle:'ogcoin',item:ITEM_OGCOIN,names:OGNAMES,noBig:true,winText:'You found all<br>the rainforest coins!',nameTip:'Which animal is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your rainforest animals! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',countWin:'You found all the rainforest coins! Tap Next.',addTip:'Count all the rainforest coins together!'},o);
const OGDINO=sp=>()=>`<svg viewBox="20 30 300 190">${drawDino(sp,{size:1.6})}</svg>`;
const OGLEVELS=[
 OGLV({title:'The Rescue Centre',count:30,addWin:'Super sums! Tap Next. Who is on the rope?',pages:[
  {t:'Ronan meets Dr Sari at the orangutan rescue centre. Peep the tarsier comes too. Look at his giant eyes!',a:'oga1'},
  {t:'This is baby Jambu. He lost his mum, so Dr Sari gives him milk from a bottle. Glug, glug!',a:'oga2'},
  {game:'count'},{game:'add'},
  {t:'A baby orangutan holds on tight. It has long orange hair!',a:'oga3'},
  {game:'name'},
  {t:'A bigger orangutan climbs up a rope. Up, up, up!',a:'oga4'},
  {game:'read'},
  {t:'WOW! A grown-up orangutan sits in the tree. Look at his big cheek pads!',a:'oga5'},
  {t:'The baby orangutan waves at Ronan. Jambu waves too!',a:'oga6'},
  {fact:true,t:'Did you know? "Orangutan" means "person of the forest"!',a:'oga5'}],
  countTip:'Count the rainforest coins at the rescue centre!',end:'You found an orangutan, Ronan!',endArt:'oga6',reward:'dino-orangutan',rewardArt:OGDINO('orangutan1'),rewardText:'A baby orangutan<br>joins your Den!'}),
 OGLV({title:'Forest School',count:40,addWin:'Great sums! Tap Next. Who is swinging?',pages:[
  {t:'Today Jambu goes to forest school. Little orangutans learn to climb here!',a:'ogb1'},
  {t:'A fluffy baby gibbon sits on a branch. Hello!',a:'ogb2'},
  {game:'count'},{game:'add'},
  {t:'A bigger gibbon swings past. Whoosh! Jambu wants to swing too.',a:'ogb3'},
  {game:'name'},
  {t:'Ooo-ooo-WAAA! The grown-up gibbon sings a loud song!',a:'ogb4'},
  {game:'read'},
  {t:'The baby gibbon follows Ronan. Jambu climbs up high!',a:'ogb5'},
  {fact:true,t:'Did you know? Gibbons sing a duet together every morning, and they can swing through the trees faster than you can ride a bike!',a:'ogb4'}],
  countTip:'Count the rainforest coins at forest school!',end:'You found a gibbon, Ronan!',endArt:'ogb5',reward:'dino-gibbon',rewardArt:OGDINO('gibbon1'),rewardText:'A baby gibbon<br>joins your Den!'}),
 OGLV({title:'The River',count:50,addWin:'Super sums! Tap Next. Who is by the river?',pages:[
  {t:'Down by the river, Dr Sari finds yummy rainforest fruit for Jambu. Munch, munch!',a:'ogc1'},
  {t:'A baby monkey with a tiny nose peeks out of the trees. It is a proboscis monkey!',a:'ogc2'},
  {game:'count'},{game:'add'},
  {t:'A bigger proboscis monkey jumps into the river. Splash!',a:'ogc3'},
  {game:'name'},
  {t:'HONK! The grown-up proboscis monkey has a giant nose!',a:'ogc4'},
  {game:'read'},
  {t:'The baby proboscis monkey follows Ronan along the river.',a:'ogc5'},
  {fact:true,t:'Did you know? Proboscis monkeys are great swimmers and have webbed feet!',a:'ogc3'}],
  countTip:'Count the rainforest coins by the river!',end:'You found a proboscis monkey, Ronan!',endArt:'ogc5',reward:'dino-proboscis',rewardArt:OGDINO('proboscis1'),rewardText:'A baby proboscis monkey<br>joins your Den!'}),
 OGLV({title:'The Night Forest',count:60,addWin:'Great sums! Tap Next. Whose eyes are shining?',pages:[
  {t:'It is night time in the forest. Peep wakes up. Tarsiers love the dark!',a:'ogd1'},
  {t:'Two giant eyes shine in the dark. It is a baby slow loris!',a:'ogd2'},
  {game:'count'},{game:'add'},
  {t:'A bigger slow loris creeps along a branch. Slowly, slowly.',a:'ogd3'},
  {game:'name'},
  {t:'The grown-up slow loris stands up tall. Peep says hello!',a:'ogd4'},
  {game:'read'},
  {t:'Jambu makes a cosy nest of leaves and curls up to sleep. Night night, Jambu!',a:'ogd5'},
  {fact:true,t:'Did you know? The slow loris is the only primate that is venomous, so other animals leave it alone!',a:'ogd4'}],
  countTip:'Count the rainforest coins in the dark!',end:'You found a slow loris, Ronan!',endArt:'ogd5',reward:'dino-slowloris',rewardArt:OGDINO('slowloris1'),rewardText:'A baby slow loris<br>joins your Den!'}),
 OGLV({title:'Back to the Wild',count:70,addMin:10,bg:'rainforest_wild',team:['orangutan3','gibbon3','proboscis3','slowloris3'],foes:['sumatran2','sumatran3','raja'],pick:1,call:1,teamName:'Team Ronan',foeName:"Raja's band",coin:12,addWin:'Great sums! Tap Next. Who is in the wild forest?',pages:[
  {t:'Jambu is big and strong now. It is time for him to go back to the wild forest!',a:'oge1'},
  {t:'It is Raja, the biggest orangutan in the wild forest! He has huge cheek pads.',a:'oge2'},
  {game:'count'},
  {t:'Raja gives a huge long call! Aaa-OOOO! Can Ronan\'s team call back? It is a long-call contest!',a:'oge3'},
  {game:'battle'},
  {t:'Raja smiles. What a loud team! A baby Sumatran orangutan peeks out to say hello.',a:'oge4'},
  {t:'Jambu climbs up into the trees with the wild orangutans. Ronan wins the Golden Tree!',a:'oge5'},
  {fact:true,t:'Did you know? A baby orangutan stays with its mum for about seven years, longer than almost any other animal. Orangutans need big forests, so planting trees helps them!',a:'oge4'}],
  countTip:'Count the rainforest coins in the wild forest!',end:'You won the long-call contest, Ronan!',endArt:'oge5',reward:'dino-sumatran',rewardArt:OGDINO('sumatran1'),rewardText:'A baby Sumatran orangutan<br>joins your Den!'})
];
const OGNODES=[{n:'The Rescue Centre',x:252,y:411},{n:'Forest School',x:235,y:247},{n:'The River',x:575,y:462},{n:'The Night Forest',x:801,y:258},{n:'Back to the Wild',x:529,y:139}];
const OGMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#1e4a3a" stroke="#c89a4a" stroke-width="10"/><image href="${PROPIMG.og_mapimg?PROPIMG.og_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid meet"/>`;
