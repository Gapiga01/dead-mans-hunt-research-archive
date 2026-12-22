import {renderPage,renderCard} from './views.js';
import {bindReadingViews,fillReadingViews} from './readings.js';
import {escapeHtml as h,matchesTheory,makeSubmission} from './core.js';
import {setBasePath,parseLocation,routeUrl,hashUrl,rewriteLinks,primarySection} from './urls.js';
import {searchResults,bootSearchFilters} from './search.js';
import {noSearchResults} from './search-help.js';
import {openLinkedPattern,parkedRecords} from './patterns.js';
import {openLinkedEvidence} from './recognition.js';
import {bindInvestigations} from './investigations.js';
const rootUrl=new URL('./',import.meta.url);setBasePath(rootUrl.pathname);
const main=document.querySelector('main');let db;
document.querySelector('.skip').addEventListener('click',event=>{event.preventDefault();main.focus();main.scrollIntoView();});
const more=document.querySelector('.secondary-nav');
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&more?.open){
  more.open=false;
  more.querySelector('summary').focus();
 }
});
document.addEventListener('click',event=>{
 if(more?.open&&!more.contains(event.target)&&matchMedia('(max-width:720px)').matches)more.open=false;
});
const cardFor=t=>renderCard(db,t);
function refreshDirectory(f,parking){const filters={...f,...(parking?{status:f.status||'Parked'}:{})};const rows=db.theories.filter(t=>matchesTheory(t,filters,db));const parkedMatches=parking&&filters.status==='Parked'?db.breakdowns.filter(b=>b.status==='Parked'&&JSON.stringify(b).toLowerCase().includes(String(f.q||'').toLowerCase())).length:0;document.querySelector('#result-count').textContent=`${rows.length} of ${parking?db.theories.filter(t=>t.status===filters.status).length:db.theories.length} developed investigations`;document.querySelector('#theory-results').innerHTML=rows.length?rewriteLinks(rows.map(t=>cardFor(t)).join('')):parkedMatches?'<p class="source-note">No developed investigation matches these filters. Matching parked research records are listed below.</p>':noSearchResults({filtered:Boolean(f.category||f.status||f.scope||f.reason)});document.querySelector('#announcement').textContent=`${rows.length} developed investigations${parking?`, ${parkedMatches} parked records`:''} shown`;if(parking)document.getElementById('parked-records').innerHTML=parkedRecords(db,filters);}
function bind(path,f){
 const copy=document.getElementById('copy-park');
 if(copy&&navigator.clipboard?.writeText){
  copy.hidden=false;
  copy.addEventListener('click',async()=>{
   const status=document.getElementById('copy-status');
   try{
    await navigator.clipboard.writeText(document.getElementById('park-text').textContent);
    status.textContent='Template copied';
   }catch{status.textContent='Select the text above to copy it manually.';}
  });
 }
 document.querySelectorAll('[data-scroll]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.scroll)?.scrollIntoView({behavior:'smooth'})));
 const search=document.querySelector('#universal-search');if(search){let signature;const update=()=>{const state=Object.fromEntries(new FormData(search));const params=new URLSearchParams(Object.entries(state).filter(([,v])=>v));if(signature===params.toString())return;signature=params.toString();history.replaceState(null,'',routeUrl('search',null,state));document.querySelector('#universal-results').innerHTML=searchResults(db.search_index,state);document.querySelector('#announcement').textContent=document.querySelector('#search-count').textContent;};search.addEventListener('submit',e=>{e.preventDefault();update();});search.addEventListener('input',update);search.addEventListener('change',update);}
 const ff=document.querySelector('#filters');if(ff){ff.addEventListener('submit',e=>e.preventDefault());let filterSignature;const update=()=>{const state=Object.fromEntries(new FormData(ff));if(path==='parking')state.status=f.status||'Parked';const p=new URLSearchParams(Object.entries(state).filter(([,v])=>v));if(filterSignature===p.toString())return;filterSignature=p.toString();history.replaceState(null,'',routeUrl(path,null,Object.fromEntries(p)));refreshDirectory(state,path==='parking');};ff.addEventListener('input',update);ff.addEventListener('change',update);document.querySelector('#clear-filters').addEventListener('click',()=>{location.assign(routeUrl(path,null,path==='parking'?{status:f.status||'Parked'}:{}));});refreshDirectory(f,path==='parking');}
 for(const id of ['archive-search','tests-search']){const form=document.querySelector('#'+id);if(form)form.addEventListener('submit',e=>{e.preventDefault();location.assign(routeUrl(id==='archive-search'?'archive':'tests',null,{q:new FormData(form).get('q')||''}));});}
 const form=document.querySelector('#submission-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const msg=document.querySelector('#form-message');try{const data=makeSubmission(Object.fromEntries(new FormData(form)));const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=`dmh-review-${new Date().toISOString().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);msg.textContent='Draft downloaded. Nothing was sent or published.';}catch(error){msg.textContent=error.message;}});
}

function render(){
 const {path,id,filters:f}=parseLocation(location.pathname,location.search);
 // Keep the static search controls alive while the index loads, so a focused
 // input is never detached underneath someone who has already started typing.
 if(path==='search'&&document.querySelector('#universal-search')){const form=document.querySelector('#universal-search');form.elements.q.value=f.q||'';form.elements.type.value=f.type||'';document.querySelector('#universal-results').innerHTML=searchResults(db.search_index,f);}else main.innerHTML=rewriteLinks(fillReadingViews(renderPage(db,path,f,id),db,path,f));
 const logical=path==='interpretation'?'interpretations':path==='theory'?'theories':path==='experiment'?'tests':path;document.querySelectorAll('[data-nav]').forEach(a=>{const active=[logical,primarySection(path)].includes(a.dataset.nav);a.classList.toggle('active',active);if(active)a.setAttribute('aria-current',a.dataset.nav===logical?'page':'location');else a.removeAttribute('aria-current');});
 if(path==='guide'){
  const toggle=main.querySelector('.guide-toggle');
  const steps=[...main.querySelectorAll('.riddle-step')];
  const sync=()=>{toggle.textContent=steps.every(step=>step.open)?'Collapse all':'Show all solutions';};
  toggle.hidden=false;
  for(const step of steps)step.addEventListener('toggle',sync);
  toggle.addEventListener('click',()=>{
   const open=!steps.every(step=>step.open);
   for(const step of steps)step.open=open;
   sync();
  });
  sync();
 }
 bind(path,f);bindReadingViews(db,path,f);bindInvestigations(db,path);openLinkedPattern();openLinkedEvidence();
}
function legacy(){if(location.hash.startsWith('#/')){location.replace(hashUrl(location.hash));return true;}return false;}
if(!legacy())try{const response=await fetch(new URL('./data/hub.json',rootUrl));if(!response.ok)throw Error('Research data could not be loaded.');db=await response.json();if(parseLocation(location.pathname,location.search).path==='search'){const index=await fetch(new URL('./data/search-index.json',rootUrl));if(!index.ok)throw Error('Search index could not be loaded.');db.search_index=await index.json();const pending=document.querySelector('#universal-search');if(pending){const fields=Object.fromEntries(new FormData(pending));const defaults=Object.fromEntries([...pending.elements].filter(e=>e.name).map(e=>[e.name,e.tagName==='SELECT'?[...e.options].find(o=>o.defaultSelected)?.value||'':e.defaultValue]));history.replaceState(null,'',routeUrl('search',null,bootSearchFilters(Object.fromEntries(new URLSearchParams(location.search)),fields,defaults)));}}render();window.addEventListener('hashchange',()=>{if(!legacy()){openLinkedPattern();openLinkedEvidence();}});}catch(error){const note=document.createElement('p');note.className='notice';note.textContent='Interactive search is unavailable. The research content and links below are still readable.';main.prepend(note);}
