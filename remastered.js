const saveKey = 'pk-remastered-191';
// Catalog adapted from Symb1/progress_knight_2 at c099d6f for the Heart's separate Void economy.
const voidCatalog=[
 {"name":"Corrupted","maxXp":12000000000000000,"income":512000000,"group":"The Void","tile":0,"requirements":{"Age":200,"Imperator":100,"Void":25}},
 {"name":"Void Slave","maxXp":5200000000000000,"income":1024000000,"group":"The Void","tile":1,"requirements":{"Corrupted":30,"Void":75}},
 {"name":"Void Fiend","maxXp":216000000000000000,"income":2048000000,"group":"The Void","tile":2,"requirements":{"Void Influence":3000,"Void Slave":200,"Void":150}},
 {"name":"Abyss Anomaly","maxXp":432000000000000000,"income":4096000000,"group":"The Void","tile":3,"requirements":{"Mind Seize":3000,"Void Fiend":200,"Void":400}},
 {"name":"Void Wraith","maxXp":2880000000000000000,"income":8192000000,"group":"The Void","tile":4,"requirements":{"Ceaseless Abyss":3400,"Abyss Anomaly":300,"Void":800}},
 {"name":"Void Reaver","maxXp":20800000000000000000,"income":25000000000,"group":"The Void","tile":5,"requirements":{"Void Amplification":3400,"Void Wraith":250,"Void":1000}},
 {"name":"Void Lord","maxXp":400000000000000000,"income":100000000000,"group":"The Void","tile":6,"requirements":{"Void Symbiosis":3800,"Void Reaver":150,"Void":1200}},
 {"name":"Abyss God","maxXp":50000000000000000000,"income":1000000000000,"group":"The Void","tile":7,"requirements":{"Void Embodiment":4700,"Void Lord":750,"Void":1600}},
 {"name":"Absolute Wish","maxXp":100,"description":"Void gain","group":"Void Manipulation","tile":0,"requirements":{"Void":10}},
 {"name":"Void Amplification","maxXp":100,"effect":0.01,"description":"The Void XP","group":"Void Manipulation","tile":1,"requirements":{"Void":25}},
 {"name":"Mind Seize","maxXp":100,"effect":0.0006,"description":"Reduced Happiness","group":"Void Manipulation","tile":2,"requirements":{"Void":75}},
 {"name":"Ceaseless Abyss","maxXp":100,"effect":0.000585,"description":"Longer Lifespan","group":"Void Manipulation","tile":3,"requirements":{"Void":150}},
 {"name":"Void Symbiosis","maxXp":100,"effect":0.0015,"description":"Ability XP","group":"Void Manipulation","tile":4,"requirements":{"Void":400}},
 {"name":"Void Embodiment","maxXp":100,"effect":0.0025,"description":"Void gain","group":"Void Manipulation","tile":5,"requirements":{"Void":800}},
 {"name":"Abyss Manipulation","maxXp":100,"effect":-0.01,"description":"Reduced Expenses","group":"Void Manipulation","tile":6,"requirements":{"Void":1600}},
 {"name":"Town Ruler","expense":55000000000,"effect":600,"group":"Void properties","tile":0,"requirements":{"Coins":5500000000000,"Corrupted":10,"Void":25}},
 {"name":"City Ruler","expense":300000000000,"effect":1200,"group":"Void properties","tile":1,"requirements":{"Coins":30000000000000,"Void Slave":50,"Void":75}},
 {"name":"Nation Ruler","expense":2400000000000,"effect":2400,"group":"Void properties","tile":2,"requirements":{"Coins":240000000000000,"Void Fiend":100,"Void":150}},
 {"name":"Pocket Dimension","expense":8000000000000,"effect":5000,"group":"Void properties","tile":3,"requirements":{"Coins":800000000000000,"Abyss Anomaly":150,"Void":400}},
 {"name":"Void Realm","expense":100000000000000,"effect":12000,"group":"Void properties","tile":4,"requirements":{"Coins":10000000000000000,"Void Reaver":100,"Void":1000}},
 {"name":"Void Universe","expense":6000000000000000,"effect":30000,"group":"Void properties","tile":5,"requirements":{"Coins":600000000000000000,"Abyss God":100,"Void":1600}},
 {"name":"Observatory","expense":30000000000,"effect":5,"description":"Magic XP","group":"Void equipment","tile":0,"requirements":{"Coins":3000000000000,"Corrupted":20,"Void":25}},
 {"name":"Mind's Eye","expense":120000000000,"effect":10,"description":"Fundamentals XP","group":"Void equipment","tile":1,"requirements":{"Coins":12000000000000,"Void Slave":100,"Void":75}},
 {"name":"Void Necklace","expense":1800000000000,"effect":3,"description":"Void Manipulation XP","group":"Void equipment","tile":2,"requirements":{"Coins":180000000000000,"Void Fiend":150,"Void":150}},
 {"name":"Void Armor","expense":4000000000000,"effect":3,"description":"The Void XP","group":"Void equipment","tile":3,"requirements":{"Coins":400000000000000,"Abyss Anomaly":200,"Void":400}},
 {"name":"Void Blade","expense":16000000000000,"effect":3,"description":"Ability XP","group":"Void equipment","tile":4,"requirements":{"Coins":1600000000000000,"Void Wraith":150,"Void":800}},
 {"name":"Void Orb","expense":400000000000000,"effect":3,"description":"Void Manipulation XP","group":"Void equipment","tile":5,"requirements":{"Coins":40000000000000000,"Void Lord":500,"Void":1200}},
 {"name":"Void Dust","expense":4000000000000000,"effect":3,"description":"The Void XP","group":"Void equipment","tile":6,"requirements":{"Coins":400000000000000000,"Abyss God":250,"Void":1600}},
 {"name":"Astral scholar","maxXp":12000000000000,"income":4000000,"group":"Advanced arcana","tile":0,"requirements":{"Chairman":120,"Super immortality":10}},
 {"name":"Archmage","maxXp":12000000000000,"income":16000000,"group":"Advanced arcana","tile":1,"requirements":{"Astral scholar":25,"Astral Body":50}},
 {"name":"Chronomancer","maxXp":24000000000000,"income":64000000,"group":"Advanced arcana","tile":2,"requirements":{"Archmage":25,"All Seeing Eye":50}},
 {"name":"Imperator","maxXp":96000000000000,"income":256000000,"group":"Advanced arcana","tile":3,"requirements":{"Chronomancer":50,"Temporal Dimension":100}},
 {"name":"All Seeing Eye","maxXp":100,"effect":0.0027,"description":"Arcane and Void pay","group":"Advanced arcana","tile":4,"requirements":{"Archmage":10}},
 {"name":"Temporal Dimension","maxXp":100,"effect":0.025,"description":"Gamespeed","group":"Advanced arcana","tile":5,"requirements":{"Chronomancer":25}},
 {"name":"Brainwashing","maxXp":100,"effect":-0.01,"description":"Reduced Expenses","group":"Advanced arcana","tile":6,"requirements":{"Imperator":100}},
 {"name":"Astral Body","maxXp":100,"effect":0.0035,"description":"Longer lifespan","group":"Advanced arcana","tile":7,"requirements":{"Astral scholar":10}},
 {"name":"Dark Knowledge","maxXp":100,"effect":0.0005,"description":"Class XP","group":"Advanced dark magic","tile":0,"requirements":{"Evil":50}},
 {"name":"Void Influence","maxXp":100,"effect":0.0028,"description":"All XP","group":"Void Manipulation","tile":1,"requirements":{"Void":1}},
 {"name":"Time Loop","maxXp":100,"effect":0.0001,"description":"Gamespeed","group":"Advanced dark magic","tile":2,"requirements":{"Evil":200}},
 {"name":"Evil Incarnate","maxXp":100,"effect":0.0001,"description":"Ability XP","group":"Advanced dark magic","tile":3,"requirements":{"Evil":300}}
];
// Angelic counterparts use the same thresholds and effects as the advanced Evil skills.
for(const [name,mirror,art] of [
 ['Sacred Knowledge','Dark Knowledge','Divine Blessing'],
 ['Celestial Influence','Void Influence',"Angel's Guidance"],
 ['Eternal Vigil','Time Loop','Pure Heart'],
 ['Grace Incarnate','Evil Incarnate','Bountiful Grace']
]){
 const source=voidCatalog.find(entry=>entry.name===mirror);
 entries[name]={...source,name,effect:mirror==='Void Influence'?0.0003:source.effect,group:'Advanced Angelic',tile:entries[art].tile,requirements:{Angelic:mirror==='Void Influence'?100:source.requirements.Evil}};
}
entries['Infernal Influence']={name:'Infernal Influence',maxXp:100,effect:0.0003,description:'All XP',group:'Advanced dark magic',tile:entries['Dark influence'].tile,requirements:{Evil:100}};
const pathResource={'Dark magic':'Evil','Advanced dark magic':'Evil','Light magic':'Angelic','Advanced Angelic':'Angelic','Void Manipulation':'Void'};
function ownsSkillPath(s,group){
 const key=pathResource[group];
 return !key||(s[key]>0&&(key!=='Void'||s.voidHeart));
}
for(const entry of voidCatalog)entries[entry.name]=entry;
// Paired alignment rewards share their economy and unlock thresholds.
for(const [side,home,relic,homeTile,relicTile] of [
 ['Evil','Ashen keep','Obsidian seal',0,2],
 ['Angelic','Dawn sanctuary','Ivory seal',1,3]
]){
 entries[home]={name:home,group:'Properties',prerequisite:'Mansion',side,tile:homeTile,expense:40000000,effect:215,requirements:{[side]:1,Coins:4000000000}};
 entries[relic]={name:relic,group:'Misc',prerequisite:'Library',side,tile:relicTile,expense:15000000,effect:1.75,description:side+' skill XP',requirements:{[side]:25,Coins:1500000000}};
}
entries['Alignment Resonance']={
 name:'Alignment Resonance',group:'Advanced arcana',tile:entries['Meditation'].tile,
 maxXp:100,effect:0.2,description:'Alignment gain',requirements:{Archmage:25}
};
for(const [name,group,art,rank,required,expense,effect,description] of [
 ['Astral tower','Properties','Small palace','Astral scholar',20,60000000,260,'Happiness'],
 ['Celestial citadel','Properties','Grand palace','Archmage',20,1000000000,330,'Happiness'],
 ['Planar sanctum','Properties','Mansion','Chronomancer',35,5000000000,420,'Happiness'],
 ['Star chart','Misc','Book','Astral scholar',10,30000000,1.2,'Advanced Magic skill XP'],
 ['Astral lens','Misc','Sapphire charm','Archmage',10,400000000,1.35,'Advanced Magic skill XP'],
 ['Chronometer','Misc','Study desk','Chronomancer',15,1500000000,1.5,'Advanced Magic skill XP']
]){
 entries[name]={name,group,tile:entries[art].tile,rank,expense,effect,description,requirements:{[rank]:required,Coins:100*expense}};
}
for(const e of Object.values(entries)){
 if(e.rank)e.prerequisite=e.group==='Properties'?'Mansion':'Library';
 if(voidShopItem(e)){
  e.prerequisite=e.group==='Void properties'?'Planar sanctum':'Chronometer';
  e.secondaryPrerequisite=e.group==='Void properties'?'Chronometer':'Planar sanctum';
 }
}
const catalog = Object.values(entries);
function newLife() {
  return {days:5110, coins:0, job:'Beggar', skill:'Concentration', home:'Homeless',
    equipment:{}, acquiredBasics:{}, shopEarnings:{}, levels:{}, xp:{}, unlocked:{}, memory:{}, hero:'', life:1,
    voidEconomyVersion:2, voidEconomyReview:false, voidPath:false, voidHeart:false, heartPair:false, superHeart:false,  Void:0, Evil:0, Angelic:0, orbs:{}, finished:false, paused:false, warp:true, devSpeed:1, clock:Date.now()};
}
let state = newLife();
try {const loaded=JSON.parse(localStorage.getItem(saveKey));if(loaded){Object.assign(state,loaded);state.voidEconomyVersion=loaded.voidEconomyVersion||0}} catch {}
function removeOrbTraining(s){
 for(const name of ['Good Orb','Evil Orb']){
   if(s.skill===name)s.skill='Concentration';
   for(const key of ['levels','xp','memory','unlocked'])if(s[key])delete s[key][name];
 }
}
function migrateOldVoidTasks(s){
 if(s.job==='Adept Mage')s.job='Astral scholar';
 for(const key of ['xp','levels','memory','unlocked']){
   const values=s[key];
   if(values&&Object.hasOwn(values,'Adept Mage')){
     values['Astral scholar']=key==='unlocked'?true:Math.max(values['Astral scholar']||0,values['Adept Mage']);
     delete values['Adept Mage'];
   }
 }
 const aliases={'Rift keeper':'Corrupted','Rift scout':'Void Slave','Breach warden':'Void Fiend','Void regent':'Abyss God','Rift weaving':'Void Amplification','Void resonance':'Mind Seize','Void attunement':'Absolute Wish','Timelessness':'Astral Body','Void Heart':'Void Embodiment','Watch hut':'Town Ruler','Veiled cloister':'City Ruler','Chasm keep':'Nation Ruler'};
 for(const [old,name] of Object.entries(aliases)){
   for(const field of ['levels','xp','memory']){
     const data=s[field];if(data&&Object.hasOwn(data,old)){data[name]=Math.max(data[name]||0,data[old]);delete data[old]}
   }
   if(s.unlocked)delete s.unlocked[old];
   if(s.job===old)s.job='Beggar';
   if(s.skill===old)s.skill='Concentration';
   if(s.home===old)s.home='Homeless';
 }
}
function retireCity(s){
 const retired=['Night courier','Relay technician','Grid engineer','Neural link','Circuit design','Life support','Transit bunk','Skyline apartment'];
 if(s.crossedRift===true){
   for(const [field,fallback] of [['job','Beggar'],['skill','Concentration'],['home','Homeless']]){
     if(retired.includes(s[field]))s[field]=fallback;
   }
   for(const field of ['levels','xp','memory','equipment','unlocked']){
     if(s[field])for(const name of retired)delete s[field][name];
   }
 }
 delete s.crossedRift;delete s.chrono;
}
function migrateShop(s){
 s.acquiredBasics??={};
 s.shopEarnings??={};
 if(s.home==='Mansion')s.acquiredBasics.Mansion=true;
 if(s.equipment?.Library)s.acquiredBasics.Library=true;
 // Honour previously earned Void shop access when loading an existing life.
 if(catalog.some(e=>voidShopItem(e)&&(s.unlocked?.[e.name]||s.home===e.name||s.equipment?.[e.name]))){s.acquiredBasics['Planar sanctum']=true;s.acquiredBasics.Chronometer=true}
 for(const [group,previous] of [['Void properties','Planar sanctum'],['Void equipment','Chronometer']]){
  if(s.home===previous||s.equipment?.[previous]||catalog.some(e=>e.group===group&&(s.unlocked?.[e.name]||s.home===e.name||s.equipment?.[e.name])))s.acquiredBasics[previous]=true;
 }
 for(const e of catalog){
   if(shopPrerequisites(e).every(n=>s.acquiredBasics[n]))continue;
   delete s.unlocked?.[e.name];
   if(s.home===e.name)s.home='Homeless';
   delete s.equipment?.[e.name];
 }
}
function migrateVoid(s){
 migrateShop(s);
 const promotion=entries['Legendary knight'].requirements;
 if(Object.entries(promotion).some(([name,required])=>(s.levels?.[name]||0)<required)){
   delete s.unlocked?.['Legendary knight'];
   if(s.job==='Legendary knight')s.job='Beggar';
 }
 delete s.happinessUntil;delete s.acceleratingUntil;
 migrateOldVoidTasks(s);
 removeOrbTraining(s);
 retireCity(s);
 if(s.orbs?.Void){s.voidHeart=true;delete s.orbs.Void}
 if(s.voidHeart){
   s.voidPath=true;
   delete s.orbs.Evil;delete s.orbs.Angelic;
 }else if(s.orbs?.Evil&&s.orbs.Angelic){
   s.voidPath=true;s.finished=false;

 }
 if(entries[s.skill]?.group==='Void Manipulation'&&(!s.voidHeart||Object.entries(entries[s.skill].requirements).some(([key,target])=>(key==='Void'?s.Void:(s.levels?.[key]||0))<target)))s.skill='Concentration';
 if(entries[s.skill]&&!ownsSkillPath(s,entries[s.skill].group))s.skill='Concentration';
 return s;
}
migrateVoid(state);
function level(name){return state.levels[name] || 0}
function threshold(name){return thresholdAt(name,level(name))}
function thresholdAt(name,l){
 const entry=entries[name];
 const extended=entry.group==='Void Manipulation'||entry.group==='Advanced arcana'||entry.group==='The Void';
 const transition=entry.income?200:2000;
 const growth=extended?1.01**Math.min(l,transition)*1.003**Math.max(0,l-transition):1.01**l;
 return Math.round(entry.maxXp*(l+1)*growth);
}
function effect(name){
  const l=level(name), log=Math.log1p(l);
  if(name==='Alignment Resonance')return 1+entries[name].effect*l/(250+l);
  if(['Bargaining','Intimidation','Healing Aura','Brainwashing','Abyss Manipulation'].includes(name))return Math.max(.1,1-log/Math.log(7)/10);
  if(['Immortality','Super immortality'].includes(name))return 1+log/Math.log(33);
  if(name==='Temporal Dimension')return 1+1000*entries[name].effect*Math.log1p(l/1000);
  if(name==='Time warping')return 1+log/Math.log(13);
  if(['Blood meditation','Spiritual Meditation'].includes(name))return l*entries[name].effect;
  return 1+l*entries[name].effect;
}
const item=n=>state.equipment[n] ? entries[n].effect : 1;
const happy=()=>entries[state.home].effect*effect('Meditation')*item('Butler')/effect('Mind Seize');
const age=()=>Math.floor(state.days/365);
const voidXpMultiplier=()=>state.voidHeart?1+state.Void:1;
const voidIncomeMultiplier=()=>state.voidHeart?Math.sqrt(1+state.Void):1;
const heartXpMultiplier=()=>state.voidHeart?state.life*(state.superHeart?2:1):1;
const lifespan=()=>70*effect('Immortality')*effect('Super immortality')*effect('Astral Body')*effect('Ceaseless Abyss');
const dead=()=>state.days>=lifespan()*365;
function rate(n,loadout=state){
  const item=name=>loadout.equipment[name]?entries[name].effect:1;
  const happy=()=>entries[loadout.home].effect*effect('Meditation')*item('Butler')/effect('Mind Seize');
  const e=entries[n];
  // Remastered adds a constant x3 to every task XP multiplier list (1.9.1).
  let gain=30*voidXpMultiplier()*heartXpMultiplier()*(1+(state.memory[n]||0)/10)*happy()*effect('Dark influence')*effect('Demon training')*effect('Divine Blessing')*effect("Angel's Guidance");
  if(e.income)gain*=effect('Productivity')*item('Personal squire');
  else gain*=effect('Concentration')*item('Book')*item('Study desk')*item('Library')*(state.orbs.Evil?5:1)*(state.orbs.Angelic?5:1);
  if(e.group==='Military')gain*=effect('Battle tactics')*item('Steel longsword')*(state.hero==='Isabella'?1.1:1);
  if(e.group==='The Arcane Association'||(e.group==='Advanced arcana'&&e.income))gain*=effect('Mana control')*(state.hero==='Magnus'?1.1:1);
  gain*=(state.voidHeart&&state.Void>=1?effect('Void Influence'):1)*effect('Celestial Influence')*effect('Infernal Influence');
  if(e.income)gain*=effect('Dark Knowledge')*effect('Sacred Knowledge');
  else gain*=effect('Void Symbiosis')*item('Void Blade')*effect('Evil Incarnate')*effect('Grace Incarnate');
  if(e.group==='Advanced arcana'&&!e.income)gain*=item('Star chart')*item('Astral lens')*item('Chronometer');
  if(e.group==='The Void')gain*=effect('Void Amplification')*item('Void Armor')*item('Void Dust');
  if(e.group==='Advanced dark magic')gain*=state.Evil;
  if(e.group==='Fundamentals')gain*=item("Mind's Eye");
  if(e.group==='Magic'||(e.group==='Advanced arcana'&&!e.income))gain*=item('Observatory');
  if(e.group==='Void Manipulation')gain*=Math.max(1,state.Void)*item('Void Necklace')*item('Void Orb');
  if(n==='Strength')gain*=effect('Muscle memory')*item('Dumbbells');
  if(e.group==='Magic'||(e.group==='Advanced arcana'&&!e.income))gain*=item('Sapphire charm');
  if(pathResource[e.group]==='Evil')gain*=item('Obsidian seal');
  if(pathResource[e.group]==='Angelic')gain*=item('Ivory seal');
  if(e.group==='Dark magic')gain*=state.Evil;
  if(e.group==='Light magic'||e.group==='Advanced Angelic')gain*=state.Angelic;
  return Math.round(gain);
}
function pay(n){return Math.round(entries[n].income*voidIncomeMultiplier()*(['Advanced arcana','The Arcane Association','The Void'].includes(entries[n].group)?effect('All Seeing Eye'):1)*(1+Math.log10(level(n)+1))*effect("Demon's wealth")*effect('Bountiful Grace')*(entries[n].group==='Military'?effect('Strength'):1))}
function price(n){return Math.round(entries[n].expense*effect('Bargaining')*effect('Intimidation')*effect('Healing Aura')*effect('Brainwashing')*effect('Abyss Manipulation'))}
function upkeep(){return Object.keys(state.equipment).reduce((sum,n)=>sum+price(n),price(state.home))}
function normalizeLoadoutPreference(preference){
 const property=preference?.home;
 const home=typeof property==='string'&&Object.hasOwn(entries,property)&&['Properties','Void properties'].includes(entries[property].group)?property:'Homeless';
 const gear=Array.isArray(preference?.gear)?preference.gear:[];
 return {home,gear:[...new Set(gear.filter(name=>typeof name==='string'&&Object.hasOwn(entries,name)&&['Misc','Void equipment'].includes(entries[name].group)))]};
}
function canRestoreLoadout(){return state.voidHeart||Boolean(state.orbs.Evil||state.orbs.Angelic)}
function loadoutPreference(){
 return normalizeLoadoutPreference(state.loadoutPreference??{home:state.home,gear:Object.keys(state.equipment)});
}
function recordShopSelection(name){
 if(catalog.some(e=>e.prerequisite===name)&&(state.home===name||state.equipment[name]))state.acquiredBasics[name]=true;
}
function rememberLoadoutChoice(){
 // Current purchases and the explicitly saved plan are independent.
 if(!canRestoreLoadout())state.loadoutPreference=normalizeLoadoutPreference({home:state.home,gear:Object.keys(state.equipment)});
 loadoutNotice='';
}
let loadoutNotice='';
function saveLoadoutPlan(){
 if(!canRestoreLoadout()||dead())return;
 state.loadoutPreference=normalizeLoadoutPreference({home:state.home,gear:Object.keys(state.equipment)});
 loadoutNotice='Saved current property and equipment as your plan.';
}
function loadoutRestorePanel(){
 if(!canRestoreLoadout())return '';
 const preference=loadoutPreference();
 return '<section class="card"><h3>Remembered loadout</h3><p>Property · '+preference.home+'<br>Equipment · '+(preference.gear.join(', ')||'None')+'</p>'+
 '<p>Equipping items changes this life only. Save current loadout replaces this plan.</p>'+
 (dead()?'<p>Restore or save a plan in your next life.</p>':button('restore-loadout','Restore affordable loadout')+' '+button('save-loadout','Save current loadout'))+
 '<p role="status">'+loadoutNotice+'</p></section>';
}
function restoreAffordableLoadout(){
 if(!canRestoreLoadout()||dead())return;
 const {home,gear}=loadoutPreference();
 const income=pay(state.job);let cost=upkeep();
 const restored=[],locked=[],unaffordable=[];
 for(const name of [home,...gear]){
  const property=name===home;
  if(property?state.home===name:state.equipment[name])continue;
  const missing=remaining(name);
  if(missing.length){locked.push(name+' ('+missing.join(', ')+')');continue}
  const nextCost=cost+price(name)-(property?price(state.home):0);
  if(nextCost>=income){unaffordable.push(name+' (would leave '+fmt(income-nextCost)+' net/day)');continue}
  if(property)state.home=name;else state.equipment[name]=true;
  cost=nextCost;recordShopSelection(name);restored.push(name);
 }
 loadoutNotice=[restored.length?'Restored · '+restored.join(', '):'No additional items restored.',
  locked.length?'Locked · '+locked.join('; '):'',unaffordable.length?'Unaffordable · '+unaffordable.join('; '):''].filter(Boolean).join(' ');
}
const recentGains=new Map();
let showLevelFeedback=true;
try{showLevelFeedback=localStorage.getItem('pk-level-feedback')!=='off'}catch{}
function levelGainLabel(name){
 const gain=recentGains.get(name);
 if(!showLevelFeedback||!gain||gain.life!==state.life||Date.now()-gain.time>1800)return '';
 const previous=state.memory[name]||0;
 return previous>0&&gain.from<=previous&&level(name)>previous?'Past life surpassed':'+'+(level(name)-gain.from)+' Lv.';
}
function gain(n,amount){
  const from=level(n);
  state.xp[n]=(state.xp[n]||0)+amount;
  while(state.xp[n]>=threshold(n)){state.xp[n]-=threshold(n);state.levels[n]=level(n)+1}
  if(showLevelFeedback&&level(n)>from&&!document.hidden){
    const last=recentGains.get(n),now=Date.now();
    const start=last&&last.life===state.life&&now-last.time<300?last.from:from;
    recentGains.set(n,{from:start,life:state.life,time:now});
  }
}
const shopEntries=catalog.filter(e=>e.expense!==undefined);
function shopPrerequisites(e){return [e.prerequisite,e.secondaryPrerequisite].filter(Boolean)}
function voidShopItem(e){return e.group==='Void properties'||e.group==='Void equipment'}
function voidMilestoneRequirements(e){
 if(!voidShopItem(e))return [];
 return Object.entries(e.requirements).filter(([key])=>key!=='Coins').flatMap(([key,target])=>{
  const current=key==='Void'?state.Void:level(key);
  return current>=target?[]:[key+' '+fmt(current)+' / '+fmt(target)];
 });
}
function shopTier(e){return voidShopItem(e)?3:e.rank?2:e.side?1:0}
function shopThreshold(e){
 if(!voidShopItem(e))return e.requirements.Coins;
 const base=entries[e.prerequisite].requirements.Coins;
 return base+Math.round((e.requirements.Coins-base)*price(e.name)/e.expense);
}
// Shop tracks advance through actual earned income and their progression requirements.
const shopTracks=[
 {items:shopEntries.filter(e=>e.rank&&e.group==='Properties')},
 {items:shopEntries.filter(e=>e.rank&&e.group==='Misc')},
 {items:shopEntries.filter(e=>e.group==='Void properties')},
 {items:shopEntries.filter(e=>e.group==='Void equipment')}
];
function creditShopEarnings(income,seconds){
 for(const track of shopTracks){
   const tier=track.items.findIndex(e=>!state.unlocked[e.name]);
   if(tier<0)continue;
   const next=track.items[tier];
   if(!shopPrerequisites(next).every(n=>state.acquiredBasics[n]))continue;
   if(voidShopItem(next)?(!state.voidHeart||voidMilestoneRequirements(next).length):level(next.rank)<next.requirements[next.rank])continue;
   const target=shopThreshold(next);
   const credit=income;
   state.shopEarnings[next.name]=Math.min(target,(state.shopEarnings[next.name]||0)+credit);
 }
}
function recordShopUnlocks(){
 for(const e of shopEntries){
   if(state.unlocked[e.name]||(voidShopItem(e)&&!state.voidHeart))continue;
   remaining(e.name);
 }
}
function nextVoidShop(){
 const lines=[];
 for(const [group,label] of [['Void properties','Next property'],['Void equipment','Next equipment']]){
   const next=shopEntries.find(e=>e.group===group&&remaining(e.name).length);
   if(!next)continue;
   const missing=shopPrerequisites(next).filter(n=>!state.acquiredBasics[n]);
   const requirements=missing.length?missing.map(n=>{
     const unmet=remaining(n);
     return 'Shop · '+(unmet.length?n+' · '+unmet.join(', '):'equip '+n);
   }):remaining(next.name);
   lines.push('<p>'+label+' · <b>'+next.name+'</b> · '+entryReward(next)+'<br>'+requirements.join('<br>')+'</p>');
 }
 return lines.length?'<section class="card"><h3>Void shop unlocks</h3>'+lines.join('')+'</section>':'';
}
function remaining(n){
  const prerequisites=shopPrerequisites(entries[n]).filter(key=>!state.acquiredBasics[key]);
  if(prerequisites.length)return prerequisites.map(key=>key+' required');
  const side=entries[n].side;
  if(side&&state[side]<entries[n].requirements[side])return [side+' '+formatVoid(state[side])+' / '+entries[n].requirements[side]];
  if(!ownsSkillPath(state,entries[n].group))return [pathResource[entries[n].group]+' required'];
  const voidSkill=entries[n].group==='Void Manipulation';
  if(!voidSkill&&state.unlocked[n])return [];
  const entry=entries[n];
  if(entry.rank||voidShopItem(entry)){
    if(voidShopItem(entry)&&!state.voidHeart)return ['Void Heart required'];
    const milestones=voidMilestoneRequirements(entry);if(milestones.length)return milestones;
    const earned=state.shopEarnings[n]||0,target=shopThreshold(entry);
    if(earned<target)return ['Income progress '+fmt(earned)+' / '+fmt(target)];
  }
  const missing=Object.entries(entries[n].requirements).flatMap(([key,target])=>{
    if(key==='Coins')target=shopThreshold(entries[n]);
    const value=key==='Age'?age():key==='Coins'?state.coins:['Void','Evil','Angelic'].includes(key)?state[key]:level(key);
    return value>=target?[]:[key+' '+(key==='Coins'?fmt(value):Math.floor(value).toLocaleString())+'/'+(key==='Coins'?fmt(target):target.toLocaleString())];
  });
  if(!voidSkill&&!missing.length)state.unlocked[n]=true;
  return missing;
}
function step(days){
  days=Math.min(days,Math.max(0,lifespan()*365-state.days));
  if(!days||state.finished)return;
  recordShopUnlocks();
  const jobRate=rate(state.job),skillRate=rate(state.skill),net=pay(state.job)-upkeep();
  creditShopEarnings(pay(state.job)*days,days/daysPerSecond(Date.now())*state.devSpeed);
  state.days+=days;state.coins+=net*days;
  if(state.coins<0){
    const fallback='Homeless';
    const released=[...(state.home!==fallback?[state.home]:[]),...Object.keys(state.equipment)];
    state.coins=0;state.home=fallback;state.equipment={};
    if(released.length)upkeepNotice='Insufficient funds for upkeep. Released: '+released.join(', ')+'.';
  }
  gain(state.job,jobRate*days);gain(state.skill,skillRate*days);
  recordShopUnlocks();
}
function embraceLabel(path,gain){return 'Embrace '+path+' (+'+gain.toFixed(2)+')'}
function alignmentPayout(base){return roundVoid(base*effect('Alignment Resonance'))}
function alignmentGain(side){return alignmentPayout(side==='Evil'?(effect('Evil control')+effect('Blood meditation')):(effect('Pure Heart')+effect('Spiritual Meditation')))}
// Bank in hundredths so small payouts accumulate exactly at relic thresholds.
function roundVoid(value){return Number(value.toFixed(2))}
function formatVoid(value){return value.toLocaleString(undefined,{maximumFractionDigits:2})}
const voidInfluencePayoutLevels=[100,250,500,1000];
function voidInfluencePayout(){
 return state.voidHeart&&state.Void>=1?voidInfluencePayoutLevels.filter(target=>level('Void Influence')>=target).length:0;
}
function voidGain(){
 return state.voidHeart?alignmentPayout((1+voidInfluencePayout()+level('Absolute Wish')*0.025+level('Void Embodiment')*entries['Void Embodiment'].effect)*(state.superHeart?2:1)):0;
}
// All levels are earned in the life in which the relic is claimed.
function relicRequirements(path){
 if(path==='Second Heart')return [['Age',age(),350],['Abyss God',level('Abyss God'),350],...voidCatalog.filter(e=>e.group==='Void Manipulation').map(e=>[e.name,level(e.name),e.name==='Abyss Manipulation'?100:50]),['Void',state.Void,1600]];
 if(path==='Void')return [['End of this life',Number(dead()),1],['Evil Orb',Number(!!state.orbs.Evil),1],['Angelic Orb',Number(!!state.orbs.Angelic),1]];
 const group=path==='Evil'?'Dark magic':'Light magic';
 const advanced=path==='Evil'?'Advanced dark magic':'Advanced Angelic';
 return [['Age',age(),300],[path,state[path],400],...catalog.filter(e=>e.group===group||e.group===advanced).map(e=>[e.name,level(e.name),["Demon's wealth",'Bountiful Grace','Evil Incarnate','Grace Incarnate'].includes(e.name)?100:50])];
}
function relicReady(path){return relicRequirements(path).every(([,current,target])=>current>=target)}
function relicProgress(path){
 const name=path==='Void'?'Void Heart':path==='Second Heart'?'Second Void Heart':path+' Orb';
 return '<section class="card"><h3>'+name+' requirements</h3><ul>'+relicRequirements(path).map(([label,current,target])=>'<li>'+(current>=target?'✓ ':'')+label+' · '+(label.includes('Void')?formatVoid(current):fmt(current))+' / '+target+'</li>').join('')+'</ul></section>';
}
function choices(){

  if(state.voidPath&&state.heartPair&&!state.superHeart)return ['Super Void Heart'];
  if(age()<65)return [];
  if(state.voidPath&&state.voidHeart&&!state.superHeart&&relicReady('Second Heart'))return ['Second Heart','Embrace Void','Rebirth'];
  if(state.voidPath){
    const actions=['Rebirth'];
    if(state.voidHeart&&age()>=200)actions.unshift('Embrace Void');
    if(!state.voidHeart&&relicReady('Void'))actions.unshift('Void Heart');
    return actions;
  }
  
  const actions=['Rebirth'];

  if(age()>=200){
    const side=state.Evil?'Evil':state.Angelic?'Angelic':null;
    if(side){actions.push(side);if(!state.orbs[side]&&relicReady(side))actions.push(side+' orb')}
    else for(const path of ['Evil','Angelic'])if(!state.orbs[path])actions.push(path);
  }
  return actions;
}
function reset(action){
  if(!choices().includes(action))return;
  if(action==='Super Void Heart'){state.superHeart=true;state.heartPair=false;return}

  let {hero,life,Evil,Angelic,orbs}=state;
  const firstOrb=action.endsWith(' orb')&&!canRestoreLoadout();
  const preference=loadoutPreference();
  loadoutNotice='';
  const memory={};
  if(action==='Rebirth'){
    Object.assign(memory,state.levels);
  }
  else if(action==='Evil'){Evil+=alignmentGain('Evil');Angelic=0}
  else if(action==='Angelic'){Angelic+=alignmentGain('Angelic');Evil=0}
  if(action==='Embrace Void')state.Void=roundVoid(state.Void+voidGain());
  else if(action==='Second Heart')state.heartPair=true;
  else if(action==='Void Heart'){state.voidHeart=true;orbs={};Evil=0;Angelic=0}
  else if(action.endsWith(' orb')){orbs={...orbs,[action.split(' ')[0]]:true};Evil=0;Angelic=0}
  state={...newLife(),hero,heartPair:state.heartPair,superHeart:state.superHeart,Void:state.Void,voidHeart:state.voidHeart,voidPath:state.voidPath||Boolean(orbs.Evil&&orbs.Angelic),devSpeed:state.devSpeed,life:life+1,Evil,Angelic,orbs,memory,loadoutPreference:preference};
  if(firstOrb)upkeepNotice='Orb earned · ×5 skill XP. Remembered loadout unlocked in Shop: inspect your saved plan, restore affordable items, or save a new plan.';
}
function save(){if(launchView!=='playing')return;try{localStorage.setItem(saveKey,JSON.stringify(state))}catch{statusText='Save unavailable in this browser.'}}
let lastDeathShown=null;
let upkeepNotice='',idleNotice='';
function reviewVoidEconomy(){
 if(state.voidEconomyVersion<2){
  state.voidEconomyVersion=2;
  const repriced=e=>e.rank||voidShopItem(e);
  const hasLateUpkeep=repriced(entries[state.home])||Object.keys(state.equipment).some(n=>repriced(entries[n]));
  if(hasLateUpkeep&&!dead()&&upkeep()>pay(state.job)){
   state.paused=true;state.voidEconomyReview=true;state.clock=Date.now();
  }
 }
 if(state.voidEconomyReview)upkeepNotice='Game paused: Late-game upkeep has changed. Review your property and equipment costs, then resume.';
}

let launchView='menu';
let tab='Jobs',chosen='Magnus',pending='',statusText='';
const screen=document.querySelector('#screen');
const numberUnits=['Million','Billion','Trillion','Quadrillion','Quintillion','Sextillion','Septillion','Octillion','Nonillion','Decillion','Undecillion','Duodecillion','Tredecillion','Quattuordecillion','Quindecillion','Sexdecillion','Septendecillion','Octodecillion','Novemdecillion','Vigintillion'];
const namedNumber=new Intl.NumberFormat('en',{maximumFractionDigits:2});
function fmt(value){
 if(Math.abs(value)<1e6)return Math.floor(value).toLocaleString();
 let unit=Math.min(numberUnits.length-1,Math.floor(Math.log10(Math.abs(value))/3)-2);
 let scaled=value/10**(6+unit*3);
 if(Math.abs(Number(scaled.toFixed(2)))>=1000&&unit<numberUnits.length-1){unit++;scaled=value/10**(6+unit*3)}
 return namedNumber.format(scaled)+' '+numberUnits[unit];
}
function pathTheme(){
 if(state.voidHeart)return 'void';
 if(state.voidPath)return '';
 if(state.Evil)return 'evil';
 if(state.Angelic)return 'angelic';
 return '';
}
let alignmentUI=true;
try{alignmentUI=localStorage.getItem('pk-alignment-ui')!=='off'}catch{}

function sprite(i,size=54){
 return '<span aria-hidden="true" class="sprite" style="width:'+size+'px;height:'+size+'px;background-size:'+size*10+'px '+size*atlasRows+'px;background-position:'+(-size*(i%10))+'px '+(-size*Math.floor(i/10))+'px"></span>';
}
const advancedArtNames=['Astral tower','Celestial citadel','Planar sanctum','Star chart','Astral lens','Chronometer','Alignment Resonance'];
function advancedArt(name){
 const tile=advancedArtNames.indexOf(name);
 return '<span aria-hidden="true" class="sprite" style="width:54px;height:54px;background-image:url(./advanced-magic.webp);background-size:378px 54px;background-position:'+(-54*tile)+'px 0"></span>';
}
function alignmentArt(tile){
 return '<span aria-hidden="true" class="sprite" style="width:54px;height:54px;background-image:url(./alignment-shop.webp);background-size:108px 108px;background-position:'+(-54*(tile%2))+'px '+(-54*Math.floor(tile/2))+'px"></span>';
}
function catalogArt(entry){
 const index=voidCatalog.indexOf(entry);
 return '<span aria-hidden="true" class="sprite" style="width:54px;height:54px;background-image:url(./void-catalog.webp);background-size:432px 270px;background-position:'+(-54*(index%8))+'px '+(-54*Math.floor(index/8))+'px"></span>';
}
function voidArt(tile,size,label){
 return '<span role="img" aria-label="'+label+'" style="display:inline-block;flex:none;border-radius:6px;width:'+size+'px;height:'+size+'px;background:url(./void-icons.webp) '+(tile%3*50)+'% '+(Math.floor(tile/3)*50)+'%/300% 300%"></span>';
}
function heartMilestoneArtwork(title){
 if(state.superHeart)return '<img src="./super-void-heart.webp" alt="Fused obsidian Heart with interwoven arteries and one violet core" width="166" height="166" style="display:block;max-width:100%;height:auto">';
 if(state.heartPair)return '<img src="./void-heart-pair.webp" alt="Two separate Void Hearts" width="166" height="166" style="display:block;max-width:100%;height:auto">';
 return voidArt(8,90,title);
}
function portrait(){
 if(dead()&&state.voidHeart){
   const position=state.hero==='Isabella'?'right':'left';
   return '<span role="img" aria-label="'+state.hero+' · Void skeleton" style="display:inline-block;flex:none;width:76px;height:76px;border-radius:5px;background:url(./void-skeletons.webp) '+position+' center/200% 100%"></span>';
 }
 if(state.voidHeart){
   const years=age(),stage=years>=100?4:years>=65?3:years>=45?2:years>=30?1:0;
   const row=state.hero==='Isabella'?100:0;
   return '<span role="img" aria-label="'+state.hero+' · Void · age '+years+'" style="display:inline-block;flex:none;width:76px;height:76px;border-radius:5px;background:url(./void-forms.svg) '+(stage*25)+'% '+row+'%/500% 200%"></span>';
 }
 const alignment=state.Evil?'_evil':state.Angelic?'_angelic':'';
 const years=age();
 if(!dead() && years>=100 && !alignment){
   const variant=state.hero==='Isabella'?' isabella-100':'';
   return '<span role="img" aria-label="'+state.hero+', age '+years+'" class="centenarian'+variant+'"></span>';
 }
 const stage=dead()?'dead':years>=100?120:years>=65?60:years>=45?45:years>=30?30:14;
 const prefix='avatar_'+state.hero.toLowerCase()+'_';
 const tile=artIndex[prefix+stage+alignment]??artIndex[prefix+stage];
 return sprite(tile,76);
}
function button(action,label,selected=false){
 const isToggle=['tab','devSpeed','warp'].includes(action.split(':')[0]);
 const pressed=isToggle?' aria-pressed="'+Boolean(selected)+'"':'';
 return '<button data-act="'+action+'" class="'+(selected?'on':'')+'"'+pressed+'>'+label+'</button>';
}
function meter(n){
 const fraction=(state.xp[n]||0)/threshold(n);
 return '<div class="bar xp-track" data-meter="'+n+'"><i style="transform:scaleX('+fraction+')"></i></div>';
}
function daysPerSecond(now){
 const rested=now<(state.restedUntil||0)?state.restedSpeed:1;
 return 5*state.devSpeed*rested*(state.warp?effect('Time warping')*effect('Temporal Dimension')*effect('Time Loop')*effect('Eternal Vigil'):1);
}

let animatedBars=[], clockLabel, coinLabel, animationId;
function bindMotion(){
 if(!screen.querySelectorAll)return;
 animatedBars=Array.from(screen.querySelectorAll('[data-meter]')).filter(el=>{
   const n=el.dataset.meter;
   return n===state.job||n===state.skill;
 }).map(el=>{
   const n=el.dataset.meter;
   return {el,n,speed:rate(n),maximum:threshold(n)};
 });
 clockLabel=screen.querySelector('[data-clock]');
 coinLabel=screen.querySelector('[data-coins]');
}
function paintMotion(timestamp){
 if(!clockLabel)return;
 const now=Date.now();
 const elapsed=state.paused||dead()||state.finished?0:Math.max(0,Math.min(1,(now-state.clock)/1000));
 const days=Math.min(elapsed*daysPerSecond(now),Math.max(0,lifespan()*365-state.days));
 const date=state.days+days;
 clockLabel.textContent='Age '+Math.floor(date/365)+' · '+Math.floor(date%365)+' days';
 coinLabel.textContent=fmt(Math.max(0,state.coins+days*(pay(state.job)-upkeep())));
 for(const {el,n,speed,maximum} of animatedBars){
   let progress=(state.xp[n]||0)+days*speed;
   let limit=maximum, shownLevel=level(n);
   while(progress>=limit){
     progress-=limit;
     shownLevel++;
     limit=thresholdAt(n,shownLevel);
   }
   const label=el.previousElementSibling;
   if(label)label.textContent='Lv. '+shownLevel;
   el.firstElementChild.style.transform='scaleX('+progress/limit+')';
 }
}
function scheduleMotion(){
 if(typeof requestAnimationFrame==='undefined'||document.hidden||animationId!=null)return;
 const frame=t=>{
   animationId=undefined;
   if(document.hidden)return;
   paintMotion(t);
   if(state.hero&&!state.paused&&!dead()&&!state.finished)animationId=requestAnimationFrame(frame);
 };
 animationId=requestAnimationFrame(frame);
}
function showAdvancedMagic(){
 return (level('Chairman')>=120&&level('Super immortality')>=10)||catalog.some(e=>e.group==='Advanced arcana'&&(state.job===e.name||state.skill===e.name||state.unlocked[e.name]||level(e.name)>0));
}
function entryReward(entry){
 if(entry.income)return fmt(pay(entry.name))+' coins/day at level '+level(entry.name);
 if(entry.expense!==undefined)return '×'+entry.effect+' '+(entry.description||'Happiness');
 if(entry.name==='Mind Seize')return 'Trades Happiness for later Void jobs';
 return entry.description;
}
function projectedShopNet(entry,action){
 const cost=price(entry.name);
 const change=action==='home'?((state.home===entry.name?0:cost)-price(state.home)):state.equipment[entry.name]?-cost:cost;
 const net=pay(state.job)-upkeep()-change;
 return (net>=0?'+':'−')+fmt(Math.abs(net))+' net/day'+(net<0?' · savings last '+(state.coins/-net<1?'less than one game day':fmt(Math.floor(state.coins/-net))+' game days'):'');
}
function previewLoadout(entry,action){
 const equipment={...state.equipment};let home=state.home;
 if(action==='home')home=home===entry.name?'Homeless':entry.name;
 else if(equipment[entry.name])delete equipment[entry.name];else equipment[entry.name]=true;
 return {home,equipment};
}
function shopTrainingPreview(entry,action){
 const preview=previewLoadout(entry,action);
 return [state.job,state.skill].map(name=>{
  const before=rate(name),after=rate(name,preview);
  return before===after?'':name+' XP '+fmt(before)+' → '+fmt(after)+'/day';
 }).filter(Boolean).join(' · ');
}
function upgradeOpportunity(){
 if(dead())return '';
 const candidates=shopEntries.filter(e=>!remaining(e.name).length&&e.name!==state.home&&!state.equipment[e.name]);
 const useful=candidates.find(e=>{
  const action=['Properties','Void properties'].includes(e.group)?'home':'gear';
  const preview=previewLoadout(e,action);
  const cost=Object.keys(preview.equipment).reduce((sum,n)=>sum+price(n),price(preview.home));
  return cost<pay(state.job)&&[state.skill,state.job].some(name=>rate(name,preview)>rate(name));
 });
 if(!useful)return '';
 const preview=previewLoadout(useful,['Properties','Void properties'].includes(useful.group)?'home':'gear');
 const targets=[state.skill,state.job].filter(name=>rate(name,preview)>rate(name));
 return '<p>Before resetting · '+jumpButton(useful.name)+' can improve '+targets.join(' and ')+' training this life.</p>';
}
function jumpButton(name,label=name){return '<button class="text-link" title="'+label+'" data-act="jump:'+name+'">'+label+'</button>'}
function resourceMilestones(resource){
 return [...new Set(catalog.map(e=>e.requirements?.[resource]).filter(n=>Number.isFinite(n)&&n>0).concat(resource==='Void'?[1600]:[400]))].sort((a,b)=>a-b);
}
function guidanceTarget(entry){
 const missing=remaining(entry.name);
 if(!missing.length)return '';
 let next=entry,goal;
 const seen=new Set();
 while(next&&!seen.has(next.name)){
   seen.add(next.name);
   const dependency=Object.entries(next.requirements).find(([name,target])=>entries[name]?.maxXp&&level(name)<target);
   if(!dependency)break;
   goal=dependency[1];
   next=entries[dependency[0]];
 }
 const direction=next!==entry?' · '+(next.income?'Jobs':'Skills')+' → '+jumpButton(next.name)+' to '+fmt(goal):'';
 return '<p><b>'+entry.name+'</b> requires '+missing.join(', ')+direction+'</p>';
}
function payoutGuidance(resource,payout,target){
 const balance=roundVoid(state[resource]+payout);
 const shortfall=target==null?0:roundVoid(Math.max(0,target-balance));
 const availability=age()<200?'At age 200, Embrace ':'Embrace ';
 const following=target!=null&&balance>=target?resourceMilestones(resource).find(n=>n>balance):null;
 return '<p>'+availability+resource+' gives +'+formatVoid(payout)+' for '+formatVoid(balance)+' total'+
   (target==null?'.':shortfall?' · '+formatVoid(shortfall)+' short of '+formatVoid(target)+'.':' · reaches '+formatVoid(target)+'.')+'</p>'+(following?'<p>Following milestone · '+formatVoid(following)+' '+resource+' · '+formatVoid(roundVoid(following-balance))+' short after this claim.</p>':'');
}
function survivalGuidance(target){
 const projected=lifespan();
 if(projected>=target)return '';
 const goal='<p><b>Reach age '+target+'</b> · Lifespan '+fmt(projected)+' · '+fmt(Math.ceil(target-projected))+' years short.</p>';
 const immortality=remaining('Immortality').length?guidanceTarget(entries.Immortality):
   '<p>Skills → Immortality extends lifespan.</p>';
 const preparation='<p>Build XP with Concentration for skills, Productivity for jobs, and Meditation for both. Equip affordable upgrades in Shop.</p>'+
   '<p>'+ (dead()?'Train again after Rebirth. ':'')+'Rebirth keeps XP memories for your next attempt. Embracing an alignment clears those memories.</p>';
 if(target===300){
   const superImmortality=remaining('Super immortality').length?guidanceTarget(entries['Super immortality']):
     '<p>Skills → Super immortality extends lifespan further.</p>';
   const support=state.Evil?'Demon training boosts all XP; Demon’s wealth boosts pay.':state.Angelic?'Angel’s Guidance boosts all XP; Bountiful Grace boosts pay.':'';
   return goal+immortality+superImmortality+(support?'<p>'+support+'</p>':'')+preparation;
 }
 const speed=remaining('Time warping').length?'<p>Mage 10 unlocks Time warping. It speeds up training as you work toward age '+target+'.</p>':
   '<p>Skills → Time warping speeds up training as you work toward age '+target+'.</p>';
 return goal+immortality+speed+preparation;
}
function progressGuidance(){
 if(state.superHeart||state.heartPair)return '';
 const wrap=body=>'<section class="card"><h3>Next steps</h3>'+body+'</section>';
 if(state.voidHeart){
   if(relicReady('Second Heart'))return wrap('<p><b>Second Heart ready.</b> Draw out the second Heart above, then combine both Hearts. Embrace Void remains an optional reset and clears this life’s claim prerequisites.</p>');
   const groups=['The Arcane Association','Advanced arcana','The Void'];
   const nextJob=groups.flatMap(group=>catalog.filter(e=>e.income&&e.group===group)).find(e=>remaining(e.name).length);
   const milestones=[...new Set([...catalog.filter(e=>
     e.group==='Void Manipulation'||e.group==='The Void').map(e=>e.requirements.Void),1600])].sort((a,b)=>a-b);
   const target=milestones.find(n=>n>state.Void);
   const unlocks=target==null?[]:catalog.filter(e=>['Void Manipulation','The Void'].includes(e.group)&&e.requirements.Void===target);
   const milestone=target==null?'Void requirement met.':'<b>'+formatVoid(target)+' Void</b> · '+unlocks.map(e=>e.name).join(', ')+
     (target===1600?' · Second Heart Void requirement':'');
   const influenceLevel=level('Void Influence'),nextInfluence=voidInfluencePayoutLevels.find(n=>n>influenceLevel);
   const influence=state.Void>=1?'<p>Void Influence · +'+voidInfluencePayout()+' base Void gain'+
     (nextInfluence?' · next +1 at level '+formatVoid(nextInfluence):'')+'.</p>':'';
   const remainingRelic=relicRequirements('Second Heart').find(([name,current,goal])=>name!=='Void'&&current<goal);
   return wrap(survivalGuidance(200)+'<p>'+milestone+'</p>'+payoutGuidance('Void',voidGain(),target)+influence+
     (nextJob&&target!=null&&state.Void+voidGain()>=target?'<p>Embrace reaches this resource milestone but clears career levels and XP memories. Rebirth keeps memories to prepare the unfinished career climb.</p>':'')+upgradeOpportunity()+
     (nextJob?guidanceTarget(nextJob):remainingRelic?'<p>Second Heart · '+remainingRelic[0]+' '+fmt(remainingRelic[1])+' / '+fmt(remainingRelic[2])+'</p>':''));
 }
 if(state.voidPath)return '';
 const side=state.Evil?'Evil':state.Angelic?'Angelic':null;
 if(!side){
   if(age()<65&&!state.orbs.Evil&&!state.orbs.Angelic)return '';
   if(age()<200&&!state.orbs.Evil&&!state.orbs.Angelic)return wrap('<p>The eye changes at age 200.</p>'+survivalGuidance(200));
   const paths=['Evil','Angelic'].filter(path=>!state.orbs[path]);
   const secured=['Evil','Angelic'].filter(path=>state.orbs[path]).map(path=>path+' Orb secured.').join(' ');
   return wrap((secured?'<p>'+secured+'</p>':'')+survivalGuidance(200)+'<p>'+paths.join(' or ')+' opens at age 200. Both paths award an orb for the amulet.</p>');
 }
 const payoutSkills=side==='Evil'?['Evil control','Blood meditation']:['Pure Heart','Spiritual Meditation'];
 const milestones=Array.from(new Set(catalog.filter(e=>pathResource[e.group]===side).map(e=>e.requirements[side]))).sort((a,b)=>a-b);
 const target=milestones.find(n=>n>state[side]);
 const unlockedAtTarget=catalog.filter(e=>pathResource[e.group]===side&&e.requirements[side]===target);
 const payoutSkill=entries[payoutSkills.filter(n=>entries[n].requirements[side]<=state[side]).at(-1)];
 const orbGap=relicRequirements(side).find(([,current,goal])=>current<goal);
 const unfinishedCareer=catalog.some(e=>e.income&&['The Arcane Association','Advanced arcana'].includes(e.group)&&remaining(e.name).length);
 return wrap(upgradeOpportunity()+survivalGuidance(target==null?300:200)+(target==null?(orbGap?'<p>'+side+' Orb · '+orbGap[0]+' '+fmt(orbGap[1])+' / '+fmt(orbGap[2])+'</p>':'<p>'+side+' Orb ready to claim.</p>'):
   '<p><b>'+formatVoid(target)+' '+side+'</b> · '+unlockedAtTarget.map(e=>e.name).join(', ')+(target===400?' · Orb resource requirement':'')+'</p>')+
   (payoutSkill&&target!=null?payoutGuidance(side,alignmentGain(side),target)+(remaining(payoutSkill.name).length?
     guidanceTarget(payoutSkill):'<p>Skills → '+payoutSkill.name+' raises your next '+side+' payout.</p>'):'')+
   (unfinishedCareer&&target!=null&&state[side]+alignmentGain(side)>=target?'<p>Embrace reaches this resource milestone but clears career levels and XP memories. Rebirth keeps memories to prepare the unfinished career climb.</p>':''));
}
function list(){
 const sections={Jobs:[['Common','Common work'],['Military','Military'],['Arcane','The Arcane Association',...(showAdvancedMagic()?['Advanced arcana']:[])],['Void',...(state.voidHeart?['The Void']:[])]],
    Skills:['Fundamentals','Combat','Magic',...(showAdvancedMagic()?['Advanced arcana']:[]),'Dark magic','Advanced dark magic','Light magic','Advanced Angelic','Void Manipulation'].map(group=>[group==='Advanced arcana'?'Advanced Magic':group,group]),
    Shop:[['Properties','Properties',...(state.voidHeart?['Void properties']:[])],['Equipment','Misc',...(state.voidHeart?['Void equipment']:[])]]};
 return (tab==='Shop'?loadoutRestorePanel():'')+sections[tab].map(([heading,...groups])=>{
  const candidates=catalog.filter(e=>groups.includes(e.group)&&shopPrerequisites(e).every(n=>state.acquiredBasics[n])&&ownsSkillPath(state,e.group)&&(e.group!=='Advanced arcana'||Boolean(e.income)===(tab==='Jobs'))&&(!e.rank||level(e.rank)>=e.requirements[e.rank])&&(!e.side||state[e.side]>=e.requirements[e.side]));
  if(heading==='Advanced Magic'){
   const order=['Astral Body','All Seeing Eye','Alignment Resonance','Temporal Dimension','Brainwashing'];
   candidates.sort((a,b)=>order.indexOf(a.name)-order.indexOf(b.name));
  }
  if(groups.includes('Advanced dark magic'))candidates.sort((a,b)=>a.requirements.Evil-b.requirements.Evil);
  if(groups.includes('Advanced Angelic'))candidates.sort((a,b)=>a.requirements.Angelic-b.requirements.Angelic);
  if(groups.includes('Void Manipulation'))candidates.sort((a,b)=>a.requirements.Void-b.requirements.Void);
  if(tab==='Shop')candidates.sort((a,b)=>shopTier(a)-shopTier(b)||shopThreshold(a)-shopThreshold(b));
  let preview='';
  const rows=candidates.map(e=>{
   const missing=remaining(e.name);
   if(missing.length){
     if(!preview)preview='<div class="skill-requirement"><img src="./required-lock.png" alt=""><div><b>'+e.name+'</b><small>'+entryReward(e)+'</small><small>Requires '+missing.join(' · ')+'</small></div></div>';
     return '';
   }
   const n=e.name,g=e.group;
   const selected=[state.job,state.skill,state.home].includes(n)||state.equipment[n];
   const feedback=selected&&e.maxXp?levelGainLabel(n):'';
   const xpNote=e.maxXp?(dead()?' · '+fmt(state.xp[n]||0)+' / '+fmt(threshold(n))+' XP':' · '+fmt(rate(n))+' XP/day'):'';
   const action=e.income?'job':e.maxXp?'skill':(g==='Properties'||g==='Void properties')?'home':'gear';
   const payoutResource=['Evil control','Blood meditation'].includes(n)?'Evil':['Pure Heart','Spiritual Meditation'].includes(n)?'Angelic':null;
   const info=payoutResource?'+'+effect(n).toFixed(2)+' base '+payoutResource+' on Embrace':
     (n==='Absolute Wish'||n==='Void Embodiment')?('+'+formatVoid(level(n)*(n==='Absolute Wish'?0.025:e.effect))+' base Void · +'+formatVoid(voidGain())+' total on Embrace'):
     n==='Void Influence'?'×'+effect(n).toFixed(2)+' '+e.description+' · +'+voidInfluencePayout()+' base Void':
     n==='Mind Seize'?'÷'+effect(n).toFixed(2)+' Happiness':
     e.income?fmt(pay(n))+' coins/day':e.maxXp?(e.isPlusDescription?'+':'×')+effect(n).toFixed(2)+' '+e.description:entryReward(e);
   const shopNet=e.expense===undefined?'':'<small>'+(action==='gear'&&selected||action==='home'&&selected&&n!=='Homeless'?'If removed · ':'If equipped · ')+projectedShopNet(e,action)+'</small>'+(shopTrainingPreview(e,action)?'<small>'+shopTrainingPreview(e,action)+'</small>':'');
   return '<button class="row '+(selected?'on':'')+(feedback?' recent-level':'')+'" aria-pressed="'+Boolean(selected)+'" data-act="'+action+':'+n+'">'+(advancedArtNames.includes(n)?advancedArt(n):e.side&&e.expense!==undefined?alignmentArt(e.tile):voidCatalog.includes(e)?catalogArt(e):sprite(e.tile))+'<span><b>'+n+'</b><small>'+(info+xpNote)+'</small>'+shopNet+'</span><span class="right">'+(action==='gear'?(selected?'On · ':'Off · '):selected?(feedback?'<small class="row-status level-gain">'+feedback+'</small>':'<small class="row-status">✓ Active</small>'):'')+(e.maxXp?'<span>Lv. '+level(n)+'</span>'+meter(n):fmt(price(n))+' / day')+'</span></button>';
  }).join('');
  return rows||preview?'<h3>'+heading+'</h3>'+rows+preview:'';
 }).join('');
}
const amuletStory={
 found:'<h3>The copper eye · Age 25</h3><p>A peddler takes your last bent penny for a copper eye. That night you find the penny under your pillow. The eye is still around your neck.</p>',
 etching:'<h3>The inscription · Age 45</h3><p>The copper ticks against your collarbone. Under the tarnish is a date in your handwriting. It is the day you turned fourteen.</p>',
 eye:'<h3>A familiar room · Age 65</h3><p>The lid opens. Through it you see a narrow bed, a patched blanket, and your own young hand reaching for the morning light.</p>',
 paths:'<h3>Two centuries</h3><p>Two voices come through the eye. One belongs to someone you once fed. The other belongs to someone who feared you. Each remembers a different life you could have lived.</p>',
 evil:'<h3>The debt</h3><p>In the copper you can see every door that opened because its keeper feared your name. A red bead gathers on the rim. There is room for more.</p>',
 angelic:'<h3>The vigil</h3><p>The eye opens onto a bedside vigil. A stranger holds the lamp exactly as you taught her. The white spark above the wick follows you home.</p>',
 broken:'<h3>The setting cracks · Age 300</h3><p>A hairline split runs across the copper. Underneath, a stone has taken the colour of this life. The last thread holding it fast gives a little each time you practise your craft.</p>'
};
let inspectingAmulet=false,continueLifeOpen=false;
function heartForge(){
 if(state.voidHeart||!state.orbs.Evil||!state.orbs.Angelic)return '';
 const ready=choices().includes('Void Heart');
 const needs=relicRequirements('Void').filter(([,value,target])=>value<target)
   .map(([label,value,target])=>label==='End of this life'?label:label.endsWith('Orb')?label:label+' '+formatVoid(value)+' / '+target);
 return '<section class="card"><button class="primary" data-act="ask:Void Heart" '+(ready?'':'disabled')+'>Create Void Heart</button><p>'+
   (ready?'Ready to fuse · consumes the amulet and both orbs.':'Requires · '+needs.join(' · '))+'</p></section>';
}
function amulet(){
 if(state.voidPath){
   const available=choices();
   const titles={'Void Heart':'Create Void Heart','Second Heart':'Draw out the second Heart','Super Void Heart':'Combine both Void Hearts','Embrace Void':embraceLabel('Void',voidGain()),Rebirth:'Rebirth with XP memories'};
   const passages={
     'Void Heart':'As your last breath leaves you, you press the two orbs into the copper eye. The copper softens around the two stones. The chain slips through your fingers as a violet heart takes its first beat beneath your ribs.',
     'Second Heart':'For a lifetime you have heard a second beat just behind your own. You open the amulet. Beside the first Heart, another has taken shape around a grain of Void.',
     'Super Void Heart':'You cradle one Heart in each hand. They beat against one another until you turn the second to fit the first. The seam closes.'
   };
   const title=state.superHeart?'Super Void Heart':state.heartPair?'Two Void Hearts':state.voidHeart?'Void Heart':'The twin sockets';
   const story=state.superHeart?'<strong>Milestone complete</strong><br>Both Hearts beat as one. Your Heart XP multiplier and Void gained on each claim are permanently doubled. You can continue this life.':state.heartPair?'Two Hearts rest in the amulet. Turn them together to seal the bond.':state.voidHeart?'The fused orbs beat as one. Collected Void strengthens all XP and income.':'The stones draw close whenever your pulse falters. At the end of this life, set them both into the copper eye to create the Void Heart.';
   const details=pending==='Void Heart'?'Consume the amulet and both orbs. Both orb XP bonuses end. Be reborn at 14 with the Void Heart. Current levels, possessions and XP memories reset.':pending==='Super Void Heart'?'The Heart XP multiplier becomes twice your life number, and Void gain doubles permanently. This life continues.':pending==='Embrace Void'?'Gain '+voidGain()+' Void. Current levels and all previous XP memories are cleared.':pending==='Rebirth'?'Begin a new life with your current levels as XP memories.':'Begin a new life. Clears coins, property, equipment, current levels, XP memories and shop earnings. Keeps '+formatVoid(state.Void)+' Void and permanent bonuses.';
   return '<h2>'+title+'</h2>'+(state.voidHeart?heartMilestoneArtwork(title):sprite(artIndex.icons_amulet_65,76)+sprite(artIndex.icons_angelicorb,50)+sprite(artIndex.icons_evilorb,50))+'<p>'+story+'</p><p>Void · '+formatVoid(state.Void)+(state.voidHeart?'<br>Heart · all XP ×'+fmt(heartXpMultiplier())+'<br>Void &middot; all XP &times;'+formatVoid(voidXpMultiplier())+' &middot; income &times;'+formatVoid(voidIncomeMultiplier())+'<br>Void skill training &times;'+formatVoid(Math.max(1,state.Void)):'')+'</p>'+
     (!state.voidHeart?heartForge():'')+
     available.filter(a=>a!=='Void Heart').map(a=>['Second Heart','Super Void Heart'].includes(a)?'<button class="primary" data-act="ask:'+a+'">'+titles[a]+'</button>':button('ask:'+a,titles[a])).join(' ')+
     (pending?'<section class="card"><p>'+(passages[pending]||titles[pending])+'</p><p>'+details+'</p>'+button('accept',pending==='Embrace Void'?'Confirm Void':('Confirm '+pending))+' '+button('cancel','Keep playing')+'</section>':'')+
     progressGuidance()+
     (state.voidHeart&&!state.heartPair&&!state.superHeart?relicProgress('Second Heart'):'')+
     (canRestoreLoadout()?'<p>Use Restore affordable loadout in Shop to equip remembered selections after rebuilding their unlocks.</p>':'')+
     (state.superHeart?button('continue-life',(continueLifeOpen?'Hide':'Continue this life')+' · Shop progression')+(continueLifeOpen?nextVoidShop():''):state.voidHeart?nextVoidShop():'');


 }
 const side=state.Evil?'evil':'angelic';
 const art=age()>=300&&(state.Evil||state.Angelic)?'broken_'+side:age()>=200?'200_'+side+'_transparent':age()>=65?'65':age()>=45?'45':'25';
 const actions=choices();
 const years=age();
 const chapter=years>=300&&(state.Evil||state.Angelic)?'broken':years>=200?(state.Evil?'evil':state.Angelic?'angelic':'paths'):years>=65?'eye':years>=45?'etching':'found';
 const inspection=years<65?'<p>The lid holds fast under your thumb.</p>':chapter==='eye'?'<p>Touch the eye to wake at fourteen. Your coins and equipment stay behind. Each remembered job or skill grants ×(1 + its level / 10) XP in your next life.</p><p>Concentration · ×'+(1+level('Concentration')/10).toFixed(1)+' next life. Around the rim are two hundred small notches.</p>':'';
 const artwork=sprite(artIndex['icons_amulet_'+art],90);
 const readyOrb=actions.find(a=>a.endsWith(' orb'));
 const confirmation=pending?'<div class="card"><p>'+(pending==='Rebirth'?'Your current levels become your next life’s XP memories.':'This resets your current levels and XP memories. Your earned orbs carry forward.')+'</p>'+button('accept',pending==='Embrace Void'?'Confirm Void':('Confirm '+pending))+' '+button('cancel','Keep playing')+'</div>':'';
 const orbClaim=readyOrb?'<button class="primary" data-act="ask:'+readyOrb+'">'+sprite(artIndex['icons_'+readyOrb.split(' ')[0].toLowerCase()+'orb'],44)+' Claim '+readyOrb.split(' ')[0]+' Orb · ×5 skill XP</button>':'';
 return '<h2>Amulet</h2>'+(inspection?button('inspect',artwork+'<br>Inspect amulet'):artwork)+amuletStory[chapter]+(chapter==='broken'?'<p>'+(state.Evil?'The stone remembers every command obeyed. Demon training strengthens your next act; Blood meditation deepens what you carry into the next life.':'The stone holds the warmth of every vigil. Angel’s Guidance strengthens your next act; Spiritual Meditation deepens what you carry into the next life.')+'</p>':'')+heartForge()+orbClaim+(pending===readyOrb?confirmation:'')+progressGuidance()+
 (state.Evil&&!state.orbs.Evil?relicProgress('Evil'):state.Angelic&&!state.orbs.Angelic?relicProgress('Angelic'):'')+
 (inspectingAmulet?inspection:'')+
 actions.filter(a=>a!==readyOrb).map(a=>button('ask:'+a,a==='Rebirth'?'Touch the eye':embraceLabel(a,alignmentGain(a)))).join(' ')+
 (pending!==readyOrb?confirmation:'')+
 '<p>Lives lived · '+state.life+'<br>Evil · '+state.Evil.toFixed(2)+'　Angelic · '+state.Angelic.toFixed(2)+'</p>'+Object.keys(state.orbs).map(o=>sprite(artIndex['icons_'+o.toLowerCase()+'orb'])+' '+o+' orb').join(' ')+
 (canRestoreLoadout()?'<p>Use Restore affordable loadout in Shop to equip remembered selections after rebuilding their unlocks.</p>':'');
}
// Keep live controls and meters mounted across ticks, including when rows unlock.
function updateScreen(html){
 if(!document.createElement){screen.innerHTML=html;return}
 const template=document.createElement('template');template.innerHTML=html;
 const key=node=>node.nodeType===1?(node.getAttribute('data-act')||node.getAttribute('data-meter')||''):'';
 const matches=(a,b)=>a.nodeType===b.nodeType&&(a.nodeType!==1||(a.tagName===b.tagName&&key(a)===key(b)));
 function patch(parent,fresh){
  let cursor=parent.firstChild;
  for(const next of Array.from(fresh.childNodes)){
   let current=cursor;
   if(!current||!matches(current,next)){
    current=Array.from(parent.childNodes).slice(cursor?Array.from(parent.childNodes).indexOf(cursor):parent.childNodes.length).find(n=>matches(n,next));
    if(current)parent.insertBefore(current,cursor);
    else {parent.insertBefore(next.cloneNode(true),cursor);continue}
   }
   if(current.nodeType===1){
    for(const attr of Array.from(current.attributes))if(!next.hasAttribute(attr.name))current.removeAttribute(attr.name);
    for(const attr of Array.from(next.attributes))if(current.getAttribute(attr.name)!==attr.value)current.setAttribute(attr.name,attr.value);
    patch(current,next);
   }else if(current.nodeValue!==next.nodeValue)current.nodeValue=next.nodeValue;
   cursor=current.nextSibling;
  }
  while(cursor){const next=cursor.nextSibling;parent.removeChild(cursor);cursor=next}
 }
 patch(screen,template.content);
}
function render(){
 const focus=document.activeElement;
 const action=screen.contains?.(focus)?focus?.dataset?.act:null;
 draw();if(launchView==='playing'){bindMotion();scheduleMotion();}
 if(action&&document.activeElement!==focus){
   const replacement=Array.from(screen.querySelectorAll('button[data-act]')).find(b=>b.dataset.act===action);
   replacement?.focus({preventScroll:true});
 }
}
function draw(){
 if(launchView==='menu'){
   updateScreen('<section class="launch main-menu"><img src="./icon-192.png" width="96" height="96" alt=""><h1>Progress Knight</h1><button type="button" class="primary" data-act="continue" '+(state.hero?'':'disabled')+'>Continue</button>'+(state.hero?'<p>'+state.hero+' · Life '+state.life+' · Age '+age()+'</p>':'')+'<button type="button" data-act="new-game">New Game</button></section>');
   return;
 }
 if(launchView==='playing'&&state.hero&&dead()&&lastDeathShown!==state){
   lastDeathShown=state;
   tab='Amulet';
   pending='';
 }

 const theme=pathTheme();
 if(document.body){
   document.body.dataset.path=alignmentUI?theme:'';
 }

 if(launchView==='characters'){
   const cards=['Magnus','Isabella'].map(name=>{
     const selected=chosen===name;
     const talent=name==='Magnus'?'Magic':'Military';
     const portrait=sprite(artIndex['avatar_'+name.toLowerCase()+'_14'],72);
     return `<button type="button" class="candidate ${selected?'on':''}" aria-pressed="${selected}" data-act="choose:${name}">${portrait}<span><strong>${name}</strong><small>Age 14</small><small class="talent">${talent} jobs XP ×1.1</small></span><span class="mark" aria-hidden="true">${selected?'✓':''}</span></button>`;
   }).join('');
   updateScreen(`<section class="launch"><h1>Choose your character</h1><div class="roster">${cards}</div><button type="button" class="primary" data-act="begin">Continue as ${chosen}</button><button type="button" data-act="back-menu">Back</button></section>`);
   return;
 }
 const notice=[upkeepNotice,idleNotice].filter(Boolean).map(t=>'<p>'+t+'</p>').join('');
 const noticePanel=notice?'<aside class="card">'+notice+button('dismiss-notice','Dismiss')+'</aside>':'';
 const rested=Date.now()<(state.restedUntil||0)?' · Rested speed ×'+state.restedSpeed.toFixed(2):'';const top='<div class="card profile">'+portrait()+'<div>'+(theme?'<small class="path-stat">'+({evil:'Evil · '+fmt(state.Evil),angelic:'Angelic · '+fmt(state.Angelic),void:'Void · '+formatVoid(state.Void)})[theme]+'</small>':'')+'<span class="profile-secondary"><b>'+state.hero+'</b> · Life '+state.life+'</span><br class="profile-secondary"><span data-clock>Age '+age()+' · '+Math.floor(state.days%365)+' days</span> · Lifespan '+Math.floor(lifespan())+'<br><span class="gold">◉ <span data-coins>'+fmt(state.coins)+'</span> · '+fmt(pay(state.job)-upkeep())+' net/day</span><br>Happiness ×'+happy().toFixed(2)+rested+'</div></div>';
 const training='<div class="current-training">'+jumpButton(state.job,'Job · '+state.job)+jumpButton(state.skill,'Skill · '+state.skill)+'</div>';
 const nav=['Jobs','Skills','Shop',...(age()>=25||state.voidPath?['Amulet']:[])];
 updateScreen('<div class="play-controls">'+top+training+'<nav aria-label="Game sections">'+nav.map(t=>button('tab:'+t,t==='Amulet'&&state.voidHeart?'Heart':t,t===tab)).join('')+'</nav></div>'+noticePanel+'<section class="card">'+(tab==='Amulet'?amulet():list())+'</section><footer>'+state.job+' · Lv. '+level(state.job)+'　'+state.skill+' · Lv. '+level(state.skill)+'<p>'+button('pause',state.paused?'Resume':'Pause')+' '+(level('Time warping')?button('warp','Time warping '+(state.warp?'on':'off'),state.warp):'')+'</p>'+'<p>Developer speed　'+[1,5,20].map(v=>button('devSpeed:'+v,v+'×',state.devSpeed===v)).join(' ')+'</p>'+statusText+'</footer>');
}
function advance(){
 if(launchView!=='playing')return;
 const now=Date.now(),elapsed=Math.max(0,(now-state.clock)/1000);state.clock=now;
 if(state.hero&&!state.paused&&!state.finished){
  const startDays=state.days;
  // Bound catch-up work by elapsed real time, not the multiplied game speed.
  // Recalculate speed each slice so training Temporal Dimension takes effect immediately.
  let seconds=Math.min(elapsed,300);
  const minQuantum=seconds>5?.25:.05;
  while(seconds>1e-9&&!dead()){
   const speed=daysPerSecond(now);
   const slice=Math.min(Math.max(5/speed,minQuantum),seconds);
   step(slice*speed);seconds-=slice;
  }
  if(elapsed>300){
    const seconds=Math.min(30,elapsed-300);
    state.restedUntil=now+seconds*1000;
    state.restedSpeed=1.5+Math.min(6.5,elapsed/7200);
    const ignored=Math.ceil(elapsed-300);
    const minutes=Math.floor(ignored/60),remainder=ignored%60;
    const duration=[minutes?minutes+' min':'',remainder?remainder+' sec':''].filter(Boolean).join(' ');
    idleNotice='Away progress capped at 5 minutes. '+fmt(state.days-startDays)+' game days credited, '+duration+' beyond the cap. Rested speed ×'+state.restedSpeed.toFixed(2)+' for '+Math.ceil(seconds)+' seconds.';
  }
 }
}
screen.onclick=e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const [a,v]=b.dataset.act.split(':');
 if(launchView!=='playing'){
   if(a==='continue'&&state.hero){launchView='playing';advance();save()}
   else if(a==='new-game'){
     if(state.hero&&!window.confirm('Start a new game? Your current save will be overwritten when you begin with your new character.'))return;
     chosen='Magnus';launchView='characters';
   }else if(a==='back-menu')launchView='menu';
   else if(a==='choose'&&launchView==='characters')chosen=v;
   else if(a==='begin'&&launchView==='characters'){
     const fresh={...newLife(),hero:chosen};
     try{localStorage.setItem(saveKey,JSON.stringify(fresh))}catch{window.alert('Could not save the new game. Please try again.');return}
     state=fresh;launchView='playing';tab='Jobs';pending='';statusText='';idleNotice='';upkeepNotice='';inspectingAmulet=false;recentGains.clear();
   }
   render();return;
 }
 advance();
 if(a==='dismiss-notice'){upkeepNotice='';idleNotice=''}
 if(a==='continue-life')continueLifeOpen=!continueLifeOpen;
 if(a==='save-loadout'&&tab==='Shop')saveLoadoutPlan();
 if(a==='jump'&&entries[v]){tab=entries[v].income?'Jobs':entries[v].maxXp?'Skills':'Shop';pending=''}
 if(a==='inspect')inspectingAmulet=!inspectingAmulet;
 if(a==='tab'||a==='accept')inspectingAmulet=false;
 const switchWhileScrolled=a==='tab'&&tab!==v&&window.scrollY>0;
 if(a==='tab'){tab=v;pending=''}
 if(a==='ask'&&choices().includes(v)){pending=v;if(v==='Rebirth')inspectingAmulet=true}
 if(a==='cancel')pending='';
 if(a==='accept'&&pending){reset(pending);tab=['Second Heart','Super Void Heart'].includes(pending)?'Amulet':'Jobs';pending=''}
 if(a==='pause'){state.paused=!state.paused;if(!state.paused&&state.voidEconomyReview){state.voidEconomyReview=false;upkeepNotice=''}}
 if(a==='devSpeed'&&[1,5,20].includes(Number(v)))state.devSpeed=Number(v);
 if(a==='warp')state.warp=!state.warp;
 if(a==='restore-loadout'&&tab==='Shop')restoreAffordableLoadout();
 if(entries[v]&&(!voidCatalog.includes(entries[v])||state.voidHeart||entries[v].group==='Advanced dark magic'||entries[v].group==='Advanced arcana')&&!remaining(v).length&&!dead()){
  if(['home','gear'].includes(a)&&canRestoreLoadout()&&!state.loadoutPreference)state.loadoutPreference=loadoutPreference();
  if(['job','skill'].includes(a))state[a]=v;
  if(a==='home')state.home=state.home===v?('Homeless'):v;
  if(a==='gear'){if(state.equipment[v])delete state.equipment[v];else state.equipment[v]=true}
  if(a==='home'||a==='gear'){recordShopSelection(v);rememberLoadoutChoice(a,v)}
 }
 save();render();
 if(a==='jump'&&entries[v]){
   const row=Array.from(screen.querySelectorAll('button.row')).find(el=>el.dataset.act.split(':').slice(1).join(':')===v);
   if(row){row.scrollIntoView({block:'start'});row.focus({preventScroll:true});}
 }
 if(switchWhileScrolled){
   const controls=screen.querySelector('.play-controls');
   const panel=screen.querySelector('.play-controls ~ section.card');
   if(panel){
     const delta=panel.getBoundingClientRect().top-controls.getBoundingClientRect().bottom;
     if(delta<0)window.scrollBy(0,delta);
   }
 }
};
let pressingControl=false;
if(screen.addEventListener){
 screen.addEventListener('pointerdown',e=>{pressingControl=Boolean(e.target.closest('button'))});
 for(const event of ['pointerup','pointercancel','blur'])addEventListener(event,()=>{pressingControl=false});
}
reviewVoidEconomy();render();setInterval(()=>{if(launchView!=='playing')return;advance();save();if(!pressingControl&&!document.querySelector('button:active'))render()},1000);
addEventListener('pagehide',()=>{advance();save()});
if(document.addEventListener)document.addEventListener('visibilitychange',()=>{if(!document.hidden){advance();render()}else{advance();save()}});









addEventListener('scroll',()=>{if(document.body)document.body.classList.toggle('scrolled',window.scrollY>80)},{passive:true});
