const ITEM_PEARL={n:'pearls',pet:'Coral',vb:'0 0 40 40',svg:'<circle cx="20" cy="20" r="14" fill="#fffaf8" stroke="#e8d8e8" stroke-width="2"/><circle cx="15" cy="15" r="4" fill="#fff"/>',
 add:(a,b)=>`Coral has ${a} pearls. Then she finds ${b} more. How many pearls now?`,sub:(a,b)=>`Coral has ${a} pearls. She gives ${b} to the crab. How many are left?`,subTip:'Coral gave away the faded pearls. Count the ones that are left!'};
const LAGOON_old=()=>`${SEA()}${[[480,370,'#ff7ab0'],[530,380,'#ff9f2e'],[120,375,'#b88aff']].map(([x,y,c])=>`<g fill="${c}"><path d="M${x} ${y} q-6 -40 -26 -60 q14 4 22 22 q-2 -30 10 -50 q6 20 0 44 q12 -24 30 -30 q-10 22 -26 44 q2 14 0 30Z"/></g>`).join('')}`;
const MCOR=(x,y,w)=>`<use href="#coralS" x="${x}" y="${y}" width="${w}" height="${w*470/300}"/>`;
const LIVM=(x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w*300/160}" viewBox="0 0 160 300" style="overflow:visible"><use href="#livP_mermaidtail" width="160" height="300"/></svg>`;
const CLAM=(x,y,k=1,open=true)=>`${PROP('prop_clam',x-60*(k||1),y-62*(k||1),120*(k||1))}`;
const CRAB=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx="26" ry="16" fill="#e8503a"/><path d="M-20 10 l-12 12 M-10 14 l-8 14 M20 10 l12 12 M10 14 l8 14" stroke="#e8503a" stroke-width="4"/><circle cx="-30" cy="-12" r="9" fill="#e8503a"/><circle cx="30" cy="-12" r="9" fill="#e8503a"/><circle cx="-8" cy="-20" r="4" fill="#fff"/><circle cx="8" cy="-20" r="4" fill="#fff"/><circle cx="-8" cy="-20" r="2" fill="#222"/><circle cx="8" cy="-20" r="2" fill="#222"/></g>`;
Object.assign(art,{
 mm1:()=>`<rect width="600" height="420" fill="#bfe6f7"/><circle cx="500" cy="70" r="40" fill="#fff1a8"/><path d="M0 200 H600 V420 H0Z" fill="#3a8ad8"/><path d="M0 330 Q300 300 600 330 V420 H0Z" fill="#f3e2b0"/>${LIVM(250,120,100)}${[[200,180],[360,190],[300,150]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -8 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2Z" fill="#fff"/>`).join('')}`,
 mm2:()=>`${LAGOON()}${MCOR(280,40,180)}${LIVM(100,140,100)}<use href="#seahorseS" x="470" y="200" width="60" height="82"/>`,
 mm3:()=>`${LAGOON()}${MCOR(300,50,160)}${LIVM(120,130,100)}<use href="#seahorseS" x="220" y="250" width="56" height="77"/><text x="420" y="110" font-family="Nunito,sans-serif" font-weight="900" font-size="28" fill="#fff">A clue!</text>`,
 mm4:()=>`${LAGOON()}${CLAM(400,330,1.4)}<g transform="translate(400 290)"><path d="M-24 0 L-16 -20 L-8 -6 L0 -26 L8 -6 L16 -20 L24 0Z" fill="#fffaf0" stroke="#e8d8c8" stroke-width="2"/></g><g data-swap="crab">${CRAB(400,300,.9)}</g>${LIVM(100,130,100)}${MCOR(220,60,130)}`,
 mm5:()=>`${LAGOON()}<g opacity=".35">${['#ff7ab0','#b88aff','#5ab8ff'].map((c,i)=>`<circle cx="300" cy="300" r="${260-i*50}" fill="${c}"/>`).join('')}</g>${MCOR(270,50,160)}${LIVM(100,130,100)}<g data-swap="crab">${CRAB(470,340,.8)}</g><use href="#seahorseS" x="440" y="180" width="56" height="77"/>`,
 mm6:()=>`${LAGOON()}${PROP('prop_coral',130,200,130)}${PROP('prop_coral',250,180,150)}${PROP('prop_coral',380,205,125)}<g fill="#ffcf4a">${[[150,200],[460,220],[260,160]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="10"/><path d="M${x-18} ${y} l-12 -8 v16Z"/>`).join('')}</g>`
});
const MROOM=`<rect width="400" height="500" fill="#effafa"/><g fill="#d4f0ee">${[0,1,2,3,4,5].map(i=>`<rect x="${i*70}" y="0" width="30" height="380"/>`).join('')}</g><rect width="400" height="30" fill="#0e3a48"/><rect y="380" width="400" height="120" fill="#f3e2b0"/>`;
const MMLEVEL1={title:'The Coral Kingdom',count:90,countStyle:'shell',winText:'You found all<br>the shells!',item:ITEM_PEARL,pages:[
 {game:'phon'},
 {t:'Livia dips her toes in the sea, and with a sparkle and a splash, her legs turn into a shimmering mermaid tail! She dives down into the clear, blue water.',a:'mm1'},
 {t:'A mermaid with long red hair swims up, with a little seahorse by her side. "Welcome to the Coral Kingdom!" she says. "I am Coral, and this is Bubbles."',a:'mm2'},
 {game:'count'},{game:'add'},
 {t:'"Oh no," says Coral. "The Sea Queen\'s pearl crown is missing. Without it, the coral will lose its colours!" Bubbles swims in a little circle. "I have a clue!" he says.',a:'mm3'},
 {game:'spell'},
 {t:'They follow Bubbles past waving seaweed and an old sunken ship. Inside a giant clam, something glows. It is the pearl crown! A little crab is wearing it as a hat.',a:'mm4'},
 {t:'Livia swaps the crab a pretty pink shell for the crown. When the Sea Queen puts it on, the coral glows pink, purple and blue. "Thank you, Livia!" everyone cheers.',a:'mm5'},
 {fact:true,t:'Did you know? Coral looks like a plant, but it is really made of lots of tiny animals! Coral reefs are home to about a quarter of all the creatures in the sea.',a:'mm6'}],
 phon:{pat:'ue',skip:'qu|guess|guest|league',sound:'ue, as in blue',rule:'When u and e are together, they say oo! Like in blue and glue.',words:['blue','true','clue','glue'],check:[['blue','blow','bee'],['true','tree','try'],['glue','glow','gull']]},
 countTip:'Coral dropped her shells! Count them down from 90.',countWin:'You found the shells! Now let\'s do some pearl sums.',addN:3,addMin:12,addMax:20,addTip:'Count the pearls, then tap the answer.',addWin:'Splashing sums! Tap Next. What is Bubbles saying?',
 spell:['blue','true','mermaid'],starTip:'Mermaid is a big word. Listen: mer... maid.',starDone:'You spelled mermaid! Splash!',spellNext:'You spelled all three words! Tap Next to follow Bubbles.',
 end:'You found the pearl crown, Princess Livia!',endArt:'mm5',reward:'mermaidtail',rewardArt:()=>`<svg viewBox="40 152 160 260">${ART.mermaidtail()}</svg>`,rewardText:'You unlocked the<br>Shimmering Mermaid Tail!'};

const DOLPH=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-70 10 Q-20 -40 50 -30 Q80 -26 96 -10 Q76 0 56 -2 Q10 20 -40 18Z" fill="#7a9ab8"/><path d="M-10 -32 L4 -60 L16 -30Z" fill="#6a8aa8"/><path d="M-70 10 L-96 -10 L-90 20Z" fill="#6a8aa8"/><path d="M-30 14 Q20 10 60 -2" stroke="#c8dcec" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="66" cy="-16" r="4" fill="#222"/><path d="M80 -6 q6 4 12 0" stroke="#3a4a5a" stroke-width="2" fill="none"/></g>`;
const OCTO=(x,y,k=1,pink=false)=>`<g transform="translate(${x} ${y}) scale(${k})">${[-3,-2,-1,0,1,2,3,4].map(i=>`<path d="M${i*9-4} 24 q${i*12} 30 ${i*18} 56 q6 6 10 0" stroke="${pink?'#f08ab8':'#a858b8'}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}<ellipse rx="44" ry="40" fill="${pink?'#f8a8c8':'#c070c8'}"/><circle cx="-15" cy="0" r="9" fill="#fff"/><circle cx="15" cy="0" r="9" fill="#fff"/><circle cx="-14" cy="2" r="4.5" fill="#222"/><circle cx="16" cy="2" r="4.5" fill="#222"/><path d="M-10 18 Q0 ${pink?26:12} 10 18" stroke="#5a2a5a" stroke-width="3" fill="none"/>${pink?'<circle cx="-26" cy="14" r="6" fill="#ff6aa0" opacity=".6"/><circle cx="26" cy="14" r="6" fill="#ff6aa0" opacity=".6"/>':''}</g>`;
const MSHIP_old=()=>`${SEA()}<g transform="translate(300 330) rotate(-8)"><path d="M-200 0 H200 L170 60 H-170Z" fill="#6b4226"/><path d="M-200 0 H200" stroke="#4a2a16" stroke-width="6"/><path d="M-160 20 H160 M-150 40 H150" stroke="#4a2a16" stroke-width="3"/><path d="M-20 0 V-180" stroke="#4a2a16" stroke-width="10"/><path d="M-20 -170 L80 -140 L-20 -100Z" fill="#d8d0c0" opacity=".7"/><circle cx="-100" cy="26" r="14" fill="#2a1a10"/><circle cx="100" cy="26" r="14" fill="#2a1a10"/></g><g stroke="#3f9a5a" stroke-width="8" fill="none" stroke-linecap="round"><path d="M140 330 q-10 -40 4 -70"/><path d="M460 330 q10 -40 -4 -70"/></g>`;
const INSHIP_old=()=>`<rect width="600" height="420" fill="#3a2a1a"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="0" y="${i*60}" width="600" height="4" fill="#2a1a10"/>`).join('')}<circle cx="480" cy="110" r="44" fill="#5ab8e8" stroke="#8a5a34" stroke-width="10"/><g transform="translate(300 310)"><rect x="-70" y="-50" width="140" height="80" rx="8" fill="#8a5a34"/><path d="M-70 -50 Q0 -90 70 -50" fill="#a8743a"/><rect x="-10" y="-30" width="20" height="24" fill="#ffd34a"/></g>`;
const PALACE_old=()=>`${SEA()}<g transform="translate(300 260)"><path d="M-160 110 V-10 L-120 -70 L-80 -10 L-40 -110 L0 -10 L40 -110 L80 -10 L120 -70 L160 -10 V110Z" fill="#fffaf8" stroke="#f0c8d8" stroke-width="4"/>${[-120,-40,40,120].map(x=>`<circle cx="${x}" cy="30" r="12" fill="#f8d8e8"/>`).join('')}<path d="M-30 110 V50 Q0 26 30 50 V110Z" fill="#c8a8d8"/></g>`;
const SHORE_old=()=>`<rect width="600" height="420" fill="#bfe6f7"/><circle cx="500" cy="70" r="40" fill="#fff1a8"/><path d="M0 220 H600 V420 H0Z" fill="#3a8ad8"/><path d="M0 260 Q300 220 600 270 V420 H0Z" fill="#f3e2b0"/>${[[120,300],[450,320]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="44" ry="24" fill="#9a9aa8"/>`).join('')}<path d="M380 80 q10 -8 20 0 q10 -8 20 0 M200 60 q8 -6 16 0 q8 -6 16 0" stroke="#fff" stroke-width="3" fill="none"/>`;
const STARF=(x,y,k=1)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 -26 L8 -8 L26 -8 L12 4 L18 24 L0 12 L-18 24 L-12 4 L-26 -8 L-8 -8Z" fill="#ff9a5a" stroke="#d86a2a" stroke-width="2"/>`;
const DEEP_old=()=>`<defs><linearGradient id="dpm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ab8e8"/><stop offset="1" stop-color="#0e3a6a"/></linearGradient></defs><rect width="600" height="420" fill="url(#dpm)"/><g fill="#fff" opacity=".18"><path d="M90 0 L150 0 L70 420 L40 420Z"/><path d="M330 0 L370 0 L300 420 L270 420Z"/></g>`;
const NOTES=(x,y)=>`<g fill="#fff" font-size="34">${[[0,0],[40,-30],[80,6]].map(([dx,dy],i)=>`<text x="${x+dx}" y="${y+dy}">${i%2?'♫':'♪'}</text>`).join('')}</g>`;
Object.assign(art,{
 mm7:()=>`${MSHIP()}${MCOR(60,70,130)}${LIVM(200,120,90)}`,
 mm8:()=>`${SEA()}<g data-swap="dolphin">${DOLPH(360,200,1.4)}</g>${MCOR(40,70,140)}${LIVM(170,140,90)}<text x="320" y="110" font-family="Nunito,sans-serif" font-weight="900" font-size="32" fill="#fff">Eee-eee!</text>`,
 mm9:()=>`${INSHIP()}<g data-swap="octopus">${OCTO(300,220,1.1)}</g>${LIVM(60,150,90)}`,
 mm10:()=>`${INSHIP()}<g data-swap="octopus">${OCTO(380,210,1.1,true)}</g>${LIVM(140,140,96)}`,
 mm11:()=>`${INSHIP()}<g data-swap="octopus">${OCTO(420,200,1,true)}</g><g transform="translate(240 230)">${ART.pearlnecklace().replace(/^/,'')}</g>${LIVM(110,150,90)}<g data-swap="dolphin">${DOLPH(300,80,.8)}</g>`,
 mm12:()=>`${PALACE()}${MCOR(40,80,130)}${LIVM(450,150,90)}`,
 mm13:()=>`${PALACE()}<g data-swap="starfish">${STARF(420,360,1.4)}</g>${MCOR(60,80,130)}${LIVM(200,150,90)}<text x="360" y="300" font-family="Nunito,sans-serif" font-weight="900" font-size="24" fill="#fff">The key!</text>`,
 mm14:()=>`${SHORE()}<g data-swap="crab">${CRAB(140,330,.9)}</g><g transform="translate(460 290)"><circle r="10" fill="none" stroke="#ffd34a" stroke-width="5"/><path d="M10 0 H40 M30 0 V10 M36 0 V8" stroke="#ffd34a" stroke-width="5"/><circle r="24" fill="#ffd34a" opacity=".25"/></g>${LIVM(260,150,90)}`,
 mm15:()=>`${PALACE()}${PROP('prop_giftbox',252,232,96)}${MCOR(260,60,130)}${MCOR(60,110,110)}${LIVM(430,150,90)}${NOTES(100,90)}`,
 mm16:()=>`${PALACE()}${LIVM(240,110,110)}<g transform="translate(240 90) scale(.9) translate(-120 -40)">${ART.shellcrown()}</g>${MCOR(60,100,110)}${MCOR(420,100,110)}`,
 mm17:()=>`${DEEP()}${D('bluewhale',100,90,420,{size:1})}${LIVM(60,240,70)}${MCOR(480,190,90)}<text x="300" y="80" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#e8f4ff">Ooooo-oooo</text>`,
 mm18:()=>`${DEEP()}${D('bluewhale',60,60,480,{size:1})}${LIVM(80,250,70)}${MCOR(460,220,90)}`,
 mm19:()=>`${DEEP()}${MCOR(60,90,120)}${LIVM(220,130,80)}<g data-swap="dolphin">${DOLPH(420,150,.9)}</g><use href="#seahorseS" x="340" y="250" width="50" height="68"/>${NOTES(120,90)}${NOTES(380,70)}`,
 mm20:()=>`${DEEP()}${D('bluewhale',260,180,280,{size:1})}${NOTES(100,120)}<text x="60" y="380" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#e8f4ff">Mum!</text>`,
 mm21:()=>`<rect width="600" height="420" fill="#bfe6f7"/><path d="M0 230 H600 V420 H0Z" fill="#3a8ad8"/><g opacity=".6">${['#ff5a6a','#ff9f2e','#ffe14a','#6ad06a','#5ab8ff','#9a6aff'].map((c,i)=>`<path d="M${120+i*10} 230 A${180-i*10} ${180-i*10} 0 0 1 ${480-i*10} 230" stroke="${c}" stroke-width="10" fill="none"/>`).join('')}</g>${PROP('prop_shellhorn',240,110,120)}${D('bluewhale',40,190,320,{size:1})}${D('bluewhale',340,240,200,{size:1})}`,
 mm22:()=>`${DEEP()}${D('bluewhale',0,60,600,{size:1})}<g transform="translate(460 360)"><rect x="-70" y="-24" width="140" height="40" rx="8" fill="#ffcf4a"/><circle cx="-44" cy="18" r="9" fill="#333"/><circle cx="44" cy="18" r="9" fill="#333"/></g><text x="400" y="320" font-family="Nunito,sans-serif" font-weight="800" font-size="18" fill="#fff">school bus</text>`
});
const MMLEVEL2={title:'The Sunken Ship',count:96,countStyle:'shell',winText:'You found all<br>the shells!',item:ITEM_PEARL,pages:[
 {game:'phon'},
 {t:'Coral and Livia swim to the deep end of the lagoon. There, resting on the sand, is an old sunken ship covered in seaweed. "Pirates lost it long ago," says Coral.',a:'mm7'},
 {t:'A friendly dolphin swims up. "Eee-eee! I am Finn," he clicks. "There is treasure in the ship, but a grumpy octopus is guarding it!"',a:'mm8'},
 {game:'count'},{game:'add'},
 {t:'They swim through a round window into the ship. It is dark inside. Then eight long arms wiggle out of a treasure chest! It is the octopus.',a:'mm9'},
 {game:'spell'},
 {t:'"Go away!" says the octopus. "This is my house!" Livia smiles kindly. "We will not take your house. We just want to say hello." The octopus blushes pink.',a:'mm10'},
 {t:'"Nobody ever says hello to me," says the octopus. She opens the chest and gives Livia a pearl necklace. Finn the dolphin does a happy flip. Eee-eee!',a:'mm11'},
 {fact:true,t:'Did you know? An octopus has three hearts and blue blood! It can also change colour to hide, just like a chameleon.',a:'mm10'}],
 phon:{pat:'ph',sound:'ph, as in dolphin',rule:'When p and h are together, they say f! Like in dolphin and phone.',words:['dolphin','phone','photo','graph'],check:[['phone','bone','pony'],['photo','potato','pot'],['dolphin','doll','dish']]},
 countTip:'Count the shells around the ship, from 96 down!',countWin:'You found the shells! Now let\'s do some pearl sums.',addN:3,addMin:12,addMax:20,addTip:'Count the pearls, then tap the answer.',addWin:'Splashing sums! Tap Next to go inside the ship.',
 spell:['phone','photo','dolphin'],starTip:'Dolphin: dol... phin. The ph says f!',starDone:'You spelled dolphin! Eee-eee!',spellNext:'You spelled all three words! Tap Next to meet the octopus.',
 end:'You made friends with the octopus, Princess Livia!',endArt:'mm11',reward:'pearlnecklace',rewardArt:()=>`<svg viewBox="92 166 56 48">${ART.pearlnecklace()}</svg>`,rewardText:'You unlocked the<br>Pearl Necklace!'};
const MMLEVEL3={title:'The Pearl Palace',count:99,countStyle:'shell',winText:'You found all<br>the shells!',item:ITEM_PEARL,pages:[
 {game:'phon'},
 {t:'Today is a special day. The Sea Queen has invited Livia to the Pearl Palace! It shines on the sea floor, all made of pearls and shells.',a:'mm12'},
 {t:'Coral and Livia swim up to the big front door, but it is shut tight! "The key fell up on the shore," says a little starfish. "Can you explore and find it?"',a:'mm13'},
 {game:'count'},{game:'add'},
 {t:'They swim up, up to the sandy shore. Crabs scuttle, and seagulls call. Livia looks behind rocks and under seaweed. Then she sees the golden key, glinting in the sun!',a:'mm14'},
 {game:'spell'},
 {t:'They swim back down and unlock the door. Inside, mermaids are singing, and the Sea Queen sits on a throne made of shells. "Welcome, Livia! You found the key!"',a:'mm15'},
 {t:'The Sea Queen places a crown of seashells on Livia\'s head. "Now you are a true princess of the sea," she says. Everyone sings and swims around in a big circle.',a:'mm16'},
 {fact:true,t:'Did you know? Pearls grow inside oysters! When a tiny bit of sand gets inside, the oyster covers it with shiny layers, and slowly it becomes a pearl.',a:'mm12'}],
 phon:{pat:'ore',sound:'ore, as in shore',rule:'When o, r and e are together, they say or! Like in shore and more.',words:['shore','more','store','explore'],check:[['shore','share','shoe'],['more','mare','mole'],['store','stare','stove']]},
 countTip:'Count the shells on the palace, from 99 down!',countWin:'You found the shells! Now let\'s do some pearl sums.',addN:3,addMin:12,addMax:20,addTip:'Count the pearls, then tap the answer.',addWin:'Splashing sums! Tap Next to look for the key.',
 spell:['more','shore','store'],starTip:'Shore: sh... ore.',starDone:'You spelled shore! Where the sea meets the sand!',spellNext:'You spelled all three words! Tap Next to open the door.',
 end:'You became a princess of the sea, Princess Livia!',endArt:'mm16',reward:'shellcrown',rewardArt:()=>`<svg viewBox="70 30 100 50">${ART.shellcrown()}</svg>`,rewardText:'You unlocked the<br>Seashell Crown!'};
const MMLEVEL4={title:'The Whale Song',count:100,countStyle:'shell',winText:'You counted all<br>the shells!',item:ITEM_PEARL,pages:[
 {game:'phon'},
 {t:'Far out in the deep, blue sea, Livia hears a long, low sound. Ooooo-oooo. "That is a whale song," says Coral. "But it sounds sad."',a:'mm17'},
 {t:'They swim out and find a big blue whale. "My baby has swum away," she sings. "I cannot find her, and she is too far away to hear my song."',a:'mm18'},
 {game:'count'},{game:'add'},
 {t:'Livia has an idea. "Let\'s all sing together, so the song is extra loud!" Coral, Finn, Bubbles and all the fish join in. They sing a long, loud song.',a:'mm19'},
 {game:'spell'},
 {t:'Far away, a little whale hears the song. She swims and swims, following the sound, all the way back home. "Mum!" she sings.',a:'mm20'},
 {t:'The two whales sing a happy song and spray water high into the air. Whoosh! A rainbow shines in the spray. "Thank you, Livia," sings the mother whale. What a magical song!',a:'mm21'},
 {fact:true,t:'Did you know? Blue whales are the biggest animals that have ever lived, even bigger than the dinosaurs! A blue whale is longer than two school buses.',a:'mm22'}],
 phon:{pat:'ng',skip:'angel|danger|stranger|change|orange|range|finger|longer|hungry|angry',sound:'ng, as in song',rule:'When n and g are together at the end of a word, they make one sound: ng! Like in song and ring.',words:['sing','song','ring','long'],check:[['sing','sin','sit'],['song','son','sock'],['ring','rig','rid']]},
 countTip:'There are 100 shells on the sea floor! Count them down from 100.',countWin:'You counted all the shells! Now let\'s do some pearl sums.',addN:3,addMin:12,addMax:20,addTip:'Count the pearls, then tap the answer.',addWin:'Splashing sums! Tap Next. Can they help the whale?',
 spell:['sing','ring','long'],starTip:'Long: l... o... ng.',starDone:'You spelled long! Like a long, long song!',spellNext:'You spelled all three words! Tap Next. Will the baby whale hear?',
 end:'You helped the whales find each other, Princess Livia!',endArt:'mm21',reward:'shellsandals',rewardArt:()=>`<svg viewBox="70 366 100 44">${ART.shellsandals()}</svg>`,rewardText:'You unlocked the<br>Seashell Sandals!'};
const MMLEVELS=[MMLEVEL1,MMLEVEL2,MMLEVEL3,MMLEVEL4];
const MMLV=[{n:'The Coral Kingdom',x:220,y:470},{n:'The Sunken Ship',x:430,y:320},{n:'The Pearl Palace',x:650,y:460},{n:'The Whale Song',x:860,y:250}];
const MMMAP=`<defs><linearGradient id="mmg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd4f2"/><stop offset="1" stop-color="#1a7a9a"/></linearGradient></defs><rect x="8" y="8" width="984" height="604" rx="34" fill="url(#mmg)" stroke="#2a9a9a" stroke-width="10"/><path d="M8 560 Q500 520 992 560 V612 H8Z" fill="#f3e2b0"/>${[[120,560,'#ff7ab0'],[520,560,'#b88aff'],[900,560,'#ff9f2e']].map(([x,y,c])=>`<path d="M${x} ${y} q-8 -60 -40 -90 q20 6 34 32 q-4 -46 16 -76 q10 30 0 66 q18 -36 46 -46 q-16 34 -40 66 q4 20 0 48Z" fill="${c}"/>`).join('')}<g transform="translate(420 260) rotate(-12)"><path d="M-60 0 H60 L46 30 H-46Z" fill="#8a5a34"/></g><g transform="translate(860 120)"><path d="M-60 50 V0 L-40 -40 L-20 0 L0 -60 L20 0 L40 -40 L60 0 V50Z" fill="#fffaf8" stroke="#e8d8e8" stroke-width="3"/></g>
<path d="M220 470 Q320 360 430 320 Q560 300 650 460 Q740 330 860 250" stroke="#fff" stroke-width="16" fill="none" stroke-dasharray="4 24" stroke-linecap="round" opacity=".85"/>`;
