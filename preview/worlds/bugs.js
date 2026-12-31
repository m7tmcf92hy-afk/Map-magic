// ---------- Ronan: Bug Hollow (giant creepy-crawlies) ----------
const ITEM_BGCOIN={n:'ladybird coins',pet:'Dot',vb:'0 0 40 40',svg:'<circle cx="20" cy="20" r="16" fill="#f0c030" stroke="#a87a10" stroke-width="2.4"/><ellipse cx="20" cy="22" rx="9" ry="8" fill="#d8302a"/><circle cx="20" cy="13" r="4" fill="#222"/><path d="M20 14 V30" stroke="#222" stroke-width="1.5"/><circle cx="16" cy="20" r="1.8" fill="#222"/><circle cx="24" cy="20" r="1.8" fill="#222"/><circle cx="17" cy="26" r="1.6" fill="#222"/><circle cx="23" cy="26" r="1.6" fill="#222"/>',
 add:(a,b)=>`Dot has ${a} ladybird ${a===1?'coin':'coins'}. Pippa gives her ${b} more. How many coins now?`,sub:(a,b)=>`Dot has ${a} ladybird coins. ${b} fall down a crack. How many are left?`,subTip:'The faded coins fell down a crack. Count the ones that are left!'};
const BGNAMES=['moth1','moth3','beetle1','beetle3','spider1','spider3','mantis1','mantis3','cockroach1','cockroach3'];
const BGB=n=>bgImg('bug_'+n);
const PIP=(x,w=130,b=398)=>`<use href="#pippaS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const BGT=(t,x,y,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#2a3a0a" stroke-width="7" paint-order="stroke">${t}</text>`;
const BGP=(n,x,y,w)=>PROP(n,x,y,w);
const BGM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
Object.assign(art,{
 bga1:()=>`${BGB('grass')}${PIP(60,140)}${BGP('bug_potion',300,220,110)}${BGT('Fizz!',300,100,'#8ad830')}`,
 bga2:()=>`${BGB('grass')}${PIP(90,90)}${BGT('I am TINY!',220,100)}`,
 bga3:()=>`${BGB('grass')}${BGM('moth1',170,200,250)}${BGP('bug_leaf',420,250,130)}${BGT('Munch!',60,100)}`,
 bga4:()=>`${BGB('grass')}${BGM('moth3',40,0,500)}${BGT('FLAP!',420,330,'#ffd040')}`,
 bga5:()=>`${BGB('grass')}${BGM('moth1',300,240,200)}${PIP(60,130)}`,
 bgb1:()=>`${BGB('rock')}${PIP(40,130)}${BGP('bug_magnifier',280,200,140)}${BGT('Dark!',300,100)}`,
 bgb2:()=>`${BGB('rock')}${BGM('beetle1',200,220,220)}${BGT('Hello!',70,100)}`,
 bgb3:()=>`${BGB('rock')}${BGM('beetle2',20,130,300)}${BGM('beetle2',300,140,290,true)}${BGT('CLASH!',220,90,'#ffd040')}`,
 bgb4:()=>`${BGB('rock')}${BGM('beetle3',60,40,470)}`,
 bgb5:()=>`${BGB('rock')}${BGM('beetle1',300,240,200)}${PIP(60,130)}${BGT('Click!',300,100)}`,
 bgc1:()=>`${BGB('shed')}${PIP(40,130)}${BGT('Cobwebs!',260,90)}`,
 bgc2:()=>`${BGB('shed')}${BGM('spider1',200,200,220)}${BGT('Hi!',90,100)}`,
 bgc3:()=>`${BGB('shed')}${BGM('spider2',170,10,260)}${BGT('Dangle!',40,100)}`,
 bgc4:()=>`${BGB('shed')}${BGM('spider3',50,30,490)}${BGT('HISS!',390,90,'#ff7060')}`,
 bgc5:()=>`${BGB('shed')}${BGM('spider1',300,230,200)}${PIP(60,130)}`,
 bgd1:()=>`${BGB('flowers')}${PIP(40,130)}${BGT('Shh... sneaky!',220,90)}`,
 bgd2:()=>`${BGB('flowers')}${BGM('mantis1',170,110,320)}${BGT('Peek!',80,100)}`,
 bgd3:()=>`${BGB('flowers')}${BGM('mantis2',60,0,480)}`,
 bgd4:()=>`${BGB('flowers')}${BGM('mantis3',50,10,490)}${BGT('SNAP!',400,90,'#8ad830')}`,
 bgd5:()=>`${BGB('flowers')}${BGM('mantis1',250,130,300)}${PIP(60,130)}`,
 bge1:()=>`${BGB('nest')}${PIP(40,130)}${BGM('cockroach1',260,270,200)}${BGT('Scuttle!',240,90)}`,
 bge2:()=>`${BGB('nest')}${BGM('bugqueen',60,90,500)}`,
 bge3:()=>`${BGB('nest')}${BGM('bugqueen',200,120,400)}${BGP('bug_growpotion',60,220,90)}${BGT('The potion!',40,100,'#ffd040')}`,
 bge4:()=>`${BGB('nest')}${BGM('cockroach3',30,90,330)}${BGM('cockroach1',360,260,180)}`,
 bge5:()=>`${BGB('nest')}${BGP('bug_trophy',80,170,130)}${BGP('bug_growpotion',230,240,70)}${PIP(330,140)}`
});
const BGL=o=>Object.assign({addN:4,addMin:10,addMax:19,countStyle:'bgcoin',item:ITEM_BGCOIN,names:BGNAMES,noBig:true,winText:'You found all<br>the ladybird coins!',nameTip:'Which bug is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your bugs! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',countWin:'You found all the ladybird coins! Tap Next.',addTip:'Count all the ladybird coins together!'},o);
const BGDINO=sp=>()=>`<svg viewBox="20 30 300 190">${drawDino(sp,{size:1.6})}</svg>`;
const BGLEVELS=[
 BGL({title:'The Giant Grass',count:30,addWin:'Super sums! Tap Next. What is munching?',pages:[
  {t:'Professor Pippa gives Ronan a fizzy green potion. Fizz!',a:'bga1'},
  {t:'Ronan shrinks! Now he is as tiny as an ant. The grass is like a jungle!',a:'bga2'},
  {game:'count'},{game:'add'},
  {t:'A fuzzy caterpillar munches a giant leaf. Munch, munch!',a:'bga3'},
  {game:'name'},
  {t:'FLAP! Its mum is a giant moth. Her wings have big staring eyes on them!',a:'bga4'},
  {game:'read'},
  {t:'The little caterpillar wiggles after Ronan.',a:'bga5'},
  {fact:true,t:'Did you know? Some moths have eye patterns on their wings to scare birds away!',a:'bga4'}],
  countTip:'Count the ladybird coins in the grass!',end:'You found a Caterpillar, Ronan!',endArt:'bga5',reward:'dino-moth',rewardArt:BGDINO('moth1'),rewardText:'A baby Caterpillar<br>joins your Den!'}),
 BGL({title:'Beetle Rock',count:40,addWin:'Great sums! Tap Next. What is under the rock?',pages:[
  {t:'Under the big rock it is dark. Pippa gets out her magnifying glass.',a:'bgb1'},
  {t:'A little shiny beetle says hello!',a:'bgb2'},
  {game:'count'},{game:'add'},
  {t:'Two big beetles crash their horns together. CLASH!',a:'bgb3'},
  {game:'name'},
  {t:'The giant beetle is like a tank, with huge horns and spiky armour!',a:'bgb4'},
  {game:'read'},
  {t:'The little beetle clicks along after Ronan. Click, click!',a:'bgb5'},
  {fact:true,t:'Did you know? A rhinoceros beetle can lift 800 times its own weight. That is like you lifting ten elephants!',a:'bgb4'}],
  countTip:'Count the ladybird coins under the rock!',end:'You found a Beetle, Ronan!',endArt:'bgb5',reward:'dino-beetle',rewardArt:BGDINO('beetle1'),rewardText:'A baby Beetle<br>joins your Den!'}),
 BGL({title:'The Spider Shed',count:50,addWin:'Super sums! Tap Next. Who made the webs?',pages:[
  {t:'The old garden shed is full of giant cobwebs!',a:'bgc1'},
  {t:'A fluffy little spider waves all eight legs. Hi!',a:'bgc2'},
  {game:'count'},{game:'add'},
  {t:'A bigger spider dangles down on a thread.',a:'bgc3'},
  {game:'name'},
  {t:'HISS! The giant spider has eight glowing eyes and big fangs!',a:'bgc4'},
  {game:'read'},
  {t:'The fluffy spider rides on Ronan\'s shoulder.',a:'bgc5'},
  {fact:true,t:'Did you know? Spider silk is stronger than steel wire of the same size!',a:'bgc4'}],
  countTip:'Count the ladybird coins in the shed!',end:'You found a Spider, Ronan!',endArt:'bgc5',reward:'dino-spider',rewardArt:BGDINO('spider1'),rewardText:'A baby Spider<br>joins your Den!'}),
 BGL({title:'Mantis Jungle',count:60,addWin:'Sneaky sums! Tap Next. Who is hiding?',pages:[
  {t:'The flowers are as big as trees. Shh... something sneaky lives here.',a:'bgd1'},
  {t:'A little green mantis peeks out from a leaf.',a:'bgd2'},
  {game:'count'},{game:'add'},
  {t:'A bigger mantis rears up with spiky grabbing arms!',a:'bgd3'},
  {game:'name'},
  {t:'SNAP! The giant mantis slashes its huge spiky arms!',a:'bgd4'},
  {game:'read'},
  {t:'The little mantis waves its arms. It wants to be Ronan\'s friend.',a:'bgd5'},
  {fact:true,t:'Did you know? A praying mantis can turn its head right around to look behind it!',a:'bgd3'}],
  countTip:'Count the ladybird coins in the flowers!',end:'You found a Mantis, Ronan!',endArt:'bgd5',reward:'dino-mantis',rewardArt:BGDINO('mantis1'),rewardText:'A baby Mantis<br>joins your Den!'}),
 BGL({title:'The Bug Queen',count:70,addMin:10,bg:'bug_nest',team:['moth3','beetle3','spider3','mantis3'],foes:['cockroach2','cockroach3','bugqueen'],pick:1,teamName:'Team Ronan',foeName:'The Bug Queen',coin:12,addWin:'Great sums! Tap Next. Who lives in the compost?',pages:[
  {t:'Deep in the compost heap, a baby cockroach scuttles past.',a:'bge1'},
  {t:'It is the Bug Queen! A giant cockroach with a jewelled crown!',a:'bge2'},
  {game:'count'},
  {t:'She is guarding the golden growing potion!',a:'bge3'},
  {game:'battle'},
  {t:'The Bug Queen is beaten! Her cockroaches scuttle away.',a:'bge4'},
  {t:'Ronan drinks the growing potion and grows big again! He wins the Golden Beetle!',a:'bge5'},
  {fact:true,t:'Did you know? A cockroach can hold its breath for 40 minutes!',a:'bge2'}],
  countTip:'Count the ladybird coins in the nest!',end:'You beat the Bug Queen, Ronan!',endArt:'bge5',reward:'dino-cockroach',rewardArt:BGDINO('cockroach1'),rewardText:'A baby Cockroach<br>joins your Den!'})
];
const BGNODES=[{n:'The Giant Grass',x:170,y:440},{n:'Beetle Rock',x:210,y:190},{n:'The Spider Shed',x:490,y:110},{n:'Mantis Jungle',x:790,y:190},{n:'The Bug Queen',x:720,y:450}];
const BGMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#22361c" stroke="#7a5a2a" stroke-width="10"/><image href="${PROPIMG.bug_mapimg?PROPIMG.bug_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/>`;

