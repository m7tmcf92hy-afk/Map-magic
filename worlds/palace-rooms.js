const PZR=n=>bgImg('palace_'+n);
const PZG=(id,x,w=180)=>{const h=w*470/300;return `<use href="#${id}" x="${x}" y="${(394-h).toFixed(0)}" width="${w}" height="${h.toFixed(0)}"/>`};
const PZL=(x,w=108)=>{const h=w*1.875;return `<use href="#livS2" x="${x}" y="${(396-h).toFixed(0)}" width="${w}" height="${h.toFixed(0)}"/>`};
const PZP=(n,x,w,b=398)=>{const I=PROPIMG[n];return I?`<image href="${I.u}" x="${x}" y="${(b-w*I.r).toFixed(1)}" width="${w}" height="${(w*I.r).toFixed(1)}"/>`:''};
const PZF=(n,x,w,b,fb)=>PROPIMG[n]?PZP(n,x,w,b):fb;
const PZPET=(id,x,w=80,b=396)=>`<use href="#${id}" x="${x}" y="${b-w}" width="${w}" height="${w}"/>`;
const PZTXT=(x,y,t,c='#b0306a',sz=34)=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="900" font-size="${sz}" fill="${c}" stroke="#fff" stroke-width="5" paint-order="stroke">${t}</text>`;
const PZSPK=(pts,c='#fff6b0')=>pts.map(([x,y,r=8])=>`<path d="M${x} ${y-r*2} Q${x+r*.35} ${y-r*.35} ${x+r*2} ${y} Q${x+r*.35} ${y+r*.35} ${x} ${y+r*2} Q${x-r*.35} ${y+r*.35} ${x-r*2} ${y} Q${x-r*.35} ${y-r*.35} ${x} ${y-r*2}Z" fill="${c}"/>`).join('');
const PZBATH=(x,b=398,s=1)=>`<g transform="translate(${x} ${b}) scale(${s})"><path d="M-10 -40 L-4 0 M150 -40 L144 0" stroke="#c9a46a" stroke-width="8" stroke-linecap="round"/><path d="M-20 -110 H160 Q160 -30 120 -30 H20 Q-20 -30 -20 -110Z" fill="#fff" stroke="#c9d6e6" stroke-width="4"/><rect x="-26" y="-118" width="192" height="14" rx="7" fill="#f4f8fc" stroke="#c9d6e6" stroke-width="3"/><path d="M146 -118 V-150 Q146 -160 132 -160 H120" stroke="#c9a46a" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
const PZBUB=(x,y,n=9,c='#ffd6ec')=>Array.from({length:n},(_,i)=>`<circle cx="${x+((i*37)%120)-20}" cy="${y-((i*53)%70)}" r="${8+(i*7)%14}" fill="${c}" stroke="#fff" stroke-width="2" opacity=".9"/>`).join('');
const PZBOOKS=(x,b=398,s=1)=>`<g transform="translate(${x} ${b}) scale(${s})">${[['#c0392b',0,0,90,18],['#2a6ab0',6,-18,80,16],['#3f8a46',-4,-34,92,18],['#8a4ab0',8,-52,74,16],['#e8a21c',2,-68,84,16]].map(([c,dx,dy,w,h])=>`<rect x="${dx}" y="${dy-h}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="#4a2a10" stroke-width="2"/><rect x="${dx+6}" y="${dy-h+5}" width="${w-12}" height="3" fill="#fff6d6" opacity=".7"/>`).join('')}</g>`;
const PZPOT=(x,b=398,grown=0,c='#e0405a')=>`<g transform="translate(${x} ${b})"><path d="M-22 -38 H22 L16 0 H-16Z" fill="#c8693a" stroke="#8a4020" stroke-width="2"/><rect x="-25" y="-44" width="50" height="9" rx="3" fill="#d8794a"/>${grown?`<path d="M0 -44 V-120" stroke="#3f8a46" stroke-width="6"/><path d="M0 -80 q-30 -6 -36 -30 q26 2 36 24 M0 -96 q28 -8 34 -32 q-26 4 -34 26" fill="#4fa257"/>${[[-12,-128],[12,-132],[0,-146],[0,-124]].map(([dx,dy])=>`<circle cx="${dx}" cy="${dy}" r="11" fill="${c}"/>`).join('')}<circle cx="0" cy="-132" r="7" fill="#ffe27a"/>`:`<path d="M0 -44 v-10" stroke="#3f8a46" stroke-width="4"/><path d="M0 -52 q-10 -2 -12 -10 q8 0 12 8 q4 -8 12 -8 q-2 8 -12 10" fill="#4fa257"/>`}</g>`;
const PZTREE=(x,b=398,s=1)=>`<g transform="translate(${x} ${b}) scale(${s})"><rect x="-10" y="-120" width="20" height="120" fill="#7a4f2a"/><circle cx="0" cy="-150" r="56" fill="#4fa257"/><circle cx="-34" cy="-124" r="36" fill="#3f8a46"/><circle cx="36" cy="-126" r="36" fill="#5ab862"/>${[[-30,-160],[20,-176],[34,-140],[-6,-128],[-44,-130]].map(([a,c],i)=>`<circle cx="${a}" cy="${c}" r="7" fill="${['#f48fb1','#ffcf4a','#fff','#e0405a','#b388eb'][i]}"/>`).join('')}</g>`;
const PZCAKE=(x,b=398,s=1)=>PROPIMG.fur_cake?PZP('fur_cake',x-60*s,120*s,b):`<g transform="translate(${x} ${b}) scale(${s})"><rect x="-70" y="-8" width="140" height="8" rx="4" fill="#d8c8a8"/><rect x="-60" y="-50" width="120" height="42" rx="8" fill="#f7b6c8"/><rect x="-46" y="-86" width="92" height="36" rx="8" fill="#fbd3df"/><rect x="-32" y="-116" width="64" height="30" rx="8" fill="#f7b6c8"/><path d="M-60 -44 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0" stroke="#fff" stroke-width="5" fill="none"/>${[-18,0,18].map(dx=>`<rect x="${dx-3}" y="-140" width="6" height="24" fill="#8ac8f0"/><path d="M${dx} -152 q6 6 0 12 q-6 -6 0 -12" fill="#ffb02e"/>`).join('')}</g>`;
const PZPILLOW=(x,b,c='#f7b6c8')=>`<g transform="translate(${x} ${b})"><path d="M-36 -30 Q0 -40 36 -30 Q42 -14 36 0 Q0 8 -36 0 Q-42 -14 -36 -30Z" fill="${c}" stroke="#fff" stroke-width="3"/></g>`;
const PZBED=(x,b=398)=>PROPIMG.fur_bed?PZP('fur_bed',x-20,260,b):`<g transform="translate(${x} ${b})"><rect x="0" y="-150" width="16" height="150" fill="#f2c84a"/><rect x="204" y="-110" width="12" height="110" fill="#f2c84a"/><rect x="8" y="-70" width="200" height="40" rx="10" fill="#fff"/><rect x="8" y="-60" width="200" height="34" rx="8" fill="#8ac8f0"/><path d="M8 -150 Q0 -172 8 -150" /><rect x="-4" y="-160" width="24" height="16" rx="6" fill="#f2c84a"/>${PZPILLOW(56,-64,'#fff')}${PZPILLOW(110,-62,'#fbd3df')}<rect x="8" y="-30" width="200" height="10" fill="#c9a46a"/></g>`;
const PZTABLE=(x,b=398)=>PROPIMG.fur_diningtable?PZP('fur_diningtable',x,300,b):PZP('prop_teatable',x,300,b);
const PZNOTES=(pts)=>pts.map(([x,y,c])=>`<g fill="${c}" transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="9" ry="7" transform="rotate(-20)"/><rect x="7" y="-34" width="3" height="34"/><path d="M10 -34 q14 6 12 20 q-4 -10 -12 -10Z"/></g>`).join('');
const PZLIGHTS=(n=14)=>Array.from({length:n},(_,i)=>{const x=40+(i*83)%540,y=40+(i*61)%220,c=['#ffb6e1','#9ad8ff','#fff3a6','#c9a8ff'][i%4];return `<circle cx="${x}" cy="${y}" r="${7+(i%3)*3}" fill="${c}" opacity=".85"/><circle cx="${x}" cy="${y}" r="${16+(i%3)*4}" fill="${c}" opacity=".25"/>`}).join('');
const PZSMOKE=()=>`<g fill="#b48ad8" opacity=".75">${[[300,190,70],[230,150,50],[370,140,56],[300,110,46],[180,210,40],[420,200,44]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
Object.assign(art,{
 pe1:()=>`${PZR('dining')}${PZL(250,120)}${PZP('prop_letter',380,90,330)}${PZSPK([[420,220,8],[480,250,6]])}${PZTXT(330,190,'A letter!','#a8782a')}`,
 pe2:()=>`${PZR('dining')}${PZL(250,116)}${PZTXT(200,200,'Oh no!')}`,
 pe3:()=>`${PZR('dining')}${PZTABLE(170,402)}${PZL(470,104)}<use href="#catS" x="90" y="300" width="80" height="93"/>${PZTXT(210,260,'Thump!','#8a4020')}`,
 pe4:()=>`${PZR('dining')}${PZTABLE(150,402)}${PZP('prop_goldvase',70,70)}${PZL(470,104)}${PZSPK([[200,80,10],[300,60,8],[400,84,10],[250,120,6],[360,120,6]],'#ffe27a')}`,
 pe5:()=>`${PZR('dining')}${PZTABLE(150,402)}${PZG('cleoS',20,170)}${PZL(470,104)}<use href="#catS" x="380" y="306" width="74" height="86"/>${PZSPK([[300,90,10],[240,60,6],[360,60,6]],'#ffe27a')}`,
 pm1:()=>`${PZR('bathroom')}${PZG('coralS',330,190)}${PZL(150,110)}${PZBUB(500,200,5,'#bfe8ff')}`,
 pm2:()=>`${PZR('bathroom')}${PZL(250,116)}${PZTXT(180,200,'No bath!','#1f5ab0')}`,
 pm3:()=>`${PZR('bathroom')}${PZF('fur_bath',150,250,404,PZBATH(180,404,1.25))}${PZBUB(250,260,12)}${PZL(450,108)}${PZTXT(60,130,'Splash!','#1f5ab0')}`,
 pm4:()=>`${PZR('bathroom')}${PZF('fur_bath',150,250,404,PZBATH(180,404,1.25))}<svg x="190" y="150" width="150" height="160" viewBox="0 0 300 300" style="overflow:hidden"><use href="#coralS" width="300" height="470"/></svg>${PZBUB(230,280,12)}${PZL(450,108)}${PZBUB(380,150,6,'#bfe8ff')}`,
 pm5:()=>`${PZR('bathroom')}${PZG('coralS',330,180)}${PZL(150,110)}${PZP('prop_clam',270,70,396)}${PZSPK([[305,330,6],[250,320,5]])}`,
 pv1:()=>`${PZR('garden')}${PZG('elowenS',330,180)}${PZL(150,110)}<g transform="translate(300 360)"><path d="M-20 -40 Q-24 -10 -16 0 H16 Q24 -10 20 -40 Q10 -50 0 -46 Q-10 -50 -20 -40Z" fill="#c8a06a" stroke="#7a5034" stroke-width="2"/><path d="M-20 -40 Q0 -30 20 -40" stroke="#7a5034" stroke-width="3" fill="none"/></g>${PZSPK([[300,300,6],[330,320,4]],'#c8ffb0')}`,
 pv2:()=>`${PZR('garden')}${PZG('elowenS',360,180)}${PZL(170,110)}${PZSPK([[100,90,10],[500,80,10],[300,60,8]],'#fff6b0')}`,
 pv3:()=>`${PZR('garden')}${PZPOT(150)}${PZPOT(230)}${PZPOT(310)}${PZG('elowenS',380,170)}${PZL(40,100)}${PZNOTES([[440,120,'#5ab862'],[480,90,'#3f8a46'],[520,130,'#5ab862']])}`,
 pv4:()=>`${PZR('garden')}${PZTREE(110,404,1.1)}${PZTREE(500,404,1)}${PZPOT(220,398,1)}${PZPOT(380,398,1,'#b388eb')}${PZL(250,108)}<g transform="translate(470 210)" fill="#4a7ad8"><ellipse cx="0" cy="0" rx="14" ry="10"/><circle cx="12" cy="-6" r="7"/><path d="M18 -6 l8 2 l-8 2z" fill="#ffb02e"/></g>${PZNOTES([[440,170,'#4a7ad8']])}`,
 pv5:()=>`${PZR('garden')}${PZTREE(80,404,.9)}${PZPOT(520,398,1,'#f48fb1')}${PZG('elowenS',300,176)}${PZL(170,108)}`,
 pc1:()=>`${PZR('ballroom')}${PZG('opalS',330,180)}${PZL(150,110)}${PZP('prop_diamond',290,60,300)}${PZSPK([[320,230,7],[280,250,5]],'#ffb6e1')}`,
 pc2:()=>`<g filter="url(#pzdim)">${PZR('ballroom')}</g><rect width="600" height="420" fill="#1a1440" opacity=".45"/>${PZG('opalS',330,180)}${PZL(150,110)}<defs><filter id="pzdim"><feColorMatrix type="saturate" values=".5"/></filter></defs>`,
 pc3:()=>`${PZR('ballroom')}<rect width="600" height="420" fill="#1a1440" opacity=".25"/>${PZLIGHTS(16)}${PZP('prop_diamond',265,70,380)}<circle cx="300" cy="340" r="60" fill="#ffb6e1" opacity=".35"/>${PZG('opalS',420,160)}${PZL(80,100)}`,
 pc4:()=>`${PZR('ballroom')}${PZLIGHTS(10)}<g transform="rotate(-6 300 300)">${PZG('opalS',300,170)}${PZL(200,108)}</g>${PZNOTES([[100,120,'#b0306a'],[150,90,'#7a3fa0'],[480,110,'#b0306a'],[520,80,'#7a3fa0']])}`,
 pc5:()=>`${PZR('ballroom')}${PZLIGHTS(8)}${PZP('prop_teatable',160,280,404)}${PZG('opalS',430,160)}${PZL(40,100)}`,
 pg1:()=>`${PZR('library')}${PZG('athenaS',330,180)}${PZL(150,110)}${PZBOOKS(250,398,.8)}`,
 pg2:()=>`${PZR('library')}${PZBOOKS(110,398,.9)}${PZBOOKS(220,398,.7)}${PZL(380,112)}${PZTXT(330,170,'So much room!','#4a2a10',30)}`,
 pg3:()=>`${PZR('library')}${PZG('athenaS',360,176)}${PZL(170,108)}${PZBOOKS(40,398,.7)}<g transform="translate(300 260) rotate(-10)"><rect x="-26" y="-18" width="52" height="36" rx="3" fill="#2a6ab0" stroke="#4a2a10" stroke-width="2"/></g>`,
 pg4:()=>`${PZR('library')}${PZP('prop_chair',120,110)}${PZG('athenaS',330,176)}${PZL(170,104)}<g transform="translate(240 300)"><path d="M-30 0 Q-15 -8 0 0 Q15 -8 30 0 V30 Q15 22 0 30 Q-15 22 -30 30Z" fill="#fffaf0" stroke="#8a5a34" stroke-width="2"/></g>`,
 pg5:()=>`${PZR('library')}${PZG('athenaS',350,180)}${PZL(170,110)}${PZBOOKS(40,398,.8)}${PZSPK([[300,120,8],[260,90,6]],'#ffe27a')}`,
 ph1:()=>`${PZR('kitchen')}${PZP('fur_stove',440,130,404)}${PZG('witchS',330,180)}${PZL(150,110)}${PZTXT(60,140,'A magic cake?','#7a3fa0',30)}`,
 ph2:()=>`${PZR('kitchen')}${PZP('fur_stove',-10,130,404)}${PZP('prop_cauldron',230,140,402)}${PZG('witchS',380,176)}${PZL(80,106)}`,
 ph3:()=>`${PZR('kitchen')}${PZP('fur_stove',-10,130,404)}${PZP('prop_cauldron',230,140,402)}${PZSMOKE()}${PZG('witchS',400,170)}${PZL(70,104)}${PZTXT(200,90,'Pop! Fizz! Bang!','#7a3fa0',32)}`,
 ph4:()=>`${PZR('kitchen')}${PZP('fur_stove',-10,130,404)}${PZCAKE(300,400,1.6)}${PZG('witchS',420,166)}${PZL(70,104)}${PZSPK([[300,120,8],[250,150,5],[350,150,5]],'#ffe27a')}`,
 ph5:()=>`${PZR('kitchen')}${PZP('fur_stove',-10,130,404)}${PZCAKE(300,400,1.3)}${PZG('witchS',420,166)}${PZL(70,104)}${PZTXT(170,90,'Happy birthday!','#b0306a',32)}`,
 ps1:()=>`${PZR('bedroom2')}${PZL(250,118)}${PZPET('dogS',380,84)}${PZTXT(170,190,'A sleepover!','#2a4a9a',32)}`,
 ps2:()=>`${PZR('bedroom2')}${PZL(250,116)}${PZSPK([[200,120,8],[400,110,8],[300,80,6]],'#ffe27a')}`,
 ps3:()=>`${PZR('bedroom2')}${PZBED(140)}${PZPET('dogS',230,80,338)}${PZL(420,104)}`,
 ps4:()=>`${PZR('bedroom2')}${PZBED(40)}${PZG('sissiS',300,170)}${PZL(450,100)}${PZCAKE(370,400,.6)}`,
 ps5:()=>`${PZR('bedroom2')}${PZBED(40)}${PZG('sissiS',300,176)}${PZL(440,106)}${PZPET('dogS',220,74)}`
});
const PZRW=n=>()=>`<svg viewBox="0 0 600 420"><rect width="600" height="420" rx="30" fill="#fffaf0"/>${bgImg('palace_'+n)}</svg>`;
const PZLV=(o)=>Object.assign({addN:3,addMin:12,addMax:20},o);
const PZ_EG=PZLV({title:"Cleopatra's Royal Feast",count:80,winText:'You counted<br>them all!',
 pages:[
  {game:'phon'},
  {t:'A letter comes for Livia. It has a gold seal with a little cat on it. It is from Cleopatra! "I am coming to visit your palace," it says. "Can we have a royal feast?"',a:'pe1'},
  {t:'Livia runs to the dining room. It has red walls and a sparkly light, but it is empty! There is no table, and there are no plates. "Oh no," says Livia. "Where will we eat?"',a:'pe2'},
  {game:'count'},{game:'add'},
  {t:'Max the cat has an idea. He runs out into the garden, and Livia follows him. Under a tree there is a long table! Livia pushes it inside, with Max helping. Thump, thump, thump!',a:'pe3'},
  {game:'spell'},
  {t:'Next, Livia puts out plates, cakes and three big jugs of juice. She puts a gold vase full of flowers by the window. Now the dining room looks wonderful!',a:'pe4'},
  {t:'Cleopatra sweeps in and claps her hands. "Thank you, Livia! This is the best feast in the world!" Max purrs. Now the dining room is ready for you to decorate.',a:'pe5'},
  {fact:true,t:'Did you know? The Ancient Egyptians loved feasts. They ate bread, figs, dates and honey cakes, and lots of people sat on cushions on the floor to eat!',a:'pe5'}],
 countTip:'Cleopatra is bringing 80 honey cakes! Count them down from 80.',countWin:'You counted all the cakes! Now let\'s do some fish sums for Max.',addTip:'Max found some fish! Count them, then tap the answer.',addWin:'Great sums! Tap Next. Can Max help?',
 phon:{pat:'th',skip:'thomas|thyme',sound:'th, as in three',rule:'When t and h are together, they make one sound: th! Put your tongue between your teeth and blow, like in three and thank.',words:['three','thank','with','moth'],check:[['three','tree','free'],['thank','tank','sank'],['with','wit','win']]},
 spell:['three','thank','with'],starTip:'Thank: th... a... n... k.',starDone:'You spelled thank! Thank you, Livia!',spellNext:'You spelled all three words! Tap Next to get the room ready.',
 end:'You made a royal feast for Cleopatra, Princess Livia!',endArt:'pe5',reward:'room-dining',rewardArt:PZRW('dining'),rewardText:'You unlocked the<br>Dining Room in<br>your palace! 👑'});
const PZ_MM=PZLV({title:"Coral's Bubble Bath",count:90,countStyle:'shell',winText:'You counted all<br>the shells!',item:ITEM_PEARL,
 pages:[
  {game:'phon'},
  {t:'One sunny day, Coral swims all the way up the river to Livia\'s palace. She wants to come inside and play! But Coral is a mermaid. "I need to stay in water," she says sadly.',a:'pm1'},
  {t:'Livia runs to the bathroom. It has blue tiles and a round window, but there is no bath! "We need a big bath for Coral," says Livia. "Then she can stay all day."',a:'pm2'},
  {game:'count'},{game:'add'},
  {t:'Livia\'s friends carry in a big white bath. Livia turns on the taps. Splash! She pours in lots of pink bubbles. The bubbles float up into the air and pop.',a:'pm3'},
  {game:'spell'},
  {t:'Coral slides into the bath. "Hooray!" she says. She flaps her tail and sprays water all over the room. Livia laughs and laughs. Now they can play all day!',a:'pm4'},
  {t:'When it is time to go home, Coral gives Livia a pretty shell. "For your bathroom," she says. Now the bathroom is ready for you to decorate.',a:'pm5'},
  {fact:true,t:'Did you know? Long ago, people in Ancient Rome went to giant baths. They had hot pools, warm pools and cold pools, and people went there to chat with their friends!',a:'pm3'}],
 countTip:'Coral brought 90 shells! Count them down from 90.',countWin:'You counted all the shells! Now let\'s do some pearl sums.',addTip:'Count the pearls, then tap the answer.',addWin:'Splashing sums! Tap Next to fill the bath.',
 phon:{pat:'ay',skip:'says|kayak',sound:'ay, as in play',rule:'When a and y are together at the end of a word, they make the a say its name: ay! Like in play and day.',words:['play','day','stay','spray'],check:[['play','plan','pal'],['day','dad','den'],['stay','star','stop']]},
 spell:['play','day','stay'],starTip:'Stay: s... t... ay.',starDone:'You spelled stay! Coral can stay and play!',spellNext:'You spelled all three words! Tap Next to see Coral splash.',
 end:'You made a bubble bath for Coral, Princess Livia!',endArt:'pm4',reward:'room-bathroom',rewardArt:PZRW('bathroom'),rewardText:'You unlocked the<br>Bathroom in<br>your palace! 👑'});
const PZ_EL=PZLV({title:"Elowen's Magic Seeds",count:90,countStyle:'coin',winText:'You counted all<br>the seeds!',item:ITEM_GLEAF,
 pages:[
  {game:'phon'},
  {t:'Princess Elowen comes to visit with a little brown bag. "These are magic elf seeds," she says. "They grow in just one night, but they need lots and lots of sun."',a:'pv1'},
  {t:'Livia takes her to the glass garden room. The sun shines in through all the big windows. "This is the perfect place for magic seeds," says Elowen with a smile.',a:'pv2'},
  {game:'count'},{game:'add'},
  {t:'They plant the seeds in pots. Livia gives them a drink of water, and Elowen sings a soft elf song. Then they tiptoe out and go to bed.',a:'pv3'},
  {game:'spell'},
  {t:'In the morning, Livia runs to the garden room. She cannot believe her eyes! There are tall trees and bright flowers everywhere. A little blue bird sings in the branches.',a:'pv4'},
  {t:'Elowen gives Livia a big hug. "Look after the garden," she says. "And come and visit the elves soon!" Now the garden room is ready for you to decorate.',a:'pv5'},
  {fact:true,t:'Did you know? Some plants grow very fast. Bamboo is the fastest! It can grow almost as long as a big step in just one day.',a:'pv4'}],
 countTip:'Elowen has 90 magic seeds! Count them down from 90.',countWin:'You counted all the seeds! Now let\'s count some leaves.',addTip:'Count the golden leaves, then tap the answer.',addWin:'Super sums! Tap Next to plant the seeds.',
 phon:{pat:'ie',skip:'field|piece|friend|shield|chief|believe|thief|niece|ancient|quiet|science|movie|cookie|fairies|ladies|babies|pennies|berries|puppies|bunnies',sound:'ie, as in pie',rule:'When i and e are together at the end of a little word, they make the i say its name: ie! Like in pie and tie.',words:['pie','tie','lie','cried'],check:[['pie','pig','pin'],['tie','tip','tin'],['lie','lid','lip']]},
 spell:['pie','tie','lie'],starTip:'Tie: t... ie.',starDone:'You spelled tie! Tie a bow!',spellNext:'You spelled all three words! Tap Next. What will grow?',
 end:'You grew a magic garden with Elowen, Princess Livia!',endArt:'pv4',reward:'room-garden',rewardArt:PZRW('garden'),rewardText:'You unlocked the<br>Garden Room in<br>your palace! 👑'});
const PZ_CR=PZLV({title:"Opal's Dancing Party",count:100,countStyle:'gem',winText:'You counted all<br>the gems!',item:ITEM_GEM,
 pages:[
  {game:'phon'},
  {t:'Opal knocks on the palace door. She holds a big pink crystal that glows like a little star. "Let\'s have a dancing party!" she says. "But where can we dance?"',a:'pc1'},
  {t:'Livia opens the doors to the ballroom. It has gold columns and a shiny floor. But it is very quiet, and it is far too dark to dance.',a:'pc2'},
  {game:'count'},{game:'add'},
  {t:'Opal puts her pink crystal in the middle of the floor. It starts to glow brighter and brighter. Little lights float up and dance on the walls like pink and blue stars.',a:'pc3'},
  {game:'spell'},
  {t:'Then soft music starts to play. Livia and Opal hold hands and spin around and around. The crystal twinkles, as if it is giving them a wink!',a:'pc4'},
  {t:'They dance until their feet are tired. Then they drink pink lemonade and eat little cakes. "What a party!" says Opal. Now the ballroom is ready for you to decorate.',a:'pc5'},
  {fact:true,t:'Did you know? Tiny crystals called quartz are inside lots of clocks and watches. They help the clock keep the right time!',a:'pc3'}],
 countTip:'The ballroom floor has 100 gems! Count them down from 100.',countWin:'You counted all the gems! Now let\'s do some gem sums.',addTip:'Count the gems, then tap the answer.',addWin:'Sparkly sums! Tap Next to light up the room.',
 phon:{pat:'nk',sound:'nk, as in pink',rule:'When n and k are together at the end of a word, they make a sound like a little bell: nk! Like in pink and wink.',words:['pink','wink','sink','drink'],check:[['pink','pig','pin'],['wink','win','wig'],['drink','dream','drip']]},
 spell:['pink','wink','drink'],starTip:'Drink: d... r... i... nk.',starDone:'You spelled drink! Time for pink lemonade!',spellNext:'You spelled all three words! Tap Next to start dancing.',
 end:'You had a dancing party with Opal, Princess Livia!',endArt:'pc4',reward:'room-ballroom',rewardArt:PZRW('ballroom'),rewardText:'You unlocked the<br>Ballroom in<br>your palace! 👑'});
const PZ_GR=PZLV({title:"Athena's Wise Books",count:100,countStyle:'coin',winText:'You counted all<br>the coins!',item:ITEM_OLIVE,
 pages:[
  {game:'phon'},
  {t:'Athena comes to the palace with a big pile of books. “A wise princess needs a library,” she says. “These books are a present for you!”',a:'pg1'},
  {t:'Livia carries the books to the library. All the shelves are empty. “There is so much room!” she says. “Let\'s fill it up with books.”',a:'pg2'},
  {game:'count'},{game:'add'},
  {t:'They put the books on the shelves, one by one. There are books about horses, stars, queens and dragons. One book even has a picture of a quick little owl!',a:'pg3'},
  {game:'spell'},
  {t:'Then they sit by the big window and read. It is very quiet. Athena reads a story about a brave hero, and Livia reads one about a kind queen.',a:'pg4'},
  {t:'When it is time to go, Athena smiles. “Reading makes you wise,” she says. “Come back and read with me again!” Now the library is ready for you to decorate.',a:'pg5'},
  {fact:true,t:'Did you know? Long ago, there was a famous library in a city called Alexandria, in Egypt. It had thousands and thousands of scrolls!',a:'pg3'}],
 countTip:'Athena has 100 gold coins! Count them down from 100.',countWin:'You counted all the gold! Now let\'s do some olive sums.',addTip:'Count the olives, then tap the answer.',addWin:'Wise sums! Tap Next to fill the shelves.',
 phon:{pat:'qu',sound:'qu, as in queen',rule:'The letter q nearly always has a u after it. Together they say kw! Like in queen and quick.',words:['queen','quick','quiet','quilt'],check:[['queen','green','seen'],['quick','kick','sick'],['quilt','kilt','tilt']]},
 spell:['queen','quick','quiet'],starTip:'Quick: qu... i... ck.',starDone:'You spelled quick! You are so fast!',spellNext:'You spelled all three words! Tap Next to read together.',
 end:'You made a library with Athena, Princess Livia!',endArt:'pg5',reward:'room-library',rewardArt:PZRW('library'),rewardText:'You unlocked the<br>Library in<br>your palace! 👑'});
const PZ_HL=PZLV({title:"Willow's Magic Cake",count:100,countStyle:'potion',winText:'You counted all<br>the potions!',item:ITEM_MSTAR,
 pages:[
  {game:'phon'},
  {t:'Tomorrow is Livia\'s birthday, and Willow the witch has a plan. "I will bake you a magic cake!" she says. "Can I use your kitchen?"',a:'ph1'},
  {t:'They go to the kitchen. Willow puts her cauldron by the fire. She gets out flour, eggs and sugar. "Now for a pinch of magic," she says with a wink.',a:'ph2'},
  {game:'count'},{game:'add'},
  {t:'Willow stirs the cauldron and says a spell. Pop! Fizz! Bang! Purple smoke fills the kitchen. "Oh dear," coughs Willow. "I think I got the spell a bit wrong!"',a:'ph3'},
  {game:'spell'},
  {t:'When the smoke clears, there is a cake in the cauldron. It is huge! It has pink icing, lots of layers and sparkly candles that never go out.',a:'ph4'},
  {t:'Livia and Willow eat a big slice each. It is the best cake ever! "Happy birthday, Livia," says Willow. Now the kitchen is ready for you to decorate.',a:'ph5'},
  {fact:true,t:'Did you know? People have made birthday cakes for hundreds of years. Long ago in Germany, children had birthday cakes with candles on top, just like today!',a:'ph4'}],
 countTip:'Willow has 100 potions on her shelf! Count them down from 100.',countWin:'You counted all the potions! Now let\'s count some magic stars.',addTip:'Count the magic stars, then tap the answer.',addWin:'Magical sums! Tap Next. What will the spell do?',
 phon:{pat:'tch',sound:'tch, as in witch',rule:'After a short sound, t, c and h together say ch! The t is very quiet. Like in witch and catch.',words:['witch','catch','match','kitchen'],check:[['witch','wish','win'],['catch','cat','cap'],['match','mat','map']]},
 spell:['witch','catch','match'],starTip:'Witch: w... i... tch.',starDone:'You spelled witch! Willow is very proud!',spellNext:'You spelled all three words! Tap Next. Is the cake ready?',
 end:'You made a magic cake with Willow, Princess Livia!',endArt:'ph4',reward:'room-kitchen',rewardArt:PZRW('kitchen'),rewardText:'You unlocked the<br>Kitchen in<br>your palace! 👑'});
const PZ_SI=PZLV({title:"Sissi's Sleepover",count:60,countStyle:'star',winText:'You found all<br>the stars!',item:ITEM_STAR,addMin:8,
 pages:[
  {game:'phon'},
  {t:'Empress Sissi is coming to stay for a sleepover! Livia is so happy that she jumps up and down. Then she stops. "Oh no! Where will Sissi sleep?"',a:'ps1'},
  {t:'Livia finds a spare bedroom with blue walls and little gold stars. "Sissi loves stars," she says. "This room is perfect for her!"',a:'ps2'},
  {game:'count'},{game:'add'},
  {t:'Fluff helps Livia get the room ready. They bring a soft bed, fluffy pillows and a warm blanket. Fluff tries out every pillow, just to check they are soft!',a:'ps3'},
  {game:'spell'},
  {t:'When Sissi arrives, she gasps. "Stars, just like the ones in my hair!" They share a midnight feast of cakes and tell stories until they yawn.',a:'ps4'},
  {t:'In the morning, Sissi gives Livia a big hug. "Thank you for taking such good care of me," she says. Now the star bedroom is ready for you to decorate.',a:'ps5'},
  {fact:true,t:'Did you know? Sissi lived in a palace in Vienna called Schönbrunn. It has more than one thousand rooms, and you can still visit it today!',a:'ps4'}],
 countTip:'Count the gold stars on the walls, all the way down from 60!',countWin:'You found all the stars! Now let\'s do some star sums.',addTip:'Count the stars, then tap the answer.',addWin:'Super sums! Tap Next to get the room ready.',
 phon:{pat:'are',skip:'are|area|parent|arena',sound:'are, as in share',rule:'When a, r and e are together, they make the sound air! Like in share and care.',words:['share','care','stare','spare'],check:[['share','shark','shop'],['care','car','cat'],['stare','star','stay']]},
 spell:['share','care','spare'],starTip:'Share: sh... are.',starDone:'You spelled share! Sharing is kind!',spellNext:'You spelled all three words! Tap Next. Sissi is here!',
 end:'You had a sleepover with Empress Sissi, Princess Livia!',endArt:'ps4',reward:'room-bedroom2',rewardArt:PZRW('bedroom2'),rewardText:'You unlocked the<br>Star Bedroom in<br>your palace! 👑'});

LEVELS.push(PZ_EG);LV.push({n:PZ_EG.title,x:880,y:500});
MMLEVELS.push(PZ_MM);MMLV.push({n:PZ_MM.title,x:880,y:470});
ELEVELS.push(PZ_EL);ELV.push({n:PZ_EL.title,x:880,y:470});
CLEVELS.push(PZ_CR);CLV.push({n:PZ_CR.title,x:880,y:470});
GLEVELS.push(PZ_GR);GLV.push({n:PZ_GR.title,x:880,y:470});
HLEVELS.push(PZ_HL);HLV.push({n:PZ_HL.title,x:880,y:470});
SLEVELS.push(PZ_SI);SLV.push({n:PZ_SI.title,x:640,y:150});
