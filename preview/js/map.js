const WORLDS={
 egypt:{levels:LEVELS,nodes:LV,mapArt:EGMAP,mapTitle:'Egypt Adventure Map',guide:'cleoS',hello:'',
  done:'You finished all of Egypt! Play any level again to earn more coins.',doneFresh:'You finished ALL of Ancient Egypt! Your golden wings are in the dress-up room, and Empress Sissi\'s world is now open!'},
 mermaid:{levels:MMLEVELS,nodes:MMLV,mapArt:MMMAP,mapTitle:'Mermaid Lagoon',guide:'coralS',hello:'Welcome to Mermaid Lagoon, Princess Livia! I am Coral. Tap the glowing level to dive in!',done:'You finished all of Mermaid Lagoon! Play again to earn more coins.',doneFresh:'You helped the whales! You finished Mermaid Lagoon!'},
 elven:{levels:ELEVELS,nodes:ELV,mapArt:EMAP,mapTitle:'Elven Kingdom',guide:'elowenS',hello:'Welcome to the Elven Kingdom, Princess Livia! I am Princess Elowen. Tap the glowing level to begin.',done:'You finished all of the Elven Kingdom! Play again to earn more coins.',doneFresh:'You made friends with Ember! You finished the Elven Kingdom!'},
 shadow:{levels:MLEVELS,nodes:MLV,mapArt:MMAP,mapTitle:'Shadow Mountains',guide:'bramS',gvb:'54 -3 92 92',hello:'Hi Ronan! I am Bram the dwarf. Tap the glowing level to start our quest!',done:'You finished all of the Shadow Mountains! Play again to earn more coins.',doneFresh:'You found Skulk\'s shiny stickers! You finished the Shadow Mountains!'},
 crystal:{levels:CLEVELS,nodes:CLV,mapArt:CMAP,mapTitle:'Crystal Caves',guide:'opalS',hello:'Welcome to the Crystal Caves, Princess Livia! I am Opal. Tap the glowing level to begin.',done:'You finished all of the Crystal Caves! Play again to earn more coins.',doneFresh:'You danced at the Crystal Ball! You finished the Crystal Caves!'},
 robo:{levels:BLEVELS,nodes:BLV,mapArt:BMAP,mapTitle:'Robo Sky Map',guide:'boltS',gvb:'56 -7 88 88',hello:'Beep boop! Hi Ronan! I am Bolt. Tap the glowing level to start!',done:'You finished all of Robo Sky! Play again to earn more coins.',doneFresh:'You went to space! You finished Robo Sky!'},
 greece:{levels:GLEVELS,nodes:GLV,mapArt:GMAP,mapTitle:'Ancient Greece',guide:'athenaS',hello:'Welcome to Ancient Greece, Princess Livia! I am Athena. Tap the glowing level to begin.',done:'You finished all of Ancient Greece! Play again to earn more coins.',doneFresh:'You visited Mount Olympus! You finished Ancient Greece!'},
 bobbin:{levels:BBLEVELS,nodes:BBLV,mapArt:BBMAP,mapTitle:"Bobbin's Sewing Box",guide:'bobbinS',hello:'Hee hee! Hello, Princess Livia! I am Bobbin. Tap the glowing level. I promise there are no tricks... probably!',done:'You finished all of my sewing box! Play again to earn more coins.',doneFresh:'You were the star of the show! You finished Bobbin\'s Sewing Box!'},
 goldsilver:{levels:GSLEVELS,nodes:GSLV,mapArt:GSMAP,mapTitle:'The Gold and Silver Kingdoms',get guide(){return GSARG()?'argentaS':'aureliaS'},hello:'Welcome to the Gold Kingdom, Princess Livia! I am Princess Aurelia. Tap the glowing level to begin.',done:'You finished the Gold and Silver Kingdoms! Play again to earn more coins.',doneFresh:'What a ball! You finished the Gold and Silver Kingdoms!'},
 starsky:{levels:SSLEVELS,nodes:SSLV,mapArt:BMAP,mapTitle:'Starlight Sky',guide:'boltS',gvb:'56 -7 88 88',hello:'Beep, boop! Welcome to Starlight Sky, Princess Livia! I am Bolt. Tap the glowing level to begin.',done:'You finished Starlight Sky! Play again to earn more coins.',doneFresh:'Stella is shining again! You finished Starlight Sky!'},
 snow:{levels:SQLEVELS,nodes:SQLV,mapArt:SQMAP,mapTitle:'Winterhold',guide:'claraS',hello:'Welcome to Winterhold, Princess Livia! I am Princess Clara. Tap the glowing level to begin.',done:'You finished the Snow Queen\'s Ice Palace! Play again to earn more coins.',doneFresh:'The Winter Star shines again! You finished the Snow Queen\'s Ice Palace!'},
 spooky:{levels:HLEVELS,nodes:HLV,mapArt:HMAP,mapTitle:'Spooky Wood',guide:'witchS',hello:'Welcome to Spooky Wood, Princess Livia! I am Willow the witch. Tap the glowing level, if you dare!',done:'You finished all of Spooky Wood! Play again to earn more coins.',doneFresh:'You lit the midnight cauldron! You finished Spooky Wood!'},
 league:{levels:LGLEVELS,nodes:LGLV,mapArt:LGMAP,mapTitle:'Dino League',guide:'refS',gvb:'96 0 92 92',hello:'Hi Ronan! Welcome to the Dino League! Pick a team and win every match!',done:'You won the Dino League! Play again to earn more coins.',doneFresh:'Champions! You won the Dino League cup!'},
 battle:{levels:XLEVELS,nodes:XLV,mapArt:XMAP,mapTitle:'Battle Championship',guide:'refS',gvb:'96 0 92 92',hello:'Hi Ronan! I am Ref Rex. Get the answers right to win the battles! Tap the glowing level.',done:'You are the champion! Play again to earn more coins.',doneFresh:'You won the Grand Final! You are the CHAMPION!'},
 lava:{levels:LVLEVELS,nodes:LVNODES,mapArt:LVMAP,mapTitle:'Lava Land Map',guide:'ashS',gvb:'95 22 110 110',hello:'Hi Ronan! I am Captain Ash. The volcano is rumbling! Let\'s climb to the top. Tap the glowing level to start.',done:'You finished Lava Land! Play again to earn more flame coins.',doneFresh:'You beat the Magma Dragon and saved Fire Island!'},
 bugs:{levels:BGLEVELS,nodes:BGNODES,mapArt:BGMAP,mapTitle:'Bug Hollow Map',guide:'pippaS',gvb:'95 22 110 110',hello:'Hi Ronan! I am Professor Pippa. Let\'s shrink down and explore the giant bug garden! Tap the glowing level to start.',done:'You finished Bug Hollow! Play again to earn more ladybird coins.',doneFresh:'You beat the Bug Queen and grew big again!'},
 ghost:{levels:GHLEVELS,nodes:GHNODES,mapArt:GHMAP,mapTitle:'Ghost Dino Museum Map',guide:'lunaS',gvb:'92 12 110 110',hello:'Hi Ronan! I am Luna, and this is Boo. The dino bones are glowing! Tap the glowing level to start.',done:'You finished the Ghost Dino Museum! Play again to earn more ghost coins.',doneFresh:'You beat the Bone King and won the Golden Footprint!'},
 junk:{levels:JKLEVELS,nodes:JKNODES,mapArt:JKMAP,mapTitle:'Junkyard Island Map',guide:'cogS',gvb:'50 20 205 205',hello:'Hi Ronan! I am Captain Cog, and this is Tinny. Let\'s sort out the junk! Tap the glowing level to start.',done:'You finished Junkyard Island! Play again to earn more junk coins.',doneFresh:'You beat the Junk Golem and won the Golden Recycling Trophy!'},
 deepsea:{levels:DSLEVELS,nodes:DSNODES,mapArt:DSMAP,mapTitle:'Deep Sea Dive Map',guide:'marinaS',gvb:'50 20 205 205',hello:'Hi Ronan! I am Captain Marina, and this is Glim. Hop in the yellow sub! Tap the glowing level to dive.',done:'You finished Deep Sea Dive! Play again to earn more deep sea coins.',doneFresh:'You beat the Trench Beast and won the Golden Submarine!'},
 fungus:{levels:FGLEVELS,nodes:FGNODES,mapArt:FGMAP,mapTitle:'Fungus Forest Map',guide:'fernS',gvb:'95 22 110 110',hello:'Hi Ronan! I am Ranger Fern, and this is Pip. Let\'s explore the magic mushroom forest! Tap the glowing level to start.',done:'You finished Fungus Forest! Play again to earn more mushroom coins.',doneFresh:'You beat the Toadstool Giant and won the Golden Mushroom!'},
 hyena:{levels:HYLEVELS,nodes:HYNODES,mapArt:HYMAP,mapTitle:'Hyena Land Map',guide:'kofiS',gvb:'95 22 110 110',hello:'Hi Ronan! I am Ranger Kofi, and this is Dusty the meerkat. Let\'s go and find the hyenas! Tap the glowing level to start.',done:'You finished Hyena Land! Play again to earn more paw coins.',doneFresh:'You beat the Hyena Queen and won the Golden Hyena!'},
 sabretooth:{levels:SBLEVELS,nodes:SBNODES,mapArt:SBMAP,mapTitle:'Sabre-Tooth Land Map',guide:'talaS',gvb:'95 22 110 110',hello:'Hi Ronan! I am Tala the Tracker, and this is Pebble the baby glyptodont. Let\'s go and find the sabre-tooth cats! Tap the glowing level to start.',done:'You finished Sabre-Tooth Land! Play again to earn more fang coins.',doneFresh:'You beat the Sabre King and won the Golden Fang!'},
 orangutan:{levels:OGLEVELS,nodes:OGNODES,mapArt:OGMAP,mapTitle:'Orangutan Jungle Map',guide:'sariS',gvb:'95 22 110 110',hello:'Hi Ronan! I am Dr Sari, and this is Peep the tarsier. Let\'s help baby Jambu get ready for the wild forest! Tap the glowing level to start.',done:'You finished Orangutan Jungle! Play again to earn more rainforest coins.',doneFresh:'You won the long-call contest and the Golden Tree!'},
 stinky:{levels:STLEVELS,nodes:STNODES,mapArt:STMAP,mapTitle:'Stinky Swamp Map',guide:'wallyS',gvb:'95 22 110 110',hello:'G\'day Ronan! I am Wally the Wombat Ranger. Something stinks in the bush! Tap the glowing level to start.',done:'You finished the Stinky Swamp! Play again to earn more poo coins.',doneFresh:'You beat King Stinkbottom! The bush smells nice again!'},
 slime:{levels:SLLEVELS,nodes:SLNODES,mapArt:SLMAP,mapTitle:'Slime City Map',guide:'moS',gvb:'95 22 110 110',hello:'Hi Ronan! I am Mo the Slime Ranger. Slime is bubbling up from the drains! Tap the glowing level to start.',done:'You finished Slime City! Play again to earn more slime blobs.',doneFresh:'You saved Slime City! You beat the Slime King!'},
 mutant:{levels:MZLEVELS,nodes:MZNODES,mapArt:MZMAP,mapTitle:'Mutant Dino Lab Map',guide:'novaS',gvb:'95 22 110 110',hello:'Hi Ronan! I am Dr Nova. Four mutant rexes escaped from my lab! Tap the glowing level to start.',done:'You finished the Mutant Dino Lab! Play again to earn more crystals.',doneFresh:'You caught all the mutants! You finished the Mutant Dino Lab!'},
 myth:{levels:MYLEVELS,nodes:MYLV,mapArt:MYMAP,mapTitle:'Myth Island Map',guide:'theoS',gvb:'95 22 110 110',hello:'Hi Ronan! I am Theo the hero. Welcome to Myth Island! Tap the glowing level to start.',done:'You finished Myth Island! Play again to earn more coins.',doneFresh:'You won the Myth Island cup! You finished Myth Island!'},
 monster:{levels:KLEVELS,nodes:KLV,mapArt:KMAP,mapTitle:'Monster Island Map',guide:'kaiS',gvb:'95 22 110 110',hello:'Hi Ronan! I am Captain Kai, the monster ranger. Tap the glowing level to start!',done:'You finished Monster Island! Play again to earn more coins.',doneFresh:'You saved the city! You finished Monster Island!'},
 ice:{levels:ILEVELS,nodes:ILV,mapArt:IMAP,mapTitle:'Ice Age Giants Map',guide:'mamS',gvb:'80 34 86 86',hello:'Hi Ronan! I am Woolly the mammoth. Tap the glowing level to start!',done:'You finished all of Ice Age Giants! Play again to earn more coins.',doneFresh:'You met all the Ice Age giants! You finished Ice Age Giants!'},
 animal:{levels:ALEVELS,nodes:ALV,mapArt:AMAP,mapTitle:'Animal World Map',guide:'gorS',gvb:'54 -6 92 92',hello:'Hi Ronan! I am Bongo the gorilla. Tap the glowing level to start!',done:'You finished all of Animal World! Play again to earn more coins.',doneFresh:'You made a monkey friend! You finished Animal World!'},
 reptile:{levels:RLEVELS,nodes:RLV,mapArt:RMAP,mapTitle:'Reptile World Map',guide:'chamS',gvb:'114 17 90 90',hello:'Hi Ronan! I am Ziggy the chameleon. Tap the glowing level to start!',done:'You finished all of Reptile World! Play again to earn more coins.',doneFresh:'You rode the giant tortoise! You finished Reptile World!'},
 ocean:{levels:OLEVELS,nodes:OLV,mapArt:OMAP,mapTitle:'Ocean World Map',guide:'turtS',gvb:'147 72 54 54',hello:'Hi Ronan! I am Shelly the sea turtle. Tap the glowing level to dive in!',done:'You finished all of Ocean World! Play again to earn more coins.',doneFresh:'You reached the bottom of the sea! You finished Ocean World!'},
 dino:{levels:DLEVELS,nodes:DLV,mapArt:DIMAP,mapTitle:'Dino World Map',guide:'dinoS',gvb:'140 75 62 62',hello:'Roar! Hi Ronan! I am Rex. Tap the glowing level to start your dino adventure!',
  done:'You finished all of Dino World! Play again to earn more coins.',doneFresh:'You finished Dino World!'},
 sissi:{levels:SLEVELS,nodes:SLV,mapArt:SIMAP,mapTitle:"Sissi's Palace Gardens",guide:'sissiS',hello:'Welcome to Austria, Princess Livia! I am Empress Sissi. Tap the glowing level to begin.',
  done:'You finished all of my gardens! Play again to earn more coins.',doneFresh:'You finished all of Sissi\'s world! Your magic paints are in the dress-up room. Tap the paint palette to paint your princess!'}
};
function setGuide(){const W=WORLDS[world];document.querySelectorAll('.tip use').forEach(u=>{u.setAttribute('href','#'+W.guide);u.parentNode.setAttribute('viewBox',W.gvb||'80 30 140 140');if(W.gvb){u.setAttribute('width','200');u.setAttribute('height','170')}else{u.setAttribute('width','300');u.setAttribute('height','470')}})}
const egDone=()=>(save.lv||0)>=4||save.unlockSissi||DEV();
let unlockAsk=false;
// Jan 2027: every world thumbnail is the same round size. Wide creature pictures get a square frame with a little space round them.
function squareFaces(){document.querySelectorAll('#wcards svg.face').forEach(s=>{if(s.dataset.sq)return;const v=(s.getAttribute('viewBox')||'').trim().split(/[ ,]+/).map(Number);if(v.length!==4||v.some(isNaN))return;const [x,y,w,h]=v;if(w===h){s.dataset.sq=1;return}const S=Math.max(w,h)*1.06;s.setAttribute('viewBox',`${(x-(S-w)/2).toFixed(1)} ${(y-(S-h)/2).toFixed(1)} ${S.toFixed(1)} ${S.toFixed(1)}`);s.dataset.sq=1})}
function openWorlds(){PID++;
 try{speechSynthesis.cancel()}catch(e){}
 ['welcome','map','story','room','studio','corner'].forEach(i=>$(i).hidden=true);$('worlds').hidden=false;$('coins').hidden=false;
 const face=(id)=>`<svg class="face" viewBox="70 20 160 160" aria-hidden="true"><use href="#${id}" width="300" height="470"/></svg>`;
 $('worlds').classList.toggle('rw',who==='ronan');$('worlds').classList.toggle('cw',CUSTOM());$('toAvatar').hidden=who!=='ronan';$('toAvatar').onclick=openAvatars;
 if(who==='ronan'||CUSTOM()){
  const dface=`<svg class="face" viewBox="140 75 62 62" aria-hidden="true"><use href="#dinoS" width="200" height="170"/></svg>`,oface=`<svg class="face" viewBox="147 72 54 54" aria-hidden="true"><use href="#turtS" width="200" height="170"/></svg>`;
  const RC=`<div><button class="wc dn" type="button" data-w="dino">${dface}<b>Dino World</b><span>with Rex · ${Math.min(save.dl||0,DLEVELS.length)} of ${DLEVELS.length} levels</span></button></div>
   <div><button class="wc oc" type="button" data-w="ocean">${oface}<b>Ocean World</b><span>with Shelly · ${Math.min(save.ol||0,OLEVELS.length)} of ${OLEVELS.length} ${OLEVELS.length===1?'level':'levels'}</span></button></div>
   <div><button class="wc rp2" type="button" data-w="reptile"><svg class="face" viewBox="114 17 90 90" aria-hidden="true"><use href="#chamS" width="200" height="170"/></svg><b>Reptile World</b><span>with Ziggy · ${Math.min(save.rl||0,RLEVELS.length)} of ${RLEVELS.length} ${RLEVELS.length===1?'level':'levels'}</span></button></div>
   <div><button class="wc an" type="button" data-w="animal"><svg class="face" viewBox="54 -6 92 92" aria-hidden="true"><use href="#gorS" width="200" height="170"/></svg><b>Animal World</b><span>with Bongo · ${Math.min(save.al||0,ALEVELS.length)} of ${ALEVELS.length} ${ALEVELS.length===1?'level':'levels'}</span></button></div>
   <div><button class="wc rb" type="button" data-w="robo"><svg class="face" viewBox="56 -7 88 88" aria-hidden="true"><use href="#boltS" width="200" height="170"/></svg><b>Robo Sky</b><span>with Bolt · ${Math.min(save.bl||0,BLEVELS.length)} of ${BLEVELS.length} ${BLEVELS.length===1?'level':'levels'}</span></button></div>
   <div><button class="wc sh" type="button" data-w="shadow"><svg class="face" viewBox="54 -3 92 92" aria-hidden="true"><use href="#bramS" width="200" height="170"/></svg><b>Shadow Mountains</b><span>with Bram · ${Math.min(save.ml||0,MLEVELS.length)} of ${MLEVELS.length} ${MLEVELS.length===1?'level':'levels'}</span></button></div>
   <div><button class="wc ic" type="button" data-w="ice"><svg class="face" viewBox="80 34 86 86" aria-hidden="true"><use href="#mamS" width="200" height="170"/></svg><b>Ice Age Giants</b><span>with Woolly · ${Math.min(save.il||0,ILEVELS.length)} of ${ILEVELS.length} ${ILEVELS.length===1?'level':'levels'}</span></button></div>
   <div><button class="wc bx" type="button" data-w="battle"><svg class="face" viewBox="96 0 92 92" aria-hidden="true"><use href="#refS" width="200" height="170"/></svg><b>Battle Championship</b><span>with Ref Rex · ${Math.min(save.xl||0,XLEVELS.length)} of ${XLEVELS.length} ${XLEVELS.length===1?'level':'levels'}</span></button></div>
   <div><button class="wc lvd" type="button" data-w="lava"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('salamander3',{})}</svg><b>Lava Land</b><span>with Captain Ash · ${Math.min(save.lvk||0,LVLEVELS.length)} of ${LVLEVELS.length} levels</span></button></div>
   <div><button class="wc bgh" type="button" data-w="bugs"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('spider3',{})}</svg><b>Bug Hollow</b><span>with Pippa · ${Math.min(save.bgk||0,BGLEVELS.length)} of ${BGLEVELS.length} levels</span></button></div>
   <div><button class="wc ghd" type="button" data-w="ghost"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('bonetrike3',{})}</svg><b>Ghost Dino Museum</b><span>with Luna · ${Math.min(save.ghk||0,GHLEVELS.length)} of ${GHLEVELS.length} levels</span></button></div>
   <div><button class="wc jkw" type="button" data-w="junk"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('scraprobot1',{})}</svg><b>Junkyard Island</b><span>with Captain Cog · ${Math.min(save.jnk||0,JKLEVELS.length)} of ${JKLEVELS.length} levels</span></button></div>
   <div><button class="wc dsw" type="button" data-w="deepsea"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('colossalsquid1',{})}</svg><b>Deep Sea Dive</b><span>with Captain Marina · ${Math.min(save.dsk||0,DSLEVELS.length)} of ${DSLEVELS.length} levels</span></button></div>
   <div><button class="wc fgw" type="button" data-w="fungus"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('glowcap3',{})}</svg><b>Fungus Forest</b><span>with Ranger Fern · ${Math.min(save.fgk||0,FGLEVELS.length)} of ${FGLEVELS.length} levels</span></button></div>
   <div><button class="wc hyw" type="button" data-w="hyena"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('spottedhyena3',{})}</svg><b>Hyena Land</b><span>with Ranger Kofi · ${Math.min(save.hyk||0,HYLEVELS.length)} of ${HYLEVELS.length} levels</span></button></div>
   <div><button class="wc sbw" type="button" data-w="sabretooth"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('scimitarcat3',{})}</svg><b>Sabre-Tooth Land</b><span>with Tala the Tracker · ${Math.min(save.sbk||0,SBLEVELS.length)} of ${SBLEVELS.length} levels</span></button></div>
   <div><button class="wc ogw" type="button" data-w="orangutan"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('orangutan3',{})}</svg><b>Orangutan Jungle</b><span>with Dr Sari · ${Math.min(save.ogk||0,OGLEVELS.length)} of ${OGLEVELS.length} levels</span></button></div>
    <div><button class="wc swp" type="button" data-w="stinky"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('dungbeetle3',{})}</svg><b>The Stinky Swamp</b><span>with Wally · ${Math.min(save.swk||0,STLEVELS.length)} of ${STLEVELS.length} levels</span></button></div>
    <div><button class="wc slc" type="button" data-w="slime"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('blobbo3',{})}</svg><b>Slime City</b><span>with Mo · ${Math.min(save.slm||0,SLLEVELS.length)} of ${SLLEVELS.length} levels</span></button></div>
    <div><button class="wc mz" type="button" data-w="mutant"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('glitchrex3',{})}</svg><b>Mutant Dino Lab</b><span>with Dr Nova · ${Math.min(save.mzl||0,MZLEVELS.length)} of ${MZLEVELS.length} levels</span></button></div>
    <div><button class="wc my" type="button" data-w="myth"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('minotaur3',{})}</svg><b>Myth Island</b><span>with Theo · ${Math.min(save.myl||0,MYLEVELS.length)} of ${MYLEVELS.length} levels</span></button></div>
    <div><button class="wc ks" type="button" data-w="monster"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('rumble3',{})}</svg><b>Monster Island</b><span>with Captain Kai · ${Math.min(save.msl||0,KLEVELS.length)} of ${KLEVELS.length} ${KLEVELS.length===1?'level':'levels'}</span></button></div>
    <div><button class="wc lg" type="button" data-w="league"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino((LGME()||LGT[0]).m[2],{})}</svg><b>Dino League</b><span>${LGME()?'Team '+LGME().n:'Pick a team'} · ${Math.min(save.lgl||0,LGLEVELS.length)} of ${LGLEVELS.length} matches</span></button></div>
   <div><button class="wc ks" type="button" data-w="clash"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('kongo3',{})}</svg><b>Monster Clash</b><span>with Captain Kai · ${Math.min(save.mcl||0,WORLDS.clash.levels.length)} of ${WORLDS.clash.levels.length} matches</span></button></div>`;
  if(who!=='ronan'){window.__RC=RC}else{$('wcards').innerHTML=RC;
  $('wcards').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const w=b.dataset.w;if(w==='soon'){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');chime([330,262],.1);return}world=w;chime([784,988,1175,1568]);openMap()});
  squareFaces();if(typeof likesSort==='function')likesSort();return;}
 }
 const open=true;
 $('wcards').innerHTML=(CUSTOM()?'<h2 class="wsec">Princess worlds</h2>':'')+`<div><button class="wc eg" type="button" data-w="egypt">${face('cleoS')}<b>Ancient Egypt</b><span>with Cleopatra · ${save.lv||0} of 4 levels</span></button></div>
  <div><button class="wc si${open?'':' lock'}" type="button" data-w="sissi">${face('sissiS')}<b>Empress Sissi's Austria</b><span id="siMsg">${open?`with Empress Sissi · ${save.sl||0} of 4 levels`:'Finish all 4 Egypt levels to open'}</span></button>${open?'':`<button class="unl" type="button" id="unl">${unlockAsk?'Tap again to unlock':'Grown-ups: unlock'}</button>`}</div>
  <div><button class="wc sqk" type="button" data-w="snow">${face('claraS')}<b>The Snow Queen's Ice Palace</b><span>with Princess Clara · ${Math.min(save.sqw||0,SQLEVELS.length)} of ${SQLEVELS.length} levels</span></button></div>
   <div><button class="wc ssk" type="button" data-w="starsky"><svg class="face" viewBox="0 30 300 190" aria-hidden="true">${drawDino('lv_stella',{})}</svg><b>Starlight Sky</b><span>with Bolt and Stella · ${Math.min(save.ssw||0,SSLEVELS.length)} of ${SSLEVELS.length} levels</span></button></div>
   <div><button class="wc gsv" type="button" data-w="goldsilver">${face('aureliaS')}<b>Gold and Silver Kingdoms</b><span>with the twin princesses · ${Math.min(save.gsw||0,GSLEVELS.length)} of ${GSLEVELS.length} ${GSLEVELS.length===1?'level':'levels'}</span></button></div>
   <div><button class="wc bb" type="button" data-w="bobbin">${face('bobbinS')}<b>Bobbin's Sewing Box</b><span>with cheeky Bobbin · ${Math.min(save.bbw||0,BBLEVELS.length)} of ${BBLEVELS.length} ${BBLEVELS.length===1?'level':'levels'}</span></button></div>
   <div><button class="wc hw" type="button" data-w="spooky">${face('witchS')}<b>Spooky Halloween</b><span>with Willow the witch · ${Math.min(save.hl||0,HLEVELS.length)} of ${HLEVELS.length} ${HLEVELS.length===1?'level':'levels'}</span></button></div>
  <div><button class="wc gr" type="button" data-w="greece">${face('athenaS')}<b>Ancient Greece</b><span>with Athena · ${Math.min(save.gl||0,GLEVELS.length)} of ${GLEVELS.length} ${GLEVELS.length===1?'level':'levels'}</span></button></div>
  <div><button class="wc cr" type="button" data-w="crystal">${face('opalS')}<b>Crystal Caves</b><span>with Opal · ${Math.min(save.cl||0,CLEVELS.length)} of ${CLEVELS.length} ${CLEVELS.length===1?'level':'levels'}</span></button></div><div><button class="wc el" type="button" data-w="elven">${face('elowenS')}<b>Elven Kingdom</b><span>with Princess Elowen · ${Math.min(save.el||0,ELEVELS.length)} of ${ELEVELS.length} ${ELEVELS.length===1?'level':'levels'}</span></button></div><div><button class="wc mm" type="button" data-w="mermaid">${face('coralS')}<b>Mermaid Lagoon</b><span>with Coral · ${Math.min(save.mm||0,MMLEVELS.length)} of ${MMLEVELS.length} ${MMLEVELS.length===1?'level':'levels'}</span></button></div>`+(CUSTOM()?'<h2 class="wsec">Dino and monster worlds</h2>'+window.__RC:'');
 $('wcards').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{
  const w=b.dataset.w;
  if(RON_W.includes(w)){if(w==='soon')return;world=w;chime([784,988,1175,1568]);openMap();return}
  if(w==='egypt')enterEgypt();
  else if(w==='sissi'&&egDone()){world='sissi';chime([784,988,1175,1568]);openMap()}
  else if(w==='mermaid'){world='mermaid';chime([659,880,1047,1319]);openMap()}
  else if(w==='elven'){world='elven';chime([784,988,1175,1568]);openMap()}
  else if(w==='crystal'){world='crystal';chime([1047,1319,1568,2093]);openMap()}
  else if(w==='greece'){world='greece';chime([784,988,1175,1568]);openMap()}
  else if(w==='snow'){world='snow';chime([1175,1568,1976,2349]);openMap()}
  else if(w==='starsky'){world='starsky';chime([784,988,1175,1568,1976]);openMap()}
  else if(w==='goldsilver'){world='goldsilver';chime([784,988,1175,1568,1976]);openMap()}
  else if(w==='bobbin'){world='bobbin';chime([784,1047,1319,1568]);openMap()}
  else if(w==='spooky'){world='spooky';chime([523,622,784,1047]);openMap()}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');chime([330,262],.1);if(w==='sissi')$('siMsg').textContent='Finish all 4 Egypt levels first!'}
 });
 squareFaces();if(typeof likesSort==='function')likesSort();
 const u=$('unl');if(u)u.onclick=()=>{if(!unlockAsk){unlockAsk=true;openWorlds()}else{save.unlockSissi=true;keep();unlockAsk=false;chime([784,988,1175]);openWorlds()}};
}
function openGrown(){
 const a=6+Math.floor(Math.random()*4),b=6+Math.floor(Math.random()*4),ans=a*b,opts=[ans,ans+a,ans-b].sort(()=>Math.random()-.5);
 $('gcard').innerHTML=`<h3>Grown-ups only</h3><p>What is ${a} × ${b}?</p><div class="seg">${opts.map(o=>`<button type="button" data-g="${o}">${o}</button>`).join('')}</div><div class="gfoot"><button class="swap" style="color:#3a1a10;border-color:#d39a3a;background:#fff" type="button" id="gclose">Cancel</button></div>`;
 $('grown').hidden=false;$('gclose').onclick=()=>$('grown').hidden=true;
 $('gcard').querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>{if(+x.dataset.g===ans)grownPanel();else $('grown').hidden=true});
}
function grownPanel(){
 const st=SET(),seg=(k,opts)=>`<div class="seg">${opts.map(([v,n])=>`<button type="button" data-k="${k}" data-v="${v}" class="${String(st[k])===String(v)?'on':''}">${n}</button>`).join('')}</div>`;
 const lvl=['at the normal level','a bit easier','much easier'];
 const nm=who==='livia'?'Livia':who==='ronan'?'Ronan':((PME()||{}).name||'this player');
 const vs=voices();let cur=null;try{cur=localStorage.getItem('lw.voice')}catch(e){}
 $('gcard').innerHTML=`<h3>Settings for ${who==='livia'?'Livia':who==='ronan'?'Ronan':esc((PME()||{}).name||'this player')}</h3><button class="big" type="button" id="gProg" style="width:100%;margin:0 0 12px">📊 See progress</button><button class="big" type="button" id="gSafe" style="width:100%;margin:0 0 12px">💾 Keep saves safe (backup)</button><button class="big" type="button" id="gLikes" style="width:100%;margin:0 0 12px">⭐ What ${who==='livia'?'Livia':who==='ronan'?'Ronan':esc((PME()||{}).name||'this player')} loves</button>
  <div class="grow"><b>Maths</b>${seg('math',[['auto','Auto'],['gentle','Easier'],['std','Standard'],['hard','Harder']])}
   <p class="gnote">Auto makes the sums and counting easier after a game with three or more mistakes (or two games in a row with two), and steps them up (bigger numbers) after two games with no mistakes. One slip never changes it. ${st.math==='auto'?`Right now it is at ${EASEW(save.ease.math)}.`:''} Easier, Standard and Harder stay put until you change them.</p></div>
  <div class="grow"><b>Spelling</b>${seg('spell',[['auto','Auto'],['help','Extra help'],['std','Standard']])}
   <p class="gnote">Auto gives fewer letter tiles and more hints after a game with three or more mistakes (or two games in a row with two), and adds extra tricky tiles after two games with no mistakes. In the princess worlds the extra tiles are easy-to-mix-up letters, and each game adds two longer challenge words, one with their next new sound (not on Extra help or when it has stepped down to easier). Extra help gives fewer tiles and puts the first letter in. ${st.spell==='auto'?`Right now it is at ${EASEW(save.ease.spell)}.`:''}</p></div>
  <div class="grow"><b>Reading</b>${seg('tapAll',[['false','Only longer words can be tapped'],['true','Any word can be tapped']])}
   <p class="gnote">Turn on "any word" on days they need more help reading the story. Any word also becomes tappable by itself when the reading games step down to easier.</p></div>
  <div class="grow"><b>Sounds</b><select id="gsnd">${SNDLV.map(([v,n])=>`<option value="${v}"${(st.sndLv||'auto')===v?' selected':''}>${esc(n)}</option>`).join('')}</select>
   <p class="gnote">Where ${esc(nm)} is with phonics. Auto leaves everything as it is. Picking a level moves ${esc(nm)} to that point in the creature worlds' sound lessons (now: ${esc(RPH[rphStep()].pat)}), and in the princess worlds a lesson on a sound ${esc(nm)} already knows is swapped for the next sound still to learn. The games still step up or down on their own after that.</p></div>
  <div class="grow"><b>Brave mode</b><label style="display:flex;align-items:center;gap:10px;font-weight:700;cursor:pointer"><input type="checkbox" id="gbrave" style="width:26px;height:26px;margin:0"${String(st.brave)==='true'?' checked':''}> Keep everything gentle for ${esc(nm)}</label>
   <p class="gnote">For a child who scares easily. When ticked, fierce creatures (the giant, grown-up and ultra forms) become cute golden ones, the big end-of-world bosses become golden babies too, battles become friendly calling contests with no hitting, and the five spookiest worlds (Spooky Halloween, Ghost Dino Museum, Shadow Mountains, Deep Sea Dive and Mutant Dino Lab) are hidden. Progress is kept, so unticking brings everything back.</p></div>
  <div class="grow"><b>Read instructions aloud</b>${seg('readAloud',[['true','On'],['false','Off']])}
   <p class="gnote">When on, the guide reads every instruction and maths question out loud.</p></div>
  <div class="grow"><b>Testing mode</b>${`<div class="seg"><button type="button" id="devOn" class="${DEV()?'on':''}">On</button><button type="button" id="devOff" class="${DEV()?'':'on'}">Off</button></div>`}
   <p class="gnote">For building the app. Opens every world and level, unlocks every Den creature, form and dress, and shows a Next button in every game so you can skip ahead. Finishing a level in testing mode does not count towards ${esc(nm)}'s progress. Turn it off before ${esc(nm)} plays.</p></div>
  <div class="grow"><b>Voice</b><select id="gvoice"><option value="">Best available</option>${vs.map(v=>`<option value="${esc(v.name)}"${v.name===cur?' selected':''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select>
   <p class="gnote">If a voice sounds odd, try another. iPhones and iPads have nicer "Enhanced" voices you can download in Settings, Accessibility, Spoken Content, Voices.</p></div>
  <div class="gfoot"><button class="hear" type="button" id="gtest">Test sound</button><button class="big" type="button" id="gdone">Done</button></div>`;
 $('gcard').querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{const k=x.dataset.k,v=x.dataset.v;st[k]=k==='tapAll'||k==='readAloud'?v==='true':v;if(k!=='tapAll'&&k!=='readAloud'&&v==='auto')save.ease[k]=0;keep();grownPanel()});
 $('gbrave').onchange=e=>{st.brave=e.target.checked?'true':'false';keep();chime([784,988]);grownPanel()};
 $('gsnd').onchange=e=>{const v=e.target.value;st.sndLv=v;if(v!=='auto')sndPlace(v);keep();chime([784,988]);grownPanel()};
 $('gvoice').onchange=e=>{try{e.target.value?localStorage.setItem('lw.voice',e.target.value):localStorage.removeItem('lw.voice')}catch(er){}voice=null;pickVoice();say(`Hello ${nm}! Can you hear me?`)};
 $('gProg').onclick=()=>openProgress();$('gSafe').onclick=()=>openBackup();$('gLikes').onclick=()=>openLikes();$('gtest').onclick=()=>{chime([784,988,1175]);setTimeout(()=>say(`Hello ${nm}! Can you hear me?`),500)};
 $('devOn').onclick=()=>{try{localStorage.setItem('lw.dev','1')}catch(e){}document.body.classList.add('dev');grownPanel()};
 $('devOff').onclick=()=>{try{localStorage.removeItem('lw.dev')}catch(e){}document.body.classList.remove('dev');grownPanel()};
 $('gdone').onclick=()=>{$('grown').hidden=true;if(!$('worlds').hidden)openWorlds();if(!$('map').hidden)openMap()};
}
$('toGrown').onclick=openGrown;$('mGrown').onclick=openGrown;
if(DEV())document.body.classList.add('dev');
function enterEgypt(){
 world='egypt';document.body.dataset.world='egypt';setGuide();$('worlds').hidden=true;ready=false;
 $('say').textContent=save.gift?"Welcome back, Princess Livia, my darling! Shall we go on an adventure?":"Welcome, Princess Livia, my darling daughter! Egypt is full of secrets. Will you help me find them?";
 $('go').textContent="Let's explore!";$('welcome').hidden=false;chime([784,988,1175]);
}
document.querySelectorAll('[data-worlds]').forEach(b=>b.onclick=openWorlds);

// progress map
let fresh=false;
function openMap(){PID++;later(reviewBtn,50);
 try{speechSynthesis.cancel()}catch(e){}
 ['welcome','story','room','corner','worlds','den'].forEach(i=>$(i).hidden=true);$('map').hidden=false;$('toRoom').textContent=RON()?'🦖':'👗';$('toRoom').setAttribute('aria-label',RON()?'Dino Den':'Dress-up room');
 const W=WORLDS[world],LV=W.nodes,lv=wlv(),MAIN=W.main||W.levels.length,GPOK=!!W.main&&(lv>=MAIN||DEV()),GP=false,IDX=W.main?[...Array(MAIN).keys()]:LV.map((_,i)=>i);document.body.dataset.world=world==='clash'?'monster':world;setGuide();
 $('msvg').innerHTML=W.mapArt+(GP?'<rect x="0" y="0" width="1000" height="620" fill="#ffcf4a" opacity=".2"/>':'')+'<g id="nodes"></g>';document.querySelector('#map .bar h2').textContent=W.mapTitle;
 $('nodes').innerHTML=IDX.map(i=>{const L=LV[i];const st=!W.levels[i]?'locked':i<lv?'done':i===lv||DEV()?'open':'locked';
  return `<g class="node ${st}${i>=MAIN?' gold':''}" data-l="${i}" transform="translate(${L.x} ${L.y})"><g><circle class="ring" r="64"/><circle class="disc" r="54"/>
  <text class="num" y="17" text-anchor="middle">${i>=MAIN?i-MAIN+1:i+1}</text>
  ${st==='done'?'<path d="M38 -58 l7 14 15 2 -11 10 3 15 -14 -7 -14 7 3 -15 -11 -10 15 -2Z" fill="#fff3a0" stroke="#e89a1c" stroke-width="3"/>':''}
  ${st==='locked'?'<g transform="translate(32 26)"><rect x="-14" y="-6" width="28" height="22" rx="4" fill="#7a6a52"/><path d="M-8 -6 v-6 a8 8 0 0 1 16 0 v6" stroke="#7a6a52" stroke-width="5" fill="none"/></g>':''}
  <rect class="lab" x="-122" y="66" width="244" height="58" rx="18"/><text class="lt1" y="90" text-anchor="middle">${i>=MAIN?'Golden '+(i-MAIN+1):'Level '+(i+1)}</text><text class="lt2" y="113" text-anchor="middle">${W.levels[i]?esc(L.n):'Coming soon'}</text></g></g>`}).join('');
 const NLV=W.levels.length;$('pfill').style.width=Math.min(1,lv/NLV)*100+'%';$('ptxt').textContent=`${Math.min(lv,NLV)} of ${NLV} levels`;
 $('mtip').textContent=lv>=NLV?(fresh?W.doneFresh:W.done):fresh?`You finished Level ${lv}! Level ${lv+1} is unlocked. Your new treasure is waiting in the dress-up room.`:lv?'Tap the glowing level for your next adventure, or play an old one again!':W.hello||'Tap the glowing level to start your adventure!';
 {let gt=$('goldTab');if(!gt){gt=document.createElement('button');gt.id='goldTab';gt.type='button';$('map').appendChild(gt)}gt.hidden=!GPOK;gt.textContent=lv>MAIN?'✨ Golden level ✓':'✨ Golden level';gt.onclick=()=>{chime([784,988,1319]);openStory(MAIN)};if(GPOK&&lv===MAIN)$('mtip').textContent='You finished every level! A golden level is open now. Tap the gold button to play it!'}
 {const mw=document.querySelector('.mwrap');if(mw.scrollWidth>mw.clientWidth){const n=LV[Math.min(lv,NLV-1)];mw.scrollLeft=Math.max(0,n.x/1000*mw.scrollWidth-mw.clientWidth/2)}}
 if(fresh){fresh=false;setTimeout(()=>{coinRain(10);chime([784,988,1175,1568])},400)}
 $('nodes').querySelectorAll('.node').forEach(g=>g.onclick=()=>{
  const i=+g.dataset.l,st=g.classList;
  if(W.levels[i]&&(i<=wlv()||DEV())){chime([784,988]);openStory(i)}
  else if(st.contains('open')){chime([988,784]);$('mtip').textContent=`Level ${i+1}, ${LV[i].n}, is still being made. Come back soon!`}
  else{g.firstElementChild.classList.remove('no');void g.offsetWidth;g.firstElementChild.classList.add('no');chime([330,262],.1);$('mtip').textContent=`Finish Level ${i} to unlock this one!`}
 });
}
$('home').onclick=()=>cur==='p'?openCorner():openMap();


