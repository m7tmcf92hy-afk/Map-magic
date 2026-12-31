// ---------- Ronan: The Stinky Swamp (poo, burps and stinky monsters) ----------
const ITEM_STCOIN={n:'poo coins',pet:'Rolly',vb:'0 0 40 40',svg:'<circle cx="20" cy="20" r="16" fill="#f0c030" stroke="#a87a10" stroke-width="2.4"/><path d="M13 26 Q12 21 16 20 Q14 16 19 15 Q19 11 23 12 Q27 15 24 17 Q29 18 27 22 Q30 24 27 26 Z" fill="#8a5a1a"/>',
 add:(a,b)=>`Rolly has ${a} poo ${a===1?'coin':'coins'}. Wally gives him ${b} more. How many coins now?`,sub:(a,b)=>`Rolly has ${a} poo coins. ${b} roll into the bog. How many are left?`,subTip:'The faded coins rolled into the bog. Count the ones that are left!'};
const STNAMES=['dungbeetle1','dungbeetle3','burptoad1','burptoad3','buzzfly1','buzzfly3','pongcloud1','pongcloud3','bogtroll1','bogtroll3'];
const STB=n=>bgImg('stinky_'+n);
const WAL=(x,w=130,b=398)=>`<use href="#wallyS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const STT=(t,x,y,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#3a2a0a" stroke-width="7" paint-order="stroke">${t}</text>`;
const STP=(n,x,y,w)=>PROP(n,x,y,w);
const STM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
Object.assign(art,{
 tka1:()=>`${STB('burrows')}${WAL(60,140)}${STP('nose_peg',470,150,60)}${STT('Pee-yew!',260,100,'#8ad830')}`,
 tka2:()=>`${STB('burrows')}${STP('cube_poo',230,170,110)}${WAL(380,120)}${STT('Cube poo!',40,100)}`,
 tka3:()=>`${STB('burrows')}${STM('dungbeetle1',170,220,240)}${STT('Roll, roll!',60,100)}`,
 tka4:()=>`${STB('burrows')}${STM('dungbeetle3',60,40,470)}${STT('RUMBLE!',380,90,'#8ad830')}`,
 tka5:()=>`${STB('burrows')}${STM('dungbeetle1',300,240,200)}${WAL(60,130)}`,
 tkb1:()=>`${STB('bog')}${WAL(40,130)}${STP('stink_bubble',300,130,120)}${STT('Blurp!',280,100)}`,
 tkb2:()=>`${STB('bog')}${STM('burptoad1',200,220,210)}${STT('Burp!',80,100)}`,
 tkb3:()=>`${STB('bog')}${STM('burptoad2',100,110,380)}`,
 tkb4:()=>`${STB('bog')}${STM('burptoad3',50,20,490)}${STT('BUUURP!',40,90,'#8ad830')}`,
 tkb5:()=>`${STB('bog')}${STM('burptoad1',300,230,200)}${WAL(60,130)}${STT('Hop!',300,100)}`,
 tkc1:()=>`${STB('dump')}${WAL(40,130)}${STP('smelly_sock',300,250,140)}${STT('So smelly!',230,90)}`,
 tkc2:()=>`${STB('dump')}${STM('buzzfly1',200,160,220)}${STT('Bzzz!',80,100)}`,
 tkc3:()=>`${STB('dump')}${STM('buzzfly2',100,90,380)}`,
 tkc4:()=>`${STB('dump')}${STM('buzzfly3',60,30,470)}${STT('SLURP!',380,90,'#ff7060')}`,
 tkc5:()=>`${STB('dump')}${STM('buzzfly1',300,170,200)}${WAL(60,130)}${STT('Bzz!',320,100)}`,
 tkd1:()=>`${STB('cave')}${WAL(40,130)}${STT('What a pong!',220,90,'#8ad830')}`,
 tkd2:()=>`${STB('cave')}${STM('pongcloud1',200,190,230)}${STT('Pffft!',70,100)}`,
 tkd3:()=>`${STB('cave')}${STM('pongcloud2',100,100,390)}`,
 tkd4:()=>`${STB('cave')}${STM('pongcloud3',60,20,480)}${STT('PFFFFFT!',360,90,'#8ad830')}`,
 tkd5:()=>`${STB('cave')}${STM('pongcloud1',300,210,210)}${WAL(60,130)}${STP('nose_peg',220,250,60)}`,
 tke1:()=>`${STB('throne')}${WAL(40,130)}${STM('bogtroll1',270,240,170)}${STT('A throne!',240,90)}`,
 tke2:()=>`${STB('throne')}${STM('kingstink',100,10,470)}`,
 tke3:()=>`${STB('throne')}${STM('kingstink',220,40,370)}${STT('Oh no!',40,100)}`,
 tke4:()=>`${STB('throne')}${STM('bogtroll3',40,60,320)}${STM('bogtroll1',360,240,170)}`,
 tke5:()=>`${STB('throne')}${STP('golden_plunger',90,170,100)}${STM('bogtroll1',380,240,170)}${WAL(220,130)}`
});
const STL=o=>Object.assign({addN:4,addMin:10,addMax:19,countStyle:'stcoin',item:ITEM_STCOIN,names:STNAMES,noBig:true,winText:'You found all<br>the poo coins!',nameTip:'Which stinky monster is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your stinky monsters! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',countWin:'You found all the poo coins! Tap Next.',addTip:'Count all the poo coins together!'},o);
const STDINO=sp=>()=>`<svg viewBox="20 30 300 190">${drawDino(sp,{size:1.6})}</svg>`;
const STLEVELS=[
 STL({title:'Wombat Burrows',count:30,addWin:'Super sums! Tap Next. What is that smell?',pages:[
  {t:'Ronan meets Wally the Wombat Ranger. Something stinks! Pee-yew!',a:'tka1'},
  {t:'Wally shows Ronan his poo. It is shaped like little cubes!',a:'tka2'},
  {game:'count'},{game:'add'},
  {t:'A baby dung beetle rolls a poo ball past. Roll, roll, roll!',a:'tka3'},
  {game:'name'},
  {t:'RUMBLE! Its dad is a giant dung beetle with a huge poo ball!',a:'tka4'},
  {game:'read'},
  {t:'The baby beetle rolls along behind Ronan. It wants to come too!',a:'tka5'},
  {fact:true,t:'Did you know? Wombats really do cube-shaped poo! They stack it on rocks to say this is my home.',a:'tka2'}],
  countTip:'Count the poo coins by the burrows!',end:'You found a Dung Beetle, Ronan!',endArt:'tka5',reward:'dino-dungbeetle',rewardArt:STDINO('dungbeetle1'),rewardText:'A baby Dung Beetle<br>joins your Den!'}),
 STL({title:'The Burping Bog',count:40,addWin:'Great sums! Tap Next. Who burped?',pages:[
  {t:'Blurp, blurp! The muddy bog is full of stinky bubbles.',a:'tkb1'},
  {t:'A little toad does a tiny burp. Burp! Excuse me!',a:'tkb2'},
  {game:'count'},{game:'add'},
  {t:'A bigger toad puffs up its throat and does a stinky green burp!',a:'tkb3'},
  {game:'name'},
  {t:'BUUURP! The giant Burp Toad does the biggest burp ever. Pee-yew!',a:'tkb4'},
  {game:'read'},
  {t:'The little toad hops after Ronan. Hop, hop, burp!',a:'tkb5'},
  {fact:true,t:'Did you know? Some frogs wee on you when you pick them up, so you will put them down!',a:'tkb2'}],
  countTip:'Count the poo coins in the bog!',end:'You found a Burp Toad, Ronan!',endArt:'tkb5',reward:'dino-burptoad',rewardArt:STDINO('burptoad1'),rewardText:'A baby Burp Toad<br>joins your Den!'}),
 STL({title:'The Buzzing Dump',count:50,addWin:'Super sums! Tap Next. What is buzzing?',pages:[
  {t:'At the rubbish dump there is an old smelly sock. So smelly!',a:'tkc1'},
  {t:'A little fly zooms past. Bzzz! It has big shiny eyes.',a:'tkc2'},
  {game:'count'},{game:'add'},
  {t:'A bigger fly rubs its hairy hands. It loves smelly things!',a:'tkc3'},
  {game:'name'},
  {t:'SLURP! The giant Buzz Fly has a long tongue and huge red eyes!',a:'tkc4'},
  {game:'read'},
  {t:'The little fly buzzes round Ronan\'s head. Bzz, bzz!',a:'tkc5'},
  {fact:true,t:'Did you know? Flies taste with their feet! When they land on food, their feet tell them if it is yummy.',a:'tkc2'}],
  countTip:'Count the poo coins at the dump!',end:'You found a Buzz Fly, Ronan!',endArt:'tkc5',reward:'dino-buzzfly',rewardArt:STDINO('buzzfly1'),rewardText:'A baby Buzz Fly<br>joins your Den!'}),
 STL({title:'The Stink Cave',count:60,addWin:'Pongy sums! Tap Next. What is that noise?',pages:[
  {t:'The cave is full of green gas. What a pong!',a:'tkd1'},
  {t:'Pffft! A little stink cloud giggles and holds its nose.',a:'tkd2'},
  {game:'count'},{game:'add'},
  {t:'A bigger stink cloud swirls around with flies in it.',a:'tkd3'},
  {game:'name'},
  {t:'PFFFFFT! The giant Pong Cloud is the stinkiest thing in the world!',a:'tkd4'},
  {game:'read'},
  {t:'Wally puts a peg on his nose. The little Pong Cloud floats after Ronan.',a:'tkd5'},
  {fact:true,t:'Did you know? A skunk can spray its stink further than a bus is long!',a:'tkd2'}],
  countTip:'Count the poo coins in the Stink Cave!',end:'You found a Pong Cloud, Ronan!',endArt:'tkd5',reward:'dino-pongcloud',rewardArt:STDINO('pongcloud1'),rewardText:'A baby Pong Cloud<br>joins your Den!'}),
 STL({title:'King Stinkbottom',count:70,addMin:10,bg:'stinky_throne',team:['dungbeetle3','burptoad3','buzzfly3','pongcloud3'],foes:['bogtroll2','bogtroll3','kingstink'],pick:1,teamName:'Team Ronan',foeName:'King Stinkbottom',coin:12,addWin:'Great sums! Tap Next. Whose throne is that?',pages:[
  {t:'In the middle of the stinky lake is a throne made of junk.',a:'tke1'},
  {t:'It is King Stinkbottom! He has a cape of old socks and a poo sceptre!',a:'tke2'},
  {game:'count'},
  {t:'Oh no! He wants to make the whole world smell like old socks!',a:'tke3'},
  {game:'battle'},
  {t:'King Stinkbottom is beaten! The bog trolls say sorry.',a:'tke4'},
  {t:'Ronan saves the bush and wins the Golden Plunger!',a:'tke5'},
  {fact:true,t:'Did you know? A sloth only does a poo about once a week!',a:'tke2'}],
  countTip:'Count the poo coins by the throne!',end:'You beat King Stinkbottom, Ronan!',endArt:'tke5',reward:'dino-bogtroll',rewardArt:STDINO('bogtroll1'),rewardText:'A baby Bog Troll<br>joins your Den!'})
];
const STNODES=[{n:'Wombat Burrows',x:230,y:110},{n:'The Burping Bog',x:170,y:420},{n:'The Buzzing Dump',x:790,y:440},{n:'The Stink Cave',x:820,y:140},{n:'King Stinkbottom',x:490,y:270}];
const STMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#28381c" stroke="#8a6a2a" stroke-width="10"/><image href="${PROPIMG.stinky_mapimg?PROPIMG.stinky_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/>`;

