// ---------- Ronan: Fungus Forest (mushroom and fungus monsters) ----------
const ITEM_FGCOIN={n:'mushroom coins',pet:'Pip',vb:'0 0 40 40',svg:'<circle cx="20" cy="20" r="16" fill="#f0c030" stroke="#a87a10" stroke-width="2.4"/><path d="M9 20 C9 12 31 12 31 20 Z" fill="#e8a020" stroke="#a87a10" stroke-width="1.6"/><circle cx="15" cy="17" r="1.8" fill="#fff3b0"/><circle cx="21" cy="15" r="1.8" fill="#fff3b0"/><circle cx="26" cy="18" r="1.6" fill="#fff3b0"/><rect x="17" y="20" width="6" height="9" rx="2" fill="#f4d060" stroke="#a87a10" stroke-width="1.4"/>',
 add:(a,b)=>`Pip has ${a} mushroom ${a===1?'coin':'coins'}. Ranger Fern gives Pip ${b} more. How many coins now?`,sub:(a,b)=>`Pip has ${a} mushroom coins. ${b} roll away under the leaves. How many are left?`,subTip:'The faded coins rolled away. Count the ones that are left!'};
const FGNAMES=['glowcap1','glowcap3','puffball1','puffball3','slimemould1','slimemould3','stinkhorn1','stinkhorn3','shelfmonster1','shelfmonster3'];
const FGB=n=>bgImg('fungus_'+n);
const FERNG=(x,w=150,b=398)=>`<use href="#fernS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const FGT=(t,x,y,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#0a2a1a" stroke-width="7" paint-order="stroke">${t}</text>`;
const FGP=(n,x,y,w)=>PROP(n,x,y,w);
const FGM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
Object.assign(art,{
 fga1:()=>`${FGB('glade')}${FERNG(60)}${FGM('fgpip',250,170,280)}${FGT('Hello!',300,100,'#8affe0')}`,
 fga2:()=>`${FGB('glade')}${FERNG(50)}${FGP('fungus_basket',250,210,150)}${FGT('A basket!',250,100)}`,
 fga3:()=>`${FGB('glade')}${FGM('glowcap1',160,150,320)}${FGT('Glow!',80,100,'#8affe0')}`,
 fga4:()=>`${FGB('glade')}${FGM('glowcap3',30,80,540)}${FGT('WOW!',400,90,'#8affe0')}`,
 fga5:()=>`${FGB('glade')}${FGM('glowcap1',270,190,280)}${FERNG(60)}`,
 fgb1:()=>`${FGB('hollow')}${FERNG(40)}${FGT('Puff, puff!',250,90)}`,
 fgb2:()=>`${FGB('hollow')}${FGM('puffball1',180,140,270)}${FGT('Hello!',60,100)}`,
 fgb3:()=>`${FGB('hollow')}${FGM('puffball2',60,160,360)}${FGP('fungus_spores',380,80,190)}`,
 fgb4:()=>`${FGB('hollow')}${FGM('puffball3',30,90,540)}${FGT('POOF!',60,90,'#ffe08a')}`,
 fgb5:()=>`${FGB('hollow')}${FGM('puffball1',290,180,240)}${FERNG(60)}`,
 fgc1:()=>`${FGB('logs')}${FERNG(40)}${FGP('fungus_log',200,260,360)}${FGT('Mossy logs!',230,90)}`,
 fgc2:()=>`${FGB('logs')}${FGM('slimemould1',110,190,300)}${FGP('fungus_magnifier',360,140,170)}${FGT('Wiggle!',60,100,'#ffe040')}`,
 fgc3:()=>`${FGB('logs')}${FGM('slimemould2',50,150,480)}`,
 fgc4:()=>`${FGB('logs')}${FGM('slimemould3',30,90,540)}${FGT('SPLAT!',380,90,'#ffe040')}`,
 fgc5:()=>`${FGB('logs')}${FGM('slimemould1',260,200,290)}${FERNG(60)}`,
 fgd1:()=>`${FGB('swamp')}${FERNG(40)}${FGT('Pooh!',300,100,'#c8f060')}`,
 fgd2:()=>`${FGB('swamp')}${FGM('stinkhorn1',170,120,290)}${FGT('Sniff?',60,100)}`,
 fgd3:()=>`${FGB('swamp')}${FGM('stinkhorn2',90,60,420)}`,
 fgd4:()=>`${FGB('swamp')}${FGM('stinkhorn3',30,90,540)}${FGT('PHWOAR!',330,90,'#c8f060')}`,
 fgd5:()=>`${FGB('swamp')}${FGM('stinkhorn1',280,160,260)}${FERNG(60)}`,
 fge1:()=>`${FGB('ring')}${FERNG(40)}${FGT('A fairy ring!',210,90,'#ffd0f0')}`,
 fge2:()=>`${FGB('ring')}${FGM('toadstoolgiant',30,60,540)}`,
 fge3:()=>`${FGB('ring')}${FGM('toadstoolgiant',200,80,390)}${FGM('shelfmonster3',10,200,260)}${FGT('Run!',40,100)}`,
 fge4:()=>`${FGB('ring')}${FGM('shelfmonster3',30,100,360)}${FGM('shelfmonster1',360,210,230)}`,
 fge5:()=>`${FGB('ring')}${FGP('fungus_trophy',40,190,180)}${FERNG(240)}${FGM('fgpip',380,190,240)}`
});
const FGLV=o=>Object.assign({addN:4,addMin:10,addMax:19,countStyle:'fgcoin',item:ITEM_FGCOIN,names:FGNAMES,noBig:true,winText:'You found all<br>the mushroom coins!',nameTip:'Which fungus monster is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your fungus monsters! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',countWin:'You found all the mushroom coins! Tap Next.',addTip:'Count all the mushroom coins together!'},o);
const FGDINO=sp=>()=>`<svg viewBox="20 30 300 190">${drawDino(sp,{size:1.6})}</svg>`;
const FGLEVELS=[
 FGLV({title:'The Glowing Glade',count:30,addWin:'Super sums! Tap Next. What is glowing?',pages:[
  {t:'Ronan meets Ranger Fern in a dark, magic forest. Pip the little mushroom hops along too!',a:'fga1'},
  {t:'Ranger Fern has a basket to collect mushroom coins.',a:'fga2'},
  {game:'count'},{game:'add'},
  {t:'A tiny mushroom with a glowing blue cap peeks out. Glow, glow!',a:'fga3'},
  {game:'name'},
  {t:'WOW! Its big brother is a giant Glowcap. It glows like a tree full of lights!',a:'fga4'},
  {game:'read'},
  {t:'The little Glowcap follows Ronan. It lights up the dark path!',a:'fga5'},
  {fact:true,t:'Did you know? Some mushrooms really glow in the dark!',a:'fga4'}],
  countTip:'Count the mushroom coins in the glade!',end:'You found a Glowcap, Ronan!',endArt:'fga5',reward:'dino-glowcap',rewardArt:FGDINO('glowcap1'),rewardText:'A baby Glowcap<br>joins your Den!'}),
 FGLV({title:'Puffball Hollow',count:40,addWin:'Great sums! Tap Next. What is puffing?',pages:[
  {t:'In Puffball Hollow, round white balls sit all over the grass.',a:'fgb1'},
  {t:'A soft little puffball says hello! It is round and squishy.',a:'fgb2'},
  {game:'count'},{game:'add'},
  {t:'A bigger puffball jumps, and a cloud of spores puffs out!',a:'fgb3'},
  {game:'name'},
  {t:'POOF! The giant Puffball blows out a huge cloud of brown spores!',a:'fgb4'},
  {game:'read'},
  {t:'The little Puffball bounces along after Ronan.',a:'fgb5'},
  {fact:true,t:'Did you know? One big puffball can puff out trillions of tiny spores!',a:'fgb4'}],
  countTip:'Count the mushroom coins in the hollow!',end:'You found a Puffball, Ronan!',endArt:'fgb5',reward:'dino-puffball',rewardArt:FGDINO('puffball1'),rewardText:'A baby Puffball<br>joins your Den!'}),
 FGLV({title:'The Mossy Logs',count:50,addWin:'Super sums! Tap Next. What is wiggling?',pages:[
  {t:'Big old logs lie on the forest floor. They are covered in moss.',a:'fgc1'},
  {t:'Ranger Fern looks through a magnifying glass. A little yellow blob is wiggling!',a:'fgc2'},
  {game:'count'},{game:'add'},
  {t:'A bigger Slime Mould spreads out like a yellow net.',a:'fgc3'},
  {game:'name'},
  {t:'SPLAT! The giant Slime Mould oozes all over the logs!',a:'fgc4'},
  {game:'read'},
  {t:'The little Slime Mould oozes along after Ronan.',a:'fgc5'},
  {fact:true,t:'Did you know? Slime mould has no brain, but it can still find its way through a maze!',a:'fgc3'}],
  countTip:'Count the mushroom coins by the logs!',end:'You found a Slime Mould, Ronan!',endArt:'fgc5',reward:'dino-slimemould',rewardArt:FGDINO('slimemould1'),rewardText:'A baby Slime Mould<br>joins your Den!'}),
 FGLV({title:'Stinkhorn Swamp',count:60,addWin:'Smelly sums! Tap Next. What is that smell?',pages:[
  {t:'Pooh! Something smells funny in the swamp.',a:'fgd1'},
  {t:'A little mushroom with a pointy hat pokes up. It is a Stinkhorn!',a:'fgd2'},
  {game:'count'},{game:'add'},
  {t:'A bigger Stinkhorn wiggles, and green smelly clouds float up.',a:'fgd3'},
  {game:'name'},
  {t:'PHWOAR! The giant Stinkhorn is the smelliest monster in the forest!',a:'fgd4'},
  {game:'read'},
  {t:'The little Stinkhorn follows Ronan. Ronan holds his nose and laughs!',a:'fgd5'},
  {fact:true,t:'Did you know? Stinkhorns smell like rotten meat so flies will come and carry their spores away!',a:'fgd3'}],
  countTip:'Count the mushroom coins in the swamp!',end:'You found a Stinkhorn, Ronan!',endArt:'fgd5',reward:'dino-stinkhorn',rewardArt:FGDINO('stinkhorn1'),rewardText:'A baby Stinkhorn<br>joins your Den!'}),
 FGLV({title:'The Fairy Ring',count:70,addMin:10,bg:'fungus_ring',team:['glowcap3','puffball3','slimemould3','stinkhorn3'],foes:['shelfmonster2','shelfmonster3','toadstoolgiant'],pick:1,teamName:'Team Ronan',foeName:'The Toadstool Giant',coin:12,addWin:'Great sums! Tap Next. What is in the ring?',pages:[
  {t:'In the middle of the forest is a big ring of red toadstools.',a:'fge1'},
  {t:'It is the Toadstool Giant! It has a huge red cap and long root arms!',a:'fge2'},
  {game:'count'},
  {t:'Run! The Toadstool Giant and the Shelf Monsters stomp out of the trees!',a:'fge3'},
  {game:'battle'},
  {t:'The Toadstool Giant goes back to sleep. A baby Shelf Monster peeks out.',a:'fge4'},
  {t:'Ronan saves Fungus Forest and wins the Golden Mushroom!',a:'fge5'},
  {fact:true,t:'Did you know? The biggest living thing in the world is a fungus under a forest. It is bigger than a thousand football fields!',a:'fge2'}],
  countTip:'Count the mushroom coins in the fairy ring!',end:'You beat the Toadstool Giant, Ronan!',endArt:'fge5',reward:'dino-shelfmonster',rewardArt:FGDINO('shelfmonster1'),rewardText:'A baby Shelf Monster<br>joins your Den!'})
];
const FGNODES=[{n:'The Glowing Glade',x:215,y:150},{n:'Puffball Hollow',x:760,y:150},{n:'The Mossy Logs',x:250,y:460},{n:'Stinkhorn Swamp',x:790,y:430},{n:'The Fairy Ring',x:500,y:285}];
const FGMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#1a2e1a" stroke="#8a5a2a" stroke-width="10"/><image href="${PROPIMG.fungus_mapimg?PROPIMG.fungus_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/>`;
