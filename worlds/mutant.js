// ---------- Ronan: Mutant Dino Lab (four mutant T. rexes) ----------
const ITEM_MZCOIN={n:'crystals',pet:'Zap',vb:'0 0 40 40',svg:'<path d="M20 3 L35 14 L30 34 L10 34 L5 14 Z" fill="#3ad86a" stroke="#137a32" stroke-width="2.4"/><path d="M14 12 l6 18 M20 11 l5 18" stroke="#c8ffd0" stroke-width="2.2" stroke-linecap="round"/>',
 add:(a,b)=>`Zap has ${a} glowing ${a===1?'crystal':'crystals'}. Dr Nova gives him ${b} more. How many crystals now?`,sub:(a,b)=>`Zap has ${a} crystals. A rex stomps and ${b} roll away. How many are left?`,subTip:'The faded crystals rolled away. Count the ones that are left!'};
const MZNAMES=['glitchrex1','glitchrex3','fogrex1','fogrex3','twinrex1','twinrex3','lavarex1','lavarex3'];
SPECIES.gold_glitchrex3=Object.assign({},SPECIES.glitchrex3,{n:'Golden Glitch Rex',gold:1});
const MZB=n=>bgImg('mut_'+n);
const NOVA=(x,w=130,b=398)=>`<use href="#novaS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const MZT=(t,x,y,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#1a1030" stroke-width="7" paint-order="stroke">${t}</text>`;
const MZP=(n,x,y,w)=>PROP(n,x,y,w);
const MZM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
Object.assign(art,{
 mxa1:()=>`${MZB('lab')}${NOVA(60,140)}${MZM('zap',300,250,160)}${MZT('ALARM!',260,90,'#ff4a3a')}`,
 mxa2:()=>`${MZB('lab')}${MZP('mut_door',170,40,320)}${MZT('Claw marks!',40,90)}`,
 mxa3:()=>`${MZB('lab')}${MZM('glitchrex1',200,140,260)}${MZT('Grrr?',60,100)}`,
 mxa4:()=>`${MZB('lab')}${MZM('glitchrex3',80,0,470)}${MZT('ROAR!',380,330,'#5ad8ff')}`,
 mxa5:()=>`${MZB('lab')}${MZM('glitchrex1',290,170,220)}${NOVA(60,130)}${MZT('Got you!',250,90)}`,
 mxb1:()=>`${MZB('swamp')}${NOVA(40,130)}${MZP('mut_torch',250,230,200)}${MZT('So foggy...',220,90)}`,
 mxb2:()=>`${MZB('swamp')}${MZP('mut_footprint',220,250,190)}${MZT('A giant footprint!',40,90)}`,
 mxb3:()=>`<g opacity=".85">${MZB('swamp')}</g>${MZM('fogrex3',60,10,480)}`,
 mxb4:()=>`${MZB('swamp')}${MZM('fogrex3',230,40,330)}${MZM('zap',40,250,140,true)}${MZT('Eek!',60,100)}`,
 mxb5:()=>`${MZB('swamp')}${MZM('fogrex1',280,190,210)}${NOVA(60,130)}${MZT('A ghost baby!',200,90)}`,
 mxc1:()=>`${MZB('canyon')}${NOVA(40,130)}${MZM('zap',220,260,140)}${MZT('ROAR! ROAR!',230,100)}`,
 mxc2:()=>`${MZB('canyon')}${MZM('twinrex3',90,0,460)}`,
 mxc3:()=>`${MZB('canyon')}${MZM('twinrex3',220,40,340)}${MZT('Two heads!',30,100)}`,
 mxc4:()=>`${MZB('canyon')}${MZP('mut_egg',260,250,140)}${MZM('twinrex2',30,90,250,true)}`,
 mxc5:()=>`${MZB('canyon')}${MZM('twinrex1',300,180,220)}${NOVA(60,130)}${MZT('Crack!',260,90)}`,
 mxd1:()=>`${MZB('lava')}${NOVA(40,130)}${MZT('Hot, hot, hot!',220,90)}`,
 mxd2:()=>`${MZB('lava')}${MZM('lavarex3',60,10,480)}`,
 mxd3:()=>`${MZB('lava')}${MZM('lavarex3',230,40,340)}${MZT('Smoke!',40,100)}`,
 mxd4:()=>`${MZB('lava')}${MZP('mut_vial',90,230,150)}${MZM('lavarex2',260,90,280)}`,
 mxd5:()=>`${MZB('lava')}${MZM('lavarex1',300,190,210)}${NOVA(60,130)}${MZT('Puff!',300,90)}`,
 mxe1:()=>`${MZB('arena')}${NOVA(40,130)}${MZM('glitchrex3',220,60,320)}${MZT('Battle!',250,90)}`,
 mxe2:()=>`${MZB('arena')}${MZM('fogrex3',0,60,280)}${MZM('lavarex3',260,60,280,true)}${MZT('VS',250,120,'#ff4a3a')}`,
 mxe3:()=>`${MZB('arena')}${MZM('twinrex3',140,20,380)}${MZT('Uh oh!',40,90)}`,
 mxe4:()=>`${MZB('arena')}${MZM('fogrex2',0,170,200)}${MZM('twinrex2',170,160,200)}${MZM('lavarex2',340,170,200)}${MZT('Peace!',220,90)}`,
 mxe5:()=>`${MZB('arena')}${MZP('mut_trophy',60,170,150)}${MZM('gold_glitchrex3',200,40,360)}`
});
const MZL=o=>Object.assign({addN:4,addMin:10,addMax:19,countStyle:'mzcoin',item:ITEM_MZCOIN,names:MZNAMES,noBig:true,winText:'You found all<br>the crystals!',nameTip:'Which mutant rex is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your mutants! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',countWin:'You found all the crystals! Tap Next.',addTip:'Count all the crystals together!'},o);
const MZDINO=(sp)=>()=>`<svg viewBox="20 30 300 190">${drawDino(sp,{size:1.6})}</svg>`;
const MZLEVELS=[
 MZL({title:'The Glitch Rex',count:30,addWin:'Super sums! Tap Next. What broke the door?',pages:[
  {t:'Ronan comes to the secret dino lab. The lights flash. ALARM!',a:'mxa1'},
  {t:'The big steel door is smashed. Look at the claw marks!',a:'mxa2'},
  {game:'count'},{game:'add'},
  {t:'A baby rex hides under a desk. It has one big eye and one small eye!',a:'mxa3'},
  {game:'name'},
  {t:'ROAR! Its mum is the Mighty Glitch Rex. She glows with blue cracks!',a:'mxa4'},
  {game:'read'},
  {t:'Dr Nova gives the baby a snack. It follows Ronan home.',a:'mxa5'},
  {fact:true,t:'Did you know? A T. rex had teeth as long as a banana!',a:'mxa4'}],
  countTip:'Count the crystals in the lab!',end:'You found the Glitch Rex, Ronan!',endArt:'mxa5',reward:'dino-glitchrex',rewardArt:MZDINO('glitchrex1'),rewardText:'A baby Glitch Rex<br>joins your Den!'}),
 MZL({title:'Rex of the Fog',count:40,addWin:'Great sums! Tap Next. What made that footprint?',pages:[
  {t:'Ronan and Dr Nova go into the misty swamp. It is so foggy!',a:'mxb1'},
  {t:'Look! A giant footprint in the mud.',a:'mxb2'},
  {game:'count'},{game:'add'},
  {t:'Something big comes out of the fog. It is a ghost-white rex!',a:'mxb3'},
  {game:'name'},
  {t:'The Fog Rex roars. Zap hides behind Ronan. Eek!',a:'mxb4'},
  {game:'read'},
  {t:'Behind it is a little fog baby. Ronan takes it back to the lab.',a:'mxb5'},
  {fact:true,t:'Did you know? A T. rex had a super nose. It could smell food from far, far away!',a:'mxb3'}],
  countTip:'Count the crystals in the swamp!',end:'You found the Fog Rex, Ronan!',endArt:'mxb5',reward:'dino-fogrex',rewardArt:MZDINO('fogrex1'),rewardText:'A baby Fog Rex<br>joins your Den!'}),
 MZL({title:'Twin-Jaw Rex',count:50,addWin:'Super sums! Tap Next. Who is roaring?',pages:[
  {t:'In the deep canyon they hear ROAR! ROAR! Two roars at once!',a:'mxc1'},
  {t:'It is a rex with two heads!',a:'mxc2'},
  {game:'count'},{game:'add'},
  {t:'One head snaps left. One head snaps right. Watch out!',a:'mxc3'},
  {game:'name'},
  {t:'The Twin-Jaw Rex is guarding a glowing egg.',a:'mxc4'},
  {game:'read'},
  {t:'Crack! Out pops a baby with two heads. One is grumpy and one is cheeky!',a:'mxc5'},
  {fact:true,t:'Did you know? A T. rex had one of the strongest bites of any animal ever!',a:'mxc2'}],
  countTip:'Count the crystals in the canyon!',end:'You found the Twin-Jaw Rex, Ronan!',endArt:'mxc5',reward:'dino-twinrex',rewardArt:MZDINO('twinrex1'),rewardText:'A baby Twin-Jaw Rex<br>joins your Den!'}),
 MZL({title:'Lava Mutant Rex',count:60,addWin:'Hot sums! Tap Next. What is that glow?',pages:[
  {t:'Up on the volcano, the rocks glow orange. Hot, hot, hot!',a:'mxd1'},
  {t:'A rex made of rock and lava stomps out!',a:'mxd2'},
  {game:'count'},{game:'add'},
  {t:'Smoke pours out of its nose. Its eyes glow like fire!',a:'mxd3'},
  {game:'name'},
  {t:'Dr Nova finds the green goo that made it. It came from the lab!',a:'mxd4'},
  {game:'read'},
  {t:'A little lava baby puffs smoke. Puff, puff! Ronan takes it home.',a:'mxd5'},
  {fact:true,t:'Did you know? Lava can be hotter than a pizza oven. It glows orange because it is so hot!',a:'mxd2'}],
  countTip:'Count the crystals on the volcano!',end:'You found the Lava Rex, Ronan!',endArt:'mxd5',reward:'dino-lavarex',rewardArt:MZDINO('lavarex1'),rewardText:'A baby Lava Rex<br>joins your Den!'}),
 MZL({title:'Mutant Mayhem',count:70,addMin:10,bg:'mut_arena',team:['glitchrex3','fogrex3','twinrex3','lavarex3'],foes:['fogrex2','twinrex3','lavarex3'],pick:1,teamName:'Team Ronan',foeName:'The Wild Mutants',coin:12,addWin:'Great sums! Tap Next. Battle time!',pages:[
  {t:'The wild mutants are fighting in the lab yard! Ronan picks his mightiest rex.',a:'mxe1'},
  {t:'Fog Rex against Lava Rex. ROAR!',a:'mxe2'},
  {game:'count'},
  {t:'Uh oh! The Twin-Jaw Rex wants to fight too!',a:'mxe3'},
  {game:'battle'},
  {t:'The wild mutants are too tired to fight. Now they are calm.',a:'mxe4'},
  {t:'You win! Ronan\'s Glitch Rex turns to gold!',a:'mxe5'},
  {fact:true,t:'Did you know? A T. rex was as long as a bus!',a:'mxe1'}],
  countTip:'Count the crystals before the battle!',end:'You stopped the mutants, Ronan!',endArt:'mxe5',reward:'dino-gold_glitchrex3',rewardArt:MZDINO('gold_glitchrex3'),rewardText:'The golden Glitch Rex<br>joins your Den!'})
];
const MZNODES=[{n:'The Glitch Rex',x:480,y:280},{n:'Rex of the Fog',x:170,y:300},{n:'Twin-Jaw Rex',x:820,y:290},{n:'Lava Mutant Rex',x:500,y:80},{n:'Mutant Mayhem',x:470,y:470}];

Object.assign(art,{
 mxf1:()=>`${MZB('basement')}${NOVA(40,130)}${MZP('mut_vial',260,230,150)}${MZT('Green goo!',230,90,'#7affa0')}`,
 mxf2:()=>`${MZB('basement')}${MZM('glitchrex3',60,80,300)}${MZM('fogrex3',290,90,290,true)}${MZT('SPLASH!',220,80,'#7affa0')}`,
 mxf3:()=>`${MZB('basement')}${MZM('glitchrex4',60,0,480)}`,
 mxf4:()=>`${MZB('basement')}${MZM('twinrex4',0,60,300)}${MZM('lavarex4',280,60,310,true)}${MZT('Yuck!',240,90,'#7affa0')}`,
 mxf5:()=>`${MZB('basement')}${MZM('fogrex4',90,0,440)}${MZT('Creepy!',40,90)}`,
 mxf6:()=>`${MZB('arena')}${MZM('glitchrex4',160,30,380)}${NOVA(40,130)}${MZT('ULTRA!',380,90,'#7affa0')}`
});
MZLEVELS.push(MZL({title:'The Ultra Mutants',count:80,addMin:10,bg:'mut_basement',names:['glitchrex4','fogrex4','twinrex4','lavarex4','glitchrex3','fogrex3','twinrex3','lavarex3'],team:['glitchrex3','fogrex3','twinrex3','lavarex3'],foes:['fogrex4','twinrex4','lavarex4','glitchrex4'],pick:1,teamName:'Team Ronan',foeName:'The Ultra Mutants',coin:15,addWin:'Great sums! Tap Next. What is in the goo?',pages:[
  {t:'Under the lab is a secret basement. It is full of bubbling green goo!',a:'mxf1'},
  {t:'SPLASH! The mutant rexes fall into the goo!',a:'mxf2'},
  {game:'count'},{game:'add'},
  {t:'Out comes the ULTRA Glitch Rex. Six arms and one giant eye! Yuck!',a:'mxf3'},
  {game:'name'},
  {t:'The Twin-Jaw Rex has three heads now. The Lava Rex drips lava drool!',a:'mxf4'},
  {t:'The Ultra Fog Rex is all spikes and creepy claws.',a:'mxf5'},
  {game:'battle'},
  {t:'You beat the Ultra Mutants! Now your rexes can go ULTRA too!',a:'mxf6'},
  {game:'read'},
  {fact:true,t:'Did you know? Some real dinosaurs had bumpy, lumpy skin, like a crocodile!',a:'mxf3'}],
  countTip:'Count the crystals in the goo!',end:'You beat the Ultra Mutants, Ronan!',endArt:'mxf6',reward:'mut-ultra',rewardArt:MZDINO('glitchrex4'),rewardText:'Your mutant rexes can<br>evolve to ULTRA in your Den!'}));
MZNODES.push({n:'The Ultra Mutants',x:290,y:110});
const MZMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#1e2846" stroke="#5a3a8a" stroke-width="10"/><image href="${PROPIMG.mut_mapimg?PROPIMG.mut_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/><path d="M480 280 Q300 230 170 300 Q480 380 820 290 Q700 120 500 80 Q300 300 470 470 Q200 300 290 110" stroke="#7affa0" stroke-width="12" fill="none" stroke-dasharray="4 22" stroke-linecap="round" opacity=".9"/>`;

