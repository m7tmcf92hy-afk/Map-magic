// ===== keeping the saves safe: back up to a file or a code, restore, and daily safety copies =====
// Everything a player has earned lives in this browser: local storage keys that start with "lw." (one per
// player, plus the player list and settings) and the pictures in IndexedDB ("pics.<player>").
// A backup bundles all of that into one file. Restoring writes it back, after keeping a copy of what was there.
const SAVEKIT={game:'The Magic Map',kind:'magic-map-backup',v:1,last:'lw.bk.last',pre:'MAGICMAP1:',keep:5,keepBefore:3,ready:null};
const bkSkip=k=>k==='lw.dev'||k==='lw.offline'||k.startsWith('lw.bk.');
const bkLsKey=k=>typeof k==='string'&&(k.startsWith('lw.')||k==='livia.egypt')&&!bkSkip(k);

// read every IndexedDB entry whose key starts with pre
function bkIdbAll(pre,cb){pidb(()=>{const out={};if(!PIDB.db){cb(out);return}
 try{const r=PIDB.db.transaction('kv').objectStore('kv').openCursor();
  r.onsuccess=()=>{const c=r.result;if(!c){cb(out);return}if(typeof c.key==='string'&&c.key.startsWith(pre))out[c.key]=c.value;c.continue()};
  r.onerror=()=>cb(out)}catch(e){cb(out)}})}
function bkIdbPut(obj,cb){pidb(()=>{const ks=Object.keys(obj);if(!ks.length||!PIDB.db){cb(!ks.length);return}
 try{const tx=PIDB.db.transaction('kv','readwrite'),s=tx.objectStore('kv');ks.forEach(k=>obj[k]===null?s.delete(k):s.put(obj[k],k));
  tx.oncomplete=()=>cb(true);tx.onerror=tx.onabort=()=>cb(false)}catch(e){cb(false)}})}

// gather everything into one bundle (an object)
function bkMake(cb){const ls={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(bkLsKey(k))ls[k]=localStorage.getItem(k)}}catch(e){}
 bkIdbAll('pics.',idb=>cb({game:SAVEKIT.game,kind:SAVEKIT.kind,version:SAVEKIT.v,savedAt:new Date().toISOString(),ls,idb}))}

// who is in a bundle, and how many coins each has
function bkPlayers(b){const ls=b.ls||{},out=[];let pl=[];try{pl=JSON.parse(ls['lw.players']||'[]')}catch(e){}
 const add=(id,name)=>{const raw=ls['lw.'+id]||(id==='livia'&&ls['livia.egypt']);if(!raw)return;let o={};try{o=JSON.parse(raw)||{}}catch(e){}out.push({id,name,coins:o.coins||0,t:o.t||0})};
 add('livia','Livia');add('ronan','Ronan');(Array.isArray(pl)?pl:[]).forEach(p=>p&&p.id&&add(p.id,p.name||'Player'));return out}
const bkWho=b=>{const p=bkPlayers(b);return p.length?p.map(x=>`${x.name}: ${x.coins} coins`).join(' · '):'no saved progress'};
const bkWhen=iso=>{const d=new Date(iso);return isNaN(d)?'an unknown date':d.toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short',year:'numeric'})+', '+d.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})};

// check a bundle from a file or a code before using it
function bkCheck(b){if(!b||typeof b!=='object'||b.kind!==SAVEKIT.kind||typeof b.ls!=='object'||!b.ls)return null;
 const ls={},idb={};Object.keys(b.ls).forEach(k=>{if(bkLsKey(k)&&typeof b.ls[k]==='string')ls[k]=b.ls[k]});
 Object.keys(b.idb||{}).forEach(k=>{if(typeof k==='string'&&k.startsWith('pics.')&&typeof b.idb[k]==='string')idb[k]=b.idb[k]});
 if(!Object.keys(ls).length)return null;return {game:SAVEKIT.game,kind:SAVEKIT.kind,version:b.version||1,savedAt:b.savedAt,ls,idb,label:b.label}}

// save code: the same bundle as text, for Notes or an email
const bkToCode=b=>SAVEKIT.pre+btoa(unescape(encodeURIComponent(JSON.stringify(b))));
function bkFromCode(s){s=String(s||'').replace(/\s+/g,'');if(s.startsWith(SAVEKIT.pre))s=s.slice(SAVEKIT.pre.length);try{return JSON.parse(decodeURIComponent(escape(atob(s))))}catch(e){return null}}

// write a bundle back. Every player save gets a fresh time stamp so nothing older (like a cloud copy) wins over it.
function bkWrite(b,cb){let pl=[];try{pl=JSON.parse(b.ls['lw.players']||'[]')}catch(e){}
 const ids=new Set(['livia','ronan'].concat((Array.isArray(pl)?pl:[]).map(p=>p&&p.id).filter(Boolean)));let ok=true;
 Object.keys(b.ls).forEach(k=>{let v=b.ls[k];if(k.startsWith('lw.')&&ids.has(k.slice(3))){try{const o=JSON.parse(v);if(o&&typeof o==='object'){o.t=Date.now();v=JSON.stringify(o)}}catch(e){}}
  try{localStorage.setItem(k,v)}catch(e){ok=false}});
 // pictures: replace each restored player's pictures, including clearing ones the backup doesn't have
 const idb=Object.assign({},b.idb);ids.forEach(id=>{if(b.ls['lw.'+id]&&!('pics.'+id in idb))idb['pics.'+id]='[]'});
 pidb(()=>{if(!PIDB.db){Object.keys(idb).forEach(k=>{try{localStorage.setItem('lw.'+k,idb[k])}catch(e){ok=false}});cb(ok);return}
  Object.keys(idb).forEach(k=>{try{localStorage.removeItem('lw.'+k)}catch(e){}});
  bkIdbPut(idb,ok2=>cb(ok&&ok2))})}

// ---------- automatic safety copies: one a day, the last 5 days, kept on this device ----------
const bkDay=()=>today();
function bkAutoList(cb){bkIdbAll('auto.',o=>{const a=[];Object.keys(o).forEach(k=>{try{const b=JSON.parse(o[k]);if(b&&b.ls)a.push({key:k,b})}catch(e){}});a.sort((x,y)=>String(y.b.savedAt).localeCompare(String(x.b.savedAt)));cb(a)})}
function bkAutoSave(key,label,cb){bkMake(b=>{if(!bkPlayers(b).length){cb&&cb(false);return}b.label=label;
 bkAutoList(a=>{const put={};put[key]=JSON.stringify(b);const bef=k=>k.startsWith('auto.before-'),mine=bef(key);
  a.filter(x=>x.key!==key&&bef(x.key)===mine).slice((mine?SAVEKIT.keepBefore:SAVEKIT.keep)-1).forEach(x=>put[x.key]=null);bkIdbPut(put,ok=>cb&&cb(ok))})})}
// once a day, a little after start-up (skipped when there is nothing saved, so good copies aren't pushed out)
setTimeout(()=>{bkIdbAll('auto.'+bkDay(),o=>{if(!Object.keys(o).length)bkAutoSave('auto.'+bkDay(),'Daily copy')})},4000);
// ask the browser to keep this game's data when the device runs low on space
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(p=>p||navigator.storage.persist()).catch(()=>{})}catch(e){}

// ---------- the grown-ups screen ----------
function bkLastText(){let t=0;try{t=+localStorage.getItem(SAVEKIT.last)||0}catch(e){}return t?'Last backup from this device: '+bkWhen(new Date(t).toISOString())+'.':'No backup made from this device yet.'}
const bkMark=()=>{try{localStorage.setItem(SAVEKIT.last,String(Date.now()))}catch(e){}};
function bkMsg(t){const m=$('bkMsg');if(m){m.textContent=t;m.hidden=false}}

function openBackup(){const g=$('gcard');SAVEKIT.ready=null;
 g.innerHTML=`<div id="bkup"><h3>Keep the saves safe</h3>
  <p class="gnote">This covers every player on this device: <span id="bkNow">…</span>.</p>
  <p class="gnote" id="bkLast">${bkLastText()}</p>
  <p class="bkmsg" id="bkMsg" hidden></p>
  <div class="grow"><b>Back up</b><div class="bkbtns"><button class="bkb" type="button" id="bkFile" disabled>💾 Back up to a file</button><button class="bkb" type="button" id="bkCode" disabled>📋 Copy a save code</button></div>
   <p class="gnote">Back up to a file opens the share menu. Tap Save to Files and pick iCloud Drive, so the backup is kept off this device. A save code is the same backup as text you can paste into Notes or an email.</p></div>
  <div class="grow"><b>Restore</b><div class="bkbtns"><button class="bkb" type="button" id="bkOpen">📂 Restore from a file</button><button class="bkb" type="button" id="bkPaste">📋 Paste a save code</button></div>
   <p class="gnote">You'll see what's in the backup and be asked before anything changes. What's on this device now is kept as a safety copy first.</p>
   <input type="file" id="bkIn" hidden></div>
  <div class="grow"><b>Automatic safety copies</b><div id="bkAuto"><p class="gnote">Looking…</p></div>
   <p class="gnote">The game keeps a copy of everyone's progress each day, on this device, for the last ${SAVEKIT.keep} days. They help if progress goes missing inside the game, but not if Safari clears its data, so keep making backups to a file too.</p></div>
  <div class="gfoot"><button class="hear" type="button" id="bkBack">Back to settings</button><button class="big" type="button" id="bkDone">Done</button></div></div>`;
 bkMake(b=>{SAVEKIT.ready=b;const n=$('bkNow');if(n)n.textContent=bkWho(b);['bkFile','bkCode'].forEach(id=>{const x=$(id);if(x)x.disabled=!bkPlayers(b).length})});
 bkAutoDraw();
 $('bkBack').onclick=()=>grownPanel();
 $('bkDone').onclick=()=>{$('grown').hidden=true;if(!$('worlds').hidden)openWorlds();if(!$('map').hidden)openMap()};
 $('bkFile').onclick=bkShare;
 $('bkCode').onclick=()=>{if(!SAVEKIT.ready)return;const code=bkToCode(SAVEKIT.ready);
  const done=()=>{bkMark();$('bkLast').textContent=bkLastText();bkMsg('Save code copied. Paste it into Notes or an email to keep it.')};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(done,()=>bkShowCode(code));else bkShowCode(code)};
 $('bkOpen').onclick=()=>{const i=$('bkIn');i.value='';i.click()};
 $('bkIn').onchange=function(){const f=this.files&&this.files[0];if(!f)return;const r=new FileReader();
  r.onload=()=>{let b=null;try{b=JSON.parse(String(r.result))}catch(e){}bkAsk(bkCheck(b),'the file')};r.onerror=()=>bkMsg("That file couldn't be opened, so nothing was changed.");r.readAsText(f)};
 $('bkPaste').onclick=bkPasteView}

function bkShare(){const b=SAVEKIT.ready;if(!b)return;const text=JSON.stringify(b),name='magic-map-backup-'+today()+'.json';
 const ok=()=>{bkMark();$('bkLast').textContent=bkLastText();bkMsg('Backup made. If you saved it to Files, it\'s called '+name+'.')};
 let file=null;try{file=new File([text],name,{type:'application/json'})}catch(e){}
 if(file&&navigator.canShare&&navigator.share&&navigator.canShare({files:[file]})){navigator.share({files:[file]}).then(ok).catch(e=>{if(!e||e.name!=='AbortError')bkDownload(text,name,ok)})}
 else bkDownload(text,name,ok)}
function bkDownload(text,name,ok){try{const u=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),20000);ok()}catch(e){bkMsg("The backup file couldn't be made here. Try Copy a save code instead.")}}
function bkShowCode(code){$('gcard').innerHTML=`<div id="bkup"><h3>Your save code</h3><p class="gnote">Select all of it, copy it, and paste it into Notes or an email.</p><textarea class="bkta" id="bkTa" readonly></textarea><div class="gfoot"><button class="big" type="button" id="bkOk">Done</button></div></div>`;
 const t=$('bkTa');t.value=code;t.focus();t.select();bkMark();$('bkOk').onclick=openBackup}
function bkPasteView(){$('gcard').innerHTML=`<div id="bkup"><h3>Paste a save code</h3><p class="gnote">Paste the whole code below. It starts with MAGICMAP1.</p><textarea class="bkta" id="bkTa" placeholder="Paste here"></textarea><p class="bkmsg" id="bkMsg" hidden></p><div class="gfoot"><button class="hear" type="button" id="bkNo">Cancel</button><button class="big" type="button" id="bkGo">Next</button></div></div>`;
 $('bkNo').onclick=openBackup;$('bkGo').onclick=()=>{const b=bkCheck(bkFromCode($('bkTa').value));if(!b){bkMsg("That isn't a whole Magic Map save code. Check it was copied in full. Nothing was changed.");return}bkAsk(b,'the save code')}}

// show what's in a backup and ask before writing it
function bkAsk(b,from){if(!b){openBackup();setTimeout(()=>bkMsg('That isn\'t a Magic Map backup, so nothing was changed.'),0);return}
 $('gcard').innerHTML=`<div id="bkup"><h3>Restore this backup?</h3>
  <p>${b.label?esc(b.label)+' from ':'Backup from '}${bkWhen(b.savedAt)}</p><p><b>${esc(bkWho(b))}</b></p>
  <p class="gnote">This replaces the progress on this device for the players above. Right now this device has: <span id="bkNow">…</span>. That is kept as a safety copy first, so you can go back.</p>
  <p class="bkmsg" id="bkMsg" hidden></p>
  <div class="gfoot"><button class="hear" type="button" id="bkNo">Cancel</button><button class="big" type="button" id="bkYes">Restore</button></div></div>`;
 bkMake(cur=>{const n=$('bkNow');if(n)n.textContent=bkWho(cur)});
 $('bkNo').onclick=openBackup;
 $('bkYes').onclick=()=>{$('bkYes').disabled=true;$('bkNo').disabled=true;bkMsg('Restoring…');
  bkAutoSave('auto.before-'+Date.now(),'Safety copy made before a restore',()=>bkWrite(b,ok=>{
   if(!ok){bkMsg("Something didn't save properly. The safety copy of what was here is under Automatic safety copies.");$('bkNo').disabled=false;return}
   bkMsg('Restored! The game will now start again.');setTimeout(()=>location.reload(),1200)}))}}

function bkAutoDraw(){bkAutoList(a=>{const box=$('bkAuto');if(!box)return;
 if(!a.length){box.innerHTML='<p class="gnote">No safety copies yet. The first one is made a few seconds after the game opens.</p>';return}
 box.innerHTML=a.map((x,i)=>`<div class="bkrow"><span><b>${esc(x.b.label||'Daily copy')}</b>, ${bkWhen(x.b.savedAt)}<br><small>${esc(bkWho(x.b))}</small></span><button type="button" class="bkb" data-i="${i}">Restore</button></div>`).join('');
 box.querySelectorAll('[data-i]').forEach(btn=>btn.onclick=()=>bkAsk(bkCheck(a[+btn.dataset.i].b),'a safety copy'))})}
