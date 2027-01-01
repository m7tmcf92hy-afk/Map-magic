// ---------- Ronan: Lava Land (fire and volcano monsters) ----------
const ITEM_LVCOIN={n:'flame coins',pet:'Spark',vb:'0 0 40 40',svg:'<circle cx="20" cy="20" r="16" fill="#f0c030" stroke="#a87a10" stroke-width="2.4"/><path d="M20 9 C24 15 28 18 26 25 C25 29 22 31 20 31 C16 31 13 28 14 23 C15 19 18 18 17 14 C19 16 20 18 20 9Z" fill="#e8501a"/><path d="M20 20 C22 23 23 25 22 27 C21 29 18 29 18 26 C18 24 20 23 20 20Z" fill="#ffe060"/>',
 add:(a,b)=>`Spark has ${a} flame ${a===1?'coin':'coins'}. Captain Ash gives him ${b} more. How many coins now?`,sub:(a,b)=>`Spark has ${a} flame coins. ${b} melt into the lava. How many are left?`,subTip:'The faded coins melted away. Count the ones that are left!'};
const LVNAMES=['emberblob1','emberblob3','salamander1','salamander3','magmacrab1','magmacrab3','rockbeast1','rockbeast3','firebat1','firebat3'];
const LVB=n=>bgImg('lava_'+n);
const ASHG=(x,w=130,b=398)=>`<use href="#ashS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const LVT=(t,x,y,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#3a0a0a" stroke-width="7" paint-order="stroke">${t}</text>`;
const LVP=(n,x,y,w)=>PROP(n,x,y,w);
const LVM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
Object.assign(art,{
 lxa1:()=>`${LVB('springs')}${ASHG(60,140)}${LVM('spark',260,270,140)}${LVT('Rumble!',300,100,'#ff8030')}`,
 lxa2:()=>`${LVB('springs')}${LVP('lava_rock',220,260,180)}${LVT('Hot rock!',40,100)}`,
 lxa3:()=>`${LVB('springs')}${LVM('emberblob1',200,190,220)}${LVT('Blip!',80,100)}`,
 lxa4:()=>`${LVB('springs')}${LVM('emberblob3',40,70,500)}${LVT('BLORP!',380,90,'#ff8030')}`,
 lxa5:()=>`${LVB('springs')}${LVM('emberblob1',310,220,190)}${ASHG(60,130)}`,
 lxb1:()=>`${LVB('forest')}${ASHG(40,130)}${LVT('Smoky!',290,90)}`,
 lxb2:()=>`${LVB('forest')}${LVM('salamander1',170,230,280)}${LVT('Hello!',60,100)}`,
 lxb3:()=>`${LVB('forest')}${LVM('salamander2',60,170,440)}`,
 lxb4:()=>`${LVB('forest')}${LVM('salamander3',20,120,540)}${LVT('WHOOSH!',360,90,'#ff8030')}`,
 lxb5:()=>`${LVB('forest')}${LVM('salamander1',280,250,240)}${ASHG(60,130)}`,
 lxc1:()=>`${LVB('river')}${ASHG(40,130)}${LVT('A lava river!',220,90,'#ffd040')}`,
 lxc2:()=>`${LVB('river')}${LVM('magmacrab1',200,220,220)}${LVT('Snip!',80,100)}`,
 lxc3:()=>`${LVB('river')}${LVM('magmacrab2',90,120,400)}`,
 lxc4:()=>`${LVB('river')}${LVM('magmacrab3',40,60,500)}${LVT('SNAP!',400,90,'#ffd040')}`,
 lxc5:()=>`${LVB('river')}${LVM('magmacrab1',300,230,200)}${ASHG(60,130)}`,
 lxd1:()=>`${LVB('cave')}${ASHG(40,130)}${LVP('lava_crystal',300,180,90)}${LVT('Crystals!',260,90)}`,
 lxd2:()=>`${LVB('cave')}${LVM('rockbeast1',200,200,220)}${LVT('Rumble?',60,100)}`,
 lxd3:()=>`${LVB('cave')}${LVM('rockbeast2',100,110,380)}`,
 lxd4:()=>`${LVB('cave')}${LVM('rockbeast3',40,40,500)}${LVT('CRASH!',400,90,'#ff5050')}`,
 lxd5:()=>`${LVB('cave')}${LVM('rockbeast1',300,220,200)}${ASHG(60,130)}`,
 lxe1:()=>`${LVB('crater')}${ASHG(40,130)}${LVP('lava_egg',300,220,110)}${LVT('An egg!',280,100)}`,
 lxe2:()=>`${LVB('crater')}${LVM('magmadragon',50,10,520)}`,
 lxe3:()=>`${LVB('crater')}${LVM('magmadragon',180,30,420)}${LVT('Run!',40,100)}`,
 lxe4:()=>`${LVB('crater')}${LVM('firebat3',30,60,330)}${LVM('firebat1',380,180,180)}`,
 lxe5:()=>`${LVB('crater')}${LVP('lava_trophy',80,170,110)}${LVM('firebat1',370,190,190)}${ASHG(220,130)}`
});
const LVLV=o=>Object.assign({addN:4,addMin:10,addMax:19,countStyle:'lvcoin',item:ITEM_LVCOIN,names:LVNAMES,noBig:true,winText:'You found all<br>the flame coins!',nameTip:'Which lava monster is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your lava monsters! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',countWin:'You found all the flame coins! Tap Next.',addTip:'Count all the flame coins together!'},o);
const LVDINO=sp=>()=>`<svg viewBox="20 30 300 190">${drawDino(sp,{size:1.6})}</svg>`;
const LVLEVELS=[
 LVLV({title:'The Hot Springs',count:30,addWin:'Super sums! Tap Next. What is bubbling?',pages:[
  {t:'Ronan meets Captain Ash at the bottom of the volcano. The ground goes rumble!',a:'lxa1'},
  {t:'Ash finds a rock that glows orange. It is so hot!',a:'lxa2'},
  {game:'count'},{game:'add'},
  {t:'A little blob of lava bounces out of the steam. Blip, blip!',a:'lxa3'},
  {game:'name'},
  {t:'BLORP! Its big brother is a giant bubbling lava monster with lots of eyes!',a:'lxa4'},
  {game:'read'},
  {t:'The little Ember Blob bounces after Ronan. It keeps his hands warm!',a:'lxa5'},
  {fact:true,t:'Did you know? Lava can be about ten times hotter than boiling water!',a:'lxa4'}],
  countTip:'Count the flame coins by the hot springs!',end:'You found an Ember Blob, Ronan!',endArt:'lxa5',reward:'dino-emberblob',rewardArt:LVDINO('emberblob1'),rewardText:'A baby Ember Blob<br>joins your Den!'}),
 LVLV({title:'Ash Forest',count:40,addWin:'Great sums! Tap Next. What is hiding?',pages:[
  {t:'The trees in Ash Forest are black and smoky.',a:'lxb1'},
  {t:'A little spotty salamander says hello! Its tail has a tiny flame.',a:'lxb2'},
  {game:'count'},{game:'add'},
  {t:'A bigger salamander has a fiery frill and flames down its back!',a:'lxb3'},
  {game:'name'},
  {t:'WHOOSH! The giant Fire Salamander breathes out a big blast of fire!',a:'lxb4'},
  {game:'read'},
  {t:'The little salamander follows Ronan. Its flame wiggles happily.',a:'lxb5'},
  {fact:true,t:'Did you know? After a fire, new green plants grow back in the ash really fast!',a:'lxb1'}],
  countTip:'Count the flame coins in Ash Forest!',end:'You found a Fire Salamander, Ronan!',endArt:'lxb5',reward:'dino-salamander',rewardArt:LVDINO('salamander1'),rewardText:'A baby Fire Salamander<br>joins your Den!'}),
 LVLV({title:'The Lava River',count:50,addWin:'Super sums! Tap Next. What is snipping?',pages:[
  {t:'A river of glowing lava flows down the mountain!',a:'lxc1'},
  {t:'A little crab with a glowing shell goes snip, snip!',a:'lxc2'},
  {game:'count'},{game:'add'},
  {t:'A bigger crab has a spiky rock shell and one big claw.',a:'lxc3'},
  {game:'name'},
  {t:'SNAP! The giant Magma Crab has a smoking volcano on its back!',a:'lxc4'},
  {game:'read'},
  {t:'The little crab scuttles sideways after Ronan.',a:'lxc5'},
  {fact:true,t:'Did you know? When lava cools down, it turns into hard black rock!',a:'lxc1'}],
  countTip:'Count the flame coins by the lava river!',end:'You found a Magma Crab, Ronan!',endArt:'lxc5',reward:'dino-magmacrab',rewardArt:LVDINO('magmacrab1'),rewardText:'A baby Magma Crab<br>joins your Den!'}),
 LVLV({title:'The Crystal Caves',count:60,addWin:'Rocky sums! Tap Next. What is rumbling?',pages:[
  {t:'Inside the volcano, the cave is full of glowing red crystals.',a:'lxd1'},
  {t:'A little round rock opens its eyes. It is alive!',a:'lxd2'},
  {game:'count'},{game:'add'},
  {t:'A bigger Rock Beast stomps on four chunky legs.',a:'lxd3'},
  {game:'name'},
  {t:'CRASH! The giant Rock Beast is like a living mountain with lava inside!',a:'lxd4'},
  {game:'read'},
  {t:'The little Rock Beast rolls along after Ronan.',a:'lxd5'},
  {fact:true,t:'Did you know? Some volcanoes are under the sea, and they can make brand new islands!',a:'lxd1'}],
  countTip:'Count the flame coins in the cave!',end:'You found a Rock Beast, Ronan!',endArt:'lxd5',reward:'dino-rockbeast',rewardArt:LVDINO('rockbeast1'),rewardText:'A baby Rock Beast<br>joins your Den!'}),
 LVLV({title:'The Crater',count:70,addMin:10,bg:'lava_crater',team:['emberblob3','salamander3','magmacrab3','rockbeast3'],foes:['firebat2','firebat3','magmadragon'],pick:1,teamName:'Team Ronan',foeName:'The Magma Dragon',coin:12,addWin:'Great sums! Tap Next. What is in the crater?',pages:[
  {t:'At the very top of the volcano, Ash finds a big rocky egg.',a:'lxe1'},
  {t:'It is the Magma Dragon! It has wings of fire and lava in its cracks!',a:'lxe2'},
  {game:'count'},
  {t:'Run! The Magma Dragon and its fire bats swoop down!',a:'lxe3'},
  {game:'battle'},
  {t:'The Magma Dragon flies away. The fire bats calm down.',a:'lxe4'},
  {t:'Ronan saves Fire Island and wins the Golden Flame!',a:'lxe5'},
  {fact:true,t:'Did you know? The word volcano comes from Vulcan, the old Roman god of fire!',a:'lxe2'}],
  countTip:'Count the flame coins at the crater!',end:'You beat the Magma Dragon, Ronan!',endArt:'lxe5',reward:'dino-firebat',rewardArt:LVDINO('firebat1'),rewardText:'A baby Fire Bat<br>joins your Den!'})
];
const LVNODES=[{n:'The Hot Springs',x:400,y:470},{n:'Ash Forest',x:170,y:290},{n:'The Lava River',x:390,y:240},{n:'The Crystal Caves',x:770,y:280},{n:'The Crater',x:560,y:80}];
const LVMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#2a1a1a" stroke="#a83a1a" stroke-width="10"/><image href="${PROPIMG.lava_mapimg?PROPIMG.lava_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/>`;
