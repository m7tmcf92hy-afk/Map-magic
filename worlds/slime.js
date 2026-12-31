// ---------- Ronan: Slime City (slime monsters, cute to gross) ----------
const ITEM_SLCOIN={n:'slime blobs',pet:'Splodge',vb:'0 0 40 40',svg:'<path d="M20 4 C30 4 36 12 35 21 C34 31 27 36 20 36 C11 36 5 30 5 21 C5 12 10 4 20 4Z" fill="#6ad830" stroke="#2a7a10" stroke-width="2.4"/><circle cx="20" cy="21" r="7" fill="#f0c030" stroke="#a87a10" stroke-width="1.8"/><circle cx="14" cy="13" r="3" fill="#d8ffb0"/>',
 add:(a,b)=>`Splodge has ${a} slime ${a===1?'blob':'blobs'}. Mo gives him ${b} more. How many blobs now?`,sub:(a,b)=>`Splodge has ${a} slime blobs. ${b} drip down the drain. How many are left?`,subTip:'The faded blobs dripped away. Count the ones that are left!'};
const SLNAMES=['blobbo1','blobbo3','bubbler1','bubbler3','oozeworm1','oozeworm3','sludge1','sludge3','mudmonster1','mudmonster3'];
const SLB=n=>bgImg('slime_'+n);
const MOG=(x,w=130,b=398)=>`<use href="#moS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const SLT=(t,x,y,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#1a3a10" stroke-width="7" paint-order="stroke">${t}</text>`;
const SLP=(n,x,y,w)=>PROP(n,x,y,w);
const SLM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
Object.assign(art,{
 sxa1:()=>`${SLB('pond')}${MOG(60,140)}${SLM('splodge',260,260,130)}${SLT('Slime!',300,100,'#6ad830')}`,
 sxa2:()=>`${SLB('pond')}${SLP('slime_drain',200,250,200)}${SLT('Bloop, bloop!',40,100)}`,
 sxa3:()=>`${SLB('pond')}${SLM('blobbo1',90,220,170)}${SLM('blobbo1',300,240,150)}${SLT('Boing!',220,100)}`,
 sxa4:()=>`${SLB('pond')}${SLM('blobbo3',80,40,450)}${SLT('BLURGH!',380,100,'#6ad830')}`,
 sxa5:()=>`${SLB('pond')}${SLM('blobbo1',300,230,170)}${MOG(60,130)}${SLP('slime_jar',200,270,90)}`,
 sxb1:()=>`${SLB('cave')}${MOG(40,130)}${SLP('slime_bubble',300,120,120)}${SLT('Bubbles!',260,90)}`,
 sxb2:()=>`${SLB('cave')}${SLM('bubbler1',200,210,200)}${SLP('slime_bubble',420,120,90)}`,
 sxb3:()=>`${SLB('cave')}${SLM('bubbler2',120,120,330)}${SLT('Pfffft!',380,100)}`,
 sxb4:()=>`${SLB('cave')}${SLM('bubbler3',60,20,470)}`,
 sxb5:()=>`${SLB('cave')}${SLM('bubbler1',300,220,190)}${MOG(60,130)}${SLT('Pop!',300,100)}`,
 sxc1:()=>`${SLB('sewer')}${MOG(40,130)}${SLP('slime_boot',300,280,130)}${SLT('Pee-yew!',240,90)}`,
 sxc2:()=>`${SLB('sewer')}${SLM('oozeworm1',180,220,240)}${SLT('Wiggle!',60,100)}`,
 sxc3:()=>`${SLB('sewer')}${SLM('oozeworm2',90,140,380)}`,
 sxc4:()=>`${SLB('sewer')}${SLM('oozeworm3',90,10,440)}${SLT('CHOMP!',40,100,'#ff70b0')}`,
 sxc5:()=>`${SLB('sewer')}${SLM('oozeworm1',290,230,220)}${MOG(60,130)}${SLT('Slurp!',300,100)}`,
 sxd1:()=>`${SLB('factory')}${MOG(40,130)}${SLT('It glows!',240,90,'#f0e030')}`,
 sxd2:()=>`${SLB('factory')}${SLM('sludge1',220,240,200)}${SLT('Blip!',80,100)}`,
 sxd3:()=>`${SLB('factory')}${SLM('sludge2',100,110,380)}`,
 sxd4:()=>`${SLB('factory')}${SLM('sludge3',60,10,470)}${SLT('HISSSS!',380,90,'#f0e030')}`,
 sxd5:()=>`${SLB('factory')}${SLM('sludge1',300,240,200)}${MOG(60,130)}${SLP('slime_jar',210,270,90)}`,
 sxe1:()=>`${SLB('lair')}${MOG(40,130)}${SLM('mudmonster1',270,250,160)}${SLT('So deep!',240,90)}`,
 sxe2:()=>`${SLB('lair')}${SLM('slimeking',110,0,460)}`,
 sxe3:()=>`${SLB('lair')}${SLM('slimeking',230,40,360)}${SLT('Oh no!',40,100)}`,
 sxe4:()=>`${SLB('lair')}${SLM('mudmonster3',40,60,320)}${SLM('mudmonster1',350,240,170)}`,
 sxe5:()=>`${SLB('lair')}${SLP('slime_trophy',70,180,150)}${SLM('mudmonster1',380,240,170)}${MOG(230,130)}`
});
const SLL=o=>Object.assign({addN:4,addMin:10,addMax:19,countStyle:'slcoin',item:ITEM_SLCOIN,names:SLNAMES,noBig:true,winText:'You found all<br>the slime blobs!',nameTip:'Which slime monster is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your slime monsters! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',countWin:'You found all the slime blobs! Tap Next.',addTip:'Count all the slime blobs together!'},o);
const SLDINO=sp=>()=>`<svg viewBox="20 30 300 190">${drawDino(sp,{size:1.6})}</svg>`;
const SLLEVELS=[
 SLL({title:'The Slime Pond',count:30,addWin:'Super sums! Tap Next. What is in the pond?',pages:[
  {t:'Ronan meets Mo the Slime Ranger in the park. The pond is full of green slime!',a:'sxa1'},
  {t:'Bloop, bloop! Slime bubbles up out of the drain.',a:'sxa2'},
  {game:'count'},{game:'add'},
  {t:'Little green blobs bounce out. Boing, boing! They are so cute.',a:'sxa3'},
  {game:'name'},
  {t:'BLURGH! Their big brother has eyes all over and an old boot inside him. Yuck!',a:'sxa4'},
  {game:'read'},
  {t:'Mo puts a baby Blobbo in her jar. It giggles.',a:'sxa5'},
  {fact:true,t:'Did you know? Real slime moulds are tiny living things. They can find their way through a maze!',a:'sxa3'}],
  countTip:'Count the slime blobs in the pond!',end:'You found a Blobbo, Ronan!',endArt:'sxa5',reward:'dino-blobbo',rewardArt:SLDINO('blobbo1'),rewardText:'A baby Blobbo<br>joins your Den!'}),
 SLL({title:'Bubble Cave',count:40,addWin:'Great sums! Tap Next. Who is blowing bubbles?',pages:[
  {t:'The slime trail goes down into a cave. Big bubbles float in the air!',a:'sxb1'},
  {t:'A tiny blue slime blows a bubble. Hello!',a:'sxb2'},
  {game:'count'},{game:'add'},
  {t:'A bigger one spits bubbles everywhere. Pfffft!',a:'sxb3'},
  {game:'name'},
  {t:'Then the giant Bubbler comes. It has eyes on stalks and a huge foamy mouth!',a:'sxb4'},
  {game:'read'},
  {t:'Pop! The little bubbler hops into Mo\'s jar.',a:'sxb5'},
  {fact:true,t:'Did you know? Bubbles are round because the soap pulls in tight from every side!',a:'sxb2'}],
  countTip:'Count the slime blobs in the cave!',end:'You found a Bubbler, Ronan!',endArt:'sxb5',reward:'dino-bubbler',rewardArt:SLDINO('bubbler1'),rewardText:'A baby Bubbler<br>joins your Den!'}),
 SLL({title:'The Wormy Sewer',count:50,addWin:'Super sums! Tap Next. What is wiggling?',pages:[
  {t:'Down in the sewer it is smelly. Pee-yew! An old slimy boot!',a:'sxc1'},
  {t:'A little pink slime worm wiggles past. Wiggle, wiggle!',a:'sxc2'},
  {game:'count'},{game:'add'},
  {t:'A bigger worm has a round mouth full of tiny teeth. Drip, drip!',a:'sxc3'},
  {game:'name'},
  {t:'CHOMP! The giant Ooze Worm rears up. So many teeth!',a:'sxc4'},
  {game:'read'},
  {t:'The baby worm slurps up a snack and follows Ronan.',a:'sxc5'},
  {fact:true,t:'Did you know? Earthworms have no eyes. They feel their way through the dirt!',a:'sxc2'}],
  countTip:'Count the slime blobs in the sewer!',end:'You found an Ooze Worm, Ronan!',endArt:'sxc5',reward:'dino-oozeworm',rewardArt:SLDINO('oozeworm1'),rewardText:'A baby Ooze Worm<br>joins your Den!'}),
 SLL({title:'The Toxic Factory',count:60,addWin:'Hot sums! Tap Next. What is glowing?',pages:[
  {t:'In the old factory, yellow pools glow in the dark.',a:'sxd1'},
  {t:'A little yellow slime blinks its big eyes. Blip!',a:'sxd2'},
  {game:'count'},{game:'add'},
  {t:'A bigger sludge wiggles its tentacles. It bubbles and smokes!',a:'sxd3'},
  {game:'name'},
  {t:'HISSSS! The giant Sludge has glowing eyes all over. Watch out!',a:'sxd4'},
  {game:'read'},
  {t:'Mo catches a baby Sludge in her jar. It glows like a night light.',a:'sxd5'},
  {fact:true,t:'Did you know? Some real animals glow in the dark, like fireflies and some jellyfish!',a:'sxd2'}],
  countTip:'Count the slime blobs in the factory!',end:'You found a Sludge, Ronan!',endArt:'sxd5',reward:'dino-sludge',rewardArt:SLDINO('sludge1'),rewardText:'A baby Sludge<br>joins your Den!'}),
 SLL({title:'The Slime King',count:70,addMin:10,bg:'slime_lair',team:['blobbo3','bubbler3','oozeworm3','sludge3'],foes:['mudmonster2','mudmonster3','slimeking'],pick:1,teamName:'Team Ronan',foeName:'The Slime King',coin:12,addWin:'Great sums! Tap Next. Who lives down here?',pages:[
  {t:'At the very bottom is a giant slimy cave. A little mud slime peeks out.',a:'sxe1'},
  {t:'It is the Slime King! He has a rusty crown and lots and lots of eyes!',a:'sxe2'},
  {game:'count'},
  {t:'Oh no! The Slime King and his mud monsters want to slime the whole city!',a:'sxe3'},
  {game:'battle'},
  {t:'The Slime King is beaten! The mud monsters say sorry.',a:'sxe4'},
  {t:'Ronan saves Slime City and wins the Slime Trophy!',a:'sxe5'},
  {fact:true,t:'Did you know? Snails make slime so they can slide along, even upside down!',a:'sxe2'}],
  countTip:'Count the slime blobs in the King\'s cave!',end:'You beat the Slime King, Ronan!',endArt:'sxe5',reward:'dino-mudmonster',rewardArt:SLDINO('mudmonster1'),rewardText:'A baby Mud Monster<br>joins your Den!'})
];
const SLNODES=[{n:'The Slime Pond',x:420,y:60},{n:'Bubble Cave',x:250,y:190},{n:'The Wormy Sewer',x:730,y:230},{n:'The Toxic Factory',x:420,y:370},{n:'The Slime King',x:580,y:485}];

Object.assign(art,{
 sxf1:()=>`${SLB('ultra')}${MOG(40,130)}${SLM('splodge',250,270,120)}${SLT('Rainbow slime!',200,90)}`,
 sxf2:()=>`${SLB('ultra')}${SLM('blobbo3',40,90,290)}${SLM('sludge3',290,90,290,true)}${SLT('SPLOOSH!',200,80,'#ff70e0')}`,
 sxf3:()=>`${SLB('ultra')}${SLM('blobbo4',60,10,470)}`,
 sxf4:()=>`${SLB('ultra')}${SLM('oozeworm4',0,40,310)}${SLM('bubbler4',290,90,300,true)}${SLT('Yuck!',250,90)}`,
 sxf5:()=>`${SLB('ultra')}${SLM('mudmonster4',20,40,300)}${SLM('sludge4',290,60,300,true)}`,
 sxf6:()=>`${SLB('ultra')}${SLM('blobbo4',190,40,360)}${MOG(40,130)}${SLT('ULTRA!',390,90,'#6ad830')}`
});
SLLEVELS.push(SLL({title:'The Ultra Slimes',count:80,addMin:10,bg:'slime_ultra',names:['blobbo4','bubbler4','oozeworm4','sludge4','mudmonster4','blobbo3','bubbler3','sludge3'],team:['blobbo3','bubbler3','oozeworm3','sludge3','mudmonster3'],foes:['bubbler4','oozeworm4','sludge4','mudmonster4','blobbo4'],pick:1,teamName:'Team Ronan',foeName:'The Ultra Slimes',coin:15,addWin:'Great sums! Tap Next. What is in the rainbow pool?',pages:[
  {t:'Deeper than the Slime King\'s cave is a pool of rainbow slime!',a:'sxf1'},
  {t:'SPLOOSH! The giant slimes jump into the rainbow pool!',a:'sxf2'},
  {game:'count'},{game:'add'},
  {t:'Out comes the ULTRA Blobbo. Eyes everywhere and a wheel stuck inside! Yuck!',a:'sxf3'},
  {game:'name'},
  {t:'The Ultra Ooze Worm has a mouth full of teeth. The Ultra Bubbler foams and pops!',a:'sxf4'},
  {t:'The Ultra Mud Monster stomps. The Ultra Sludge drips and drools!',a:'sxf5'},
  {game:'battle'},
  {t:'You beat the Ultra Slimes! Now your slimes can go ULTRA too!',a:'sxf6'},
  {game:'read'},
  {fact:true,t:'Did you know? A slug has about 27,000 tiny teeth on its tongue!',a:'sxf4'}],
  countTip:'Count the slime blobs in the rainbow pool!',end:'You beat the Ultra Slimes, Ronan!',endArt:'sxf6',reward:'slime-ultra',rewardArt:SLDINO('blobbo4'),rewardText:'Your slimes can<br>evolve to ULTRA in your Den!'}));
SLNODES.push({n:'The Ultra Slimes',x:850,y:470});
const SLMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#28203c" stroke="#4a9a2a" stroke-width="10"/><image href="${PROPIMG.slime_mapimg?PROPIMG.slime_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/>`;

