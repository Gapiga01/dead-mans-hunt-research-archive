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
 assert.match(db.riddles[4].limitations.join(' '),/Goblin Eggs/);
 assert.match(db.riddles[3].limitations.join(' '),/underwater/);
 assert.match(db.patterns[3].established,/R2 has both/);
});
test('Only reviewed fields, no local records or attachment links',()=>{
 const text=JSON.stringify(db);
 assert(!/CHAT-\d{3}|[a-z]:[\\/]+Users|\.codex-attachments|cdn\.discordapp|Channel Export|\.json[" ]?\s*export|\.xlsx|\.csv\b|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(text));
 for(const m of text.matchAll(/docs\.google\.com\/spreadsheets\/d\/([\w-]+)/g))assert(db.config.archive_url.includes(m[1]));
});
