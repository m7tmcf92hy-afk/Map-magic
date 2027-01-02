// story
const tricky=new Set(['cleopatra','egypt','palace','livia','nile','find','they','yes']);
const BGIMG={"deep_twilight":"mm_b850e591c7.webp","deep_midnight":"mm_c6953918dd.webp","deep_wreck":"mm_9781d268cc.webp","deep_vents":"mm_39d679f25e.webp","deep_trench":"mm_2df42e4284.webp","lava_springs":"mm_38f8cad75b.webp","lava_forest":"mm_3b0ff3ad20.webp","lava_river":"mm_d2f03d7598.webp","lava_cave":"mm_5a5bcc80a8.webp","lava_crater":"mm_b3dd5d7abc.webp","bug_grass":"mm_e58ade4c7a.webp","bug_rock":"mm_2dbe5ca736.webp","bug_shed":"mm_82eb4dc94e.webp","bug_flowers":"mm_1e7940a91d.webp","bug_nest":"mm_156534117c.webp","ghost_museum":"mm_42b0a4a1a6.webp","ghost_field":"mm_8750afd470.webp","ghost_swamp":"mm_3b376fb4cf.webp","ghost_tar":"mm_1263227435.webp","ghost_tomb":"mm_808205f78a.webp","junk_bottles":"mm_dc26d3edb1.webp","junk_cans":"mm_8b3871a445.webp","junk_tyres":"mm_ba6c9d52e1.webp","junk_bins":"mm_00bf347a75.webp","junk_throne":"mm_413f89a3d7.webp","fungus_glade":"mm_a19c7f4dfa.webp","fungus_hollow":"mm_aa8c6307cf.webp","fungus_logs":"mm_ea49823293.webp","fungus_swamp":"mm_1605f6ece9.webp","fungus_ring":"mm_e38e098900.webp","hyena_grass":"mm_6a9db1b3fa.webp","hyena_mounds":"mm_c9ea30a420.webp","hyena_hills":"mm_079985aed9.webp","hyena_coast":"mm_81e2f08122.webp","hyena_cave":"mm_46c2866624.webp","sabre_forest":"mm_065298336c.webp","sabre_steppe":"mm_f9d09db924.webp","sabre_tar":"mm_d499cf0817.webp","sabre_jungle":"mm_d4d976cc20.webp","sabre_glacier":"mm_c63e0ed2f9.webp","rainforest_rescue":"mm_ea8e266d44.webp","rainforest_school":"mm_bb067e70c2.webp","rainforest_river":"mm_20f23334b3.webp","rainforest_night":"mm_0e0f9fca92.webp","rainforest_wild":"mm_1c2b45f207.webp","stinky_burrows":"mm_1d27c7b0fd.webp","stinky_bog":"mm_7b0aeeefb2.webp","stinky_dump":"mm_6cd08028cd.webp","stinky_cave":"mm_47b3f87eab.webp","stinky_throne":"mm_fc6574e412.webp","slime_ultra":"mm_ed59d9e2c0.webp","slime_pond":"mm_072314ff02.webp","slime_cave":"mm_b01071c501.webp","slime_sewer":"mm_65d8418998.webp","slime_factory":"mm_08d604cf5b.webp","slime_lair":"mm_7a1d817782.webp","mut_basement":"mm_92840a1868.webp","ocean_seal_beach":"mm_0bf4b23e2e.webp","mut_lab":"mm_d62012edb1.webp","mut_swamp":"mm_d953887045.webp","mut_canyon":"mm_fe35630ceb.webp","mut_lava":"mm_f877affd76.webp","mut_arena":"mm_557d60f24f.webp","myth_lair":"mm_1cabf58f49.webp","myth_ruins":"mm_40a547fdb0.webp","snow_village":"mm_18eada009d.webp","snow_lake":"mm_68f1771308.webp","snow_storm":"mm_849471f78c.webp","snow_bridge":"mm_6e0d48be8e.webp","snow_palace":"mm_5be4549d3f.webp","snow_ballroom":"mm_2e4f1fa94d.webp","rose_forest":"mm_960d2744e3.webp","rose_hall":"mm_16e1571d01.webp","rose_garden":"mm_f8af67dc07.webp","rose_library":"mm_3fcf482f97.webp","rose_mirror_room":"mm_dca7abe93b.webp","rose_ballroom":"mm_faefdb2d4a.webp","myth_island":"mm_0f6ae5a2c2.webp","myth_cliffs":"mm_823ee80f77.webp","myth_volcano":"mm_8fd7ab7be6.webp","myth_cave":"mm_383b8bbbbc.webp","myth_labyrinth":"mm_d45ccaa010.webp","myth_cove":"mm_cd52867efb.webp","kaiju_island":"mm_72e0c6d1f6.webp","kaiju_nest":"mm_bf34cfdfb6.webp","kaiju_citynight":"mm_f499f46c7d.webp","kaiju_beach":"mm_8d6e4d7e6d.webp","kaiju_jungle":"mm_831de90e3e.webp","kaiju_city":"mm_599a4347fb.webp","goldsilver_goldpalace":"mm_2cd7bd50bc.webp","goldsilver_silverlake":"mm_cc2d614de4.webp","goldsilver_forest":"mm_f68c08a829.webp","goldsilver_tower":"mm_1887ea9aaa.webp","goldsilver_ballroom":"mm_66a729fd22.webp","goldsilver_bridge":"mm_f2859831f3.webp","palace_bedroom":"mm_bb68516a9b.webp","palace_bedroom2":"mm_7207065a40.webp","palace_playroom":"mm_815523ecea.webp","palace_living":"mm_91fe65c60e.webp","palace_kitchen":"mm_f585f0a859.webp","palace_dining":"mm_e002961d3c.webp","palace_bathroom":"mm_044e0f16d6.webp","palace_ballroom":"mm_5d8910bf4c.webp","palace_library":"mm_5dd717b16c.webp","palace_garden":"mm_17f9c366e2.webp","battle_arena":"mm_6d961e2db6.webp","ice_tundra":"mm_8ce97121f6.webp","ice_glacier":"mm_4ebb79355a.webp","ice_outback":"mm_a515af4aa8.webp","ice_grassland":"mm_77f3d47690.webp","ice_tarpits":"mm_d8712c5eed.webp","ice_cave":"mm_34612cbfa2.webp","monkey_treetops":"mm_2c6446a0cd.webp","shadow_fort_inside":"mm_62188f23d5.webp","egypt_night": "mm_dbcedbd410.webp", "egypt_palace": "mm_24df318dc7.webp", "greece_sky_sea": "mm_b8bce95fcf.webp", "sissi_bedroom": "mm_13e9fc4cb0.webp", "sissi_night": "mm_0d74d555a6.webp", "sissi_portrait": "mm_d8a520fd0e.webp", "sissi_rain": "mm_4b6106083a.webp", "sissi_stable": "mm_3e00a6cc6b.webp","crystal_cave": "mm_19d1d8c537.webp", "crystal_gold_mine": "mm_5787147a48.webp", "crystal_lake": "mm_9dc8b6b09f.webp", "crystal_palace": "mm_ca3739da89.webp", "egypt_desert": "mm_a7bd5a8b5c.webp", "egypt_nile": "mm_65286a0b70.webp", "egypt_pyramid_inside": "mm_b2d38de391.webp", "egypt_tomb": "mm_29e69da780.webp", "egypt_village": "mm_5682557241.webp", "elven_ball": "mm_d31a5026ef.webp", "elven_forest": "mm_bdf9137efc.webp", "elven_mountains": "mm_df9ded2bb9.webp", "elven_river": "mm_f7ed8d168f.webp", "greece_athens": "mm_a18bebf7cc.webp", "greece_labyrinth": "mm_4c8127249b.webp", "greece_olympus": "mm_3c1dc361b8.webp", "greece_stadium": "mm_d5882e935c.webp", "mermaid_deep": "mm_bd2ccdb699.webp", "mermaid_lagoon": "mm_f1a9113181.webp", "mermaid_palace": "mm_3de28899cc.webp", "mermaid_ship": "mm_2486d0059d.webp", "mermaid_ship_inside": "mm_b383f5e23d.webp", "mermaid_shore": "mm_8b60942141.webp", "sissi_ballroom": "mm_3adf5d1aa1.webp", "sissi_garden": "mm_50ed26bd66.webp", "sissi_summer_castle": "mm_384a4d6311.webp", "sissi_woods": "mm_c05282b9ac.webp", "spooky_castle_hall": "mm_50aa9e6196.webp", "spooky_cottage": "mm_8e51264145.webp", "spooky_pumpkin_patch": "mm_58893d5475.webp", "spooky_tree": "mm_9eac83ce42.webp", "spooky_wood": "mm_07399060b2.webp", "animal_ice": "mm_401de132dd.webp", "animal_jungle": "mm_ef93ad874e.webp", "animal_night": "mm_26276bf334.webp", "animal_savanna": "mm_8e374c9498.webp", "dino_jungle": "mm_4703e2cee5.webp", "dino_swamp": "mm_9beee5dc3a.webp", "dino_tall_trees": "mm_b16d83f245.webp", "dino_valley": "mm_1fda68d7a3.webp", "reptile_desert": "mm_bcf69a88db.webp", "reptile_island": "mm_10e571f262.webp", "reptile_jungle": "mm_caf199767a.webp", "reptile_river": "mm_40fc97b56a.webp", "robo_factory": "mm_8246bafb43.webp", "robo_sky_base": "mm_f95a3c3a21.webp", "robo_space": "mm_fdd7962cfa.webp", "robo_storm": "mm_f81a01d1e4.webp", "sea_abyss": "mm_d18f531a2a.webp", "sea_blue": "mm_22cc3b8dc1.webp", "sea_kelp": "mm_1a3e3fe683.webp", "sea_midnight": "mm_9401c152c1.webp", "sea_reef": "mm_4ef0066cae.webp", "shadow_cave": "mm_f428683af1.webp", "shadow_dragon_cave": "mm_866be4c5f9.webp", "shadow_fort": "mm_3c9d9b235b.webp", "shadow_mountains": "mm_248845400b.webp", "shadow_night_hills": "mm_7bf657a919.webp","bobbin_table":"mm_10c73da751.webp","bobbin_drawers":"mm_80c1227694.webp","bobbin_jar":"mm_79baa86418.webp","bobbin_quilt":"mm_bd4a28fff8.webp","bobbin_floor":"mm_0c4e7afa92.webp","bobbin_catwalk":"mm_49bc2e4d93.webp"};
const bgImg=n=>`<image data-bg="${n}" href="${BGIMG[n]}" width="600" height="420" preserveAspectRatio="xMidYMid slice"/>`;
const SPOOK=(...a)=>bgImg('spooky_wood');
const PATCH=(...a)=>bgImg('spooky_pumpkin_patch');
const BHALL=(...a)=>bgImg('spooky_castle_hall');
const BTREE=(...a)=>bgImg('spooky_tree');
const HOUSE=(...a)=>bgImg('spooky_cottage');
const GREEK=(...a)=>bgImg('greece_athens');
const STADIUM=(...a)=>bgImg('greece_stadium');
const MAZE=(...a)=>bgImg('greece_labyrinth');
const OLYMPUS=(...a)=>bgImg('greece_olympus');
const CAVE=(...a)=>bgImg('crystal_cave');
const TRACK=(...a)=>bgImg('crystal_gold_mine');
const LAKE=(...a)=>bgImg('crystal_lake');
const FOREST=(...a)=>bgImg('elven_forest');
const MTN=(...a)=>bgImg('elven_mountains');
const RIVERS=(...a)=>bgImg('elven_river');
const EBALL=(...a)=>bgImg('elven_ball');
const LAGOON=(...a)=>bgImg('mermaid_lagoon');
const MSHIP=(...a)=>bgImg('mermaid_ship');
const INSHIP=(...a)=>bgImg('mermaid_ship_inside');
const PALACE=(...a)=>bgImg('mermaid_palace');
const SHORE=(...a)=>bgImg('mermaid_shore');
const DEEP=(...a)=>bgImg('mermaid_deep');
const BALL=(...a)=>bgImg('sissi_ballroom');
const WOODS=(...a)=>bgImg('sissi_woods');
const JUNGLE=(...a)=>bgImg('dino_jungle');
const SWAMP=(...a)=>bgImg('dino_swamp');
const TALL=(...a)=>bgImg('dino_tall_trees');
const VALLEY=(...a)=>bgImg('dino_valley');
const SEA=(...a)=>bgImg('sea_blue');
const REEF=(...a)=>bgImg('sea_reef');
const KELP=(...a)=>bgImg('sea_kelp');
const DARK=(...a)=>bgImg('sea_midnight');
const ABYSS=(...a)=>bgImg('sea_abyss');
const RJUNGLE=(...a)=>bgImg('reptile_jungle');
const RIVER=(...a)=>bgImg('reptile_river');
const DESERT=(...a)=>bgImg('reptile_desert');
const ISLAND=(...a)=>bgImg('reptile_island');
const AJUNGLE=(...a)=>bgImg('animal_jungle');
const SAVANNA=(...a)=>bgImg('animal_savanna');
const ICE=(...a)=>bgImg('animal_ice');
const ANIGHT=(...a)=>bgImg('animal_night');
const RSKY=(...a)=>bgImg('robo_sky_base');
const STORM=(...a)=>bgImg('robo_storm');
const FACTORY=(...a)=>bgImg('robo_factory');
const SPACE=(...a)=>bgImg('robo_space');
const SCAVE=(...a)=>bgImg('shadow_cave');
const FORT=(...a)=>bgImg('shadow_fort');
const NIGHTHILL=(...a)=>bgImg('shadow_night_hills');
const BIGCAVE=(...a)=>bgImg('shadow_dragon_cave');
const BGINL={"p3": "egypt_village", "p4": "egypt_nile", "p5": "egypt_nile", "q1": "egypt_desert", "q2": "egypt_pyramid_inside", "q3": "egypt_pyramid_inside", "q4": "egypt_pyramid_inside", "q5": "egypt_pyramid_inside", "r1": "egypt_nile", "r2": "egypt_nile", "r3": "egypt_nile", "r4": "egypt_nile", "r5": "egypt_nile", "r6": "egypt_desert", "t1": "egypt_desert", "t3": "egypt_tomb", "t4": "egypt_tomb", "t5": "egypt_tomb", "t6": "egypt_tomb", "y1": "sissi_garden", "y2": "sissi_summer_castle", "y6": "sissi_summer_castle", "cv16": "crystal_palace", "cv17": "crystal_palace", "cv18": "crystal_palace", "cv19": "crystal_palace", "mt1": "shadow_mountains", "m1": "sea_midnight", "a1": "sea_abyss", "q6": "egypt_desert", "u1": "sissi_ballroom", "u5": "sissi_ballroom", "u2": "sissi_garden", "u3": "sissi_garden", "u4": "sissi_garden", "x4": "sissi_summer_castle", "x5": "sissi_garden", "x6": "sissi_woods", "ev3": "elven_ball", "ev16": "elven_mountains", "mm1": "mermaid_shore", "mm21": "mermaid_shore", "d5": "dino_jungle", "d6": "dino_jungle", "e5": "dino_jungle", "e6": "dino_jungle", "f6": "dino_swamp", "g6": "dino_tall_trees", "h6": "dino_valley", "rf3": "sea_midnight", "m5": "sea_blue", "ti5": "reptile_island", "an4": "animal_savanna", "mt6": "shadow_mountains", "mt22": "shadow_mountains", "p1": "egypt_palace", "p2": "egypt_palace", "p6": "egypt_night", "t2": "egypt_night", "w1": "sissi_bedroom", "w3": "sissi_rain", "y3": "sissi_night", "y5": "sissi_night", "y4": "sissi_stable", "u6": "sissi_portrait", "gk4": "greece_sky_sea", "mt9": "shadow_fort_inside", "mt11": "shadow_fort_inside"};
const FERN=(...a)=>'';
const PALM=(...a)=>'';
const WAVES=(...a)=>'';
const CHAND=(...a)=>'';
const BASE=(...a)=>'';
function livWrap(svg){if(!svg)return;svg.querySelectorAll('use').forEach(u=>{const h=u.getAttribute('href')||'';if(!/^#livA_/.test(h))return;const NS='http://www.w3.org/2000/svg',w=document.createElementNS(NS,'svg');
 for(const a of ['x','y','width','height','transform','style','class'])if(u.hasAttribute(a))w.setAttribute(a,u.getAttribute(a));if(!w.hasAttribute('width'))w.setAttribute('width','160');if(!w.hasAttribute('height'))w.setAttribute('height','300');
 w.setAttribute('viewBox','0 0 160 300');w.setAttribute('overflow','visible');w.style.overflow='visible';const nu=document.createElementNS(NS,'use');nu.setAttribute('href',h);w.appendChild(nu);u.replaceWith(w)})}
function groundShade(svg){if(!svg||svg.querySelector(':scope>.gshd'))return;{const bg=svg.querySelector(':scope>image[data-bg]');if(bg&&/robo_storm|robo_space/.test(bg.getAttribute('data-bg')||''))return}const vb=svg.viewBox&&svg.viewBox.baseVal;if(!vb||vb.width!==600)return;
 const M=svg.getScreenCTM();if(!M)return;const I=M.inverse(),NS='http://www.w3.org/2000/svg';
 const toL=r=>{const p=svg.createSVGPoint();p.x=r.left;p.y=r.top;const a=p.matrixTransform(I);p.x=r.right;p.y=r.bottom;const b=p.matrixTransform(I);return{x:a.x,y:a.y,w:b.x-a.x,h:b.y-a.y}};
 let defs=svg.querySelector(':scope>defs');if(!defs){defs=document.createElementNS(NS,'defs');svg.insertBefore(defs,svg.firstChild)}
 if(!svg.querySelector('#gshdG')){defs.insertAdjacentHTML('beforeend','<radialGradient id="gshdG"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".55" stop-color="#000" stop-opacity=".26"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>')}
 for(const c of [...svg.children]){const t=c.tagName;if(t==='defs'||t==='text'||c.hasAttribute('data-flat')||c.hasAttribute('data-bg')||c.classList.contains('gshd'))continue;
  if(t==='svg'){const own=[...c.querySelectorAll('ellipse[fill="#000"]')].filter(e=>/^\.2/.test(e.getAttribute('opacity')||''));
   if(c.hasAttribute('data-fly')){own.forEach(e=>e.remove());continue}
   if(own.length){own.forEach(e=>{const rx=+e.getAttribute('rx')||30;e.setAttribute('rx',(rx*1.08).toFixed(1));e.setAttribute('ry',Math.max(5,Math.min(14,rx*.16)).toFixed(1));e.setAttribute('fill','url(#gshdG)');e.removeAttribute('opacity')});continue}}
  let els=[];if(t==='use'||t==='image')els=[c];else if(t==='svg'||t==='g')els=[...c.querySelectorAll('image:not([data-bg]),use')];
  if(!els.length)continue;let L=1e9,T=1e9,R=-1e9,B=-1e9;
  for(const e of els){const r=e.getBoundingClientRect();if(!r.width)continue;L=Math.min(L,r.left);T=Math.min(T,r.top);R=Math.max(R,r.right);B=Math.max(B,r.bottom)}
  if(R<L)continue;const b=toL({left:L,top:T,right:R,bottom:B});
  if(b.w>460||b.w<24||b.w>b.h*2.6||b.y+b.h<235||b.y+b.h>440)continue;
  const rx=b.w*.4,ry=Math.max(5,Math.min(18,b.w*.07)),cy=Math.min(414,b.y+b.h-ry*.35);
  const el=document.createElementNS(NS,'ellipse');el.setAttribute('class','gshd');el.setAttribute('cx',(b.x+b.w/2).toFixed(1));el.setAttribute('cy',cy.toFixed(1));el.setAttribute('rx',rx.toFixed(1));el.setAttribute('ry',ry.toFixed(1));el.setAttribute('fill','url(#gshdG)');el.setAttribute('pointer-events','none');svg.insertBefore(el,c)}}
function decoClean(svg){if(!svg||!svg.querySelector(':scope>image[data-bg]'))return;
 const hx=c=>{c=(c||'').trim();if(!/^#[0-9a-f]{3,6}$/i.test(c))return null;if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];return [1,3,5].map(i=>parseInt(c.substr(i,2),16))};
 const green=c=>{const v=hx(c);return v&&v[1]>v[0]+15&&v[1]>v[2]+5};
 const brown=c=>{const v=hx(c);return v&&v[0]>v[2]+30&&v[0]>=v[1]&&v[0]<200};
 const nature=c=>!c||c==='none'||green(c)||brown(c);
 for(const c of [...svg.children]){if(c.tagName==='defs'||c.tagName==='image')continue;if(c.matches('use,image,text,svg')||c.querySelector('use,image,text,svg'))continue;
  const f=c.getAttribute('fill'),r=+c.getAttribute('r')||0;let kill=false;
  if(c.tagName==='circle'){if(green(f)&&r>=25)kill=true;else if(/^#fff6d6$/i.test(f||'')&&r<=3)kill=true;else if(/^#fff[0-9a-f]{3}$/i.test(f||'')&&r>=25)kill=true}
  else if(c.tagName==='rect'){const w=+c.getAttribute('width')||0,h=+c.getAttribute('height')||0;if(brown(f)&&w<=60&&h>=80)kill=true;else if(green(f)&&w>=40&&h>=8)kill=true;else{const v=hx(f);if(v&&v[2]>v[0]+60&&v[2]>v[1]+10&&h>=40&&w>=80)kill=true}}
  else if(c.tagName==='g'){const els=[c,...c.querySelectorAll('*')];const cols=[];els.forEach(e=>{['fill','stroke'].forEach(a=>{const v=e.getAttribute(a);if(v)cols.push(v)})});
   if(cols.length&&cols.every(nature)&&cols.some(x=>green(x)||brown(x))){let b;try{b=c.getBBox()}catch(e){}if(b&&b.width*b.height>=1500)kill=true}}
  else if(c.tagName==='path'){const st=c.getAttribute('stroke');{const v=hx(f);if(v&&v[2]>v[0]+60&&v[2]>v[1]+10){let b;try{b=c.getBBox()}catch(e){}if(b&&b.width>=150)kill=true}}if((green(f)||(!f&&green(st)))){let b;try{b=c.getBBox()}catch(e){}if(b&&b.width*b.height>=1500&&b.width<380)kill=true}}
  if(kill)c.remove()}}
const LIVX={"athlete": {"u": "mm_f0b6c6afb3.webp", "r": 0.9932}, "bats": {"u": "mm_d4372bade6.webp", "r": 0.6432}, "camel": {"u": "mm_b5feb5b4ab.webp", "r": 0.8227}, "carriage": {"u": "mm_5fb15f56ad.webp", "r": 0.4841}, "crab": {"u": "mm_bd31768085.webp", "r": 0.6}, "crocodile": {"u": "mm_06b20346db.webp", "r": 0.4727}, "dancers": {"u": "mm_4e4aa885cf.webp", "r": 0.6045}, "dolphin": {"u": "mm_3da0b76d80.webp", "r": 0.6386}, "dragon_red": {"u": "mm_5e5979bea7.webp", "r": 0.4477}, "fish": {"u": "mm_0fb7638c6b.webp", "r": 0.6568}, "goat": {"u": "mm_c76d14fcf2.webp", "r": 1.2465}, "horse_black": {"u": "mm_1443867a4a.webp", "r": 0.7841}, "lamb": {"u": "mm_2aa39c3745.webp", "r": 0.675}, "minotaur": {"u": "mm_80c6ab59ac.webp", "r": 1.5603}, "mouse": {"u": "mm_438ce333ea.webp", "r": 0.9227}, "octopus": {"u": "mm_9645438121.webp", "r": 0.7614}, "owl_spooky": {"u": "mm_77b36f1afb.webp", "r": 1.0758}, "pegasus": {"u": "mm_ed6a8a2ba5.webp", "r": 0.6614}, "pony_grey": {"u": "mm_32dbfbae86.webp", "r": 0.925}, "scarecrow": {"u": "mm_209121b434.webp", "r": 1.5548}, "starfish": {"u": "mm_39b5009fe7.webp", "r": 0.8114}, "swan": {"u": "mm_cfa7dade25.webp", "r": 0.7545}, "whale_baby": {"u": "mm_c91f9b5a25.webp", "r": 0.4886}, "whale_mum": {"u": "mm_32e67dd5bc.webp", "r": 0.4477}};
function swapArt(svg){if(!svg)return;for(const g of [...svg.querySelectorAll('g[data-swap]')]){const I=LIVX[g.dataset.swap];if(!I)continue;let b;try{b=g.getBBox()}catch(e){continue}if(!b||b.width<2)continue;
 let h=b.height,w=h/I.r;const mw=g.dataset.swap==='fish'?130:g.dataset.swap==='dragon_red'?b.width*.95:b.width*1.6;if(w>mw){w=mw;h=w*I.r}const x=b.x+(b.width-w)/2,y=b.y+b.height-h;g.innerHTML=`<image href="${I.u}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;g.removeAttribute('data-swap')}}
function bgFix(svg,k){const n=BGINL[k];if(!n||!svg)return;const f=svg.querySelector(':scope>image[data-bg]');if(f){f.setAttribute('href',BGIMG[n]);f.dataset.bg=n;return}
 for(const c of [...svg.children]){if(c.tagName==='defs')continue;if(c.matches('use,image,text,svg')||c.querySelector('use,image,text,svg'))continue;let b;try{b=c.getBBox()}catch(e){continue}if(b.width*b.height>=45000||b.width>=380||(c.tagName==='circle'&&/#fff[0-9a-f]{3}/i.test(c.getAttribute('fill')||'')&&+c.getAttribute('r')>=25))c.remove()}
 svg.insertAdjacentHTML('afterbegin',bgImg(n))}
