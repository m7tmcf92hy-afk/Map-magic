const ITEM_ISNOW={n:'snowballs',pet:'Fuzz',vb:'0 0 40 40',svg:'<circle cx="20" cy="21" r="16" fill="#f4f9ff" stroke="#8ab0d8" stroke-width="2.5"/><path d="M10 16 q4 -8 12 -9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',
 add:(a,b)=>`Fuzz makes ${a} ${a===1?'snowball':'snowballs'}. Woolly makes ${b} more. How many snowballs now?`,sub:(a,b)=>`Fuzz has ${a} snowballs. He throws ${b}. How many are left?`,subTip:'Fuzz threw the faded snowballs. Count the ones that are left!'};
const ICENAMES=['mammoth3','woollyrhino','megaloceros','cavebear','sloth4','wombat4','procoptodon','genyornis','megalania','thylacoleo','direwolf','sabre3','glyptodon','doedicurus','macrauchenia','sabre2'];
const WOOLLY=(x,y,w)=>D('mammoth3',x,y,w,{size:1.9});
const FUZZ=(x,y,w)=>D('mammoth1',x,y,w,{size:2.2});
const ITXT=(t,x,y,c='#24486e')=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="${c}" stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
Object.assign(art,{
 ia1:()=>`${bgImg('ice_tundra')}${WOOLLY(250,90,340)}${FUZZ(60,190,200)}`,
 ia2:()=>`${bgImg('ice_tundra')}${PROP('prop_snowball',380,300,90)}${PROP('prop_snowball',470,320,64)}${FUZZ(140,150,280)}`,
 ia3:()=>`${bgImg('ice_tundra')}${D('woollyrhino',200,110,330,{size:1.9})}${FUZZ(30,220,170)}${ITXT('Stomp, stomp!',40,80)}`,
 ia4:()=>`${bgImg('ice_tundra')}${PROP('prop_snowtree',40,150,140)}${D('megaloceros',220,70,340,{size:1.9})}${FUZZ(60,230,150)}`,
 ia5:()=>`${bgImg('ice_tundra')}${PROP('prop_footprints',60,300,260)}${WOOLLY(300,90,300)}${FUZZ(60,190,170)}`,
 ia6:()=>`${bgImg('ice_glacier')}${WOOLLY(60,100,320)}${FUZZ(330,200,180)}${ITXT('Brrr!',430,90)}`,
 ia7:()=>`${bgImg('ice_glacier')}${PROP('prop_iceblock',60,250,140)}${D('cavebear',200,110,330,{size:1.9})}`,
 ia8:()=>`${bgImg('ice_glacier')}${D('sloth4',200,40,320,{size:2})}<rect x="230" y="120" width="250" height="250" rx="16" fill="#cfefff" opacity=".55" stroke="#fff" stroke-width="5"/>${WOOLLY(10,140,230)}`,
 ia9:()=>`${bgImg('ice_glacier')}${D('sloth4',300,40,300,{size:2})}${PROP('prop_iceblock',220,300,90)}${PROP('prop_iceblock',480,310,80)}${WOOLLY(10,130,260)}${ITXT('Crack!',230,90)}`,
 ia10:()=>`${bgImg('ice_glacier')}${D('sloth4',300,40,300,{size:2})}${WOOLLY(30,120,260)}${FUZZ(230,250,140)}`,
 ia11:()=>`${bgImg('ice_outback')}${WOOLLY(260,100,320)}${FUZZ(60,200,180)}`,
 ia12:()=>`${bgImg('ice_outback')}${PROP('prop_gumleaves',90,250,140)}${D('wombat4',220,120,320,{size:1.9})}`,
 ia13:()=>`${bgImg('ice_outback')}${D('procoptodon',180,40,330,{size:2})}${FUZZ(30,240,150)}${ITXT('Boing!',420,90)}`,
 ia14:()=>`${bgImg('ice_outback')}${D('genyornis',20,90,280,{size:1.9})}${D('megalania',230,170,350,{size:.9})}`,
 ia15:()=>`${bgImg('ice_outback')}${D('thylacoleo',240,140,310,{size:1.8})}${FUZZ(30,220,160)}${ITXT('Shhh!',60,90)}`,
 ia16:()=>`${bgImg('ice_tarpits')}${PROP('prop_tarpool',340,280,200)}${WOOLLY(30,100,300)}${FUZZ(330,180,160)}`,
 ia17:()=>`${bgImg('ice_tarpits')}${D('direwolf',180,80,320,{size:1.9})}${ITXT('Awoooo!',40,80)}`,
 ia18:()=>`${bgImg('ice_tarpits')}${D('sabre3',160,110,360,{size:1.9})}${ITXT('Roar!',60,80,'#a8301a')}`,
 ia19:()=>`${bgImg('ice_tarpits')}${FUZZ(200,150,200)}${PROP('prop_tarpool',170,262,260)}${ITXT('Oh no!',60,80,'#a8301a')}`,
 ia20:()=>`${bgImg('ice_tarpits')}${WOOLLY(240,90,320)}${FUZZ(60,200,180)}${ITXT('Pop! Hooray!',40,80)}`,
 ia21:()=>`${bgImg('ice_grassland')}${D('glyptodon',190,110,340,{size:1.9})}${FUZZ(30,230,160)}`,
 ia22:()=>`${bgImg('ice_grassland')}${D('doedicurus',150,110,370,{size:1.9})}${ITXT('Thwack!',40,80)}`,
 ia23:()=>`${bgImg('ice_grassland')}${D('haastseagle',300,0,260,{size:1.6})}${D('macrauchenia',40,90,320,{size:1.9})}`,
 ia24:()=>`${bgImg('ice_cave')}${PROP('prop_campfire',40,250,120)}${WOOLLY(250,90,320)}${FUZZ(150,220,160)}`,
 ia25:()=>`${bgImg('ice_cave')}${PROP('prop_campfire',230,250,130)}${WOOLLY(340,100,260)}${D('sloth1',20,180,200,{size:1.9})}${FUZZ(170,250,130)}`
});
const ILEVEL1={title:'Snowy Tundra',count:20,countStyle:'snow',winText:'You made all<br>the snowballs!',item:ITEM_ISNOW,noBig:true,names:['mammoth3','woollyrhino','megaloceros','cavebear','direwolf','sabre2','glyptodon','wombat4'],pages:[
 {t:'Meet Woolly the mammoth! Her fur is long and warm.',a:'ia1'},
 {t:'This is Fuzz, her baby. Fuzz loves snowballs!',a:'ia2'},
 {game:'count'},{game:'add'},
 {t:'Stomp, stomp! A woolly rhino runs past. Look at its horn!',a:'ia3'},
 {game:'name'},
 {t:'A giant deer has huge antlers. Fuzz hides by a tree.',a:'ia4'},
 {game:'read'},
 {t:'Fuzz follows big footprints. They lead to his mum!',a:'ia5'},
 {fact:true,t:'Did you know? Some mammoths had tusks as long as a car!',a:'ia1'}],
 countTip:'Count the snowballs, from 20 down!',countWin:'You made the snowballs! Now let\'s do some snowball sums.',addN:3,addMin:1,addMax:6,addTip:'Count the snowballs, then tap the answer.',addWin:'Great sums! Tap Next. Who is stomping in the snow?',
 nameTip:'Which Ice Age animal is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know your Ice Age animals! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You found Woolly, Ronan!',endArt:'ia5',reward:'dino-mammoth',rewardArt:()=>`<svg viewBox="20 40 300 180">${drawDino('mammoth1',{size:1.6})}</svg>`,rewardText:'A baby mammoth<br>joins your Den!'};
const ILEVEL2={title:'The Big Glacier',count:25,countStyle:'snow',winText:'You made all<br>the snowballs!',item:ITEM_ISNOW,noBig:true,names:['mammoth3','cavebear','sloth4','woollyrhino','megaloceros','direwolf','sabre3','glyptodon'],pages:[
 {t:'Woolly and Fuzz walk to the glacier. Brrr! It is so cold.',a:'ia6'},
 {t:'A big cave bear sniffs the ice.',a:'ia7'},
 {game:'count'},{game:'add'},
 {t:'Look! A giant sloth is stuck in the ice!',a:'ia8'},
 {game:'name'},
 {t:'Woolly pushes the ice. Crack! The sloth is free!',a:'ia9'},
 {game:'read'},
 {t:'"Thank you!" says the sloth. He gives Fuzz a big hug.',a:'ia10'},
 {fact:true,t:'Did you know? Megatherium was a sloth as big as an elephant!',a:'ia10'}],
 countTip:'Count the snowballs, from 25 down!',countWin:'Great counting! Now let\'s do some snowball sums.',addN:3,addMin:2,addMax:7,addTip:'Count the snowballs, then tap the answer.',addWin:'Super sums! Tap Next. What is in the ice?',
 nameTip:'Which Ice Age animal is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'Brilliant! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You saved the giant sloth, Ronan!',endArt:'ia10',reward:'dino-sloth',rewardArt:()=>`<svg viewBox="20 40 300 180">${drawDino('sloth1',{size:1.6})}</svg>`,rewardText:'A ground sloth<br>joins your Den!'};
const ILEVEL3={title:'Ancient Outback',count:30,countStyle:'snow',winText:'You made all<br>the snowballs!',item:ITEM_ISNOW,noBig:true,names:['wombat4','procoptodon','genyornis','megalania','thylacoleo','mammoth3','sloth4','cavebear'],pages:[
 {t:'Woolly takes Fuzz to a hot, red land. It is Australia!',a:'ia11'},
 {t:'A giant wombat munches gum leaves. It is a Diprotodon!',a:'ia12'},
 {game:'count'},{game:'add'},
 {t:'Boing! A giant kangaroo hops past.',a:'ia13'},
 {game:'name'},
 {t:'A big bird runs by. A huge lizard licks the air!',a:'ia14'},
 {game:'read'},
 {t:'A marsupial lion is asleep. Shhh! Everyone tiptoes past.',a:'ia15'},
 {fact:true,t:'Did you know? Diprotodon was as big as a car. It had a pouch, like a kangaroo!',a:'ia12'}],
 countTip:'Count the snowballs, from 30 down!',countWin:'Great counting! Now some sums.',addN:3,addMin:2,addMax:8,addTip:'Count the snowballs, then tap the answer.',addWin:'Great sums! Tap Next. Who is hopping?',
 nameTip:'Which Ice Age animal is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know them all! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You explored the Outback, Ronan!',endArt:'ia12',reward:'dino-wombat',rewardArt:()=>`<svg viewBox="20 40 300 180">${drawDino('wombat1',{size:1.6})}</svg>`,rewardText:'A wombat<br>joins your Den!'};
const ILEVEL4={title:'The Tar Pits',count:35,countStyle:'snow',winText:'You made all<br>the snowballs!',item:ITEM_ISNOW,noBig:true,names:['sabre3','direwolf','mammoth3','cavebear','woollyrhino','megaloceros','sloth4','thylacoleo'],pages:[
 {t:'Woolly and Fuzz go to a sunny field. Watch out for the sticky tar!',a:'ia16'},
 {t:'A dire wolf howls. Awoooo!',a:'ia17'},
 {game:'count'},{game:'add'},
 {t:'A sabre-tooth cat has long, sharp fangs. Roar!',a:'ia18'},
 {game:'name'},
 {t:'Oh no! Fuzz steps in the tar. He is stuck!',a:'ia19'},
 {game:'read'},
 {t:'Woolly pulls Fuzz out with her trunk. Pop! Hooray!',a:'ia20'},
 {fact:true,t:'Did you know? Lots of Ice Age bones were found in tar pits!',a:'ia18'}],
 countTip:'Count the snowballs, from 35 down!',countWin:'Great counting! Now some sums.',addN:3,addMin:3,addMax:9,addTip:'Count the snowballs, then tap the answer.',addWin:'Super sums! Tap Next. Who has big fangs?',
 nameTip:'Which Ice Age animal is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'Amazing! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You helped Fuzz, Ronan!',endArt:'ia20',reward:'dino-sabre',rewardArt:()=>`<svg viewBox="20 40 300 180">${drawDino('sabre1',{size:1.6})}</svg>`,rewardText:'A sabre-tooth kitten<br>joins your Den!'};
const ILEVEL5={title:'The Cosy Cave',count:40,countStyle:'snow',winText:'You made all<br>the snowballs!',item:ITEM_ISNOW,noBig:true,names:['glyptodon','doedicurus','macrauchenia','mammoth3','sloth4','sabre3','wombat4','megalania'],pages:[
 {t:'A Glyptodon has a shell as big as a car!',a:'ia21'},
 {t:'A Doedicurus swings its spiky tail. Thwack!',a:'ia22'},
 {game:'count'},{game:'add'},
 {t:'A giant eagle swoops over. Whoosh!',a:'ia23'},
 {game:'name'},
 {t:'It starts to snow. They find a cosy cave with a fire.',a:'ia24'},
 {game:'read'},
 {t:'Everyone sits by the fire. Fuzz falls asleep. Night night!',a:'ia25'},
 {fact:true,t:'Did you know? Long ago, people painted mammoths on cave walls!',a:'ia24'}],
 countTip:'Count the snowballs, from 40 down!',countWin:'Great counting! Now some sums.',addN:3,addMin:3,addMax:9,addTip:'Count the snowballs, then tap the answer.',addWin:'Great sums! Tap Next. What is flying up high?',
 nameTip:'Which Ice Age animal is this? Tap a name to hear it. Tap it again to pick it!',nameWin:'You know all the giants! Tap Next.',readTip:'Read the words, then tap the picture that matches!',readWin:'Super reading! Tap Next.',
 end:'You finished Ice Age Giants, Ronan!',endArt:'ia25',reward:'dino-glypto',rewardArt:()=>`<svg viewBox="20 40 300 180">${drawDino('glyptodon',{size:1.6})}</svg>`,rewardText:'A Glyptodon<br>joins your Den!'};
const ILEVELS=[ILEVEL1,ILEVEL2,ILEVEL3,ILEVEL4,ILEVEL5];
const ILV=[{n:'Snowy Tundra',x:140,y:460},{n:'The Big Glacier',x:330,y:290},{n:'Ancient Outback',x:540,y:450},{n:'The Tar Pits',x:720,y:290},{n:'The Cosy Cave',x:890,y:460}];
const IMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#eef6fc" stroke="#4a7aa8" stroke-width="10"/><path d="M8 200 L120 90 L200 170 L300 60 L420 190 L8 190Z" fill="#d6e8f6"/><path d="M120 90 l-24 24 h48Z M300 60 l-30 30 h60Z" fill="#fff"/><path d="M430 612 Q470 520 560 520 Q660 520 700 612Z" fill="#e0703a" opacity=".55"/><g fill="#5a8a4a">${[[470,560],[640,560]].map(([x,y])=>`<path d="M${x} ${y} v-34" stroke="#c8c0b0" stroke-width="6"/><circle cx="${x}" cy="${y-44}" r="20"/>`).join('')}</g><ellipse cx="720" cy="190" rx="70" ry="20" fill="#2a2a30" opacity=".75"/><path d="M820 600 Q850 520 940 520 L990 600Z" fill="#8a7060"/><path d="M880 600 q20 -40 40 0Z" fill="#3a2a20"/><g fill="#fff">${[[200,320],[600,120],[860,160],[450,330],[100,560]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g><g fill="#3f7a5a">${[[60,380],[950,340],[260,560]].map(([x,y])=>`<path d="M${x} ${y} l-24 40 h48Z M${x} ${y+20} l-28 44 h56Z"/>`).join('')}</g><path d="M140 460 Q230 330 330 290 Q470 280 540 450 Q620 330 720 290 Q840 300 890 460" stroke="#7aa8d0" stroke-width="16" fill="none" stroke-dasharray="4 24" stroke-linecap="round" opacity=".85"/>`;
