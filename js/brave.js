// Brave mode (Jan 2027). A Grown-ups setting, per player, off by default. When it is on, the game stays on the cute side for a
// child who scares easily:
//  - the fierce forms of creatures (giant, grown-up, ultra and mighty stages, and a few fierce young ones) are drawn as their
//    baby picture, turned gold with sparkles and made as big as the fierce form, and named "Golden ..." (Golden Magma Crab)
//  - the big bosses at the end of the newer worlds (Magma Dragon, Bug Queen, Junk Golem and the rest) are shown as a golden
//    baby from their own world until their friendly paintings arrive (BRAVE_STANDIN, BRAVE_BOSSPIC)
//  - every battle becomes a friendly calling contest (the same as Orangutan Jungle's level 5): no punches, dizzy stars or hits
//  - worlds whose whole story is spooky or dark (BRAVE_HIDE) are left off the world list
// Nothing in a save changes, so turning it off brings everything back exactly as it was.
const BRAVE=()=>{try{return !!(save&&save.set&&String(save.set.brave)==='true')}catch(e){return false}};
// Worlds left off the world list in Brave mode.
const BRAVE_HIDE=['spooky','ghost','shadow','deepsea','mutant'];
// Families whose biggest forms are fierce. Every stage from 3 up is swapped for the baby (stage 1).
const BRAVE_FAM=['emberblob','salamander','magmacrab','rockbeast','firebat','moth','beetle','spider','mantis','cockroach',
 'ghostraptor','bonetrike','longneck','spookstego','ghostptero','bottlebug','cancrab','tyreworm','binbeast','scraprobot',
 'glowcap','puffball','slimemould','stinkhorn','shelfmonster','spottedhyena','aardwolf','stripedhyena','brownhyena','cavehyena',
 'megantereon','scimitarcat','xenosmilus','pouchsabre','barbourofelis','viperfish','gulpereel','seaspider','goblinshark','colossalsquid',
 'dungbeetle','burptoad','buzzfly','pongcloud','bogtroll','blobbo','bubbler','oozeworm','sludge','mudmonster',
 'glitchrex','fogrex','twinrex','lavarex','chimera','minotaur'];
// Families whose young form (stage 2) already shows teeth, so it is swapped too.
const BRAVE_YOUNG=['glitchrex','fogrex','twinrex','lavarex','viperfish','goblinshark','oozeworm','chimera','minotaur'];
// Ice Age Giants' sabre-tooth cats: Smilodon (sabre3) and Smilodon populator (sabre4) become the cave lion cub (sabre2).
const BRAVE_SUB={sabre3:'sabre2',sabre4:'sabre2'};
// Bosses have no baby form. Until Kat's friendly boss paintings arrive (add each here as {bossKey: IMG key of the new picture}),
// each boss is shown as a golden baby from its own world, as big as the boss.
const BRAVE_STANDIN={magmadragon:'salamander1',bugqueen:'beetle1',boneking:'bonetrike1',junkgolem:'binbeast1',trenchbeast:'gulpereel1',
 toadstoolgiant:'glowcap1',hyenaqueen:'spottedhyena1',sabreking:'scimitarcat1',kingstink:'burptoad1',slimeking:'blobbo1'};
const BRAVE_BOSS=Object.keys(BRAVE_STANDIN);
const BRAVE_BOSSPIC={};
(function(){
 if(typeof SPECIES==='undefined'||typeof drawDino!=='function')return;
 for(const f of BRAVE_FAM){if(!SPECIES[f+'1'])continue;for(let s=3;s<=4;s++)if(SPECIES[f+s])BRAVE_SUB[f+s]=f+'1';if(BRAVE_YOUNG.includes(f)&&SPECIES[f+'2'])BRAVE_SUB[f+'2']=f+'1'}
 // Golden names, read live so switching players or turning the setting off changes them straight away.
 const gold=n=>'Golden '+String(n).replace(/^(Giant|Grown-up|Ultra|Mighty|Mega|Young|Big)\s+/i,'');
 for(const sp of [...Object.keys(BRAVE_SUB),...BRAVE_BOSS]){const S=SPECIES[sp];if(!S||typeof S.n!=='string')continue;const n0=S.n,gn=gold(n0);
  Object.defineProperty(S,'n',{configurable:true,enumerable:true,get(){return BRAVE()?gn:n0},set(v){}})}
 const SPK=()=>typeof GOLDSPK==='string'?GOLDSPK:'';
 const draw0=drawDino;
 const gentle=(sp,cu)=>{const sub=BRAVE_SUB[sp];if(sub){const r=(SPECIES[sp].size||1)/(SPECIES[sub].size||1);return `<g filter="url(#goldF)">${draw0(sub,{size:(cu&&cu.size||1)*r})}</g>${SPK()}`}
  const pic=BRAVE_BOSSPIC[sp];if(pic&&IMG[pic])return `<g filter="url(#goldF)">${draw0(pic,cu)}</g>${SPK()}`;
  const st=BRAVE_STANDIN[sp];if(st&&SPECIES[st]){const r=(SPECIES[sp].size||1)/(SPECIES[st].size||1);return `<g filter="url(#goldF)">${draw0(st,{size:(cu&&cu.size||1)*r})}</g>${SPK()}`}
  return `<g filter="url(#goldF)">${draw0(sp,cu)}</g>${SPK()}`};
 drawDino=function(sp,cu={}){
  if(typeof sp==='string'&&BRAVE()){
   const base=sp.startsWith('gold_')?sp.slice(5):sp;
   if(BRAVE_SUB[base]||BRAVE_BOSS.includes(base))return gentle(base,cu);
  }
  return draw0(sp,cu)};
 // Battles become a friendly calling contest, like Orangutan Jungle's long-call contest.
 if(typeof battleGame==='function'){const bg0=battleGame;battleGame=function(pg){const L=LVL();if(!BRAVE()||!L||L.call)return bg0(pg);L.call=1;try{return bg0(pg)}finally{delete L.call}}}
 // Spooky worlds are left off the world list.
 if(typeof likesSort==='function'){const ls0=likesSort;likesSort=function(){const r=ls0.apply(this,arguments);braveWorlds();return r}}
})();
function braveWorlds(){const box=document.getElementById('wcards');if(!box)return;const on=BRAVE();
 box.querySelectorAll('.wc[data-w]').forEach(b=>{const w=(b.parentNode&&b.parentNode.tagName==='DIV')?b.parentNode:b;w.hidden=on&&BRAVE_HIDE.includes(b.dataset.w)})}
