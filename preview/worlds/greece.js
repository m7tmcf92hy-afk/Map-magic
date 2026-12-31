const PEG=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><g data-swap="pegasus">${PEGSVG()}</g></g>`;
const ITEM_OLIVE={n:'olives',pet:'Athena',vb:'0 0 40 40',svg:'<path d="M20 4 Q22 10 20 14" stroke="#5a7a3a" stroke-width="2.5" fill="none"/><ellipse cx="20" cy="24" rx="11" ry="14" fill="#5a6a2a"/><ellipse cx="16" cy="19" rx="3" ry="5" fill="#8a9a5a" opacity=".6"/>',
 add:(a,b)=>`Athena picks ${a} olives. Then she picks ${b} more. How many olives now?`,sub:(a,b)=>`Athena has ${a} olives. The goat eats ${b}. How many are left?`,subTip:'The goat ate the faded olives. Count the ones that are left!'};
const ROBJ_G={
 urn:{rels:['in','by'],top:84,d:`<path d="M-26 86 H26 L22 96 Q48 112 40 130 Q30 146 0 146 Q-30 146 -40 130 Q-48 112 -22 96Z" fill="#d8784a"/><path d="M-40 118 H40" stroke="#2a1a10" stroke-width="4"/><path d="M-30 128 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8" stroke="#2a1a10" stroke-width="2.5" fill="none"/><path d="M-22 96 Q-44 92 -40 110 M22 96 Q44 92 40 110" stroke="#d8784a" stroke-width="5" fill="none"/>`},
 column:{rels:['on','by'],top:56,d:`<rect x="-30" y="56" width="60" height="10" fill="#f4f0e8"/><rect x="-24" y="66" width="48" height="70" fill="#fffaf2"/><path d="M-14 66 V136 M0 66 V136 M14 66 V136" stroke="#e0d8c8" stroke-width="3"/><rect x="-32" y="136" width="64" height="8" fill="#f4f0e8"/>`},
 tree:{rels:['in','by'],top:70,d:`<path d="M0 144 Q-6 110 4 90" stroke="#7a5a3a" stroke-width="10" fill="none"/><ellipse cx="0" cy="82" rx="46" ry="28" fill="#8aa860"/><ellipse cx="-22" cy="92" rx="22" ry="14" fill="#7a9850"/>${[[-20,78],[10,72],[24,90]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#4a5a2a"/>`).join('')}`},
 boat:{rels:['in','by'],top:104,d:`<path d="M-62 108 H62 Q54 140 0 142 Q-54 140 -62 108Z" fill="#8a5a34"/><path d="M-62 108 H62" stroke="#6b4226" stroke-width="5"/><circle cx="40" cy="120" r="5" fill="#fff"/><path d="M36 120 h8" stroke="#2a5aa8" stroke-width="2"/>`}
};
const GREEK_old=()=>`<rect width="600" height="420" fill="#cfe8fa"/><circle cx="500" cy="70" r="40" fill="#fff4b8"/><path d="M0 250 H600 V320 H0Z" fill="#3a8ad8"/><path d="M0 300 Q300 270 600 300 V420 H0Z" fill="#e8dcc0"/><g transform="translate(400 150)"><path d="M0 0 L80 -40 L160 0Z" fill="#fffaf2"/><rect x="0" y="0" width="160" height="10" fill="#f4f0e8"/>${[10,40,70,100,130].map(x=>`<rect x="${x}" y="10" width="16" height="80" fill="#fffaf2"/>`).join('')}<rect x="-6" y="90" width="172" height="10" fill="#f4f0e8"/></g>${[[60,300],[220,320]].map(([x,y])=>`<path d="M${x} ${y} Q${x-6} ${y-40} ${x+4} ${y-60}" stroke="#7a5a3a" stroke-width="10" fill="none"/><ellipse cx="${x}" cy="${y-70}" rx="40" ry="24" fill="#8aa860"/>`).join('')}`;
const GGOAT=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="34" ry="20" fill="#f4f0e8"/><path d="M-20 16 V40 M-6 18 V40 M10 18 V40 M24 16 V40" stroke="#c8c0b0" stroke-width="6" stroke-linecap="round"/><ellipse cx="38" cy="-16" rx="14" ry="11" fill="#f4f0e8"/><path d="M32 -26 Q26 -42 16 -40 M40 -26 Q42 -42 54 -42" stroke="#a8885a" stroke-width="4" fill="none"/><circle cx="42" cy="-18" r="2" fill="#222"/><path d="M44 -6 l2 10" stroke="#f4f0e8" stroke-width="4"/></g>`;
const ATH=(x,y,w)=>`<use href="#athenaS" x="${x}" y="${y}" width="${w}" height="${w*470/300}"/>`;
const LIVG=(x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w*300/160}" viewBox="0 0 160 300" style="overflow:visible"><use href="#livP_greekgown" width="160" height="300"/></svg>`;
Object.assign(art,{
 gk1:()=>`${GREEK()}<use href="#livS2" x="200" y="150" width="100" height="188"/>${[[120,60],[300,90]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -8 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2Z" fill="#ffe14a"/>`).join('')}`,
 gk2:()=>`${GREEK()}${ATH(250,50,190)}<use href="#owlS" x="362" y="128" width="66" height="73"/><use href="#livS2" x="80" y="160" width="96" height="180"/>`,
 gk3:()=>`${GREEK()}<g data-swap="pegasus">${PEG(420,200,1.1)}</g>${ATH(140,70,160)}<use href="#livS2" x="40" y="170" width="86" height="161"/>`,
 gk4:()=>`<rect width="600" height="420" fill="#cfe8fa"/><path d="M0 260 H600 V420 H0Z" fill="#3a8ad8"/><ellipse cx="460" cy="320" rx="120" ry="40" fill="#e8dcc0"/><g data-swap="goat">${GGOAT(450,290,1)}</g><path d="M500 270 l30 -20" stroke="#ffd34a" stroke-width="6"/><g data-swap="pegasus">${PEG(200,150,1.2)}</g><use href="#livS2" x="170" y="40" width="70" height="131"/>`,
 gk5:()=>`${GREEK()}${ATH(300,60,170)}<use href="#livS2" x="140" y="150" width="96" height="180"/><g data-swap="goat">${GGOAT(520,330,.8)}</g><circle cx="470" cy="330" r="12" fill="#e03a3a"/>${[[60,180],[230,200]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -8 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2Z" fill="#ffe14a"/>`).join('')}`,
 gk6:()=>`<rect width="600" height="420" fill="#e8f2fa"/><path d="M0 320 H600 V420 H0Z" fill="#c8a878"/><path d="M0 320 H600" stroke="#fff" stroke-width="4" stroke-dasharray="30 20"/>${[[120,'#d8784a'],[230,'#5a8ac0'],[340,'#7aa050']].map(([x,c],i)=>`<g transform="translate(${x} ${300-i*4})"><circle cy="-92" r="14" fill="#f4d2b8"/><path d="M-14 -76 H14 L18 -20 H-18Z" fill="${c}"/><path d="M-10 -20 L-20 20 M10 -20 L22 18" stroke="#f4d2b8" stroke-width="8" stroke-linecap="round"/><path d="M-14 -70 L-30 -50 M14 -70 L28 -88" stroke="#f4d2b8" stroke-width="7" stroke-linecap="round"/></g>`).join('')}<g transform="translate(172 60) scale(2.4)">${ART.olivecrown()}</g>`,
});
const GROOM=`<rect width="400" height="500" fill="#f2f8fd"/><g fill="#d6e8f6">${[0,1,2,3,4,5].map(i=>`<rect x="${i*70}" y="0" width="30" height="380"/>`).join('')}</g><rect width="400" height="30" fill="#12305a"/><path d="M0 34 h400" stroke="#e8b84a" stroke-width="6" stroke-dasharray="20 10"/><rect y="380" width="400" height="120" fill="#e8dcc0"/>${[30,370].map(x=>`<g transform="translate(${x} 240)"><rect x="-18" y="0" width="36" height="140" fill="#fffaf2"/><rect x="-24" y="-10" width="48" height="12" fill="#f4f0e8"/></g>`).join('')}`;
const GLEVEL1={title:"Athena's Golden Olive",count:60,countStyle:'coin',winText:'You found all<br>the coins!',item:ITEM_OLIVE,
  pages:[
   {game:'phon'},
   {t:'Livia opens the magic map, and whoosh! She is standing on a sunny hill in Ancient Greece. Below her is a white city by a sparkling blue sea. It is Athens!',a:'gk1'},
   {t:'A tall lady in a white dress and a golden helmet walks up to her. A little owl sits on her shoulder. "I am Athena," she says. "And this is Hoot. We need your help, Livia!"',a:'gk2'},
   {game:'count'},
   {game:'add'},
   {t:'"Someone has taken my golden olive branch," says Athena. "Without it, the olive trees will not grow." Then they hear a whinny. A white horse with big, feathery wings lands beside them. It is Pegasus!',a:'gk3'},
   {game:'spell'},
   {t:'Livia climbs onto Pegasus, and up, up they fly, high above the sea. On a little island, she sees something shining. A cheeky goat is chewing on the golden olive branch!',a:'gk4'},
   {t:'Pegasus lands, and Livia swaps the goat a big red apple for the branch. Athena waves it, and the olive trees burst into leaf. "Thank you, Livia," she says. "You are as wise as an owl!"',a:'gk5'},
   {fact:true,t:'Did you know? The first Olympic Games were held in Ancient Greece, almost three thousand years ago! The winners did not get gold medals. They got a crown made of olive leaves.',a:'gk6'}
  ],
  phon:{pat:'or',skip:'word|work|worl|worm|wors|worth|tor\\b|sor\\b|lor\\b|doctor|color|colour',sound:'or, as in horse',rule:'When o and r are together, they say or! Like in horse and storm.',words:['horn','fork','storm','horse'],check:[['horn','hen','hum'],['fork','fake','folk'],['storm','stem','stamp']]},
  countTip:'Athena dropped her bag of gold coins! Count down from 60 to find them all.',countWin:'You found the coins! Now let\'s count some olives.',
  addN:3,addMin:10,addMax:20,addTip:'Athena is picking olives! Count them, then tap the answer.',addWin:'Wise sums! Tap Next. Who is that flying in?',
  spell:['horn','storm','Pegasus'],starTip:'Pegasus is a big name. Listen: Peg... a... sus.',starDone:'You spelled Pegasus! He gives a happy whinny!',spellNext:'You spelled all three words! Tap Next to fly with Pegasus.',
  end:'You saved the olive trees, Princess Livia!',endArt:'gk5',reward:'olivecrown',rewardArt:()=>`<svg viewBox="70 30 100 50">${ART.olivecrown()}</svg>`,rewardText:'You unlocked the<br>Golden Olive Crown!'};

const STADIUM_old=()=>`<rect width="600" height="420" fill="#cfe8fa"/><path d="M0 180 H600 V260 H0Z" fill="#e8dcc0"/>${[...Array(12)].map((_,i)=>`<circle cx="${30+i*50}" cy="${200+(i%2)*20}" r="10" fill="${['#e05050','#5a8ac0','#7aa050','#e8b84a'][i%4]}"/>`).join('')}<path d="M0 260 H600 V420 H0Z" fill="#d8a878"/><path d="M0 300 H600 M0 350 H600" stroke="#fff" stroke-width="4"/>`;
const MAZE_old=()=>`<rect width="600" height="420" fill="#c8b890"/>${[[60,60,480,20],[60,60,20,300],[60,340,400,20],[520,60,20,220],[140,140,320,20],[140,140,20,140],[220,220,240,20]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8a7a5a"/>`).join('')}<path d="M100 400 Q200 300 300 320 T470 250" stroke="#e03a3a" stroke-width="4" fill="none" stroke-dasharray="2 4"/>`;
const OLYMPUS_old=()=>`<rect width="600" height="420" fill="#e8f2fa"/><g fill="#fff">${[[100,330,120],[300,350,160],[520,320,120]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.35}"/>`).join('')}</g><path d="M100 300 L300 60 L500 300Z" fill="#c8d4e4"/><g transform="translate(240 50)"><path d="M0 40 L60 10 L120 40Z" fill="#fffaf2"/>${[6,30,54,78,102].map(x=>`<rect x="${x}" y="40" width="12" height="50" fill="#fffaf2"/>`).join('')}</g>`;
const MINO=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-40 120 Q-44 40 0 30 Q44 40 40 120Z" fill="#8a5a3a"/><ellipse cx="0" cy="0" rx="34" ry="30" fill="#6a4a2a"/><path d="M-28 -16 Q-60 -30 -50 -50 Q-40 -30 -20 -24Z M28 -16 Q60 -30 50 -50 Q40 -30 20 -24Z" fill="#efe4c8"/><ellipse cx="0" cy="14" rx="18" ry="12" fill="#a8845a"/><circle cx="-12" cy="-4" r="5" fill="#fff"/><circle cx="12" cy="-4" r="5" fill="#fff"/><circle cx="-12" cy="-3" r="2.5" fill="#222"/><circle cx="12" cy="-3" r="2.5" fill="#222"/><path d="M-6 26 Q0 30 6 26" stroke="#3a2a1a" stroke-width="2" fill="none"/></g>`;
const LEO=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><circle cy="-60" r="18" fill="#e8b890"/><path d="M-18 -66 Q0 -90 18 -66" fill="#4a2a1a"/><path d="M-20 -40 H20 L24 20 H-24Z" fill="#fffaf2"/><path d="M-14 20 V60 M14 20 V60" stroke="#e8b890" stroke-width="8"/></g>`;
Object.assign(art,{
 gk7:()=>`${STADIUM()}${ATH(80,50,150)}<use href="#livS2" x="260" y="170" width="90" height="169"/>`,
 gk8:()=>`${STADIUM()}<use href="#livS2" x="200" y="170" width="90" height="169"/><g data-swap="athlete">${LEO(380,330,1.4)}</g><use href="#owlS" x="60" y="140" width="56" height="62"/>`,
 gk9:()=>`${STADIUM()}<use href="#livS2" x="160" y="190" width="80" height="150"/><g data-swap="athlete">${LEO(320,350,1.3)}</g><path d="M500 260 V420" stroke="#fff" stroke-width="8" stroke-dasharray="14 10"/>`,
 gk10:()=>`${STADIUM()}${ATH(300,50,160)}<g transform="translate(220 260)">${ART.goldmedal().replace(/M104 168/,'M104 168')}</g><use href="#livS2" x="160" y="170" width="90" height="169"/>`,
 gk11:()=>`${GREEK()}<rect x="180" y="320" width="240" height="20" fill="#e05050"/><use href="#livS2" x="140" y="170" width="80" height="150"/><g data-swap="athlete">${LEO(400,330,1.3)}</g><use href="#owlS" x="270" y="250" width="56" height="62"/>${[290,310,330].map(x=>`<circle cx="${x}" cy="315" r="7" fill="#7a3ab0"/>`).join('')}`,
 gk12:()=>`${MAZE()}<use href="#livS2" x="80" y="230" width="70" height="131"/>${ATH(160,170,110)}<circle cx="120" cy="380" r="16" fill="#e03a3a"/>`,
 gk13:()=>`${MAZE()}<g data-swap="minotaur">${MINO(330,200,1.3)}</g><use href="#livS2" x="120" y="220" width="76" height="143"/><text x="380" y="110" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#3a2a1a">Moo...</text>`,
 gk14:()=>`${MAZE()}<g data-swap="minotaur">${MINO(380,220,1.1)}</g><use href="#livS2" x="200" y="220" width="76" height="143"/><use href="#owlS" x="80" y="90" width="56" height="62"/>`,
 gk15:()=>`${GREEK()}<g data-swap="minotaur">${MINO(380,220,1.2)}</g><use href="#livS2" x="180" y="180" width="86" height="161"/>${ATH(40,80,130)}`,
 gk16:()=>`${OLYMPUS()}<g data-swap="pegasus">${PEG(300,200,1.3)}</g><use href="#livS2" x="270" y="60" width="70" height="131"/>`,
 gk17:()=>`${OLYMPUS()}<path d="M420 40 L400 100 H416 L400 160 L444 90 H426 L440 40Z" fill="#ffe14a"/>${ATH(80,60,150)}<use href="#livS2" x="240" y="170" width="90" height="169"/>`,
 gk18:()=>`${OLYMPUS()}<rect x="100" y="300" width="400" height="20" fill="#e8b84a"/>${[150,220,300,380,450].map(x=>`<circle cx="${x}" cy="292" r="10" fill="${['#e05050','#7a3ab0','#ffd34a','#7aa050','#ff9a3a'][x%5]}"/>`).join('')}${ATH(400,80,130)}<use href="#livS2" x="120" y="170" width="86" height="161"/>`,
 gk19:()=>`${OLYMPUS()}<g data-swap="pegasus">${PEG(220,200,1.2)}</g><svg x="320" y="120" width="120" height="225" viewBox="0 0 160 300" style="overflow:visible"><g transform="translate(-40 0)">${ART.pegwings()}</g><use href="#livS2" width="160" height="300"/></svg>`
});
const GLEVEL2={title:'The Olympic Games',count:70,countStyle:'coin',winText:'You found all<br>the coins!',item:ITEM_OLIVE,pages:[
 {game:'phon'},
 {t:'Athena takes Livia to the Olympic Games! There is a big stadium full of people cheering. Runners, jumpers and discus throwers are getting ready.',a:'gk7'},
 {t:'"Would you like to join in?" asks Athena. Livia points at the running race. "That one, please!" A boy named Leo is racing too. He gives her a friendly smile.',a:'gk8'},
 {game:'count'},{game:'add'},
 {t:'Ready, set, go! Livia runs as fast as she can. Then Leo trips over a stone and falls down. Livia stops to help him up, and they run to the finish line together.',a:'gk9'},
 {game:'spell'},
 {t:'Everyone cheers! "You did not win the race," says Athena, "but you were kind, and that is the best thing of all." She gives Livia a shining gold medal.',a:'gk10'},
 {t:'Leo and Livia share a picnic of bread, olives and grapes. "This is the best day ever!" says Leo. Then Hoot the owl steals a grape. Hoot, hoot!',a:'gk11'},
 {fact:true,t:'Did you know? At the very first Olympic Games, there was only one race! It was a running race the length of the stadium, about as long as two football fields.',a:'gk9'}],
 phon:{pat:'oi',sound:'oi, as in coin',rule:'When o and i are together, they say oi! Like in coin and point.',words:['coin','point','join','oil'],check:[['coin','corn','cone'],['point','paint','pint'],['join','jam','jinx']]},
 countTip:'Count the gold coins in the stadium, from 70 down!',countWin:'You found the coins! Now let\'s do some olive sums.',addN:3,addMin:12,addMax:20,addTip:'Count the olives, then tap the answer.',addWin:'Wise sums! Tap Next. Ready, set, go!',
 spell:['coin','join','point'],starTip:'Point: p... oi... nt.',starDone:'You spelled point! Great job!',spellNext:'You spelled all three words! Tap Next to see who wins.',
 end:'You were kind at the Olympic Games, Princess Livia!',endArt:'gk10',reward:'goldmedal',rewardArt:()=>`<svg viewBox="92 166 56 56">${ART.goldmedal()}</svg>`,rewardText:'You unlocked the<br>Olympic Gold Medal!'};
const GLEVEL3={title:'The Labyrinth',count:80,countStyle:'coin',winText:'You found all<br>the coins!',item:ITEM_OLIVE,pages:[
 {game:'phon'},
 {t:'Athena takes Livia to a huge maze called the Labyrinth. The walls are tall and the paths twist and turn. "Take this red thread," says Athena. "Tie it here, so you can find your way back."',a:'gk12'},
 {t:'Livia walks into the maze, letting out the thread as she goes. Left, right, left again. Then she hears a sad sound near her. "Moo... I am lost."',a:'gk13'},
 {game:'count'},{game:'add'},
 {t:'Around the corner is a big creature with the head of a bull. It is the Minotaur! Livia feels a little fear, but then she sees a tear in his eye. "Oh dear," she says. "Are you lost?"',a:'gk14'},
 {game:'spell'},
 {t:'"I have been lost in here for years," says the Minotaur. Livia smiles. "Follow my thread!" Hoot flies ahead to show the way. Left, right, left, right...',a:'gk14'},
 {t:'At last they come out into the sunshine. The Minotaur blinks and smiles. "Thank you, Livia!" Athena gives Livia a beautiful white gown, trimmed with gold.',a:'gk15'},
 {fact:true,t:'Did you know? A maze has lots of paths and dead ends. A real labyrinth from long ago has only one path that winds round and round to the middle!',a:'gk12'}],
 phon:{pat:'ear',skip:'bear|wear|pear|tear\\b|swear|heard|learn|early|earth|search|pearl',sound:'ear, as in hear',rule:'When e, a and r are together, they can say ear! Like in hear and near.',words:['hear','near','fear','dear'],check:[['hear','her','hair'],['near','nor','nap'],['dear','door','dare']]},
 countTip:'Count the coins along the path, from 80 down!',countWin:'You found the coins! Now let\'s do some olive sums.',addN:3,addMin:12,addMax:20,addTip:'Count the olives, then tap the answer.',addWin:'Wise sums! Tap Next. Who is around the corner?',
 spell:['hear','near','dear'],starTip:'Near: n... ear.',starDone:'You spelled near! The way out is near!',spellNext:'You spelled all three words! Tap Next to lead the way out.',
 end:'You helped the Minotaur find his way out, Princess Livia!',endArt:'gk15',reward:'greekgown',rewardArt:()=>`<svg viewBox="40 152 160 216">${ART.greekgown()}</svg>`,rewardText:'You unlocked the<br>Greek Goddess Gown!'};
const GLEVEL4={title:'Mount Olympus',count:100,countStyle:'coin',winText:'You counted all<br>the coins!',item:ITEM_OLIVE,pages:[
 {game:'phon'},
 {t:'Pegasus lands beside Livia with a happy whinny. "Climb on!" says Athena. "We are going to Mount Olympus, the home of the gods!" Up, up they fly, above the clouds.',a:'gk16'},
 {t:'At the top of the mountain is a shining white palace. Thunder rumbles, and a flash of lightning lights the sky. "That is Zeus, king of the gods," says Athena. "He is happy to see you!"',a:'gk17'},
 {game:'count'},{game:'add'},
 {t:'The gods are having a feast to say thank you to Livia. There is honey, fruit and golden cakes. Everyone sings songs of joy, and Hoot dances on the table.',a:'gk18'},
 {game:'spell'},
 {t:'Then Athena gives Livia a special present. It is a pair of white feather wings, just like Pegasus! When Livia puts them on, she can fly!',a:'gk19'},
 {t:'Livia and Pegasus fly together all the way home, past the moon and the stars. "Come back to Greece any time," calls Athena. What a joy!',a:'gk19'},
 {fact:true,t:'Did you know? Mount Olympus is a real mountain in Greece! It is the tallest mountain in the whole country, and its top is often hidden in the clouds.',a:'gk16'}],
 phon:{pat:'oy',sound:'oy, as in toy',rule:'When o and y are together, they say oy! Like in toy and joy.',words:['toy','joy','boy','enjoy'],check:[['toy','tie','tea'],['joy','jay','jaw'],['boy','bay','bee']]},
 countTip:'The gods have 100 gold coins! Count them down from 100.',countWin:'You counted all the gold! Now let\'s do some olive sums.',addN:3,addMin:12,addMax:20,addTip:'Count the olives, then tap the answer.',addWin:'Wise sums! Tap Next to join the feast.',
 spell:['toy','joy','boy'],starTip:'Joy: j... oy.',starDone:'You spelled joy! What a happy word!',spellNext:'You spelled all three words! Tap Next for your present.',
 end:'You visited Mount Olympus, Princess Livia!',endArt:'gk19',reward:'pegwings',rewardArt:()=>`<svg viewBox="0 100 240 160">${ART.pegwings()}</svg>`,rewardText:'You unlocked the<br>Pegasus Feather Wings!'};
const GLEVELS=[GLEVEL1,GLEVEL2,GLEVEL3,GLEVEL4];
const GLV=[{n:"Athena's Golden Olive",x:220,y:470},{n:'The Olympic Games',x:430,y:320},{n:'The Labyrinth',x:650,y:460},{n:'Mount Olympus',x:860,y:250}];
const GMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#cfe8fa" stroke="#3a78b8" stroke-width="10"/><path d="M8 400 Q300 360 520 420 Q760 480 992 420 V612 H8Z" fill="#3a8ad8"/><path d="M8 300 Q300 260 600 300 Q800 330 992 300 V420 Q760 470 520 410 Q300 350 8 390Z" fill="#e8dcc0"/><path d="M700 260 L840 60 L980 260Z" fill="#a8b8c8"/><path d="M800 120 L840 60 L880 120 Q860 110 840 124 Q820 110 800 120Z" fill="#fff"/><g transform="translate(120 160)"><path d="M0 0 L60 -30 L120 0Z" fill="#fffaf2"/>${[8,32,56,80,104].map(x=>`<rect x="${x}" y="2" width="10" height="56" fill="#fffaf2"/>`).join('')}</g>${[[360,200],[560,220]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="40" ry="22" fill="#8aa860"/>`).join('')}
<path d="M220 470 Q320 360 430 320 Q560 300 650 460 Q740 330 860 250" stroke="#e8b84a" stroke-width="16" fill="none" stroke-dasharray="4 24" stroke-linecap="round"/>`;

