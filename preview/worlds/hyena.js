// ---------- Ronan: Hyena Land (hyenas, aardwolves and the Hyena Queen) ----------
const ITEM_HYCOIN={n:'paw coins',pet:'Dusty',vb:'0 0 40 40',svg:'<circle cx="20" cy="20" r="16" fill="#f0c030" stroke="#a87a10" stroke-width="2.4"/><ellipse cx="20" cy="24" rx="6" ry="5" fill="#c8901a"/><circle cx="13" cy="17" r="2.6" fill="#c8901a"/><circle cx="17.5" cy="13" r="2.6" fill="#c8901a"/><circle cx="22.5" cy="13" r="2.6" fill="#c8901a"/><circle cx="27" cy="17" r="2.6" fill="#c8901a"/>',
 add:(a,b)=>`Dusty has ${a} paw ${a===1?'coin':'coins'}. Ranger Kofi gives Dusty ${b} more. How many coins now?`,sub:(a,b)=>`Dusty has ${a} paw coins. ${b} get lost in the long grass. How many are left?`,subTip:'The faded coins got lost. Count the ones that are left!'};
const HYNAMES=['spottedhyena1','spottedhyena3','aardwolf1','aardwolf3','stripedhyena1','stripedhyena3','brownhyena1','brownhyena3','cavehyena1','cavehyena3'];
const HYB=n=>bgImg('hyena_'+n);
const KOFIG=(x,w=150,b=398)=>`<use href="#kofiS" x="${x}" y="${(b-466*w/300).toFixed(0)}" width="${w}" height="${(w*470/300).toFixed(0)}"/>`;
const DUSTYG=(x,h=150,b=400)=>`<use href="#dustyS" x="${x}" y="${(b-h*170/166.6).toFixed(0)}" width="${(h*200/166.6).toFixed(0)}" height="${(h*170/166.6).toFixed(0)}"/>`;
const HYT=(t,x,y,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="38" fill="${c}" stroke="#3a1e08" stroke-width="7" paint-order="stroke">${t}</text>`;
const HYP=(n,x,y,w)=>PROP(n,x,y,w);
const HYM=(sp,x,y,w,flip=false)=>flip?`<g transform="translate(${2*x+w} 0) scale(-1 1)">${D(sp,x,y,w,{size:1.9})}</g>`:D(sp,x,y,w,{size:1.9});
Object.assign(art,{
 hya1:()=>`${HYB('grass')}${HYP('hyena_truck',290,210,300)}${KOFIG(30)}${DUSTYG(170,150)}${HYT('Hello!',330,100,'#ffe08a')}`,
 hya2:()=>`${HYB('grass')}${KOFIG(50)}${DUSTYG(430,160)}${HYP('hyena_pawprint',240,250,150)}${HYT('Paw prints!',210,100)}`,
 hya3:()=>`${HYB('grass')}${HYM('spottedhyena1',160,150,300)}${HYT('Hee hee!',60,100,'#ffe08a')}`,
 hya4:()=>`${HYB('grass')}${HYM('spottedhyena3',30,100,540)}${HYT('WOW!',400,90,'#ffe08a')}`,
 hya5:()=>`${HYB('grass')}${HYM('spottedhyena1',270,200,270)}${KOFIG(60)}`,
 hyb1:()=>`${HYB('mounds')}${KOFIG(40)}${HYP('hyena_termites',270,150,260)}${HYT('Termite mounds!',170,90)}`,
 hyb2:()=>`${HYB('mounds')}${HYP('hyena_termites',350,140,220)}${HYM('aardwolf1',60,170,300)}${HYT('Sniff, sniff!',60,100)}`,
 hyb3:()=>`${HYB('mounds')}${HYM('aardwolf2',40,160,400)}${HYP('hyena_termites',420,170,160)}`,
 hyb4:()=>`${HYB('mounds')}${HYM('aardwolf3',30,100,540)}${HYT('SLURP!',380,90,'#ffe08a')}`,
 hyb5:()=>`${HYB('mounds')}${HYM('aardwolf1',280,200,260)}${KOFIG(60)}`,
 hyc1:()=>`${HYB('hills')}${KOFIG(40)}${HYP('hyena_binoculars',250,200,170)}${HYT('Rocky hills!',230,90)}`,
 hyc2:()=>`${HYB('hills')}${HYM('stripedhyena1',170,150,290)}${HYT('Hello!',60,100)}`,
 hyc3:()=>`${HYB('hills')}${HYM('stripedhyena2',60,130,460)}`,
 hyc4:()=>`${HYB('hills')}${HYM('stripedhyena3',30,100,540)}${HYT('PUFF!',400,90,'#ffe08a')}`,
 hyc5:()=>`${HYB('hills')}${HYM('stripedhyena1',270,200,270)}${KOFIG(60)}`,
 hyd1:()=>`${HYB('coast')}${KOFIG(40)}${DUSTYG(430,160)}${HYT('The beach!',230,90)}`,
 hyd2:()=>`${HYB('coast')}${HYM('brownhyena1',170,150,290)}${HYT('Sniff?',60,100)}`,
 hyd3:()=>`${HYB('coast')}${HYM('brownhyena2',60,130,460)}${HYP('hyena_pawprint',440,330,110)}`,
 hyd4:()=>`${HYB('coast')}${HYM('brownhyena3',30,100,540)}${HYT('SPLASH!',350,90,'#bff4ff')}`,
 hyd5:()=>`${HYB('coast')}${HYM('brownhyena1',270,200,270)}${KOFIG(60)}`,
 hye1:()=>`${HYB('cave')}${KOFIG(40)}${DUSTYG(430,150)}${HYT('A dark cave!',210,90,'#d8e8ff')}`,
 hye2:()=>`${HYB('cave')}${HYM('hyenaqueen',30,80,540)}`,
 hye3:()=>`${HYB('cave')}${HYM('hyenaqueen',210,110,380)}${HYM('cavehyena3',10,190,280)}${HYT('Run!',40,100)}`,
 hye4:()=>`${HYB('cave')}${HYM('cavehyena3',30,110,360)}${HYM('cavehyena1',370,220,210)}`,
 hye5:()=>`${HYB('cave')}${HYP('hyena_trophy',40,190,170)}${KOFIG(240)}${DUSTYG(440,140)}`
});
const HYLV=o=>Object.assign({addN:4,addMin:10,addMax:19,countStyle:'hycoin',item:ITEM_HYCOIN,names:HYNAMES,noBig:true,winText:'You found all<br>the paw coins!',nameTip:'Which hyena is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your hyenas! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',countWin:'You found all the paw coins! Tap Next.',addTip:'Count all the paw coins together!'},o);
const HYDINO=sp=>()=>`<svg viewBox="20 30 300 190">${drawDino(sp,{size:1.6})}</svg>`;
const HYLEVELS=[
 HYLV({title:'The Golden Grass',count:30,addWin:'Super sums! Tap Next. Who is giggling?',pages:[
  {t:'Ronan meets Ranger Kofi in the golden grass. Dusty the meerkat comes too!',a:'hya1'},
  {t:'Ranger Kofi finds paw prints in the dirt. Let\'s follow them!',a:'hya2'},
  {game:'count'},{game:'add'},
  {t:'A little spotted pup pops out of the grass. Hee hee hee!',a:'hya3'},
  {game:'name'},
  {t:'WOW! Here comes a big Spotted Hyena. It giggles to call its family!',a:'hya4'},
  {game:'read'},
  {t:'The little Spotted Hyena pup runs after Ronan, giggling all the way.',a:'hya5'},
  {fact:true,t:'Did you know? A hyena\'s giggle is how it talks to its family, and other hyenas can hear it from far away!',a:'hya4'}],
  countTip:'Count the paw coins in the grass!',end:'You found a Spotted Hyena, Ronan!',endArt:'hya5',reward:'dino-spottedhyena',rewardArt:HYDINO('spottedhyena1'),rewardText:'A Spotted Hyena pup<br>joins your Den!'}),
 HYLV({title:'The Termite Mounds',count:40,addWin:'Great sums! Tap Next. Who is hungry?',pages:[
  {t:'Tall red towers stand in the grass. They are termite mounds!',a:'hyb1'},
  {t:'A little stripy pup sniffs the mound. It is an Aardwolf!',a:'hyb2'},
  {game:'count'},{game:'add'},
  {t:'A bigger Aardwolf licks up the termites with its long sticky tongue.',a:'hyb3'},
  {game:'name'},
  {t:'SLURP! The grown-up Aardwolf eats termites all night long!',a:'hyb4'},
  {game:'read'},
  {t:'The little Aardwolf pup trots along after Ronan.',a:'hyb5'},
  {fact:true,t:'Did you know? An aardwolf can eat about 300,000 termites in one night!',a:'hyb4'}],
  countTip:'Count the paw coins by the mounds!',end:'You found an Aardwolf, Ronan!',endArt:'hyb5',reward:'dino-aardwolf',rewardArt:HYDINO('aardwolf1'),rewardText:'An Aardwolf pup<br>joins your Den!'}),
 HYLV({title:'The Rocky Hills',count:50,addWin:'Super sums! Tap Next. Who is puffing up?',pages:[
  {t:'Ranger Kofi looks through his binoculars at the rocky hills.',a:'hyc1'},
  {t:'A little grey pup with black stripes waves its tail. It is a Striped Hyena!',a:'hyc2'},
  {game:'count'},{game:'add'},
  {t:'A bigger Striped Hyena walks over the rocks. Its mane is long and spiky.',a:'hyc3'},
  {game:'name'},
  {t:'PUFF! The grown-up Striped Hyena puffs up its mane. It looks so big!',a:'hyc4'},
  {game:'read'},
  {t:'The little Striped Hyena pup follows Ronan down the hill.',a:'hyc5'},
  {fact:true,t:'Did you know? A striped hyena puffs up its mane to look twice as big when it is scared!',a:'hyc4'}],
  countTip:'Count the paw coins on the hills!',end:'You found a Striped Hyena, Ronan!',endArt:'hyc5',reward:'dino-stripedhyena',rewardArt:HYDINO('stripedhyena1'),rewardText:'A Striped Hyena pup<br>joins your Den!'}),
 HYLV({title:'The Foggy Coast',count:60,addWin:'Great sums! Tap Next. Who is on the beach?',pages:[
  {t:'The path goes down to the sea. Dusty runs on the sand!',a:'hyd1'},
  {t:'A fluffy brown pup sniffs the sand. It is a Brown Hyena!',a:'hyd2'},
  {game:'count'},{game:'add'},
  {t:'A bigger Brown Hyena leaves paw prints along the beach.',a:'hyd3'},
  {game:'name'},
  {t:'SPLASH! The grown-up Brown Hyena looks for food by the waves.',a:'hyd4'},
  {game:'read'},
  {t:'The little Brown Hyena pup follows Ronan along the beach.',a:'hyd5'},
  {fact:true,t:'Did you know? Brown hyenas walk along the beach looking for food washed up by the sea!',a:'hyd4'}],
  countTip:'Count the paw coins on the beach!',end:'You found a Brown Hyena, Ronan!',endArt:'hyd5',reward:'dino-brownhyena',rewardArt:HYDINO('brownhyena1'),rewardText:'A Brown Hyena pup<br>joins your Den!'}),
 HYLV({title:'The Ice Age Cave',count:70,addMin:10,bg:'hyena_cave',team:['spottedhyena3','aardwolf3','stripedhyena3','brownhyena3'],foes:['cavehyena2','cavehyena3','hyenaqueen'],pick:1,teamName:'Team Ronan',foeName:'The Hyena Queen',coin:12,addWin:'Great sums! Tap Next. Who lives in the cave?',pages:[
  {t:'At the end of the path is a big dark cave. Who lives in there?',a:'hye1'},
  {t:'It is the Hyena Queen! She wears a necklace of bones and has a very loud laugh!',a:'hye2'},
  {game:'count'},
  {t:'Run! The Hyena Queen and her giant Cave Hyenas come out of the cave!',a:'hye3'},
  {game:'battle'},
  {t:'The Hyena Queen gives up and goes back to sleep. A baby Cave Hyena peeks out.',a:'hye4'},
  {t:'Ronan saves Hyena Land and wins the Golden Hyena!',a:'hye5'},
  {fact:true,t:'Did you know? In the Ice Age, giant cave hyenas lived in caves all over Europe!',a:'hye2'}],
  countTip:'Count the paw coins in the cave!',end:'You beat the Hyena Queen, Ronan!',endArt:'hye5',reward:'dino-cavehyena',rewardArt:HYDINO('cavehyena1'),rewardText:'A baby Cave Hyena<br>joins your Den!'})
];
const HYNODES=[{n:'The Golden Grass',x:280,y:180},{n:'The Termite Mounds',x:160,y:330},{n:'The Rocky Hills',x:520,y:150},{n:'The Foggy Coast',x:560,y:500},{n:'The Ice Age Cave',x:820,y:270}];
const HYMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#3a2a12" stroke="#8a5a2a" stroke-width="10"/><image href="${PROPIMG.hyena_mapimg?PROPIMG.hyena_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/>`;
