// ---------- Livia: The Rose Castle (Princess Rosalind) ----------
// Kat's world and pictures (Jan 2027). A story about kindness: the Beast is gentle and silly-grumpy, never frightening.
// All names are Kat's own (Rosalind, the Beast, Prince Leo, the Rose Fairy, Papa). The Beast's picture is 'rosebeast',
// because the game already uses 'beast' for something else.
const RSB=n=>bgImg('rose_'+n);
const RSI=(n,x,w,b=398,flip=false)=>{const I=PROPIMG[n];if(!I)return '';const h=w*I.r;return flip?`<g transform="translate(${x+w} 0) scale(-1 1)"><image href="${I.u}" x="0" y="${(b-h).toFixed(1)}" width="${w}" height="${h.toFixed(1)}"/></g>`:`<image href="${I.u}" x="${x}" y="${(b-h).toFixed(1)}" width="${w}" height="${h.toFixed(1)}"/>`};
const RSF=(x,w=64,b=200,flip=false)=>`<g data-fly="1">${RSI('firefly',x,w,b,flip)}</g>`;
const RSL=(x,w=104,b=398,gown=false)=>{const h=w*1.875;return `<use href="#${gown?'livP_rose':'livS2'}" x="${x}" y="${(b-h).toFixed(0)}" width="${w}" height="${h.toFixed(0)}"/>`};
const RSG=pts=>pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r*2.2}" fill="#fff6a0" opacity=".28"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff8c8" opacity=".9"/>`).join('');
const RSP=pts=>pts.map(([x,y,a])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#f7a8c0" stroke="#e0789a" stroke-width="1" transform="rotate(${a} ${x} ${y})" opacity=".92"/>`).join('');
Object.assign(art,{
 rsa1:()=>`${RSB('forest')}${RSL(120)}${RSF(330,70,210)}${RSG([[300,150,4],[470,120,3],[90,130,3],[520,200,4]])}`,
 rsa2:()=>`${RSB('forest')}${RSF(240,80,170)}${RSL(40)}${RSG([[200,120,4],[380,90,3],[460,160,4],[140,200,3],[540,110,3]])}`,
 rsa3:()=>`${RSB('forest')}${RSI('rosalind',330,116)}${RSL(110)}${RSF(230,54,170)}`,
 rsa4:()=>`${RSB('forest')}${RSL(70)}${RSI('rosalind',200,120)}${RSF(400,80,150)}${RSG([[460,90,4],[360,120,3],[520,170,3]])}`,
 rsa5:()=>`${RSB('forest')}${RSI('rosalind',40,112)}${RSL(150,96)}${RSF(300,50,160)}`,
 rsb1:()=>`${RSB('library')}${RSI('papa',340,142)}${RSI('rosalind',200,118)}${RSL(40,96)}`,
 rsb2:()=>`${RSB('library')}${RSI('papa',230,150)}${RSI('rosalind',420,110)}${RSL(60,96)}`,
 rsb3:()=>`${RSB('hall')}${RSI('rosebeast',200,200)}<text x="470" y="110" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="36" fill="#a0306a" stroke="#fff" stroke-width="6" paint-order="stroke">Whoops!</text>`,
 rsb4:()=>`${RSB('hall')}${RSI('rosebeast',340,190)}${RSI('rosalind',190,116)}${RSL(50,96)}`,
 rsb5:()=>`${RSB('library')}${RSI('rosebeast',60,190)}${RSI('papa',270,138)}${RSI('rosalind',420,112)}`,
 rsc1:()=>`${RSB('garden')}${RSI('prop_rosetree',250,150,300)}${RSI('rosebeast',410,170)}${RSL(60,96)}`,
 rsc2:()=>`${RSB('garden')}${RSI('rosebeast',60,180)}${RSI('rosalind',290,112)}${RSL(430,96)}`,
 rsc3:()=>`${RSB('garden')}${RSL(40,96)}${RSI('prop_watercan',130,80,396)}${RSI('rosalind',230,108)}${RSI('rosebeast',370,160)}${RSI('prop_birdfeeder',500,86,398)}`,
 rsc4:()=>`${RSB('garden')}${RSI('rose_fairy',220,160,380)}${RSI('rosalind',60,108)}${RSL(430,96)}${RSP([[150,80,20],[420,60,-30],[500,140,40],[90,170,-10]])}`,
 rsc5:()=>`${RSB('garden')}${RSI('prop_rosetree_glow',220,170,320)}${RSI('rosebeast',400,170)}${RSI('rose_fairy',40,130,360)}${RSG([[300,90,4],[250,150,3],[350,140,3]])}`,
 rsbf:()=>`${RSB('library')}${RSI('prop_rosebook',170,260,380)}`,
 rsdf:()=>`${RSB('mirror_room')}${RSI('prop_magicmirror',235,130,390)}${RSG([[250,170,4],[360,120,3]])}`,
 rsd1:()=>`${RSB('mirror_room')}${RSI('rosebeast',350,190)}${RSL(120,100)}`,
 rsd2:()=>`${RSB('mirror_room')}<g data-flat="1" opacity=".85"><clipPath id="rsMirC"><ellipse cx="299" cy="151" rx="54" ry="75"/></clipPath><image href="${(PROPIMG.prince_leo||{}).u}" x="244" y="86" width="110" height="187" clip-path="url(#rsMirC)"/></g>${RSI('rosebeast',360,180)}${RSI('rosalind',110,112)}`,
 rsd3:()=>`${RSB('library')}${RSI('rosebeast',330,190)}${RSI('prop_rosebook',150,130,396)}`,
 rsd4:()=>`${RSB('library')}${RSL(60,100)}${RSI('prop_rosebook',190,110,396)}${RSI('rosebeast',360,180)}`,
 rsd5:()=>`${RSB('mirror_room')}${RSI('rosalind',40,108)}${RSL(160,94)}${RSI('rosebeast',270,180)}${RSI('papa',450,128)}`,
 rse1:()=>`${RSB('ballroom')}${RSI('papa',30,124)}${RSI('rosalind',200,112)}${RSI('rosebeast',330,180)}`,
 rse2:()=>`${RSB('ballroom')}${RSI('rosalind',200,112)}${RSI('rosebeast',300,180)}${RSL(40,94)}${RSP([[120,90,30],[480,70,-20],[540,170,10]])}`,
 rse3:()=>`${RSB('ballroom')}${RSI('rosebeast',330,180)}${RSI('rosalind',180,112)}${RSG([[314,262,7]])}${RSI('prop_rosering',286,56,292)}`,
 rse4:()=>`${RSB('ballroom')}${RSI('prince_leo',300,142)}${RSI('rosalind',160,112)}${RSP([[100,80,20],[230,60,-40],[420,50,30],[520,120,-10],[80,200,50],[500,230,15],[300,110,-25]])}`,
 rse5:()=>`${RSB('ballroom')}${RSI('rose_fairy',10,120,360)}${RSL(140,104,398,true)}${RSI('prince_leo',270,128)}${RSI('rosalind',380,102)}${RSI('papa',470,112)}`
});
const RSRW=k=>()=>`<svg viewBox="0 0 200 140"><image href="${(DRESSIMG[k]||PROPIMG[k]||{}).u}" x="20" y="10" width="160" height="120" preserveAspectRatio="xMidYMid meet"/></svg>`;
const ITEM_RWROSE=Object.assign({},ITEM_ROSE,{pet:'The Beast',subTip:'The Beast put some roses in a vase. Count the ones that are left!'});
const RSL5=o=>Object.assign({addN:3,addMin:10,addMax:20,countStyle:'flower',item:ITEM_RWROSE},o);
const RSLEVELS=[
 RSL5({title:'The Rose Forest',count:60,countStyle:'glow',winText:'You counted all<br>the fireflies!',
  pages:[{game:'phon'},
   {t:'One evening, Livia follows a path of pink petals into a forest full of roses. The sky turns gold. Then a tiny light bobs in front of her nose. Blink, blink! It is a little firefly!',a:'rsa1'},
   {t:'The firefly shines bright and zips between the trees. "I think it wants me to follow," says Livia. The firefly lights the way, like a tiny lantern in the night.',a:'rsa2'},
   {game:'count'},{game:'add'},
   {t:'Under a rose arch stands a girl in a purple dress, holding a book tight. "Hello, I am Princess Rosalind," she says with a sigh. "My papa went into the forest to find a rose for me, and he did not come home last night."',a:'rsa3'},
   {game:'spell'},
   {t:'"We will help you find him," says Livia. The firefly flies up high and glows extra bright. "It knows the way!" says Rosalind. They hold hands and follow the little light.',a:'rsa4'},
   {t:'At the end of the path is a tall gate covered in roses. Behind it is a castle with pink towers. The gate creaks open, all by itself. "Papa must be in there," says Rosalind.',a:'rsa5'},
   {fact:true,t:'Fireflies make their own light to talk to each other!',a:'rsa2'}],
  countTip:'60 fireflies are glowing in the forest! Count them down from 60.',countWin:'You counted all the fireflies! Now let\'s do some rose sums.',addTip:'Count the roses, then tap the answer.',addWin:'Rosy sums! Tap Next. Who is under the rose arch?',
  phon:{pat:'igh',sound:'igh, as in light',rule:'When i, g and h are together, the g and h are quiet. They make the i say its name: igh! Like in light and night.',words:['light','night','bright','high'],check:[['light','lit','lift'],['night','nit','net'],['high','hay','hug']]},
  spell:['night','light','bright'],starTip:'Bright: b... r... igh... t. The igh says eye!',starDone:'You spelled bright! The firefly glows extra bright!',spellNext:'You spelled all three words! Tap Next to help Rosalind.',
  end:'You found the Rose Castle with Princess Rosalind, Princess Livia!',endArt:'rsa5',reward:'acc_rosetiara',rewardArt:RSRW('acc_rosetiara'),rewardText:'You unlocked the<br>Rose Tiara!'}),
 RSL5({title:'The Castle Hall',count:70,countStyle:'candle',winText:'You counted all<br>the candles!',
  pages:[{game:'phon'},
   {t:'Inside the castle, a fire crackles in a cosy library. And there, with a cup of tea, is Rosalind\'s papa! "Papa!" cries Rosalind, and she gives him a big hug. Papa is so pleased to see her.',a:'rsb1'},
   {t:'"I got lost in the forest," says Papa. "I found this castle and picked one rose from the garden for you. Then I sat down to rest, and I heard a big, grumbly voice..."',a:'rsb2'},
   {game:'count'},{game:'add'},
   {t:'STOMP, STOMP! Down the stairs comes a big, furry Beast in a green coat. "Harrumph! Who is eating all my biscuits?" he grumbles. Then he treads on his own coat and wobbles. Whoops!',a:'rsb3'},
   {game:'spell'},
   {t:'Livia and Rosalind try not to giggle. "Please don\'t be cross," says Rosalind kindly. "Papa only wanted a rose for me. Would you like to have tea with us?" The Beast blinks. Nobody has asked him to tea for years and years.',a:'rsb4'},
   {t:'The Beast sits down. He holds the tiny teacup in his big, furry paws. "I am not really cross," he says softly. "I am just a bit lonely. Nobody ever comes to visit." "Well, we are here now," says Livia.',a:'rsb5'},
   {fact:true,t:'"Beauty and the Beast" is a very old French fairy tale, first written down nearly 300 years ago!',a:'rsbf'}],
  countTip:'70 candles are glowing in the castle hall! Count them down from 70.',countWin:'You counted all the candles! Now some rose sums.',addTip:'Count the roses, then tap the answer.',addWin:'Super sums! Tap Next. Who is stomping down the stairs?',
  phon:{pat:'ea',skip:'bread|head|dead|ready|heavy|tread|breakfast|break|great|learn|heard|early|bear|wear|pear|year|tear|dear|near|hear',sound:'ea, as in tea',rule:'When e and a are together, they often say ee! Like in tea and Beast.',words:['tea','beast','read','dream'],check:[['tea','toe','tie'],['read','red','rod'],['dream','drum','dram']]},
  spell:['tea','read','beast'],starTip:'Beast: b... ea... s... t. The ea says ee!',starDone:'You spelled beast! The Beast does a happy wobble!',spellNext:'You spelled all three words! Tap Next. Will the Beast be cross?',
  end:'You made friends with the Beast, Princess Livia!',endArt:'rsb5',reward:'acc_roseslippers',rewardArt:RSRW('acc_roseslippers'),rewardText:'You unlocked the<br>Rose Slippers!'}),
 RSL5({title:'The Rose Garden',count:80,winText:'You counted all<br>the roses!',
  pages:[{game:'phon'},
   {t:'In the morning, the Beast takes them to his garden. It has paths, arches and a fountain. In the middle is his magic rose tree. "It used to sparkle like the stars," says the Beast sadly. "But the sparkle has gone."',a:'rsc1'},
   {t:'"I don\'t know how to look after it," says the Beast, scratching his head. "I always forget to water it." "We can help," says Rosalind. "A garden needs a little bit of love every day. Let\'s start now!"',a:'rsc2'},
   {game:'count'},{game:'add'},
   {t:'Livia fills the watering can at the fountain. Splish, splash! Rosalind waters the roots. The Beast is very gentle. He fills the bird feeder, and a little robin hops down to say thank you.',a:'rsc3'},
   {game:'spell'},
   {t:'Then something magic happens. A fairy with pink petal wings floats down from the rose arch. "I am the Rose Fairy," she says. "I saw how kind you were. Kindness makes my roses grow."',a:'rsc4'},
   {t:'The Rose Fairy waves her wand. All at once, the rose tree sparkles like the stars again! The Beast claps his big paws. "It is the most beautiful tree in the garden!" he cheers.',a:'rsc5'},
   {fact:true,t:'Roses have been grown in gardens for thousands of years, and rose hips are full of vitamin C!',a:'rsc5'}],
  countTip:'80 roses are blooming in the garden! Count them down from 80.',countWin:'You counted all the roses! Now some rose sums.',addTip:'Count the roses, then tap the answer.',addWin:'Blooming lovely sums! Tap Next. Can you help the rose tree?',
  phon:{pat:'ar',skip:'are|care|share|heart|heard|warm|war|early|learn|year|wear|pear|bear',sound:'ar, as in garden',rule:'When a and r are together, they make a new sound: ar! It sounds like a pirate saying arrr. Like in garden and star.',words:['garden','star','arch','sparkle'],check:[['star','stir','stay'],['arch','itch','ash'],['garden','golden','gadget']]},
  spell:['star','card','garden'],starTip:'Garden: g... ar... d... e... n. The ar says arrr!',starDone:'You spelled garden! The roses are waking up!',spellNext:'You spelled all three words! Tap Next. Something magic is coming!',
  end:'You helped the rose tree bloom, Princess Livia!',endArt:'rsc5',reward:'acc_rosenecklace',rewardArt:RSRW('acc_rosenecklace'),rewardText:'You unlocked the<br>Rose Necklace!'}),
 RSL5({title:'The Mirror Tower',count:90,countStyle:'star',winText:'You counted all<br>the stars!',
  pages:[{game:'phon'},
   {t:'At the top of the tallest tower is a round room with a big magic mirror. "If you look in this mirror, you see who you really are inside," says the Beast. "I never look. I am much too furry and frowny."',a:'rsd1'},
   {t:'Rosalind sits down next to him. "You are not frowny," she says. "You are funny and kind. Look!" The Beast peeks in the mirror. Inside, there is a smiling young man with a golden crown.',a:'rsd2'},
   {game:'count'},{game:'add'},
   {t:'"That is Prince Leo," says the Beast. "That is me! Long ago, I found a magic book in my library. I tried a spell to make my flowers bloom, but it went wrong and made me big and furry!"',a:'rsd3'},
   {game:'spell'},
   {t:'Livia opens the magic book. On the last page it says: "Only a true friend can undo this spell." "How can I find a true friend?" asks the Beast. He looks down at his big paws.',a:'rsd4'},
   {t:'Rosalind smiles. "You have three true friends already," she says. "Livia, Papa and me!" The Beast is so happy that he takes a bow. "Then I will have a Rose Ball," he says. "Everyone is invited, right now!"',a:'rsd5'},
   {fact:true,t:'Long ago, mirrors were made of polished metal, not glass!',a:'rsdf'}],
  countTip:'90 stars are twinkling outside the tower! Count them down from 90.',countWin:'You counted all the stars! Now some rose sums.',addTip:'Count the roses, then tap the answer.',addWin:'Wonderful sums! Tap Next. What does the mirror show?',
  phon:{pat:'ow',skip:'^\\W*(know|grow|glow|show|slow|snow|below|yellow|window|follow|own|bowl|blow|low|row|throw|shadow|pillow|arrow|elbow|tomorrow|willow)(s|n|ed|ing)?\\W*$',sound:'ow, as in tower',rule:'When o and w are together, they can say ow! Like when you bump your knee. Ow! Like in tower and crown.',words:['tower','crown','down','flower'],check:[['down','den','dune'],['crown','corn','crane'],['tower','tier','tar']]},
  spell:['down','crown','tower'],starTip:'Tower: t... ow... er. The ow says ow!',starDone:'You spelled tower! Up, up to the magic mirror!',spellNext:'You spelled all three words! Tap Next. Can the Beast find a true friend?',
  end:'You found out the Beast\'s secret, Princess Livia!',endArt:'rsd5',reward:'acc_rosewings',rewardArt:RSRW('acc_rosewings'),rewardText:'You unlocked the<br>Rose Petal Wings!'}),
 RSL5({title:'The Rose Ball',count:100,winText:'You counted all<br>the way from 100!',
  pages:[{game:'phon'},
   {t:'The ballroom glitters with candles and roses. Papa wears his best coat, and the Beast has brushed his fur until it is nice and fluffy. "Will you dance with me, Princess Rosalind?" he asks.',a:'rse1'},
   {t:'They spin round and round in a waltz, once, twice, three times. The Beast only treads on Rosalind\'s toes once! Everybody laughs, and the Beast laughs most of all.',a:'rse2'},
   {game:'count'},{game:'add'},
   {t:'Then the Beast takes out a little gold ring with a pink rose on it. "Thank you for being my friend," he says. "I would like you to have this." "You are my friend too," says Rosalind, with a big smile on her face.',a:'rse3'},
   {game:'spell'},
   {t:'The rose on the ring begins to shine. Pink petals swirl all around, and there stands Prince Leo, in the very same green coat! "I liked you as a Beast too," says Rosalind. Leo grins. "I might still be grumpy before breakfast!"',a:'rse4'},
   {t:'The Rose Fairy twirls her wand, and Livia\'s dress turns into a rose gown that sparkles pink and gold. "Kindness is the best magic of all," says the fairy. And everyone dances at the Rose Ball until the stars come out.',a:'rse5'},
   {fact:true,t:'The waltz is a spinning dance that was popular at royal balls in Vienna, just like Sissi\'s!',a:'rse2'}],
  countTip:'Count down from 100 to start the Rose Ball!',countWin:'You counted all the way from 100! Now the last rose sums.',addTip:'Count the roses, then tap the answer.',addWin:'Magical sums! Tap Next. What is the Beast holding?',
  phon:{pat:'ce',skip:'ceiling',sound:'ce, as in dance',rule:'When c comes before e, it makes a soft sss sound! Like in dance and prince.',words:['dance','prince','face','twice'],check:[['face','fake','fame'],['prince','print','prank'],['dance','dark','duck']]},
  spell:['face','dance','prince'],starTip:'Prince: p... r... i... n... ce. The ce says sss!',starDone:'You spelled prince! Hello, Prince Leo!',spellNext:'You spelled all three words! Tap Next. What is happening to the ring?',
  end:'Kindness broke the spell, Princess Livia!',endArt:'rse5',reward:'rose',rewardArt:()=>`<svg viewBox="0 0 160 300"><use href="#livP_rose" width="160" height="300"/></svg>`,rewardText:'You unlocked the<br>Rose Gown!'})
];
const RSLV=[{n:'The Rose Forest',x:164,y:280},{n:'The Castle Hall',x:428,y:140},{n:'The Rose Garden',x:660,y:250},{n:'The Mirror Tower',x:880,y:135},{n:'The Rose Ball',x:830,y:440}];
const RSMAP=`<rect x="8" y="8" width="984" height="604" rx="34" fill="#fff0f4" stroke="#e8a0b8" stroke-width="10"/><image href="${PROPIMG.rose_mapimg?PROPIMG.rose_mapimg.u:''}" x="20" y="20" width="960" height="580" preserveAspectRatio="xMidYMid slice"/><path d="M164 280 Q260 200 428 140 Q520 240 660 250 Q800 230 880 135 Q980 300 830 440" stroke="#fff" stroke-width="12" fill="none" stroke-dasharray="4 22" stroke-linecap="round" opacity=".9"/>`;
// Spelling pictures for this world's words: Kat's paintings where one fits, otherwise an emoji. Words that already have a picture keep it.
(function(){const card=b=>`<rect width="200" height="150" fill="#fff0f6"/>${b}`;
 const P={read:'prop_rosebook',beast:'rosebeast',prince:'prince_leo'};
 for(const w in P){if(pics[w])continue;const I=PROPIMG[P[w]];if(!I)continue;let h=130,wd=h/I.r;if(wd>180){wd=180;h=wd*I.r}pics[w]=card(`<image href="${I.u}" x="${(100-wd/2).toFixed(1)}" y="${(75-h/2).toFixed(1)}" width="${wd.toFixed(1)}" height="${h.toFixed(1)}"/>`)}
 if(!pics.garden&&BGIMG.rose_garden)pics.garden=`<image href="${BGIMG.rose_garden}" width="200" height="150" preserveAspectRatio="xMidYMid slice"/>`;
 const EMO={light:'💡',bright:'🌟',tea:'🍵',star:'⭐',card:'💌',down:'⬇️',crown:'👑',tower:'🏰',face:'🙂',dance:'💃'};
 for(const w in EMO)if(!pics[w])pics[w]=card(`<text x="100" y="80" font-size="92" text-anchor="middle" dominant-baseline="central">${EMO[w]}</text>`);
})();
