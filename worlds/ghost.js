// ---------- Ronan: Ghost Dino Museum (glowing ghost dinosaurs) ----------
const ITEM_GHCOIN={n:'ghost coins',pet:'Boo',vb:'0 0 40 40',svg:'<circle cx="20" cy="20" r="16" fill="#dfe6f0" stroke="#8a98ac" stroke-width="2.4"/><circle cx="20" cy="20" r="12" fill="none" stroke="#b8c4d4" stroke-width="1.5" stroke-dasharray="1.5 2"/><path d="M20 29 C15 29 14 24 17 22 L13 13 L17 17 L20 10 L23 17 L27 13 L23 22 C26 24 25 29 20 29Z" fill="#3ac83a" stroke="#1a7a1a" stroke-width="1.2"/>',
 add:(a,b)=>`Boo has ${a} ghost ${a===1?'coin':'coins'}. Luna gives him ${b} more. How many coins now?`,sub:(a,b)=>`Boo has ${a} ghost coins. ${b} float away. How many are left?`,subTip:'The faded coins floated away. Count the ones that are left!'};
const GHNAMES=['ghostraptor1','ghostraptor3','bonetrike1','bonetrike3','longneck1','longneck3','spookstego1','spookstego3','ghostptero1','ghostptero3'];
const GHB=n=>bgImg('ghost_'+n);
const LUN=(x,w=130,b=398)=>`<use href="#lunaS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const GHT=(t,x,y,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#1a1a3a" stroke-width="7" paint-order="stroke">${t}</text>`;
const GHP=(n,x,y,w)=>PROP(n,x,y,w);
const GHM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
const BOO=(x,y,w=150,flip=false)=>GHM('boo',x,y,w,flip);
Object.assign(art,{
 gha1:()=>`${GHB('museum')}${LUN(70,140)}${GHP('ghost_bone',250,300,120)}${GHP('ghost_bone',400,330,90)}${GHT('Shh!',300,100,'#ffd860')}`,
 gha2:()=>`${GHB('museum')}${LUN(50,130)}${BOO(210,90,340)}${GHT('BOO!',380,100,'#a8d8ff')}`,
 gha3:()=>`${GHB('museum')}${GHP('ghost_footprint',60,330,60)}${GHP('ghost_footprint',140,300,60)}${GHM('ghostraptor1',240,160,300)}`,
 gha4:()=>`${GHB('museum')}${GHM('ghostraptor3',40,20,500)}${GHT('WHOOSH!',350,90,'#a8d8ff')}`,
 gha5:()=>`${GHB('museum')}${GHM('ghostraptor1',300,230,210)}${LUN(60,130)}`,
 ghb1:()=>`${GHB('field')}${LUN(40,130)}${GHP('ghost_bone',260,280,130)}${GHP('ghost_bone',420,310,100)}${GHT('Bones!',300,100)}`,
 ghb2:()=>`${GHB('field')}${GHM('bonetrike1',200,210,230)}${GHT('Hello!',70,100)}`,
 ghb3:()=>`${GHB('field')}${GHM('bonetrike2',120,150,330)}${GHT('Rattle!',60,90,'#b8ff98')}`,
 ghb4:()=>`${GHB('field')}${GHM('bonetrike3',40,40,500)}${GHT('STOMP!',380,90,'#b8ff98')}`,
 ghb5:()=>`${GHB('field')}${GHM('bonetrike1',300,240,200)}${LUN(60,130)}`,
 ghc1:()=>`${GHB('swamp')}${LUN(40,130)}${GHT('Misty!',200,100)}`,
 ghc2:()=>`${GHB('swamp')}${GHM('longneck1',190,170,250)}${GHT('Splash!',60,100,'#e0c8ff')}`,
 ghc3:()=>`${GHB('swamp')}${GHM('longneck2',110,90,360)}`,
 ghc4:()=>`${GHB('swamp')}${GHM('longneck3',30,10,520)}${GHT('WHOA!',400,90,'#e0c8ff')}`,
 ghc5:()=>`${GHB('swamp')}${GHM('longneck1',290,210,230)}${LUN(60,130)}`,
 ghd1:()=>`${GHB('tar')}${LUN(40,130)}${GHT('Blub, blub!',230,100,'#b8ff98')}`,
 ghd2:()=>`${GHB('tar')}${GHM('spookstego1',190,230,240)}${GHT('Waddle!',60,100)}`,
 ghd3:()=>`${GHB('tar')}${GHM('spookstego2',90,170,380)}${GHT('Swish!',60,90,'#a8fff0')}`,
 ghd4:()=>`${GHB('tar')}${GHM('spookstego3',40,60,510)}${GHT('CRASH!',380,90,'#a8fff0')}`,
 ghd5:()=>`${GHB('tar')}${GHM('spookstego1',290,250,220)}${LUN(60,130)}`,
 ghe1:()=>`${GHB('tomb')}${LUN(40,130)}${GHM('ghostptero2',220,80,260)}${GHM('ghostptero1',400,220,160,true)}`,
 ghe2:()=>`${GHB('tomb')}${GHM('boneking',40,60,520)}`,
 ghe3:()=>`${GHB('tomb')}${GHM('boneking',220,100,370)}${GHP('ghost_trophy',60,200,110)}${GHT('The trophy!',40,90,'#ffd860')}`,
 ghe4:()=>`${GHB('tomb')}${GHM('boneking',20,120,340)}${GHM('ghostptero2',360,60,200,true)}`,
 ghe5:()=>`${GHB('tomb')}${GHP('ghost_trophy',70,180,130)}${BOO(190,40,300)}${LUN(400,140)}`
});
const GHL=o=>Object.assign({addN:4,addMin:10,addMax:19,countStyle:'ghcoin',item:ITEM_GHCOIN,names:GHNAMES,noBig:true,winText:'You found all<br>the ghost coins!',nameTip:'Which ghost dino is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your ghost dinos! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',countWin:'You found all the ghost coins! Tap Next.',addTip:'Count all the ghost coins together!'},o);
const GHDINO=sp=>()=>`<svg viewBox="20 30 300 190">${drawDino(sp,{size:1.6})}</svg>`;
const GHLEVELS=[
 GHL({title:'The Night Museum',count:30,addWin:'Super sums! Tap Next. What made those footprints?',pages:[
  {t:'It is night at the dino museum. The bones are glowing!',a:'gha1'},
  {t:'Luna lifts her lantern. Boo the ghost ptero pops out. BOO!',a:'gha2'},
  {game:'count'},{game:'add'},
  {t:'Glowing footprints! A baby ghost raptor runs past.',a:'gha3'},
  {game:'name'},
  {t:'WHOOSH! A giant ghost raptor! It has spooky blue feathers.',a:'gha4'},
  {game:'read'},
  {t:'The baby raptor wants to come with Ronan.',a:'gha5'},
  {fact:true,t:'Did you know? Some dinosaurs had feathers, like birds!',a:'gha4'}],
  countTip:'Count the ghost coins in the museum!',end:'You found a Ghost Raptor, Ronan!',endArt:'gha5',reward:'dino-ghostraptor',rewardArt:GHDINO('ghostraptor1'),rewardText:'A baby Ghost Raptor<br>joins your Den!'}),
 GHL({title:'The Fossil Field',count:40,addWin:'Great sums! Tap Next. What is in the field?',pages:[
  {t:'Out in the field, big bones stick out of the ground.',a:'ghb1'},
  {t:'A baby bone trike peeks out. Hello!',a:'ghb2'},
  {game:'count'},{game:'add'},
  {t:'A bigger trike shakes its frill. Rattle, rattle!',a:'ghb3'},
  {game:'name'},
  {t:'STOMP! The giant bone trike has three big horns!',a:'ghb4'},
  {game:'read'},
  {t:'The baby trike trots after Ronan.',a:'ghb5'},
  {fact:true,t:'Did you know? A triceratops\' head was so big it was about a third as long as its whole body!',a:'ghb4'}],
  countTip:'Count the ghost coins in the field!',end:'You found a Bone Trike, Ronan!',endArt:'ghb5',reward:'dino-bonetrike',rewardArt:GHDINO('bonetrike1'),rewardText:'A baby Bone Trike<br>joins your Den!'}),
 GHL({title:'The Misty Swamp',count:50,addWin:'Super sums! Tap Next. Who is splashing?',pages:[
  {t:'The misty swamp glows in the moonlight.',a:'ghc1'},
  {t:'A baby long-neck splashes in the water.',a:'ghc2'},
  {game:'count'},{game:'add'},
  {t:'A bigger long-neck stretches up high.',a:'ghc3'},
  {game:'name'},
  {t:'WHOA! The giant long-neck is taller than the trees!',a:'ghc4'},
  {game:'read'},
  {t:'The baby long-neck nuzzles Ronan.',a:'ghc5'},
  {fact:true,t:'Did you know? The biggest long-necks were as long as three buses!',a:'ghc4'}],
  countTip:'Count the ghost coins in the swamp!',end:'You found a Long-neck, Ronan!',endArt:'ghc5',reward:'dino-longneck',rewardArt:GHDINO('longneck1'),rewardText:'A baby Long-neck<br>joins your Den!'}),
 GHL({title:'The Tar Pits',count:60,addWin:'Great sums! Tap Next. What is in the tar?',pages:[
  {t:'The tar pits bubble and pop. Blub, blub!',a:'ghd1'},
  {t:'A baby spooky stego waddles out.',a:'ghd2'},
  {game:'count'},{game:'add'},
  {t:'A bigger stego swishes its spiky tail.',a:'ghd3'},
  {game:'name'},
  {t:'CRASH! The giant stego has big glowing plates!',a:'ghd4'},
  {game:'read'},
  {t:'The baby stego follows Ronan.',a:'ghd5'},
  {fact:true,t:'Did you know? A stegosaurus had a brain about the size of a lemon!',a:'ghd4'}],
  countTip:'Count the ghost coins by the tar pits!',end:'You found a Spooky Stego, Ronan!',endArt:'ghd5',reward:'dino-spookstego',rewardArt:GHDINO('spookstego1'),rewardText:'A baby Spooky Stego<br>joins your Den!'}),
 GHL({title:'The Bone King\'s Tomb',count:70,addMin:10,bg:'ghost_tomb',team:['ghostraptor3','bonetrike3','longneck3','spookstego3'],foes:['ghostptero2','ghostptero3','boneking'],pick:1,teamName:'Team Ronan',foeName:'The Bone King',coin:12,addWin:'Great sums! Tap Next. Who lives in the tomb?',pages:[
  {t:'At the old tomb, ghost pteros swoop down!',a:'ghe1'},
  {t:'It is the Bone King! A giant bony T. rex with a crown!',a:'ghe2'},
  {game:'count'},
  {t:'He is guarding the Golden Footprint!',a:'ghe3'},
  {game:'battle'},
  {t:'The Bone King is beaten! His pteros fly away.',a:'ghe4'},
  {t:'Ronan wins the Golden Footprint! Boo does a happy loop.',a:'ghe5'},
  {fact:true,t:'Did you know? Birds are living dinosaurs. A chicken is a cousin of T. rex!',a:'ghe5'}],
  countTip:'Count the ghost coins in the tomb!',end:'You beat the Bone King, Ronan!',endArt:'ghe5',reward:'dino-ghostptero',rewardArt:GHDINO('ghostptero1'),rewardText:'A baby Ghost Ptero<br>joins your Den!'})
];
const GHNODES=[{n:'The Night Museum',x:250,y:330},{n:'The Fossil Field',x:450,y:170},{n:'The Misty Swamp',x:470,y:420},{n:'The Tar Pits',x:770,y:470},{n:'The Bone King\'s Tomb',x:790,y:250}];
const GHMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#141a36" stroke="#5a6a9a" stroke-width="10"/><image href="${PROPIMG.ghost_mapimg?PROPIMG.ghost_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/>`;
