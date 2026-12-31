// ---------- Monster Island (Ronan) ----------
const ITEM_KCRY={n:'crystals',pet:'Rumble',vb:'0 0 40 40',svg:'<path d="M20 3 L33 14 L28 36 L12 36 L7 14Z" fill="#ff9a2a" stroke="#a84a0a" stroke-width="2.2" stroke-linejoin="round"/><path d="M20 3 L20 36 M7 14 L33 14" stroke="#ffe0a0" stroke-width="1.6" opacity=".8"/><path d="M12 12 l5 -5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>',
 add:(a,b)=>`Rumble has ${a} ${a===1?'crystal':'crystals'}. He finds ${b} more. How many crystals now?`,sub:(a,b)=>`Rumble has ${a} crystals. He eats ${b}. Crunch! How many are left?`,subTip:'Rumble ate the faded crystals. Crunch! Count the ones that are left!'};
const MONNAMES=['rumble1','rumble4','glowmoth1','glowmoth3','krabbor1','krabbor3','kongo1','kongo3','hydra1','hydra3'];
const KBG=n=>bgImg('kaiju_'+n);
const KAI=(x,w=130,b=398)=>`<use href="#kaiS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const KTXT=(t,x,y,c='#a8301a')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#fff" stroke-width="6" paint-order="stroke">${t}</text>`;
const KP=(n,x,y,w)=>PROP(n,x,y,w);
const KM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
Object.assign(art,{
 ka1:()=>`${KBG('island')}${KAI(80,140)}${KP('kaiju_footprint',300,320,200)}${KTXT('Monster Island!',230,90,'#1f6a8a')}`,
 ka2:()=>`${KBG('nest')}${KP('kaiju_egg',240,150,150)}${KAI(60,120)}${KTXT('A giant egg!',330,90,'#a8501a')}`,
 ka3:()=>`${KBG('nest')}${KP('kaiju_egg',240,150,150)}${KTXT('Crack!',90,110)}${KTXT('Crack!',380,170)}`,
 ka4:()=>`${KBG('nest')}${KP('kaiju_egg_open',140,290,280)}${KM('rumble1',200,120,260)}`,
 ka5:()=>`${KBG('nest')}${KM('rumble1',260,130,260)}${KAI(60,130)}${KTXT('Hello, Rumble!',230,90,'#1f6a8a')}`,
 kb1:()=>`${KBG('citynight')}${KM('rumble2',180,90,320)}${KTXT('It is so dark!',150,80,'#fff')}`,
 kb2:()=>`${KBG('citynight')}${KM('glowmoth1',200,180,240)}${KAI(40,120)}`,
 kb3:()=>`${KBG('citynight')}${KM('glowmoth2',220,100,260)}${KTXT('Flap, flap!',60,90,'#fff')}`,
 kb4:()=>`${KBG('citynight')}<rect width="600" height="420" fill="#ffe27a" opacity=".12"/>${KM('glowmoth3',140,20,340)}${KTXT('Glow!',420,300,'#fff')}`,
 kb5:()=>`${KBG('citynight')}${KM('glowmoth3',300,10,260)}${KM('rumble2',30,130,280)}`,
 kc1:()=>`${KBG('beach')}${KAI(40,130)}${KM('rumble2',250,110,300)}`,
 kc2:()=>`${KBG('beach')}${KP('kaiju_pier',20,250,560)}${KM('krabbor2',200,230,200)}${KTXT('Help!',80,100)}`,
 kc3:()=>`${KBG('beach')}${KM('krabbor3',160,110,340)}${KTXT('Snip, snap!',40,90)}`,
 kc4:()=>`${KBG('beach')}${KM('rumble3',20,60,320)}${KM('krabbor3',300,150,280)}${KTXT('Heave!',380,90,'#1f6a8a')}`,
 kc5:()=>`${KBG('beach')}${KM('krabbor1',230,250,140)}${KM('krabbor3',330,140,250)}${KAI(60,120)}`,
 kd1:()=>`${KBG('jungle')}${KAI(50,130)}${KM('rumble3',230,70,320)}${KTXT('Stomp, stomp!',220,80,'#2a6a2a')}`,
 kd2:()=>`${KBG('jungle')}${KM('kongo3',200,20,330)}${KTXT('Boom, boom!',40,90,'#5a3a1a')}`,
 kd3:()=>`${KBG('jungle')}${KP('kaiju_bananas',380,270,130)}${KM('kongo1',140,170,240)}`,
 kd4:()=>`${KBG('jungle')}${KP('kaiju_bananas',230,280,140)}${KM('kongo3',330,40,280)}${KM('rumble3',10,80,280)}`,
 kd5:()=>`${KBG('jungle')}${KM('kongo3',300,40,280)}${KM('kongo1',140,190,170)}${KAI(30,120)}`,
 ke1:()=>`${KBG('city')}${KP('kaiju_tower',40,40,140)}${KM('hydra3',190,30,380)}${KTXT('Oh no!',40,80)}`,
 ke2:()=>`${KBG('city')}${KP('kaiju_bus',60,300,170)}${KM('hydra3',250,40,330)}${KTXT('Stomp!',40,80)}`,
 ke3:()=>`${KBG('city')}${KM('rumble4',10,60,300)}${KM('kongo3',380,110,200)}${KM('krabbor3',230,230,170)}${KM('glowmoth3',280,0,200)}`,
 ke4:()=>`${KBG('city')}${KM('rumble4',20,60,300)}${KM('hydra3',300,60,300,true)}${KTXT('ROAR!',230,80)}`,
 ke5:()=>`${KBG('city')}${KM('hydra1',380,200,180,true)}${KM('rumble4',20,80,280)}${KP('kaiju_trophy',270,250,110)}`
});
const KL=(o)=>Object.assign({countStyle:'crystal',item:ITEM_KCRY,noBig:true,winText:'You found all<br>the crystals!',
 nameTip:'Which monster is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your monsters! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 countWin:'You found all the crystals! Now some crystal sums.',addN:3,addTip:'Count the crystals, then tap the answer.'},o);
const KLEVELS=[
 KL({title:'The Giant Egg',count:20,names:MONNAMES.slice(0,8),addWin:'Great sums! Tap Next. What is in the egg?',pages:[
  {t:'This is Monster Island! Captain Kai looks after the giant monsters.',a:'ka1'},
  {t:'Look! A giant egg on top of the volcano!',a:'ka2'},
  {game:'count'},{game:'add'},
  {t:'The egg wobbles. Crack! Crack!',a:'ka3'},
  {game:'name'},
  {t:'Out pops a baby monster!',a:'ka4'},
  {game:'read'},
  {t:'Captain Kai says, "His name is Rumble!"',a:'ka5'},
  {fact:true,t:'Did you know? Dinosaurs hatched from eggs, just like baby birds do!',a:'ka2'}],
  countTip:'Count the crystals on the volcano!',end:'You found baby Rumble, Ronan!',endArt:'ka5',reward:'dino-rumble',rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino('rumble1',{size:1.6})}</svg>`,rewardText:'Baby Rumble<br>joins your Den!'}),
 KL({title:'Lights Out',count:25,names:MONNAMES,addWin:'Super sums! Tap Next. Who can make light?',pages:[
  {t:'Oh no! The lights go out in the city. It is so dark!',a:'kb1'},
  {t:'A fuzzy caterpillar has glowing spots.',a:'kb2'},
  {game:'count'},{game:'add'},
  {t:'It grows wings. Flap, flap!',a:'kb3'},
  {game:'name'},
  {t:'It is Glowmoth! Her big wings light up the city.',a:'kb4'},
  {game:'read'},
  {t:'Rumble waves. "Thank you, Glowmoth!"',a:'kb5'},
  {fact:true,t:'Did you know? Fireflies make their own light, to talk to each other!',a:'kb4'}],
  countTip:'Count the glowing crystals!',end:'Glowmoth lit up the city, Ronan!',endArt:'kb4',reward:'dino-glowmoth',rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino('glowmoth1',{size:1.6})}</svg>`,rewardText:'A glow caterpillar<br>joins your Den!'}),
 KL({title:'Crab Beach',count:30,names:MONNAMES,addWin:'Great sums! Tap Next. Who is calling for help?',pages:[
  {t:'Rumble and Captain Kai go to the beach.',a:'kc1'},
  {t:'"Help!" A crab is stuck under the pier!',a:'kc2'},
  {game:'count'},{game:'add'},
  {t:'It is Krabbor! His claws go snip, snap!',a:'kc3'},
  {game:'name'},
  {t:'Rumble pulls hard. Heave! Krabbor is free!',a:'kc4'},
  {game:'read'},
  {t:'Krabbor has a baby crab. They both wave their claws.',a:'kc5'},
  {fact:true,t:'Did you know? The Japanese spider crab has legs as long as a car!',a:'kc3'}],
  countTip:'Count the crystals on the beach!',end:'You saved Krabbor, Ronan!',endArt:'kc5',reward:'dino-krabbor',rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino('krabbor1',{size:1.6})}</svg>`,rewardText:'A little crab<br>joins your Den!'}),
 KL({title:'The Jungle King',count:35,names:MONNAMES,addWin:'Super sums! Tap Next. Who is the jungle king?',pages:[
  {t:'Stomp, stomp! Rumble walks into the giant jungle.',a:'kd1'},
  {t:'A giant ape beats his chest. Boom, boom! It is Kongo!',a:'kd2'},
  {game:'count'},{game:'add'},
  {t:'Baby Kongo is hungry. He wants bananas!',a:'kd3'},
  {game:'name'},
  {t:'Rumble finds a giant bunch of bananas. Yum!',a:'kd4'},
  {game:'read'},
  {t:'Kongo is happy. Now he is Rumble\'s friend!',a:'kd5'},
  {fact:true,t:'Did you know? Gorillas are the biggest apes in the world!',a:'kd2'}],
  countTip:'Count the crystals in the jungle!',end:'You met the Jungle King, Ronan!',endArt:'kd5',reward:'dino-kongo',rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino('kongo1',{size:1.6})}</svg>`,rewardText:'Baby Kongo<br>joins your Den!'}),
 KL({title:'City Showdown',count:40,names:MONNAMES,addMin:10,bg:'kaiju_city',team:['rumble4','kongo3','krabbor3'],foes:['hydra1','hydra2','hydra3'],teamName:'The Monsters',foeName:'The Hydras',coin:10,addWin:'Great sums! Tap Next. Uh oh, who is that?',pages:[
  {t:'Oh no! A three-headed Hydra stomps into the city!',a:'ke1'},
  {t:'Stomp! Stomp! Watch out for the bus!',a:'ke2'},
  {game:'count'},{game:'add'},
  {t:'Rumble calls his friends. All the monsters come to help!',a:'ke3'},
  {game:'battle'},
  {t:'Rumble roars his biggest roar. The Hydra stops.',a:'ke4'},
  {t:'The Hydra was just lonely. Now he has friends too!',a:'ke5'},
  {fact:true,t:'Did you know? In old stories, the Hydra was a monster with lots of heads!',a:'ke4'}],
  countTip:'Count the crystals in the city!',end:'You saved the city, Ronan!',endArt:'ke5',reward:'dino-hydra',rewardArt:()=>`<svg viewBox="20 30 300 190">${drawDino('hydra1',{size:1.6})}</svg>`,rewardText:'A little Hydra<br>joins your Den!'})
];
const KLV=[{n:'The Giant Egg',x:250,y:115},{n:'Lights Out',x:850,y:120},{n:'Crab Beach',x:500,y:385},{n:'The Jungle King',x:170,y:335},{n:'City Showdown',x:870,y:345}];
const KMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#bfe8f8" stroke="#1f6a8a" stroke-width="10"/><image href="${PROPIMG.kaiju_mapimg?PROPIMG.kaiju_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/><path d="M250 115 Q560 40 850 120 Q700 330 500 385 Q320 440 170 335 Q560 560 870 345" stroke="#fff" stroke-width="12" fill="none" stroke-dasharray="4 22" stroke-linecap="round" opacity=".9"/>`;


