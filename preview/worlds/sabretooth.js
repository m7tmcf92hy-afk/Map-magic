// ---------- Ronan: Sabre-Tooth Land (sabre-tooth cats and the Sabre King) ----------
// Species keys here are new on purpose: Ice Age Giants already uses sabre1-sabre4.
const ITEM_SBCOIN={n:'fang coins',pet:'Pebble',vb:'0 0 40 40',svg:'<circle cx="20" cy="20" r="16" fill="#f0c030" stroke="#a87a10" stroke-width="2.4"/><path d="M12 14 Q20 9 28 14 Q27 20 20 21 Q13 20 12 14Z" fill="#c8901a"/><path d="M14.5 19 L16 30 L18 20Z M25.5 19 L24 30 L22 20Z" fill="#fff8e0" stroke="#a87a10" stroke-width="0.8"/><circle cx="16.5" cy="15" r="1.6" fill="#7a5008"/><circle cx="23.5" cy="15" r="1.6" fill="#7a5008"/>',
 add:(a,b)=>`Pebble has ${a} fang ${a===1?'coin':'coins'}. Tala gives Pebble ${b} more. How many coins now?`,sub:(a,b)=>`Pebble has ${a} fang coins. ${b} get lost in the snow. How many are left?`,subTip:'The faded coins got lost. Count the ones that are left!'};
const SBNAMES=['megantereon1','megantereon3','scimitarcat1','scimitarcat3','xenosmilus1','xenosmilus3','pouchsabre1','pouchsabre3','barbourofelis1','barbourofelis3'];
const SBB=n=>bgImg('sabre_'+n);
const TALAG=(x,w=150,b=398)=>`<use href="#talaS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const PEBBLEG=(x,h=110,b=400)=>`<use href="#sbpebbleS" x="${x}" y="${(b-h*170/134.4).toFixed(0)}" width="${(h*200/134.4).toFixed(0)}" height="${(h*170/134.4).toFixed(0)}"/>`;
const SBT=(t,x,y,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#1e2a3a" stroke-width="7" paint-order="stroke">${t}</text>`;
const SBP=(n,x,y,w)=>PROP(n,x,y,w);
const SBM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
Object.assign(art,{
 sba1:()=>`${SBB('forest')}${SBP('sabre_fire',330,230,120)}${TALAG(40)}${PEBBLEG(200,100)}${SBT('Hello!',320,100,'#ffe08a')}`,
 sba2:()=>`${SBB('forest')}${TALAG(50)}${PEBBLEG(420,100)}${SBP('sabre_pawprint',240,260,150)}${SBT('Paw prints!',210,100)}`,
 sba3:()=>`${SBB('forest')}${SBM('megantereon1',160,150,300)}${SBT('Mew!',80,100,'#ffe08a')}`,
 sba4:()=>`${SBB('forest')}${SBM('megantereon3',30,100,540)}${SBT('WOW!',400,90,'#ffe08a')}`,
 sba5:()=>`${SBB('forest')}${SBM('megantereon1',270,200,270)}${TALAG(60)}`,
 sbb1:()=>`${SBB('steppe')}${TALAG(40)}${SBP('sabre_spear',230,150,55)}${PEBBLEG(400,100)}${SBT('Whoosh!',300,100)}`,
 sbb2:()=>`${SBB('steppe')}${SBM('scimitarcat1',170,150,290)}${SBT('Hello!',60,100)}`,
 sbb3:()=>`${SBB('steppe')}${SBM('scimitarcat2',50,130,470)}`,
 sbb4:()=>`${SBB('steppe')}${SBM('scimitarcat3',30,100,540)}${SBT('ZOOM!',400,90,'#ffe08a')}`,
 sbb5:()=>`${SBB('steppe')}${SBM('scimitarcat1',270,200,270)}${TALAG(60)}`,
 sbc1:()=>`${SBB('tar')}${TALAG(40)}${SBP('sabre_fang',250,260,230)}${SBT('A fossil!',250,100)}`,
 sbc2:()=>`${SBB('tar')}${SBM('xenosmilus1',170,150,290)}${SBT('Hello!',60,100)}`,
 sbc3:()=>`${SBB('tar')}${SBM('xenosmilus2',60,130,460)}${PEBBLEG(440,90)}`,
 sbc4:()=>`${SBB('tar')}${SBM('xenosmilus3',30,100,540)}${SBT('GRRR!',400,90,'#ffe08a')}`,
 sbc5:()=>`${SBB('tar')}${SBM('xenosmilus1',270,200,270)}${TALAG(60)}`,
 sbd1:()=>`${SBB('jungle')}${TALAG(40)}${PEBBLEG(330,130)}${SBT('A jungle!',250,90)}`,
 sbd2:()=>`${SBB('jungle')}${SBM('pouchsabre1',170,90,280)}${SBT('Peekaboo!',40,100,'#ffe08a')}`,
 sbd3:()=>`${SBB('jungle')}${SBM('pouchsabre2',60,130,460)}${SBP('sabre_pawprint',450,330,100)}`,
 sbd4:()=>`${SBB('jungle')}${SBM('pouchsabre3',30,100,540)}${SBT('ROAR!',400,90,'#ffe08a')}`,
 sbd5:()=>`${SBB('jungle')}${SBM('pouchsabre1',290,130,240)}${TALAG(60)}`,
 sbe1:()=>`${SBB('glacier')}${TALAG(40)}${SBP('sabre_fire',250,240,110)}${PEBBLEG(400,100)}${SBT('Brrr!',250,90,'#d8f0ff')}`,
 sbe2:()=>`${SBB('glacier')}${SBM('sabreking',30,80,540)}`,
 sbe3:()=>`${SBB('glacier')}${SBM('sabreking',210,110,380)}${SBM('barbourofelis3',10,190,280)}${SBT('Run!',40,100)}`,
 sbe4:()=>`${SBB('glacier')}${SBM('barbourofelis3',30,110,360)}${SBM('barbourofelis1',370,220,210)}`,
 sbe5:()=>`${SBB('glacier')}${SBP('sabre_trophy',50,180,150)}${TALAG(240)}${PEBBLEG(430,100)}`
});
const SBLV=o=>Object.assign({addN:4,addMin:10,addMax:19,countStyle:'sbcoin',item:ITEM_SBCOIN,names:SBNAMES,noBig:true,winText:'You found all<br>the fang coins!',nameTip:'Which sabre-tooth cat is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your sabre-tooth cats! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',countWin:'You found all the fang coins! Tap Next.',addTip:'Count all the fang coins together!'},o);
const SBDINO=sp=>()=>`<svg viewBox="20 30 300 190">${drawDino(sp,{size:1.6})}</svg>`;
const SBLEVELS=[
 SBLV({title:'The Snowy Forest',count:30,addWin:'Super sums! Tap Next. Who is hiding?',pages:[
  {t:'Ronan meets Tala the Tracker in the snowy forest. Pebble the baby glyptodont comes too!',a:'sba1'},
  {t:'Tala finds big paw prints in the snow. Let\'s follow them!',a:'sba2'},
  {game:'count'},{game:'add'},
  {t:'A little kitten peeks out from behind a tree. It has two tiny fangs!',a:'sba3'},
  {game:'name'},
  {t:'WOW! Here comes a grown-up Megantereon. Look at its long fangs!',a:'sba4'},
  {game:'read'},
  {t:'The little Megantereon kitten follows Ronan through the snow.',a:'sba5'},
  {fact:true,t:'Did you know? Sabre-tooth cats lived thousands of years ago in the Ice Age, when woolly mammoths were alive!',a:'sba4'}],
  countTip:'Count the fang coins in the snow!',end:'You found a Megantereon, Ronan!',endArt:'sba5',reward:'dino-megantereon',rewardArt:SBDINO('megantereon1'),rewardText:'A Megantereon kitten<br>joins your Den!'}),
 SBLV({title:'The Windy Steppe',count:40,addWin:'Great sums! Tap Next. Who is running?',pages:[
  {t:'The trees end and the big grassy steppe begins. Tala puts her spear in the ground to mark the way.',a:'sbb1'},
  {t:'A little spotty kitten bounces through the grass. It is a Scimitar Cat!',a:'sbb2'},
  {game:'count'},{game:'add'},
  {t:'A bigger Scimitar Cat runs across the grass. Its legs are long and thin.',a:'sbb3'},
  {game:'name'},
  {t:'ZOOM! The grown-up Scimitar Cat runs and runs and does not get tired!',a:'sbb4'},
  {game:'read'},
  {t:'The little Scimitar Cat kitten trots along after Ronan.',a:'sbb5'},
  {fact:true,t:'Did you know? The scimitar cat had long legs so it could run for a long, long time!',a:'sbb4'}],
  countTip:'Count the fang coins in the grass!',end:'You found a Scimitar Cat, Ronan!',endArt:'sbb5',reward:'dino-scimitarcat',rewardArt:SBDINO('scimitarcat1'),rewardText:'A Scimitar Cat kitten<br>joins your Den!'}),
 SBLV({title:'The Tar Pits',count:50,addWin:'Super sums! Tap Next. Who is on the rocks?',pages:[
  {t:'Black sticky tar bubbles up out of the ground. Blub, blub! Tala finds an old fang by the tar. It is a fossil!',a:'sbc1'},
  {t:'A little spotty kitten sits on a rock. It is a Xenosmilus!',a:'sbc2'},
  {game:'count'},{game:'add'},
  {t:'A bigger Xenosmilus steps carefully around the sticky tar.',a:'sbc3'},
  {game:'name'},
  {t:'GRRR! The grown-up Xenosmilus is big and strong, with short, thick legs.',a:'sbc4'},
  {game:'read'},
  {t:'The little Xenosmilus kitten follows Ronan away from the tar.',a:'sbc5'},
  {fact:true,t:'Did you know? Thousands of sabre-tooth fossils have been found stuck in tar pits!',a:'sbc1'}],
  countTip:'Count the fang coins by the tar!',end:'You found a Xenosmilus, Ronan!',endArt:'sbc5',reward:'dino-xenosmilus',rewardArt:SBDINO('xenosmilus1'),rewardText:'A Xenosmilus kitten<br>joins your Den!'}),
 SBLV({title:'The Steamy Jungle',count:60,addWin:'Great sums! Tap Next. Who is in the pouch?',pages:[
  {t:'The path goes into a warm green jungle. Pebble munches the leaves!',a:'sbd1'},
  {t:'Something peeks out of a furry pouch. It is a Pouch Sabre baby!',a:'sbd2'},
  {game:'count'},{game:'add'},
  {t:'A bigger Pouch Sabre creeps through the ferns.',a:'sbd3'},
  {game:'name'},
  {t:'ROAR! The grown-up Pouch Sabre shows its long fangs.',a:'sbd4'},
  {game:'read'},
  {t:'The little Pouch Sabre follows Ronan through the jungle.',a:'sbd5'},
  {fact:true,t:'Did you know? The pouch sabre was not a real cat. It was a cousin of kangaroos and koalas, and it carried its babies in a pouch!',a:'sbd2'}],
  countTip:'Count the fang coins in the jungle!',end:'You found a Pouch Sabre, Ronan!',endArt:'sbd5',reward:'dino-pouchsabre',rewardArt:SBDINO('pouchsabre1'),rewardText:'A Pouch Sabre baby<br>joins your Den!'}),
 SBLV({title:'The Frozen Glacier',count:70,addMin:10,bg:'sabre_glacier',team:['megantereon3','scimitarcat3','xenosmilus3','pouchsabre3'],foes:['barbourofelis2','barbourofelis3','sabreking'],pick:1,teamName:'Team Ronan',foeName:'The Sabre King',coin:12,addWin:'Great sums! Tap Next. Who lives on the ice?',pages:[
  {t:'At the end of the path is a huge frozen glacier. Brrr! Tala lights a fire to keep warm.',a:'sbe1'},
  {t:'It is the Sabre King! He is as white as snow and has the biggest fangs of all!',a:'sbe2'},
  {game:'count'},
  {t:'Run! The Sabre King and his Barbourofelis cats come down the ice!',a:'sbe3'},
  {game:'battle'},
  {t:'The Sabre King gives up and goes back into the ice. A baby Barbourofelis peeks out.',a:'sbe4'},
  {t:'Ronan saves Sabre-Tooth Land and wins the Golden Fang!',a:'sbe5'},
  {fact:true,t:'Did you know? Barbourofelis had fangs so long it had a special bony flap on its chin to protect them!',a:'sbe4'}],
  countTip:'Count the fang coins on the ice!',end:'You beat the Sabre King, Ronan!',endArt:'sbe5',reward:'dino-barbourofelis',rewardArt:SBDINO('barbourofelis1'),rewardText:'A baby Barbourofelis<br>joins your Den!'})
];
const SBNODES=[{n:'The Snowy Forest',x:170,y:280},{n:'The Windy Steppe',x:470,y:300},{n:'The Tar Pits',x:800,y:290},{n:'The Steamy Jungle',x:320,y:480},{n:'The Frozen Glacier',x:600,y:130}];
const SBMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#1e2a3a" stroke="#6a8aaa" stroke-width="10"/><image href="${PROPIMG.sabre_mapimg?PROPIMG.sabre_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/>`;
