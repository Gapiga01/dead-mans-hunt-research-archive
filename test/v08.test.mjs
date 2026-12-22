import test from 'node:test';
import assert from 'node:assert/strict';
import {readDatabase,publicData} from '../scripts/data.mjs';
import {renderPage} from '../web/views.js';
import {buildSearchIndex,searchRecords} from '../web/search.js';
import {parseLocation,setBasePath,routeUrl} from '../web/urls.js';
const db=publicData(await readDatabase(),{includeDraftInvestigations:true});
test('December records, links and field note anchors are complete',()=>{
 setBasePath('/hunt/');
 try {
  assert.equal(parseLocation('/hunt/field-notes/').path,'field');
  assert.equal(routeUrl('field'),'/hunt/field-notes/');
  const html=renderPage(db,'field'),idx=buildSearchIndex(db);
  assert.equal(db.experiments.length,21);
  assert.equal(db.fieldnotes.ideas.length,14);
  assert.equal(db.fieldnotes.notes.length,34);
  for(const entry of idx.filter(e=>e.route==='field')){
    assert(html.includes('id="'+entry.anchor+'"'));
    assert(searchRecords(idx,entry.id,entry.type).some(x=>x.anchor===entry.anchor));
  }
  for(const term of ['Lilaichii','Raynolf','JJSR','ForagingMommy','Ruby','Sivar','Karma Akabane','Amotorem','Qualia']){
    assert(html.includes(term));
    assert(searchRecords(idx,term,'Community discovery').length>0,term);
  }
  for(const id of ['S061','S078','S079','S081','S083'])assert(html.includes(db.sources.find(s=>s.id===id).url));
  assert(html.includes('Tested Ideas on Discord'));
  assert(html.includes('Three Calling arrivals'));
  assert(html.includes('separate co-ops'));
  assert.equal((html.match(/class="turn-cell /g)||[]).length,35);
 }finally{setBasePath('/')}
});
test('Aftermath and procedure remain distinct from verification',()=>{
 assert(db.experiments.every(e=>e.author!=='Gapiga'));
 assert(!/E02[2-9]\b|E03[0-7]\b/i.test(JSON.stringify(db)));
 assert(!buildSearchIndex(db).some(x=>/December checklist/.test(x.text)));
 assert(db.experiments.filter(e=>e.stage?.startsWith('R6')).every(e=>e.testing_label!=='Verified positive result'));
 assert.match(db.routes.find(r=>r.id==='R016').website_note,/fan/);
 assert.match(db.riddles[4].checks.flat().join(' '),/Goblin Eggs/);
 assert.match(db.riddles[3].limitations.join(' '),/underwater/);
 assert.match(db.patterns[3].established,/R2 has both/);
});
test('Only reviewed fields, no local records or attachment links',()=>{
 const text=JSON.stringify(db);
 assert(!/CHAT-\d{3}|[a-z]:[\\/]+Users|\.codex-attachments|cdn\.discordapp|Channel Export|\.json[" ]?\s*export|\.xlsx|\.csv\b|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(text));
 for(const m of text.matchAll(/docs\.google\.com\/spreadsheets\/d\/([\w-]+)/g))assert(db.config.archive_url.includes(m[1]));
});

test('Mechanics guide keeps spoilers closed, links to the right notes and indexes new evidence',()=>{
 const guide=renderPage(db,'guide'),field=renderPage(db,'field'),index=buildSearchIndex(db);
 assert(guide.includes('Show all solutions'));
 assert(guide.includes('<details class="guide-compare" id="riddle-comparison">'));
 assert(guide.indexOf('id="R5"')<guide.indexOf('id="riddle-comparison"'));
 for(const r of db.riddles){
  assert(guide.includes('<details class="riddle-step" id="'+r.id+'">'));
  assert(guide.includes(r.prompt));
  assert(field.includes('id="'+r.more+'"'));
  assert.equal(r.checks.length,3);
  assert(r.checks.every(([label,text])=>label && text.length>20));
 }
 for(const [term,id] of [['Hector','R5'],['Glacite Jewels','R4'],['Feather Ring','R3'],['artificialair','R2'],['Rusty','R1']]){
  assert(searchRecords(index,term,'Solved riddle').some(row=>row.anchor===id),term);
 }
 for(const id of ['S084','S085','S086','S087','S088','S089']){
  const url=db.sources.find(s=>s.id===id).url;
  assert(guide.includes(url)&&field.includes(url));
 }
 assert(!JSON.stringify(db).includes('A separate R5 success included three Goblin Eggs'));
 assert(!JSON.stringify(db).includes('two untouched R4 survivors plus one new Calling failed'));
});
test('Parking explains one scoped pause and connects the example to the evidence',()=>{
 const page=renderPage(db,'parking');
 assert(page.includes('id="how-to-park"')&&page.includes('What the Journal showed'));
 assert(page.includes(routeUrl('route','R046'))&&page.includes(routeUrl('theory','T009')));
 assert.equal(db.theories.find(t=>t.id==='T009').status,'Parked');
 assert(!renderPage(db,'parking',{status:'Retired'}).includes('id="park-text"'));
 for(const path of ['home','evaluate'])assert(renderPage(db,path).includes(routeUrl('parking')+'#how-to-park'));
});
test('Three untouched Callings and the mixed setup have separate evidence',()=>{
 const report=db.sources.find(s=>s.id==='S090');
 assert.equal(report.kind,'Player report');
 for(const stage of db.riddles.slice(1))assert(stage.source_ids.includes(report.id));
 const field=renderPage(db,'field');
 assert(field.includes('id="carryover"')&&field.includes(report.url));
 assert(renderPage(db,'guide').includes(report.url));
 assert(searchRecords(buildSearchIndex(db),'untouched','Community discovery').some(r=>r.anchor==='carryover'));
 assert.match(db.routes.find(r=>r.id==='R050').gap,/pickup timing unclear/);
 assert(!JSON.stringify(db).includes('Rubyrak reported failure with two untouched survivors'));
});
test('The guide and Journal research separate a delayed pickup from a stage change',()=>{
 const guide=renderPage(db,'guide'),field=renderPage(db,'field');
 assert(db.riddles.every(r=>r.source_ids.includes('S090')));
 assert.equal((guide.match(/<summary>What hunters tested<\/summary>/g)||[]).length,5);
 assert.match(guide,/R2 worked before anyone picked up the Journal/);
 assert.match(guide,/Personal Vault/);
 assert.match(field,/first pickup came after R2/);
 assert.match(field,/different page-turn sample/);
 assert.match(db.observations.find(o=>o.id==='O024').limitation,/when the hunter first opens/);
 assert.match(db.observations.find(o=>o.id==='O028').text,/no pickup or new Calling/);
 for(const old of ['The exact moment R2 unlocks is unknown','The exact point that unlocks R2 has not been isolated','R2 begins green. R6 ends green.'])assert(!JSON.stringify(db).includes(old));
});
