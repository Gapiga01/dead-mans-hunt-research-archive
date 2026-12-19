import {escapeHtml as h} from './core.js';
import {routeUrl} from './urls.js';

const link=(page,title,id=null,anchor='')=>`<a href="${routeUrl(page,id)}${anchor?'#'+anchor:''}">${h(title)} ↗</a>`;
const source=(db,gid,row,end)=>`<a class="field-source" href="${h(db.config.archive_url)}#gid=${gid}&amp;range=A${row}:${end}${row}" target="_blank" rel="noopener noreferrer">Public research row ↗</a>`;
const labels=['Chestplate','Packed Ice','Talisman','Calling','Griffin','R6','R7'];
const chapters=['On receipt','After R2','After R3','After R4','After R5'];
const symbols=['◈','❄','◇','✳','✦'];
function timeline(){
 return `<figure class="turn-figure"><figcaption><strong>Four page turns</strong><span>First row of the Journal · reconstructed from the clears</span></figcaption>
 <div class="turn-board"><span></span>${labels.map((_,i)=>`<b>R${i+1}</b>`).join('')}
 ${chapters.map((step,n)=>`<span class="turn-label">${step}</span>${labels.map((label,i)=>{
 const state=i<=n?'solved':i===n+1?'active':'locked';
 return `<span class="turn-cell ${state} ${i>=2&&i<=4?'twice':''}" aria-label="R${i+1} ${state}" title="R${i+1} · ${state==='solved'?label:state}">${state==='solved'?symbols[i]:state==='active'?'●':'·'}</span>`;
 }).join('')}`).join('')}</div>
 <div class="turn-key"><span>❄ Solved item</span><span>● Readable clue</span><span>· Locked</span></div></figure>`
}
const cite=(db,id,label)=>{
 const s=db.sources.find(row=>row.id===id);
 return `<a href="${h(s.url)}" target="_blank" rel="noopener noreferrer" title="${h(s.title)}">${h(label)} ↗</a>`;
};
export const discoveries=[
 {id:'origins',tag:'6–7 October · R2 and R3',title:'How did “pressed” become ice, and “afar” become a distance?',
 summary:'The solved entries can make the early riddles look more precise than they were. The first discussions show which details players could infer and which they had to discover.',
 paragraphs:[
 ['R2 · One word changed the search','On 6 October, Lilaichii corrected “pushed” to “pressed”. Lainah connected pressing to packing, and Sea_Bass_Chan suggested Enchanted Packed Ice. The “heart of still waters” supplied a second question. Where should it land? The solved entry specifies the exact center.'],
 ['R3 · Let the item and player separate','On 7 October, Rigner credited phil (mlgboi) with the Feather Talisman solve. The announcement described two ways to delay contact. One hunter could break the ice under a waiting drop, or the thrower could move away during a long fall. Both give the player time to get away before the Talisman touches water.']],
 takeaway:'“Afar” suggested distance. The completed Journal supplied 50 blocks and the moment to measure it. An R6 theory can explain a direction even while its exact number is unknown.',
 credit:'The early discussion survives as dated text without individual links. The original Journal images below give the completed conditions.',
 refs:[['S033','R2 Journal'],['S034','R3 Journal'],['S004','Community guide']]},
 {id:'history',tag:'7 October · Discovery notes',title:'How hunters got from two leftover Callings to R5',
 summary:'Two items came back after R4. That gave hunters a reason to take “still linger” literally. It left the identity of the next offering open.',
 paragraphs:[
 ['07:22 · A clue on the ground','jpadwicvk reported getting two Callings back and connected that to “linger”. At 10:40, Sivar also pointed to the unconsumed Callings. A hunter who kept picking up the same Calling could miss that clue entirely.'],
 ['12:03 · A pair, still missing a rule','Raynolf suggested a Griffin Feather with an Arachne’s Calling. The suggestion names the pair, but gives neither three units nor an order. The archived text preserves timestamps without edit history, so it cannot establish who proposed the answer first.'],
 ['Around 12:13 · The clear','Jonas announced success. A hunter immediately remembered trying a Griffin Feather before. Jonas later described throwing earlier offerings in as well. A successful pile of items can contain the solution and several unnecessary extras.'],
 ['What the Journal settled','Three Callings must already be in the water when the Feather arrives. Arua reported starting with a Feather, adding three Callings and succeeding on a second Feather. The account leaves the first Feather’s fate open.']],
 takeaway:'The clue about lingering offerings helped identify the setup. Why the trigger had to be a Griffin Feather is still debatable. Bela’s reading connects the plural “offerings” to R3 and R4, but several items share the word Feather.',
 credit:'Times follow the surviving 7 October discussion text. Those lines have no individual message links. The links below document the later accounts and the solved entry.',
 refs:[['S012','Starphi · survivors'],['S062','Jonas · discovery'],['S080','Bela · interpretation'],['S011','Arua · order'],['S038','R5 Journal']]},
 {id:'journal',tag:'R1–R3 · The Journal',title:'Does the original book have to be in your inventory?',
 summary:'R1 separates a change in the Lake from what the player learns on pickup. Later reports separate the progress itself from the copy of the book.',
 paragraphs:[
 ['The object arrives before its explanation','The Chestplate tells players to THROW IN LAKE through the initials of its words. When it vanishes, chat describes something floating up. The pickup line identifies the Journal and says it had been hidden inside the Chestplate. The solved entry preserves the original words and highlights their initials.'],
 ['Two different checks','JJSR saw the same solved entries on a second Journal from Rusty with a different item identifier. Jyn_C reported an R3 update while the Journal was in the Bank Vault. The first comparison changes the copy. The second changes where the player keeps it.']],
 takeaway:'The original copy looks unnecessary for reading earlier progress. Neither case tells us whether R6 needs a Journal action. Keep the original safe.',
 refs:[['S032','R1 Journal'],['S070','Pickup timing'],['S047','JJSR · second copy'],['S058','Jyn_C · mechanics row 6']]},
 {id:'helpers',tag:'R4 and R5 · Multiplayer',title:'Who sets up the Lake, and who gets credit?',
 summary:'A helper supplied all three Callings for an R5 clear. That result answers a narrower question than “can someone else do a riddle for me?”',
 paragraphs:[
 ['24–26 November · From a question to a result','Carrot asked if another player could supply the Callings. On Alpha, ForagingMommy supplied three and a second hunter threw the Griffin Feather. The follow-up confirms that the Feather thrower advanced. These messages describe one clear.'],
 ['17 December · Separate co-ops','Lanturn reported that Amotorem supplied the Callings and Lanturn advanced by throwing the Feather. They were in separate co-ops. On R4, Lanturn stayed passive while Amotorem threw all three Callings. Lanturn did not advance.'],
 ['Where the reports disagree','Jyn_C reported a failed two-plus-one R4 split. Karma Akabane recalled another split succeeding for the final thrower. The second account is indirect. The passive-player result settles neither case because a bystander never makes the third throw.']],
 takeaway:'A useful R4 recording would show two throws by one player and the third by a hunter on R4, all within ten seconds, then that hunter’s Journal. Existing accounts leave that comparison open.',
 credit:'The November links describe a single Alpha clear. The separate-co-op result comes from Lanturn and Amotorem’s December reports. No continuous recording accompanies that comparison here.',
 refs:[['S081','Carrot · question'],['S083','Alpha context'],['S061','Setup'],['S078','Who advanced'],['S079','Karma · split account'],['S058','Jyn_C · row 11']]},
 {id:'extras',tag:'R3–R5 · Counting items',title:'Is a fourth Calling the same as a spare Goblin Egg?',
 summary:'One group reported success with three Callings and three Goblin Eggs. Another reported failure with four Callings. The results are compatible if the Lake counts a specific item.',
 paragraphs:[
 ['Change the count','Jyn_C reported no R5 clear with four Callings and a Feather. The solved entry asks for three. A matched comparison would need to keep order, distance and ownership fixed.'],
 ['Change the surroundings','Amotorem reported R5 success with three extra Goblin Eggs. On R3, a Feather Talisman worked alongside three Arachne Fragments, while a Feather Artifact did not. A higher tier can be a different answer.'],
 ['Change the sequence','One R4 trial failed with extra drops. We do not know if the extras were sitting there before the first throw or landed between the Callings. Those two histories could leave the same items in the water.']],
 takeaway:'A mixed group attempt can tell us what worked together. It rarely tells us which single ingredient failed. For R6, keep the target count, other objects and intervening throws separate.',
 refs:[['S038','R5 wording'],['S058','Four Callings · row 13'],['S037','majod99 · R4 stack comparison']]},
 {id:'corrections',tag:'Evidence checks · Corrections',title:'When a missing item looks like an answer',
 summary:'Ruby reported that a Fairy Armor piece disappeared. A later correction identified Personal Deletor as the explanation. The correction belongs beside the original report.',
 paragraphs:[
 ['Three different outcomes','A drop can leave view, an inventory item can go missing, and the Journal can advance. Only the last one establishes Hunt progress. A pickup, an ordinary despawn and selective consumption can look similar in a short clip.'],
 ['A similar issue with light','Amotorem varied the campfire position and reported six light levels. The screenshots place the fires. They do not show block light, sky light and Refraction changing at one fixed position while Glacite vanishes or returns.']],
 takeaway:'A useful report separates what appeared on screen from the explanation. A missing Journal check leaves an unknown outcome, even when the procedure is detailed.',
 refs:[['S021','Ruby · initial report'],['S022','Ruby · correction'],['S067','Amotorem · campfires']]},
 {id:'context',tag:'History · Competing readings',title:'Which Lake clues actually came from the Hunt?',
 summary:'The Lake had a proposed use before the Hunt. It also attracted community theories that can look surprisingly like official lore when shared without context.',
 paragraphs:[
 ['A developer proposal','The 2024 SkyBlock recap described possible gemstone offerings that could affect the next Mineshaft. That gives the Lake a history of proposed interactions. The recap does not say those rules shipped with Dead Man’s Hunt.'],
 ['A community interpretation','Qualia connected calls and falling feathers to Ovid’s account of Icarus. The parallels make sense once R3 and R4 are known. The story still needs a way to pick one R6 action from the many things that might survive a fall.']],
 takeaway:'Dates matter. An early design proposal, a later literary parallel and an instruction printed in the Journal answer different questions.',
 refs:[['S051','Developer recap'],['S015','Qualia · reading'],['S014','Ovid · Book VIII']]}
];
function story(db,x){
 return `<article id="${x.id}" class="discovery"><div class="story-intro"><p class="eyebrow">${h(x.tag)}</p><h3>${h(x.title)}</h3><p>${h(x.summary)}</p><a class="perma" href="#${x.id}">Link to this finding</a></div><div class="story-evidence">${x.paragraphs.map(([heading,body])=>`<section><h4>${h(heading)}</h4><p>${h(body)}</p></section>`).join('')}<p class="takeaway">${h(x.takeaway)}</p>${x.credit?`<p class="credit">${h(x.credit)}</p>`:''}<div class="story-sources">${x.refs.map(([id,label])=>cite(db,id,label)).join('')}</div></div></article>`;
}
export function digest(){
 return `<section class="dec-digest" aria-label="Community discoveries"><div><p class="eyebrow">From the hunters &nbsp; / &nbsp; October–December</p><h2>Why did three Callings work as a stack on R5?</h2><p>On R4, a stack failed and separate throws worked. On R5, one stack worked. In a separate clear, another hunter supplied all three Callings. Follow the reports that helped separate those two rules.</p></div><div>${link('field','How R5 was found',null,'history')}${link('field','Who gets credit?',null,'helpers')}${link('field','Do extra items matter?',null,'extras')}</div></section>`
}

export function fieldPage(db){
 const {ideas,notes}=db.fieldnotes;
 return `<header class="page-heading"><p class="eyebrow">Community discoveries &nbsp; / &nbsp; 19 December 2026</p><h1>What the Lake checks</h1><p class="lead">Three Callings can mean three throws or three items. The difference only becomes clear when you compare what happened just before the Journal updated.</p></header>
 <nav class="field-nav" aria-label="Community discoveries"><a href="#origins">Early solves</a><a href="#history">How R5 was found</a><a href="#journal">Journal copies</a><a href="#helpers">Multiplayer</a><a href="#extras">Extra items</a><a href="#corrections">Corrections</a><a href="#context">Lake history</a><a href="#turns">Page turns</a><a href="#trial">Scorpius</a><a href="#ideas">14 theories</a><a href="#ledger">Topic index</a></nav>
 <section class="field-block" id="controls"><p class="eyebrow">01 &nbsp; / &nbsp; Solved conditions</p><h2>Three questions at the moment of contact</h2>
 <div class="check-grid"><article><small>R3 &nbsp; / &nbsp; POSITION</small><h3>Where am I now?</h3><p>The thrower must be 50+ blocks away when the Feather Talisman hits the water. A release point by itself tells us too little.</p>${link('guide','R3 wording',null,'R3')}</article>
 <article><small>R4 &nbsp; / &nbsp; HISTORY</small><h3>What just happened?</h3><p>Three Calling arrivals within ten seconds. A hunter can pick an earlier drop back up. Counting the objects left in the water misses that history.</p>${link('tests','Underwater rethrow',null,'O026')}</article>
 <article><small>R5 &nbsp; / &nbsp; PRESENCE</small><h3>What is already there?</h3><p>Three Calling units before the Griffin Feather arrives. A fresh stack worked. In a separate report, another hunter supplied the setup.</p>${link('field','Compare the two clears',null,'helpers')}</article></div>
 <div class="reading-note"><h3>Could the conditions themselves be the pieces?</h3><p>Imagine two identical pools with three Callings in each. One player threw a stack. Another dropped three in quick succession. Only the second history matches the three separate arrivals in R4. On R5, the single stack is enough to set up the Feather. The solved Journal preserves the difference after the drops are gone.</p><p><strong>For R6</strong> · An empty Lake could have started empty or just lost its last item. A theory about removal needs to say why that difference matters. R6 still gives us no clear reason to carry forward the distance or the timer.</p>${link('interpretation','Read the argument and its limits','R6I032')}</div></section>
 <section class="field-block" id="trials"><p class="eyebrow">02 &nbsp; / &nbsp; Community discoveries</p><h2>How the evidence came together</h2><p>Each finding links to the closest available source. Discord links may require server access. The running list of attempts lives in <a href="https://discord.com/channels/996884296860172469/1557376084121616476" target="_blank" rel="noopener noreferrer">Tested Ideas on Discord ↗</a>.</p>${discoveries.map(x=>story(db,x)).join('')}</section>
 <section id="turns" class="field-block"><p class="eyebrow">03 &nbsp; / &nbsp; Recording review</p><h2>Which entries changed twice?</h2><div class="field-story">${timeline()}<div>
 <p>The Chestplate was gone when we first saw the book. R1 was solved and R2 already readable. Before solving R5, only R3 and R4 had gone from locked to readable to solved. R5 then joined them.</p>
 <p>That suggests a group of three, with a serious objection. Any linear quest menu would do this. It cannot tell us whether to assemble three items, three conditions or neither.</p>
 <p>Audio matches place the page turns at 9.40 s, 8.95 s, 25.98 s and 3.03 s in the separate R2–R5 clips. R1 has no comparable match. Its unusual sound matches Drowned conversion, also heard elsewhere. The burp-like sounds overlap drop warnings.</p>${link('route','Audio and timing','R099')}</div></div></section>
 <section id="trial" class="field-block"><p class="eyebrow">04 &nbsp; / &nbsp; Staff and lore</p><h2>“Does the lake not tell you enough?”</h2>
 <p>Scorpius asked about the Lake while campaigning for an Innocent vote. His lawyer promised a hint if Innocent won. The verdict was Guilty. On 10 December Mrkeith confirmed the Hunt was solvable at that point. Neither an exact price nor launch-day solvability follows.</p>
 <p>TimeDeo knew the solution and was unsurprised by the stall. He also said he did not design the Hunt. Filmgoer’s comment about more light on Divan concerned story content. A checkmark on a question is no commitment to reword R6.</p>
 <p>${link('route','Trial and sources','N016')} &nbsp; ${link('sources','Q&A and TimeDeo',null,'S065')} &nbsp; ${link('route','Light controls','N012')}</p></section>
 <section class="field-block" id="ideas"><p class="eyebrow">05 &nbsp; / &nbsp; Interpretations</p><h2>Fourteen ways to approach R6</h2><p>Open any idea to see what suggested it and where the evidence runs out.</p>
 ${ideas.map(({id,title,idea,cue,limit},i)=>`<details class="field-row" id="${id}"><summary><span>${id}</span> ${h(title)}</summary><p>${h(idea)}</p><p><b>Why consider it?</b> ${h(cue)}</p><p><b>Open issue</b> · ${h(limit)}</p>${source(db,2026121301,i+5,'E')}</details>`).join('')}</section>
 <section class="field-block" id="ledger"><p class="eyebrow">06 &nbsp; / &nbsp; Research index</p><h2>Research by topic</h2><p>These leads come from the public research sheet. Dates refer to the original notes. Gaps in the numbering preserve the sheet’s references.</p>
 ${notes.slice().reverse().map(({id,title,text,date})=>`<details class="field-row" id="${id}"><summary><span>${id}</span> ${h(title)}</summary><p>${h(text)}</p><p>${h(date)} · ${source(db,2026112001,Number(id.slice(3))+4,'J')}</p></details>`).join('')}</section>`
}

