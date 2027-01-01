// ---------- Ronan: Deep Sea Dive (deep sea creatures, Captain Marina and Glim) ----------
const ITEM_DSCOIN={n:'deep sea coins',pet:'Glim',vb:'0 0 40 40',svg:PROPIMG.deep_coin?`<image href="${PROPIMG.deep_coin.u}" x="1" y="1" width="38" height="38"/>`:'<circle cx="20" cy="20" r="16" fill="#f4c430" stroke="#a8741a" stroke-width="2.4"/>',
 add:(a,b)=>`Glim has ${a} deep sea ${a===1?'coin':'coins'}. Captain Marina gives Glim ${b} more. How many coins now?`,sub:(a,b)=>`Glim has ${a} deep sea coins. ${b} float away. How many are left?`,subTip:'The faded coins floated away. Count the ones that are left!'};
const DSNAMES=['viperfish1','viperfish3','gulpereel1','gulpereel3','seaspider1','seaspider3','goblinshark1','goblinshark3','colossalsquid1','colossalsquid3'];
const DSB=n=>bgImg('deep_'+n);
const MAR=(x,w=130,b=398)=>`<use href="#marinaS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const DST=(t,x,y,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#0a1a3a" stroke-width="7" paint-order="stroke">${t}</text>`;
const DSP=(n,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${PROP(n,x,y,w)}</g>`:PROP(n,x,y,w);
const SUB=(x,y,w=240,flip=false)=>DSP('deep_sub',x,y,w,flip);
const DSM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
const GLM=(x,y,w=220,flip=false)=>DSM('dsglim',x,y,w,flip);
Object.assign(art,{
 dsa1:()=>`${DSB('twilight')}${SUB(270,60,300)}${MAR(30,130)}${GLM(110,190,240)}${DST('Dive, dive!',40,80,'#a8e8ff')}`,
 dsa2:()=>`${DSB('twilight')}${DSM('viperfish1',150,150,320)}${DST('Look!',70,100,'#a8e8ff')}`,
 dsa3:()=>`${DSB('twilight')}${DSM('viperfish2',60,110,480)}${DST('Snap!',60,90,'#fff08a')}`,
 dsa4:()=>`${DSB('twilight')}${DSM('viperfish3',10,60,580)}${DST('CHOMP!',390,80,'#fff08a')}`,
 dsa5:()=>`${DSB('twilight')}${SUB(360,40,200,true)}${DSM('viperfish1',250,200,300)}${MAR(50,130)}`,
 dsb1:()=>`${DSB('midnight')}${SUB(190,70,290)}${MAR(30,130)}${GLM(400,200,220)}${DST('So dark!',330,70,'#c8d8ff')}`,
 dsb2:()=>`${DSB('midnight')}${DSM('gulpereel1',130,150,340)}${DST('Gulp!',70,100,'#e0b0ff')}`,
 dsb3:()=>`${DSB('midnight')}${DSM('gulpereel2',70,90,460)}${DST('Big mouth!',40,80,'#e0b0ff')}`,
 dsb4:()=>`${DSB('midnight')}${DSM('gulpereel3',10,40,580)}${DST('GULP!',420,80,'#e0b0ff')}`,
 dsb5:()=>`${DSB('midnight')}${SUB(380,40,190,true)}${DSM('gulpereel1',230,200,320)}${MAR(50,130)}`,
 dsc1:()=>`${DSB('wreck')}${SUB(300,40,260,true)}${MAR(40,130)}${DSP('deep_treasure',180,290,110)}${DSP('deep_anchor',450,300,100)}${DST('A shipwreck!',230,270,'#ffe27a')}`,
 dsc2:()=>`${DSB('wreck')}${DSM('seaspider1',170,170,280)}${DST('Tip, tap!',60,100,'#ffd8a8')}`,
 dsc3:()=>`${DSB('wreck')}${DSM('seaspider2',80,110,440)}${DST('Long legs!',50,90,'#ffd8a8')}`,
 dsc4:()=>`${DSB('wreck')}${DSM('seaspider3',10,40,580)}${DST('CREEP!',400,80,'#ffd8a8')}`,
 dsc5:()=>`${DSB('wreck')}${DSP('deep_treasure',440,300,120)}${DSM('seaspider1',230,190,260)}${MAR(50,130)}`,
 dsd1:()=>`${DSB('vents')}${SUB(240,60,300)}${MAR(40,130)}${DSP('deep_pearl',440,300,110)}${DST('Hot, hot!',270,80,'#ffc070')}`,
 dsd2:()=>`${DSB('vents')}${DSM('goblinshark1',110,170,380)}${DST('Swish!',70,100,'#ffc0c0')}`,
 dsd3:()=>`${DSB('vents')}${DSM('goblinshark2',40,130,520)}${DST('Zoom!',60,90,'#ffc0c0')}`,
 dsd4:()=>`${DSB('vents')}${DSM('goblinshark3',10,40,580)}${DST('SNAP!',420,80,'#ffc0c0')}`,
 dsd5:()=>`${DSB('vents')}${SUB(380,40,190,true)}${DSM('goblinshark1',210,210,340)}${MAR(50,130)}`,
 dse1:()=>`${DSB('trench')}${SUB(30,40,220)}${DSM('colossalsquid2',250,170,340,true)}${MAR(40,120)}`,
 dse2:()=>`${DSB('trench')}${DSM('trenchbeast',10,50,580)}`,
 dse3:()=>`${DSB('trench')}${DSM('trenchbeast',200,110,400)}${DSP('deep_trophy',40,180,140)}${DST('The trophy!',40,90,'#ffd860')}`,
 dse4:()=>`${DSB('trench')}${DSM('trenchbeast',10,170,300)}${DSM('colossalsquid3',310,120,280,true)}${DST('Bye bye!',330,80,'#a8e8ff')}`,
 dse5:()=>`${DSB('trench')}${SUB(400,20,180,true)}${DSP('deep_trophy',160,200,150)}${GLM(290,110,200)}${DSM('colossalsquid1',380,240,210)}${MAR(20,120)}`
});
const DSL=o=>Object.assign({addN:4,addMin:10,addMax:19,countStyle:'dscoin',item:ITEM_DSCOIN,names:DSNAMES,noBig:true,winText:'You found all<br>the deep sea coins!',nameTip:'Which sea creature is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your deep sea creatures! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',countWin:'You found all the deep sea coins! Tap Next.',addTip:'Count all the deep sea coins together!'},o);
const DSMON=sp=>()=>`<svg viewBox="20 30 300 190">${drawDino(sp,{size:1.6})}</svg>`;
const DSLEVELS=[
 DSL({title:'The Twilight Zone',count:30,addWin:'Super sums! Tap Next. Who lives down here?',pages:[
  {t:'Ronan and Captain Marina dive in the yellow sub!',a:'dsa1'},
  {t:'Look! A baby viperfish swims by.',a:'dsa2'},
  {game:'count'},{game:'add'},
  {t:'A bigger viperfish shows its teeth. Snap!',a:'dsa3'},
  {game:'name'},
  {t:'CHOMP! A giant viperfish zooms past the sub!',a:'dsa4'},
  {game:'read'},
  {t:'The baby viperfish wants to come with Ronan.',a:'dsa5'},
  {fact:true,t:'Did you know? A viperfish\'s teeth are so long they don\'t fit inside its mouth!',a:'dsa4'}],
  countTip:'Count the deep sea coins in the water!',end:'You found a Viperfish, Ronan!',endArt:'dsa5',reward:'dino-dsviperfish',rewardArt:DSMON('viperfish1'),rewardText:'A baby Viperfish<br>joins your Den!'}),
 DSL({title:'The Midnight Zone',count:40,addWin:'Great sums! Tap Next. Who is in the dark?',pages:[
  {t:'The sub goes down, down, down. It is very dark!',a:'dsb1'},
  {t:'A baby gulper eel opens its mouth. Gulp!',a:'dsb2'},
  {game:'count'},{game:'add'},
  {t:'A bigger gulper eel has a big mouth!',a:'dsb3'},
  {game:'name'},
  {t:'GULP! The giant gulper eel opens its mouth so wide!',a:'dsb4'},
  {game:'read'},
  {t:'The baby gulper eel swims after Ronan.',a:'dsb5'},
  {fact:true,t:'Did you know? A gulper eel can open its mouth so wide it can swallow a fish bigger than itself!',a:'dsb4'}],
  countTip:'Count the deep sea coins in the dark!',end:'You found a Gulper Eel, Ronan!',endArt:'dsb5',reward:'dino-dsgulpereel',rewardArt:DSMON('gulpereel1'),rewardText:'A baby Gulper Eel<br>joins your Den!'}),
 DSL({title:'The Old Shipwreck',count:50,addWin:'Super sums! Tap Next. Who lives in the ship?',pages:[
  {t:'Look! An old ship on the sea floor. It has treasure!',a:'dsc1'},
  {t:'A baby sea spider taps on the ship. Tip, tap!',a:'dsc2'},
  {game:'count'},{game:'add'},
  {t:'A bigger sea spider has long, long legs.',a:'dsc3'},
  {game:'name'},
  {t:'CREEP! The giant sea spider climbs over the ship!',a:'dsc4'},
  {game:'read'},
  {t:'The baby sea spider creeps after Ronan.',a:'dsc5'},
  {fact:true,t:'Did you know? Some sea spiders have legs longer than your arm, and they breathe through their legs!',a:'dsc4'}],
  countTip:'Count the deep sea coins at the shipwreck!',end:'You found a Sea Spider, Ronan!',endArt:'dsc5',reward:'dino-dsseaspider',rewardArt:DSMON('seaspider1'),rewardText:'A baby Sea Spider<br>joins your Den!'}),
 DSL({title:'The Fire Vents',count:60,addWin:'Great sums! Tap Next. Who is by the vents?',pages:[
  {t:'Hot water bubbles out of the rocks. Hot, hot!',a:'dsd1'},
  {t:'A baby goblin shark swims up. Swish!',a:'dsd2'},
  {game:'count'},{game:'add'},
  {t:'A bigger goblin shark zooms by the rocks.',a:'dsd3'},
  {game:'name'},
  {t:'SNAP! The giant goblin shark shoots out its jaws!',a:'dsd4'},
  {game:'read'},
  {t:'The baby goblin shark swims after Ronan.',a:'dsd5'},
  {fact:true,t:'Did you know? A goblin shark can shoot its jaws out of its mouth to grab food!',a:'dsd4'}],
  countTip:'Count the deep sea coins by the vents!',end:'You found a Goblin Shark, Ronan!',endArt:'dsd5',reward:'dino-dsgoblinshark',rewardArt:DSMON('goblinshark1'),rewardText:'A baby Goblin Shark<br>joins your Den!'}),
 DSL({title:'The Deep Trench',count:70,addMin:10,bg:'deep_trench',team:['viperfish3','gulpereel3','seaspider3','goblinshark3'],foes:['colossalsquid2','colossalsquid3','trenchbeast'],pick:1,teamName:'Team Ronan',foeName:'The Trench Beast',coin:12,addWin:'Great sums! Tap Next. Who is at the bottom?',pages:[
  {t:'The sub goes to the very bottom of the sea. A colossal squid!',a:'dse1'},
  {t:'It is the Trench Beast! A big, scary sea monster!',a:'dse2'},
  {game:'count'},
  {t:'The Trench Beast is guarding the Golden Submarine!',a:'dse3'},
  {game:'battle'},
  {t:'The Trench Beast is beaten! The big squids swim away.',a:'dse4'},
  {t:'Ronan wins the Golden Submarine! Glim does a happy dance.',a:'dse5'},
  {fact:true,t:'Did you know? A colossal squid has the biggest eyes of any animal, as big as a football!',a:'dse1'}],
  countTip:'Count the deep sea coins in the trench!',end:'You beat the Trench Beast, Ronan!',endArt:'dse5',reward:'dino-dscolossalsquid',rewardArt:DSMON('colossalsquid1'),rewardText:'A baby Colossal Squid<br>joins your Den!'})
];
const DSNODES=[{n:'The Twilight Zone',x:300,y:85},{n:'The Midnight Zone',x:700,y:185},{n:'The Old Shipwreck',x:230,y:330},{n:'The Fire Vents',x:760,y:380},{n:'The Deep Trench',x:490,y:465}];
const DSMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#0a1a3a" stroke="#c8a040" stroke-width="10"/><image href="${PROPIMG.deep_mapimg?PROPIMG.deep_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/>`;
