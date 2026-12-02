const icons = {
 home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3Z"/>',
 cards:'<rect x="7" y="5" width="14" height="15" rx="2"/><path d="M17 5V3H5a2 2 0 0 0-2 2v12h4m3-7h8m-8 4h6"/>',
 lab:'<path d="M9 3h6m-5 0v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M8 16h8"/>',
 brain:'<path d="M12 5a3 3 0 0 0-5.7-1.3 3.4 3.4 0 0 0-3 4.7A3.8 3.8 0 0 0 3.8 15a3.6 3.6 0 0 0 3.3 4.6A2.8 2.8 0 0 0 12 18m0-13a3 3 0 0 1 5.7-1.3 3.4 3.4 0 0 1 3 4.7 3.8 3.8 0 0 1-.5 6.6 3.6 3.6 0 0 1-3.3 4.6A2.8 2.8 0 0 1 12 18V5M6.3 3.7c-.1 1.8.7 3 2 3.6M3.3 8.4c1.6-.2 2.8.4 3.5 1.7m-3 4.9c1.5.1 2.7-.5 3.4-1.6m10.5-9.7c.1 1.8-.7 3-2 3.6m5 1.1c-1.6-.2-2.8.4-3.5 1.7m3 4.9c-1.5.1-2.7-.5-3.4-1.6"/>',
 notes:'<path d="M5 4h14v16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 12h14M8 8h7M8 11h5"/>',
 quiz:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 12l2 2 4-4m-6 7h6"/>',
 spark:'<path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2Z"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2"/>'
};
const icon = key => '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>';
document.querySelectorAll("[data-icon]").forEach(el => el.innerHTML = icon(el.dataset.icon));
const main = document.getElementById("main");
const labels = {home:"Study hub",course:"Course library",atlas:"Brain atlas",notes:"My notes",cards:"Flashcards",builder:"Quiz builder",quiz:"Practice quizzes",lab:"Interactive labs",advanced:"Advanced psychology",profiles:"Traits and conditions"};
const escapeText = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const byId = id => regions.find(region => region.id === id);
const load = (key, fallback) => {
 try { return JSON.parse(localStorage.getItem("psyche-study-"+key)) ?? fallback; }
 catch { return fallback; }
};
let storageAvailable = true;
function save(key, value){
 try { localStorage.setItem("psyche-study-"+key, JSON.stringify(value)); storageAvailable = true; }
 catch { storageAvailable = false; }
 return storageAvailable;
}
function say(message) { document.getElementById("announcement").textContent = message; }
const visited = new Set(load("visited",[]).filter(id => byId(id)));
let notes = load("notes",[]);
let attempts = load("attempts",0);
let activeNote = null;
let noteTerm = "";
let quizTopic = "brain";
let session = null;
let currentPage,currentRoute;
const lastRegion = {Surface:"frontal","Deep structures":"hippocampus","Cortical areas":"motor","Brainstem detail":"midbrain"};
function updateProgress(){
 document.getElementById("side-progress").innerHTML =
  '<span>'+visited.size+' of '+regions.length+' regions explored</span><progress aria-label="Brain regions explored" value="'+visited.size+'" max="'+regions.length+'"></progress><span>'+attempts+' '+(attempts===1?"quiz":"quizzes")+' completed</span>';
}
function intro(kicker,title,desc,glyph){
 return '<section class="intro"><p class="eyebrow">'+icon(glyph)+escapeText(kicker)+'</p><h1>'+escapeText(title)+'</h1><p>'+escapeText(desc)+'</p></section>';
}
function diagram(region,quiz=false){
 const surface = regions.slice(0,6);
 const drawingOrder = [surface[5],surface[4],...surface.slice(0,4)];
 const isSurface=region.view==="Surface";
 const isStem=region.view==="Brainstem detail";
 const isDeep=region.view==="Deep structures";
 const viewRegions=regions.filter(r=>r.view===region.view);
 const paint=(r,interactive)=>{
  const selected=r===region;
  const fill=quiz&&!selected?"#c6d4c9":r.color;
  return '<path class="region-shape'+(selected?" selected":"")+'" '+(interactive?'data-map="'+r.id+'" role="button" tabindex="0" aria-pressed="'+selected+'" aria-label="'+r.name+'"':'')+' d="'+r.shape+'" fill="'+fill+'">'+(interactive?'<title>'+r.name+'</title>':'')+'</path>';
 };
 const ridges=folds.map(d=>'<path d="'+d+'"/>').join("");
 const [x,y]=region.xy;
 const aria=quiz?'role="img" aria-label="Map with one structure highlighted"':'role="group" aria-label="'+atlasCaption(region.view)+' of the brain"';
 const shapes=isSurface?drawingOrder:viewRegions;
 return '<svg viewBox="17 20 520 310" '+aria+'>'+
  '<defs><filter id="shadow"><feGaussianBlur stdDeviation="6"/></filter></defs>'+
  '<ellipse cx="287" cy="294" rx="'+(isStem?"107":"244")+'" ry="15" fill="#314f4060" opacity=".3" filter="url(#shadow)"/>'+
  (isStem?'<path d="M300 75C332 45 403 57 430 92C468 135 443 204 395 218C361 229 323 219 306 199Z" fill="#dae8da" opacity=".55" stroke="#a0b3a3"/><path d="M339 104Q397 72 427 112M337 126Q409 93 438 137M329 153Q402 123 430 163M326 177Q382 162 414 186" class="folds"/>':
   isSurface?'':'<g aria-hidden="true" class="ghost-map">'+drawingOrder.map(r=>paint(r,false)).join("")+'<g class="folds">'+ridges+'</g></g>')+
  (isDeep?'<path d="M188 175C208 90 326 72 399 104C439 121 458 151 444 177C433 202 407 193 398 167C384 131 346 120 316 125C267 128 241 153 224 185Z" fill="#fbfbec" stroke="#a7b7a1" stroke-width="1.5" opacity=".86"/>':"")+
  shapes.map(r=>paint(r,!quiz)).join("")+
  (isSurface?'<g class="folds highlight" transform="translate(0 2)">'+ridges+'</g><g class="folds">'+ridges+'</g>':"")+
  '<g class="pin"><circle cx="'+x+'" cy="'+y+'" r="13" fill="#fff" opacity=".65"/><circle cx="'+x+'" cy="'+y+'" r="7" fill="#234332" stroke="white" stroke-width="2"/></g></svg>';
}
function renderAtlas(){
 const requested = location.hash.split("/")[1];
 const region = byId(requested) || byId(lastRegion.Surface);
 lastRegion[region.view] = region.id;
 visited.add(region.id);
 save("visited",[...visited]);
 main.innerHTML = intro("Neuroanatomy","Brain atlas","Select a brain region to see where it sits and what it helps you do.","target")+
 '<div class="atlas-grid"><figure class="panel figure"><div class="figure-head"><div class="figure-title">'+icon("layers")+' Brain map</div><div class="switch" role="group" aria-label="Atlas view">'+
 atlasViews.map(view=>'<button type="button" data-view="'+view+'" aria-pressed="'+(view===region.view)+'">'+view+'</button>').join("")+'</div></div>'+
 '<div class="board">'+diagram(region)+'<span class="orientation front">FRONT</span><span class="orientation back">BACK</span></div>'+
 '<figcaption><span>'+atlasCaption(region.view)+' · Schematic</span><span>'+regions.length+' regions across four views</span></figcaption></figure>'+
 '<article class="panel details" aria-labelledby="region-name"><div class="detail-meta"><span class="swatch" style="background:'+region.color+'"></span>'+region.view+'</div><h2 id="region-name">'+region.name+'</h2><p>'+region.summary+'</p><div class="detail-row"><strong>Where it is</strong><span>'+region.location+'</span></div><div class="detail-row"><strong>In everyday life</strong><span>'+region.example+'</span></div><button class="button" data-note-for="'+region.id+'">'+icon("plus")+' Add a note</button></article></div>'+
 '<div class="section-head"><h2>Brain regions</h2>'+call("#builder/atlas","Practice location quiz")+'</div><div class="region-list">'+regions.map(r=>'<button data-region="'+r.id+'" aria-pressed="'+(r===region)+'"><span class="swatch" style="background:'+r.color+'"></span>'+r.name+'</button>').join("")+'</div>'+
 '<p class="source">Read more in <a href="'+book+topics.brain.source+'" target="_blank" rel="noopener">OpenStax Psychology 2e</a>.</p>';
 updateProgress();
}
function noteOptions(selected){
 return '<option value="">General psychology</option>'+regions.map(r=>'<option value="'+r.id+'"'+(r.id===selected?" selected":"")+'>'+r.name+'</option>').join("");
}
const makeId=()=>globalThis.crypto?.randomUUID?.()||String(Date.now())+"-"+Math.random().toString(36).slice(2);
function newNote(region="",title="",body=""){
 const note={id:makeId(),title,body,region,updated:Date.now()};
 notes.unshift(note);
 activeNote = note.id;
 noteTerm = "";
 save("notes",notes);
 if(currentPage === "notes"){ renderNotes(); document.getElementById("note-title").focus(); }
 else { requestedFocus = "#note-title"; location.hash = "notes"; }
}
function paintNotes(){
 const query = noteTerm.trim().toLowerCase();
 const list = [...notes].sort((a,b)=>b.updated-a.updated).filter(n => [n.title,n.body,byId(n.region)?.name ?? "General psychology"].some(t=>t.toLowerCase().includes(query)));
 document.getElementById("note-items").innerHTML = list.length ? list.map(n=>
  '<button class="note-card" data-open-note="'+escapeText(n.id)+'" aria-pressed="'+(n.id===activeNote)+'"><strong>'+escapeText(n.title.trim() || "Untitled note")+'</strong><span>'+escapeText(byId(n.region)?.name ?? "General psychology")+'</span></button>').join("")
  : '<p class="empty">'+(query?"No matching notes.":"Your saved notes will appear here.")+'</p>';
}
function renderNotes(){
 const note = notes.find(n=>n.id===activeNote);
 main.innerHTML = intro("Notebook","My notes","Keep lecture notes, study prompts, and observations from the brain atlas together.","notes")+
 '<div class="notes-grid"><section class="panel notes-list"><div class="notes-head"><h2>Notebook</h2><button class="button" data-new-note>'+icon("plus")+' New note</button></div><label class="sr-only" for="note-search">Find a note</label><input class="search" id="note-search" type="search" placeholder="Find a note" value="'+escapeText(noteTerm)+'"><div class="note-items" id="note-items"></div><details class="note-backup"><summary>Notebook backup</summary><p class="empty">Download your notes or merge a previous Psyche Lab backup.</p><div class="row-actions"><button class="button" data-export-notes>Export</button><label class="button import-label">Import<input id="import-notes" type="file" accept=".json,application/json"></label></div><p class="save-status" id="backup-status" role="status"></p></details></section>'+
 '<section class="panel editor">'+(note?'<div class="editor-head"><h2>Edit note</h2><span id="save-status" class="save-status" role="status">'+(storageAvailable?"Saved on this browser":"Browser storage is unavailable")+'</span></div>'+
 '<label class="field">Title<input id="note-title" data-note-field="title" value="'+escapeText(note.title)+'" placeholder="Untitled note"></label>'+
 '<label class="field">Related region<select data-note-field="region">'+noteOptions(note.region)+'</select></label>'+
 '<label class="field">Notes<textarea data-note-field="body" placeholder="Write your notes here…">\n'+escapeText(note.body)+'</textarea></label>'+
 '<div class="row-actions">'+(note.region?'<a class="button" href="#atlas/'+note.region+'">View brain region</a>':"")+'<button class="button danger" data-delete-note>Delete note</button></div>'
 :'<h2>Start a note</h2><p class="empty">Choose a note from your notebook or create a new one. Notes save automatically in this browser.</p><button class="button primary" data-new-note>'+icon("plus")+' New note</button>')+'</section></div>';
 paintNotes();
}
function shuffle(items){
 const copy = [...items];
 for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
 return copy;
}
function makeSession(questions,{label=topics[quizTopic].name,restart=questions,custom=true,exam=false,returnTo=""}={}){
 return {index:0,questions:shuffle(questions).map(q=>({data:q,options:shuffle(q.slice(1,5)),answer:null})),done:false,label,restart,custom,exam,returnTo};
}
function startQuiz(questions=topics[quizTopic].questions,settings={custom:false}){
 session=makeSession(questions,settings);
 renderQuiz();
 main.querySelector(".quiz-panel h2").focus();
}
function topicSource(){
 if(session?.returnTo)return "";
 if(session?.custom)return '<p class="source">Read more in <a href="'+book+'preface" target="_blank" rel="noopener">OpenStax Psychology 2e</a>.</p>';
 return '<p class="source">Review the topic in <a href="'+book+topics[quizTopic].source+'" target="_blank" rel="noopener">OpenStax Psychology 2e</a>.</p>';
}
function reviewAnswer(q){
 const right=q.answer===q.data[1];
 return '<div class="review"><strong>'+escapeText(q.data[0])+'</strong>'+
 (right?'':'<p>Your answer: '+escapeText(q.answer)+'</p>')+
 '<p><strong>Correct answer: '+escapeText(q.data[1])+'</strong></p><p>'+escapeText(q.data[5])+'</p>'+
 (q.data[6]?'<a href="#atlas/'+q.data[6]+'">Review '+escapeText(byId(q.data[6]).name)+'</a>':"")+questionReading(q.data)+'</div>';
}
function renderQuiz(){
 let body;
 if(!session){
  body = '<h2 tabindex="-1">Choose a topic</h2><p>Get instant feedback on five multiple-choice questions.</p><div class="topic-grid" role="group" aria-label="Quiz topics">'+
   Object.entries(topics).map(([id,t])=>'<button class="topic" data-topic="'+id+'" aria-pressed="'+(id===quizTopic)+'"><strong>'+escapeText(t.name)+'</strong><span>'+t.questions.length+' questions</span></button>').join("")+
   '</div><button class="button primary" data-start-quiz>Start practice</button> '+call("#builder","Open quiz builder")+topicSource();
 } else if(session.done){
  const missed=session.questions.filter(q=>q.answer!==q.data[1]);
  body = '<p class="eyebrow">'+escapeText(session.label)+'</p><h2 tabindex="-1">'+(session.questions.length-missed.length)+' of '+session.questions.length+' correct</h2><p>'+ (missed.length?"Review the questions you missed, then try them again.":"You answered every question correctly.")+'</p>'+
  missed.map(reviewAnswer).join("")+
  (session.exam&&missed.length<session.questions.length?'<details class="exam-review"><summary>Review correct answers</summary>'+session.questions.filter(q=>q.answer===q.data[1]).map(reviewAnswer).join("")+'</details>':"")+
  '<div class="row-actions">'+(missed.length?'<button class="button primary" data-retry>Retry missed questions</button>':"")+'<button class="button" data-restart>Restart round</button><button class="button" data-end-quiz>'+(session.returnTo?"Back to practice options":"Choose a topic")+'</button>'+call("#home","Study hub")+'</div>'+topicSource();
 } else {
  const q=session.questions[session.index];
  body = '<div class="detail-meta">'+escapeText(session.label)+(session.exam?" · Exam mode":"")+' · Question '+(session.index+1)+' of '+session.questions.length+'</div><progress aria-label="Questions answered" value="'+(session.index+(q.answer!==null?1:0))+'" max="'+session.questions.length+'"></progress><h2 tabindex="-1">'+escapeText(q.data[0])+'</h2>'+
   (q.data[7]?.startsWith("spot:")?'<div class="board quiz-map">'+diagram(byId(q.data[6]),true)+'</div><details class="map-clue"><summary>Location clue</summary><p>'+escapeText(byId(q.data[6]).location)+'</p></details>':"")+
   '<div class="options">'+q.options.map((option,i)=>{
    const answered=q.answer!==null;
    const cls=answered?(session.exam?(option===q.answer?" submitted":""):option===q.data[1]?" correct":option===q.answer?" incorrect":""):"";
    return '<button class="option'+cls+'" data-answer="'+i+'"'+(answered?" disabled":"")+'><b aria-hidden="true">'+String.fromCharCode(65+i)+'</b>'+escapeText(option)+'</button>';
   }).join("")+'</div>'+
   (q.answer!==null?(session.exam?'<div class="feedback" id="feedback" tabindex="-1">Answer recorded. Review the explanation after the round.</div>':'<div class="feedback'+(q.answer===q.data[1]?"":" wrong")+'" id="feedback" tabindex="-1"><strong>'+(q.answer===q.data[1]?"Correct.":"Correct answer: "+escapeText(q.data[1]))+'</strong> '+escapeText(q.data[5])+questionReading(q.data)+'</div>'):"")+
   '<div class="row-actions"><button class="button primary" data-next '+(q.answer===null?"disabled":"")+'>'+(session.index===session.questions.length-1?"See results":"Next question")+'</button><button class="button" data-end-quiz>'+(session.returnTo?"Back to practice options":"Choose a topic")+'</button></div>';
 }
 const quizPage=quizSection();
 const title={advanced:"Challenge quizzes",profiles:"Practice cases",builder:"Practice quizzes"}[quizPage];
 main.innerHTML = intro("Retrieval practice",title,"Test what you remember and use the explanations to guide your next review.","quiz")+'<section class="panel quiz-panel">'+body+'</section>';
}
function quizSection(){
 const page=session?.returnTo.split("/")[0];
 return page==="#advanced"?"advanced":page==="#profiles"?"profiles":"builder";
}
let requestedFocus;
function navigate(){
 const route=location.hash.slice(1);
 const page=route.split("/")[0];
 const next=Object.hasOwn(labels,page)?page:"home";
 const changed=currentPage!==next||next==="profiles"&&currentRoute!==route;
 currentRoute=route;
 currentPage=next;
 document.querySelectorAll("[data-page]").forEach(a=>{ if(a.dataset.page===(next==="quiz"?quizSection():next))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current"); });
 document.getElementById("breadcrumb").textContent=labels[next];
 if(next==="home") renderHome();
 if(next==="course") renderCourse();
 if(next==="cards") renderCards();
 if(next==="builder") renderBuilder();
 if(next==="lab") renderLab();
 if(next==="advanced") renderAdvanced();
 if(next==="profiles") renderProfiles();
 if(next==="atlas") renderAtlas();
 if(next==="notes") {
  if(activeNote===null && notes.length) activeNote=notes[0].id;
  renderNotes();
 }
 if(next==="quiz") renderQuiz();
 if(changed && location.hash) window.scrollTo(0,0);
 if(requestedFocus) { main.querySelector(requestedFocus)?.focus({preventScroll:true}); requestedFocus=null; }
 else if(changed && location.hash) main.focus({preventScroll:true});
}
function selectRegion(id, selector){
 if(location.hash==="#atlas/"+id){say(byId(id).name+" selected");return;}
 requestedFocus=selector;
 location.hash="atlas/"+id;
}
main.addEventListener("click",event=>{
 const el=event.target.closest("button,[data-map]");
 if(!el) return;
 const d=el.dataset;
 if(d.map) selectRegion(d.map,'[data-map="'+d.map+'"]');
 if(d.region) selectRegion(d.region,'[data-region="'+d.region+'"]');
 if(d.view) selectRegion(lastRegion[d.view],'[data-view="'+d.view+'"]');
 if(d.noteFor!==undefined) newNote(d.noteFor);
 if(d.newNote!==undefined) newNote();
 if(d.exportNotes!==undefined)exportNotes();
 if(d.openNote!==undefined){ activeNote=d.openNote;renderNotes();document.getElementById("note-title").focus(); }
 if(d.deleteNote!==undefined && confirm("Delete this note?")){
  notes=notes.filter(n=>n.id!==activeNote);activeNote=notes[0]?.id ?? null;
  const saved=save("notes",notes);renderNotes();main.querySelector("[data-new-note]").focus();say(saved?"Note deleted":"Note removed for this session. Browser storage is unavailable.");
 }
 if(d.topic){quizTopic=d.topic;renderQuiz();main.querySelector('[data-topic="'+d.topic+'"]').focus();}
 if(d.startQuiz!==undefined) startQuiz();
 if(d.restart!==undefined) startQuiz(session.restart,session);
 if(d.retry!==undefined) startQuiz(session.questions.filter(q=>q.answer!==q.data[1]).map(q=>q.data),{...session,exam:false});
 if(d.endQuiz!==undefined){
  if(!session.done && session.questions.some(q=>q.answer!==null) && !confirm("Leave this practice round? Your current answers will be cleared.")) return;
  const {custom,returnTo}=session;session=null;
  if(custom){location.hash=returnTo||"builder";return;}
  renderQuiz();main.querySelector(".quiz-panel h2").focus();
 }
 if(d.answer!==undefined){
  const q=session.questions[session.index];
  if(q.answer===null){q.answer=q.options[Number(d.answer)];renderQuiz();document.getElementById("feedback").focus();}
 }
 if(d.next!==undefined){
  if(session.index===session.questions.length-1){session.done=true;attempts++;save("attempts",attempts);finishTrackedQuiz();updateProgress();}
  else session.index++;
  renderQuiz();main.querySelector(".quiz-panel h2").focus();
 }
});
main.addEventListener("keydown",event=>{
 const map=event.target.closest("[data-map]");
 if(map && (event.key==="Enter" || event.key===" ")){event.preventDefault();map.dispatchEvent(new MouseEvent("click",{bubbles:true}));}
});
main.addEventListener("input",event=>{
 const el=event.target;
 if(el.id==="note-search"){noteTerm=el.value;paintNotes();return;}
 const field=el.dataset.noteField;
 if(!field) return;
 const note=notes.find(n=>n.id===activeNote);
 note[field]=el.value;
 note.updated=Date.now();
 const saved=save("notes",notes);
 if(field==="region"){renderNotes();main.querySelector('[data-note-field="region"]').focus();}
 else {paintNotes();document.getElementById("save-status").textContent=saved?"Saved on this browser":"Browser storage is unavailable";}
});
document.querySelector(".skip").addEventListener("click",event=>{event.preventDefault();main.focus();});
studyEvents();
advancedEvents();
profileEvents();
labEvents();
main.addEventListener("change",event=>{if(event.target.id==="import-notes")importNotes(event.target.files[0]);});
window.addEventListener("hashchange",navigate);
navigate();
updateProgress();
