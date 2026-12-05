const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path'),cp=require('node:child_process');
const repo=__dirname;
function runtime(source){
 const root={innerHTML:''},storage={};
 const ctx={assert,console,structuredClone,Date:class extends Date{static now(){return 1800000000000}},window:{scrollY:0},document:{querySelector:()=>root},navigator:{},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},addEventListener(){},setInterval(){}};
 vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(repo,'balance.js'),'utf8'),ctx);vm.runInContext(source,ctx);return ctx;
}
const candidate=runtime(fs.readFileSync(path.join(repo,'remastered.js'),'utf8'));
const baseline=runtime(cp.execFileSync('git',['-c','safe.directory=*','show','92bfd867f332b569a6a01853db0e70e36abe1bba:remastered.js'],{cwd:repo,encoding:'utf8'}));
const files=['qa-planner/polish-round2/full-Evil-orb.json','qa-planner/polish-round2/full-Angelic-orb.json','qa-planner/polish-round2/full-Abyss-Anomaly.json','qa-casual/polish-round2/casual-stall.json','qa-veteran/polish-round2/earned-preclaim.json','qa-veteran/polish-round2/earned-final.json'];
let rates=0;
for(const file of files){
 const raw=JSON.parse(fs.readFileSync(path.join(repo,'..',file)));const seed=raw.state||raw.campaign||raw;
 for(const ctx of [candidate,baseline]){ctx.seed=seed;vm.runInContext("state=structuredClone(seed);launchView='playing';state.devSpeed=1;state.clock=Date.now();",ctx)}
 const measure="JSON.stringify({rates:catalog.filter(e=>e.maxXp).map(e=>[e.name,rate(e.name)]),pay:pay(state.job),life:lifespan(),happiness:happy(),void:voidGain(),evil:alignmentGain('Evil'),angelic:alignmentGain('Angelic'),choices:choices()})";
 assert.equal(vm.runInContext(measure,candidate),vm.runInContext(measure,baseline),file+' rate parity');rates++;
 // 60 foreground seconds at 1x, using identical actual clock increments.
 for(const ctx of [candidate,baseline])vm.runInContext('for(let i=0;i<60;i++){state.clock=Date.now()-1000;advance()}',ctx);
 assert.equal(vm.runInContext('JSON.stringify(state)',candidate),vm.runInContext('JSON.stringify(state)',baseline),file+' advancement parity');
 const actions=JSON.parse(vm.runInContext('JSON.stringify(choices())',baseline));
 for(const action of actions){
  for(const ctx of [candidate,baseline]){ctx.action=action;vm.runInContext('state=structuredClone(seed);reset(action)',ctx)}
  assert.equal(vm.runInContext('JSON.stringify(state)',candidate),vm.runInContext('JSON.stringify(state)',baseline),file+' reset '+action);
 }
}
vm.runInContext(`
state={...newLife(),hero:'Magnus',orbs:{Evil:true},job:'Miner',levels:{Strength:10},unlocked:{Cottage:true},loadoutPreference:{home:'Cottage',gear:['Book','Void Dust']},paused:true};launchView='playing';tab='Shop';
const before=JSON.stringify(state);const preview=shopTrainingPreview(entries.Book,'gear');assert(preview.includes('Concentration XP'));assert.equal(JSON.stringify(state),before);
screen.onclick({target:{closest:()=>({dataset:{act:'home:Tent'}})}});assert.equal(state.loadoutPreference.home,'Cottage');
restoreAffordableLoadout();assert(loadoutNotice.includes('Restored · Book'));assert(loadoutNotice.includes('Locked · Void Dust'));assert(loadoutNotice.includes('Unaffordable · Cottage'));
saveLoadoutPlan();assert.equal(state.loadoutPreference.home,'Tent');assert(state.loadoutPreference.gear.includes('Book'));
const preference=JSON.stringify(state.loadoutPreference);state.days=70*365;reset('Rebirth');assert.equal(JSON.stringify(state.loadoutPreference),preference);
state={...newLife(),hero:'Magnus',coins:0};assert(projectedShopNet(entries.Tent,'home').includes('less than one game day'));
state.coins=100;assert(projectedShopNet(entries.Tent,'home').includes('game days'));assert(!projectedShopNet(entries.Homeless,'home').includes('savings last'));
state={...newLife(),hero:'Magnus',voidHeart:true,Void:908.11};assert(payoutGuidance('Void',284.52,1000).includes('7.37 short'));assert(!payoutGuidance('Void',10000,1000).includes('Following milestone'));
state=structuredClone(seed); // final checkpoint
state.superHeart=true;state.heartPair=false;state.voidPath=true;continueLifeOpen=false;let html=amulet();assert(html.includes('Continue this life · Shop progression'));assert(!html.includes(nextVoidShop()));
continueLifeOpen=true;html=amulet();assert(html.includes(nextVoidShop()));
state={...newLife(),hero:'Magnus',job:'Miner',skill:'Absolute Wish',voidHeart:true,Void:10,coins:1e20,unlocked:{Observatory:true}};assert(!upgradeOpportunity().includes('jump:Observatory'));
// All equipment swaps must match actually equipping them, without mutating during preview.
state=structuredClone(seed);
for(const entry of shopEntries){const action=['Properties','Void properties'].includes(entry.group)?'home':'gear';const before=JSON.stringify(state),projected=previewLoadout(entry,action),expected=[rate(state.job,projected),rate(state.skill,projected)];assert.equal(JSON.stringify(state),before);const old=state;state={...state,...projected};assert.deepEqual([rate(state.job),rate(state.skill)],expected);state=old;}
console.log('PASS loadout plan isolation/save/restore reasons/reset, pure XP previews, runway, following threshold, finale disclosure, relevant upgrade advice.');
`,candidate);
console.log('PASS '+rates+' earned checkpoints: all task rates, payouts, lifespan, happiness, 60 seconds at 1x and every available reset match the published baseline.');
