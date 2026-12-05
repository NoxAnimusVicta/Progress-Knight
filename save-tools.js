const backupFormat = 'progress-knight-personal-remastered';
const el = id => document.getElementById(id);
const report = message => { el('backup-status').textContent = message; };
let restoreCandidate = null;
const highlights=el('level-feedback');
highlights.checked=showLevelFeedback;
highlights.onchange=()=>{
  showLevelFeedback=highlights.checked;
  recentGains.clear();
  try{localStorage.setItem('pk-level-feedback',showLevelFeedback?'on':'off')}catch{}
  render();
};
const appearance=el('alignment-ui');
appearance.checked=alignmentUI;
appearance.onchange=()=>{
  alignmentUI=appearance.checked;
  try{localStorage.setItem('pk-alignment-ui',alignmentUI?'on':'off')}catch{}
  render();
};

function makeBackup() {
  advance();
  return {format:backupFormat, version:1, exportedAt:new Date().toISOString(), campaign:structuredClone(state)};
}

function readBackup(text) {
  const file = JSON.parse(text);
  if (file?.format !== backupFormat || file.version !== 1) throw Error('Choose a version 1 personal Remastered backup.');
  const src = file.campaign;
  const plain = obj => obj !== null && typeof obj === 'object' && !Array.isArray(obj);
  if (!plain(src)) throw Error('Missing campaign.');
  retireCity(src);
  migrateOldVoidTasks(src);
  removeOrbTraining(src);
  const dst = newLife();
  function check(ok, field) { if (!ok) throw Error('Invalid backup field: '+field); }
  function numeric(v, max=Number.MAX_SAFE_INTEGER) { return Number.isFinite(v) && v>=0 && v<=max; }
  for (const field of ['days','coins','life','Evil','Angelic','clock']) {
    check(numeric(src[field],field==='coins'?Number.MAX_VALUE:Number.MAX_SAFE_INTEGER),field); dst[field]=src[field];
  }
  check(dst.days>=5110 && Number.isSafeInteger(dst.life) && dst.life>=1,'age or life');
  check([0,1,2].includes(src.voidEconomyVersion??0),'Void economy version');
  check(typeof (src.voidEconomyReview??false)==='boolean','Void economy review');
  dst.voidEconomyVersion=src.voidEconomyVersion??0;
  dst.voidEconomyReview=src.voidEconomyReview??false;
  for(const field of ['paused','warp','finished']) {
    check(typeof src[field]==='boolean',field); dst[field]=src[field];
  }
  check(['','Magnus','Isabella'].includes(src.hero),'character'); dst.hero=src.hero;
  check([1,5,20].includes(src.devSpeed??1),'developer speed');dst.devSpeed=src.devSpeed??1;
  check(typeof (src.voidPath??false)==='boolean','Void path');dst.voidPath=src.voidPath??false;
  for(const name of ['Mansion','Library','Planar sanctum','Chronometer']){
    if(src.acquiredBasics?.[name]===true)dst.acquiredBasics[name]=true;
  }
  for(const [name,value] of Object.entries(src.shopEarnings||{})){
    check((entries[name]?.rank||voidShopItem(entries[name]||{}))&&numeric(value,Number.MAX_VALUE),'shop income');
    dst.shopEarnings[name]=value;
  }
  const hasEntry=n=>typeof n==='string' && Object.hasOwn(entries,n);
  for(const [field,test] of [['job',e=>e.income],['skill',e=>e.maxXp&&!e.income],['home',e=>['Properties','Void properties'].includes(e.group)]]) {
    check(hasEntry(src[field])&&test(entries[src[field]]),field);dst[field]=src[field];
  }
  if(src.loadoutPreference!==undefined){
    const preference=src.loadoutPreference;
    check(plain(preference)&&typeof preference.home==='string'&&Array.isArray(preference.gear),'remembered loadout');
    const normalized=normalizeLoadoutPreference(preference);
    check(normalized.home===preference.home&&normalized.gear.length===preference.gear.length,'remembered loadout selections');
    dst.loadoutPreference=normalized;
  }
  for(const field of ['equipment','unlocked','levels','xp','memory','orbs']){
    check(plain(src[field]),field);
    for(const [name,value] of Object.entries(src[field])){
      if(field==='orbs')check(['Evil','Angelic','Void'].includes(name)&&value===true,field);
      else {
        check(hasEntry(name),field);
        if(field==='equipment')check(['Misc','Void equipment'].includes(entries[name].group)&&value===true,field);
        else if(field==='unlocked')check(value===true,field);
        else if(field==='xp')check(entries[name].maxXp&&numeric(value,1e100),field);
        else check(entries[name].maxXp&&Number.isInteger(value)&&numeric(value,30000),field);
      }
      dst[field][name]=value;
    }
  }
  for(const field of ['restedSpeed','restedUntil']){
    if(src[field]!==undefined){check(numeric(src[field],field==='restedSpeed'?8:Number.MAX_SAFE_INTEGER),field);dst[field]=src[field];}
  }
  check(!dst.restedUntil||dst.restedSpeed>=1,'rested speed');
  check(typeof (src.voidHeart??false)==='boolean','Void Heart');
  dst.voidHeart=src.voidHeart??false;
  for(const key of ['heartPair','superHeart']){
    check(typeof (src[key]??false)==='boolean',key);dst[key]=src[key]??false;
  }
  check(!(dst.heartPair&&dst.superHeart)&&(!(dst.heartPair||dst.superHeart)||(dst.voidHeart&&dst.voidPath)),'Heart progression');
  check(numeric(src.Void??0)&&roundVoid(src.Void??0)===(src.Void??0),'Void');
  dst.Void=src.Void??0;
  return migrateVoid(dst);
}

el('export-save').onclick=()=>{
  const file=makeBackup();
  const url=URL.createObjectURL(new Blob([JSON.stringify(file,null,2)],{type:'application/json'}));
  const link=document.createElement('a');link.href=url;
  link.download='Progress-Knight-'+(state.hero||'new')+'-life-'+state.life+'-'+file.exportedAt.slice(0,10)+'.json';
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  report('Backup prepared. Keep the downloaded JSON file in Files.');
};
function clearCandidate(){restoreCandidate=null;el('confirm-restore').hidden=true;el('cancel-restore').hidden=true;}
el('import-file').onchange=async event=>{
  clearCandidate();
  const file=event.target.files[0];event.target.value='';if(!file)return;
  try{
    if(file.size>1024*1024)throw Error('Backup is too large.');
    restoreCandidate=readBackup(await file.text());
    const s=restoreCandidate;
    report((s.hero||'New character')+' · Life '+s.life+' · Age '+Math.floor(s.days/365)+'. Restore this backup over the current campaign?');
    el('confirm-restore').hidden=false;el('cancel-restore').hidden=false;
  }catch(error){report(error.message);}
};
el('cancel-restore').onclick=()=>{clearCandidate();report('Restore cancelled.');};
el('confirm-restore').onclick=()=>{
  if(!restoreCandidate)return;
  const restored={...restoreCandidate,clock:Date.now()};
  try{localStorage.setItem(saveKey,JSON.stringify(restored));}
  catch{report('Restore failed. Device storage is unavailable.');return;}
  recentGains.clear();state=restored;reviewVoidEconomy();launchView=state.hero?'playing':'menu';save();pending='';tab='Jobs';chosen=state.hero||'Magnus';inspectingAmulet=false;clearCandidate();render();
  report('Backup restored.');
};

async function startUpdates(){
  if(!('serviceWorker' in navigator))return;
  const manager=navigator.serviceWorker;
  let controlled=!!manager.controller, reloadPending=false;
  function safeReload(){
    if(!reloadPending||el('save-tools').open||pending)return;
    advance();
    if(launchView==='characters')return;
    if(launchView==='playing'){try{localStorage.setItem(saveKey,JSON.stringify(state));}catch{return;}}
    reloadPending=false;location.reload();
  }
  manager.addEventListener('controllerchange',()=>{
    if(controlled){reloadPending=true;safeReload();}
    controlled=true;
  });
  el('save-tools').addEventListener('toggle',safeReload);
  const registration=await manager.register('./sw.js',{updateViaCache:'none'});
  function accept(){registration.waiting?.postMessage({type:'activate-release'});}
  function observe(worker){
    if(!worker)return;
    worker.addEventListener('statechange',()=>{if(worker.state==='installed')accept();});
  }
  registration.addEventListener('updatefound',()=>observe(registration.installing));
  observe(registration.installing);accept();
  let lastCheck=0;
  function check(){
    safeReload();
    if(!navigator.onLine||document.hidden||Date.now()-lastCheck<30000)return;
    lastCheck=Date.now();registration.update().then(accept).catch(()=>{});
  }
  addEventListener('online',check);document.addEventListener('visibilitychange',check);
  setInterval(check,60000);check();
}
startUpdates().catch(()=>{});
