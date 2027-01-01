// ---------- Ronan: Junkyard Island (recycling junk monsters) ----------
const ITEM_JKCOIN={n:'junk coins',pet:'Tinny',vb:'0 0 40 40',svg:'<circle cx="20" cy="20" r="16" fill="#f4c430" stroke="#a8741a" stroke-width="2.4"/><circle cx="20" cy="20" r="12" fill="none" stroke="#ffe27a" stroke-width="1.5"/><path d="M20 11 L24 17 L21.5 17 L21.5 20 L18.5 20 L18.5 17 L16 17Z M27.5 24 L24 29.5 L23 27.2 L20 28.5 L19 25.8 L22 24.6 L21 22.4Z M12.5 24 L19 22.5 L18 25 L21 26.5 L19.6 29 L16.5 27.5 L15.3 29.8Z" fill="#8a5a0a"/>',
 add:(a,b)=>`Tinny has ${a} junk ${a===1?'coin':'coins'}. Captain Cog gives him ${b} more. How many coins now?`,sub:(a,b)=>`Tinny has ${a} junk coins. ${b} roll away. How many are left?`,subTip:'The faded coins rolled away. Count the ones that are left!'};
const JKNAMES=['bottlebug1','bottlebug3','cancrab1','cancrab3','tyreworm1','tyreworm3','binbeast1','binbeast3','scraprobot1','scraprobot3'];
const JKB=n=>bgImg('junk_'+n);
const COG=(x,w=130,b=398)=>`<use href="#cogS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const JKT=(t,x,y,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#2a1a0a" stroke-width="7" paint-order="stroke">${t}</text>`;
const JKP=(n,x,y,w)=>PROP(n,x,y,w);
const JKM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
const TIN=(x,y,w=120,flip=false)=>JKM('tinny',x,y,w,flip);
Object.assign(art,{
 jka1:()=>`${JKB('bottles')}${COG(40,130)}${TIN(140,190,280)}${JKP('junk_bottle',330,290,110)}${JKP('junk_bottle',450,310,90)}${JKT('Bottles!',300,100,'#a8e8ff')}`,
 jka2:()=>`${JKB('bottles')}${JKM('bottlebug1',190,200,260)}${JKT('Clink!',70,100,'#a8e8ff')}`,
 jka3:()=>`${JKB('bottles')}${JKM('bottlebug2',110,120,380)}${JKT('Buzz!',60,90,'#fff08a')}`,
 jka4:()=>`${JKB('bottles')}${JKM('bottlebug3',30,60,530)}${JKT('BUZZ!',400,80,'#fff08a')}`,
 jka5:()=>`${JKB('bottles')}${JKM('bottlebug1',300,250,220)}${COG(60,130)}`,
 jkb1:()=>`${JKB('cans')}${COG(40,130)}${TIN(150,200,260)}${JKP('junk_can',380,290,80)}${JKT('A can castle!',220,90,'#ffe27a')}`,
 jkb2:()=>`${JKB('cans')}${JKM('cancrab1',190,220,250)}${JKT('Click!',70,100)}`,
 jkb3:()=>`${JKB('cans')}${JKM('cancrab2',110,150,360)}${JKT('Snap!',60,90,'#ffb0a0')}`,
 jkb4:()=>`${JKB('cans')}${JKM('cancrab3',30,60,530)}${JKT('CLANG!',390,80,'#ffb0a0')}`,
 jkb5:()=>`${JKB('cans')}${JKM('cancrab1',290,260,230)}${COG(60,130)}`,
 jkc1:()=>`${JKB('tyres')}${COG(40,130)}${TIN(150,200,260)}${JKT('Dark!',330,110,'#ffe27a')}`,
 jkc2:()=>`${JKB('tyres')}${JKM('tyreworm1',170,190,290)}${JKT('Boing!',70,100,'#ffc070')}`,
 jkc3:()=>`${JKB('tyres')}${JKM('tyreworm2',80,95,430)}${JKT('Wiggle!',60,90,'#ffc070')}`,
 jkc4:()=>`${JKB('tyres')}${JKM('tyreworm3',30,30,530)}${JKT('VROOM!',380,80,'#ffc070')}`,
 jkc5:()=>`${JKB('tyres')}${JKM('tyreworm1',290,225,240)}${COG(60,130)}`,
 jkd1:()=>`${JKB('bins')}${COG(40,130)}${JKP('junk_bin_blue',200,240,110)}${JKT('Pee-yew!',300,100,'#c8ff8a')}`,
 jkd2:()=>`${JKB('bins')}${JKM('binbeast1',210,170,200)}${JKT('Hello!',60,100)}`,
 jkd3:()=>`${JKB('bins')}${JKM('binbeast2',120,130,340)}${JKT('Squelch!',50,90,'#c8ff8a')}`,
 jkd4:()=>`${JKB('bins')}${JKM('binbeast3',30,60,530)}${JKT('CRUNCH!',370,80,'#c8ff8a')}`,
 jkd5:()=>`${JKB('bins')}${JKM('binbeast1',320,220,170)}${COG(60,130)}`,
 jke1:()=>`${JKB('throne')}${COG(30,120)}${JKM('scraprobot2',200,150,230)}${JKM('scraprobot1',400,250,160,true)}`,
 jke2:()=>`${JKB('throne')}${JKM('junkgolem',30,50,540)}`,
 jke3:()=>`${JKB('throne')}${JKM('junkgolem',220,110,370)}${JKP('junk_trophy',50,190,120)}${JKT('The trophy!',40,90,'#ffd860')}`,
 jke4:()=>`${JKB('throne')}${JKM('junkgolem',20,130,340)}${JKM('scraprobot2',380,200,190,true)}${JKP('junk_magnet',460,330,70)}`,
 jke5:()=>`${JKB('throne')}${JKP('junk_trophy',60,170,130)}${TIN(170,170,300)}${JKM('scraprobot1',360,250,150)}${COG(460,120)}`
});
const JKL=o=>Object.assign({addN:4,addMin:10,addMax:19,countStyle:'jkcoin',item:ITEM_JKCOIN,names:JKNAMES,noBig:true,winText:'You found all<br>the junk coins!',nameTip:'Which junk monster is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your junk monsters! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',countWin:'You found all the junk coins! Tap Next.',addTip:'Count all the junk coins together!'},o);
const JKMON=sp=>()=>`<svg viewBox="20 30 300 190">${drawDino(sp,{size:1.6})}</svg>`;
const JKLEVELS=[
 JKL({title:'Bottle Mountain',count:30,addWin:'Super sums! Tap Next. What is in the bottles?',pages:[
  {t:'Captain Cog and Tinny find a big mountain of bottles!',a:'jka1'},
  {t:'Clink, clink! A baby bottle bug pops out.',a:'jka2'},
  {game:'count'},{game:'add'},
  {t:'A bigger bottle bug flaps its wings. Buzz!',a:'jka3'},
  {game:'name'},
  {t:'BUZZ! A giant bottle bug flies over the mountain!',a:'jka4'},
  {game:'read'},
  {t:'The baby bottle bug wants to come with Ronan.',a:'jka5'},
  {fact:true,t:'Did you know? A plastic bottle can take hundreds of years to break down, so recycling it really helps!',a:'jka1'}],
  countTip:'Count the junk coins on the mountain!',end:'You found a Bottle Bug, Ronan!',endArt:'jka5',reward:'dino-bottlebug',rewardArt:JKMON('bottlebug1'),rewardText:'A baby Bottle Bug<br>joins your Den!'}),
 JKL({title:'The Can Castle',count:40,addWin:'Great sums! Tap Next. Who lives in the castle?',pages:[
  {t:'Look! A big castle made of shiny cans!',a:'jkb1'},
  {t:'A baby can crab comes out. Click, click!',a:'jkb2'},
  {game:'count'},{game:'add'},
  {t:'A bigger can crab snaps its claws. Snap!',a:'jkb3'},
  {game:'name'},
  {t:'CLANG! The giant can crab is as big as a tower!',a:'jkb4'},
  {game:'read'},
  {t:'The baby can crab runs after Ronan.',a:'jkb5'},
  {fact:true,t:'Did you know? A drink can can be recycled and back on the shop shelf as a new can in about two months!',a:'jkb1'}],
  countTip:'Count the junk coins at the castle!',end:'You found a Can Crab, Ronan!',endArt:'jkb5',reward:'dino-cancrab',rewardArt:JKMON('cancrab1'),rewardText:'A baby Can Crab<br>joins your Den!'}),
 JKL({title:'The Tyre Tunnel',count:50,addWin:'Super sums! Tap Next. What is in the tunnel?',pages:[
  {t:'Captain Cog and Tinny peek into the tyre tunnel.',a:'jkc1'},
  {t:'A baby tyre worm rolls out. Boing!',a:'jkc2'},
  {game:'count'},{game:'add'},
  {t:'A bigger tyre worm wiggles past.',a:'jkc3'},
  {game:'name'},
  {t:'VROOM! The giant tyre worm zooms by!',a:'jkc4'},
  {game:'read'},
  {t:'The baby tyre worm rolls after Ronan.',a:'jkc5'},
  {fact:true,t:'Did you know? Old tyres can be recycled into soft ground for playgrounds!',a:'jkc4'}],
  countTip:'Count the junk coins in the tunnel!',end:'You found a Tyre Worm, Ronan!',endArt:'jkc5',reward:'dino-tyreworm',rewardArt:JKMON('tyreworm1'),rewardText:'A baby Tyre Worm<br>joins your Den!'}),
 JKL({title:'The Bin Bog',count:60,addWin:'Great sums! Tap Next. Who is in the bins?',pages:[
  {t:'Lots of bins sit by the muddy pond. Pee-yew!',a:'jkd1'},
  {t:'A baby bin beast peeks out of a lid. Hello!',a:'jkd2'},
  {game:'count'},{game:'add'},
  {t:'A bigger bin beast stomps in the mud. Squelch!',a:'jkd3'},
  {game:'name'},
  {t:'CRUNCH! The giant bin beast rolls in on big wheels!',a:'jkd4'},
  {game:'read'},
  {t:'The baby bin beast waddles after Ronan.',a:'jkd5'},
  {fact:true,t:'Did you know? Food scraps can go in compost and turn into food for plants!',a:'jkd1'}],
  countTip:'Count the junk coins by the bins!',end:'You found a Bin Beast, Ronan!',endArt:'jkd5',reward:'dino-binbeast',rewardArt:JKMON('binbeast1'),rewardText:'A baby Bin Beast<br>joins your Den!'}),
 JKL({title:'The Junk Throne',count:70,addMin:10,bg:'junk_throne',team:['bottlebug3','cancrab3','tyreworm3','binbeast3'],foes:['scraprobot2','scraprobot3','junkgolem'],pick:1,teamName:'Team Ronan',foeName:'The Junk Golem',coin:12,addWin:'Great sums! Tap Next. Who sits on the throne?',pages:[
  {t:'Scrap robots clank around the junk throne!',a:'jke1'},
  {t:'It is the Junk Golem! A giant made of junk!',a:'jke2'},
  {game:'count'},
  {t:'He is guarding the Golden Recycling Trophy!',a:'jke3'},
  {game:'battle'},
  {t:'The Junk Golem is beaten! His scrap robots run off.',a:'jke4'},
  {t:'Ronan wins the Golden Recycling Trophy! Tinny does a happy dance.',a:'jke5'},
  {fact:true,t:'Did you know? Recycling one can saves enough power to run a TV for about three hours!',a:'jke5'}],
  countTip:'Count the junk coins by the throne!',end:'You beat the Junk Golem, Ronan!',endArt:'jke5',reward:'dino-scraprobot',rewardArt:JKMON('scraprobot1'),rewardText:'A baby Scrap Robot<br>joins your Den!'})
];
const JKNODES=[{n:'Bottle Mountain',x:240,y:195},{n:'The Can Castle',x:755,y:195},{n:'The Tyre Tunnel',x:225,y:425},{n:'The Bin Bog',x:760,y:445},{n:'The Junk Throne',x:485,y:285}];
const JKMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#1a2a3a" stroke="#8a6a3a" stroke-width="10"/><image href="${PROPIMG.junk_mapimg?PROPIMG.junk_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/>`;
