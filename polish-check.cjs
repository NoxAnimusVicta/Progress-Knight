const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root={innerHTML:''};
const frozenDate=class extends Date { static now(){return 1800000000000;} };
const ctx={console,assert,structuredClone,window:{scrollY:0},document:{querySelector:()=>root},navigator:{},localStorage:{getItem(){},setItem(){}},addEventListener(){},setInterval(){}};
vm.createContext(ctx);
ctx.Date=frozenDate;
for(const name of ['balance.js','remastered.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,name),'utf8'),ctx);
function earned(file){const data=JSON.parse(fs.readFileSync(path.join(__dirname,'..',file),'utf8'));return data.state||data.campaign||data;}
ctx.seeds={evil:earned('qa-planner/polish-round2/full-Evil-orb.json'),angelic:earned('qa-planner/polish-round2/full-Angelic-orb.json'),one:earned('qa-planner/polish-round2/one-orb-death.json'),void:earned('qa-casual/polish-round2/casual-stall.json'),second:earned('qa-veteran/polish-round2/earned-preclaim.json')};
vm.runInContext(`
launchView='playing';
for(const side of ['Evil','Angelic']){
 state=structuredClone(seeds[side.toLowerCase()]);pending='';tab='Amulet';
 assert(choices().includes(side+' orb'));
 let html=amulet();const claim='data-act="ask:'+side+' orb"';
 assert.equal(html.split(claim).length,2);
 assert(html.indexOf(claim)<html.indexOf('Next steps'));
 assert(html.indexOf(claim)<html.indexOf('data-act="ask:Rebirth"'));
 pending=side+' orb';html=amulet();assert(html.indexOf('data-act="accept"')<html.indexOf('Next steps'));
 state.paused=true;state.clock=Date.now();const before=JSON.stringify(state);screen.onclick({target:{closest:()=>({dataset:{act:'cancel'}})}});assert.equal(JSON.stringify(state),before);assert.equal(pending,'');
 tab='Skills';assert(list().includes('base '+side+' on Embrace'));assert(!list().includes('at rebirth'));
 const amount=state[side];reset('Rebirth');assert.equal(state[side],amount);assert(Object.keys(state.memory).length);
 state=structuredClone(seeds[side.toLowerCase()]);const gain=alignmentGain(side);reset(side);assert.equal(state[side],amount+gain);assert.equal(Object.keys(state.memory).length,0);
}
state=structuredClone(seeds.one);assert(progressGuidance().includes('Angelic Orb secured'));assert(progressGuidance().includes('Reach age 200'));
state=structuredClone(seeds.void);let guide=progressGuidance();assert(guide.includes('Immortality'));assert(guide.indexOf('Reach age 200')<guide.indexOf('base Void gain'));
state.levels.Immortality=100000;assert(!progressGuidance().includes('years short'));
state=structuredClone(seeds.second);assert(choices().includes('Second Heart'));assert(progressGuidance().includes('Second Heart ready'));assert(!progressGuidance().includes('gives +'));
pending='Second Heart';const confirm=amulet();for(const word of ['coins, property, equipment','XP memories and shop earnings','Keeps '+formatVoid(state.Void)+' Void'])assert(confirm.includes(word));
const savedVoid=state.Void;reset('Second Heart');assert(state.heartPair);assert.equal(state.Void,savedVoid);assert.equal(state.coins,0);assert.equal(state.home,'Homeless');assert.equal(Object.keys(state.equipment).length,0);assert.equal(Object.keys(state.memory).length,0);
console.log('PASS earned Orb ordering/cancel, payout copy and reset exclusivity, transitional survival guidance, Second Heart disclosure and actual reset.');
`,ctx);
