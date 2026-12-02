const study = {
 learned:new Set(loadLater("learned",[])),
 bookmarks:new Set(loadLater("bookmarks",[])),
 cards:loadLater("cards",{}),
 personal:loadLater("personal",[]),
 history:loadLater("history",[]),
 mistakes:loadLater("mistakes",{}),
 goal:loadLater("goal",{date:"",unit:"all",daily:15}),
 daily:loadLater("daily",{}),
 scope:"all",query:"",favorites:false,cardScope:"all",deckMode:"due",deck:[],cardIndex:0,revealed:false,
 builder:{unit:"all",mode:"mixed",count:15}
};
function loadLater(key,fallback){
 try{return JSON.parse(localStorage.getItem("psyche-study-"+key))??fallback;}catch{return fallback;}
}
const unitById=id=>curriculum.find(unit=>unit.id===id);
const conceptById=id=>concepts.find(card=>card.id===id);
const dayKey=(date=new Date())=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
const oneDay=86400000;
function saveStudy(key,value=study[key]){
 const persisted=save(key,value instanceof Set?[...value]:value);
 if(!persisted)say("Browser storage is unavailable. Changes are available for this session.");
}
function track(action,amount=1){
 const day=dayKey();
 const entry=study.daily[day] ||= {cards:0,questions:0,concepts:0};
 entry[action]=(entry[action]||0)+amount;
 saveStudy("daily");
}
const dayProgress=()=>study.daily[dayKey()]||{cards:0,questions:0,concepts:0};
const dailyTotal=()=>Object.values(dayProgress()).reduce((sum,n)=>sum+n,0);
const conceptText=c=>[c.term,c.definition,c.example].join(" ").toLowerCase();
const qty=(n,word)=>n+" "+word+(n===1?"":"s");
const unitOptions=(value,extra="")=>'<option value="all">All subjects</option>'+curriculum.map(u=>'<option value="'+u.id+'"'+(value===u.id?" selected":"")+'>'+escapeText(u.name)+'</option>').join("")+extra;
const call=(href,text,primary=false)=>'<a class="button'+(primary?" primary":"")+'" href="'+href+'">'+escapeText(text)+'</a>';
const questionCount=()=>concepts.length*3+regions.length+Object.values(topics).reduce((sum,t)=>sum+t.questions.length,0)+advancedQuestionCount()+clinicalQuestionCount();
const courseSource=unit=>unit.url?advancedSource(unit.url,"Related reading"):'<a href="'+book+unit.source+'" target="_blank" rel="noopener">Read the OpenStax chapter</a>';
function summaryStat(n,label,href){
 return '<a class="panel stat" href="'+href+'"><strong>'+n+'</strong><span>'+escapeText(label)+'</span></a>';
}
function renderHome(){
 const due=deckPool("all","due").length;
 const recent=study.history.slice(0,5);
 const limits=dayProgress();
 const weak=Object.entries(study.mistakes).sort((a,b)=>b[1].misses-a[1].misses).slice(0,3);
 const goal=study.goal;
 const distance=goal.date?Math.round((Date.parse(goal.date+"T12:00:00")-Date.parse(dayKey()+"T12:00:00"))/oneDay):null;
 const exam=distance===null?"Set an exam date to count down here.":distance<0?"Your selected exam date has passed.":distance===0?"Your exam is today.":qty(distance,"day")+" until your exam.";
 const focus=goal.unit!=="all"?unitById(goal.unit).name:"All subjects";
 main.innerHTML=intro("Your study workspace","Study hub","Plan your next session and pick up where you left off.","spark")+
 '<div class="stats">'+summaryStat(curriculum.length,"course units","#course")+summaryStat(study.learned.size+" / "+concepts.length,"concepts learned","#course")+summaryStat(due,"flashcards ready","#cards")+summaryStat(questionCount(),"practice prompts","#builder")+'</div>'+
 '<div class="study-layout"><section class="panel study-panel"><div class="section-top"><div><p class="eyebrow">Daily plan</p><h2>Today’s study session</h2></div><span class="pill">'+dailyTotal()+' / '+goal.daily+' actions</span></div><progress class="study-progress" aria-label="Daily study target" max="'+goal.daily+'" value="'+Math.min(goal.daily,dailyTotal())+'"></progress>'+
 '<div class="action-line"><div><strong>Learn a concept</strong><p>'+qty(limits.concepts,"concept")+' marked learned today</p></div>'+call(goal.unit==="all"?"#course":"#course/"+goal.unit,"Open lessons")+'</div>'+
 '<div class="action-line"><div><strong>Recall from memory</strong><p>'+qty(limits.cards,"card")+' reviewed today</p></div>'+call(goal.unit==="all"?"#cards":"#cards/"+goal.unit,"Review cards")+'</div>'+
 '<div class="action-line"><div><strong>Apply your knowledge</strong><p>'+qty(limits.questions,"question")+' answered today</p></div>'+call(goal.unit==="all"?"#builder":"#builder/"+goal.unit,"Build a quiz")+'</div></section>'+
 '<section class="panel study-panel"><p class="eyebrow">Exam plan</p><h2>'+escapeText(focus)+'</h2><p>'+escapeText(exam)+'</p><form id="study-goal"><label class="field">Exam date<input type="date" name="date" value="'+escapeText(goal.date)+'"></label><label class="field">Focus subject<select name="unit">'+unitOptions(goal.unit)+'</select></label><label class="field">Daily study actions<input type="number" name="daily" min="1" max="200" required value="'+goal.daily+'"></label><button class="button primary" type="submit">Save plan</button></form></section>'+
 '<section class="panel study-panel"><h2>Recent quiz results</h2>'+(recent.length?recent.map(r=>'<div class="action-line"><div><strong>'+escapeText(r.label)+'</strong><p>'+escapeText(r.date)+'</p></div><span class="pill">'+r.correct+' / '+r.total+'</span></div>').join(""):'<p class="empty">Completed quizzes will appear here.</p>')+'</section>'+
 '<section class="panel study-panel"><h2>Review trouble spots</h2><p class="empty">'+(weak.length?"Retry missed prompts from across your quizzes.":"Missed prompts will appear here after a quiz.")+'</p>'+
 weak.map(([,m])=>'<div class="action-line"><div><strong>'+escapeText(m.label)+'</strong><p>'+m.misses+(m.misses===1?" miss":" misses")+'</p></div></div>').join("")+
 (weak.length?'<button class="button primary" data-study="review-misses">Practice missed prompts</button>':call("#builder","Build a quiz"))+'</section></div>';
}
function renderCourse(){
 const unit=unitById(location.hash.split("/")[1]);
 if(unit&&unit.id!==study.courseRoute){study.query="";study.favorites=false;}
 study.courseRoute=unit?.id;
 main.innerHTML=intro("Course library",unit?unit.name:"Explore psychology",unit?unit.description:"Study core terms and see how they apply to everyday examples.","notes")+
 '<div class="course-tools">'+(unit?call("#course","All subjects"):"")+'<label class="sr-only" for="course-search">Search concepts</label><input id="course-search" class="search" type="search" placeholder="Search concepts, definitions, and examples" value="'+escapeText(study.query)+'"><button class="button" data-study="favorites" aria-pressed="'+study.favorites+'">Saved concepts</button></div>'+
 (unit?'<div class="course-unit-links">'+call("#cards/"+unit.id,"Study flashcards")+(unit.level==="advanced"?call("#advanced/quiz/"+unit.id,"Challenge quiz"):unit.level==="focused"?call("#profiles/practice/"+unit.id,"Practice cases"):call("#builder/"+unit.id,"Quiz this subject"))+courseSource(unit)+'</div>':"")+
 '<div id="course-results"></div>';
 paintCourse(unit);
}
function paintCourse(unit=unitById(location.hash.split("/")[1])){
 const query=study.query.trim().toLowerCase();
 const list=unit?unit.concepts:concepts;
 const matched=list.filter(c=>(!study.favorites||study.bookmarks.has(c.id))&&(!query||conceptText(c).includes(query)));
 const container=document.getElementById("course-results");
 if(!unit&&!query&&!study.favorites){
  const grid=units=>'<div class="unit-grid">'+units.map(u=>{
   const done=u.concepts.filter(c=>study.learned.has(c.id)).length;
   return '<a class="panel unit-card" href="#course/'+u.id+'"><span class="pill">'+qty(u.concepts.length,"concept")+'</span><h2>'+escapeText(u.name)+'</h2><p>'+escapeText(u.description)+'</p><progress class="study-progress" aria-label="Learned concepts" value="'+done+'" max="'+u.concepts.length+'"></progress><small>'+done+' / '+u.concepts.length+' learned</small></a>';
  }).join("")+'</div>';
  container.innerHTML='<div class="section-head"><h2>Introductory subjects</h2></div>'+grid(curriculum.filter(u=>!u.level))+'<div class="section-head"><h2>Advanced subjects</h2>'+call("#advanced","Advanced psychology")+'</div>'+grid(advancedUnits)+'<div class="section-head"><h2>Personality and clinical psychology</h2>'+call("#profiles","Browse profiles")+'</div>'+grid(clinicalUnits);
  return;
 }
 container.innerHTML='<div class="section-head"><h2>'+qty(matched.length,"concept")+'</h2></div>'+
 (matched.length?'<div class="concept-list">'+matched.map(c=>'<article class="panel concept-card"><p class="eyebrow">'+escapeText(unitById(c.unit).name)+'</p><h3>'+escapeText(c.term)+'</h3><p>'+escapeText(c.definition)+'</p><p class="concept-example"><strong>Example</strong> '+escapeText(c.example)+'</p><div class="row-actions">'+
 '<button class="button" data-study="learned" data-id="'+c.id+'" aria-pressed="'+study.learned.has(c.id)+'">'+(study.learned.has(c.id)?"Learned":"Mark as learned")+'</button>'+
 '<button class="button" data-study="bookmarks" data-id="'+c.id+'" aria-pressed="'+study.bookmarks.has(c.id)+'">'+(study.bookmarks.has(c.id)?"Saved":"Save concept")+'</button><button class="button" data-study="concept-note" data-id="'+c.id+'">Add note</button></div></article>').join("")+'</div>':'<p class="panel study-panel empty">No concepts match your filters.</p>');
}
const atlasCards=()=>regions.map(r=>({id:"atlas-"+r.id,unit:"atlas",term:r.name,definition:r.summary,example:r.location,region:r.id}));
const allCards=()=>[...concepts,...atlasCards(),...study.personal];
function deckPool(scope,mode){
 return allCards().filter(c=>{
  const state=study.cards[c.id];
  return (scope==="all"||scope===c.unit)&&(mode==="all"||mode==="due"&&(!state||state.due<=Date.now())||mode==="saved"&&study.bookmarks.has(c.id));
 });
}
function renderCards(){
 const requested=location.hash.split("/")[1];
 if(requested&&unitById(requested)&&study.cardScope!==requested&&!study.deck.length)study.cardScope=requested;
 const cards=deckPool(study.cardScope,study.deckMode);
 const scopeOptions=unitOptions(study.cardScope,["atlas","personal"].map(id=>'<option value="'+id+'"'+(study.cardScope===id?" selected":"")+'>'+({atlas:"Brain atlas",personal:"My cards"})[id]+'</option>').join(""));
 const c=study.deck[study.cardIndex];
 let body;
 if(c){
  body='<section class="panel flashcard"><div class="section-top"><span class="eyebrow">'+escapeText(unitById(c.unit)?.name||({atlas:"Brain atlas",personal:"My cards"})[c.unit])+'</span><span class="pill">'+(study.cardIndex+1)+' / '+study.deck.length+'</span></div>'+
  '<h2 tabindex="-1">'+escapeText(c.term)+'</h2>'+
  (study.revealed?'<p class="flash-answer">'+escapeText(c.definition)+'</p>'+(c.example?'<p class="concept-example">'+escapeText(c.example)+'</p>':"")+
   (c.region?'<p>'+call("#atlas/"+c.region,"View in atlas")+'</p>':"")+
   '<p class="empty">How well did you recall it?</p><div class="row-actions flash-ratings">'+[["again","Again"],["hard","Hard"],["good","Good"],["easy","Easy"]].map(([id,label])=>'<button class="button '+(id==="good"?"primary":"")+'" data-study="rate" data-id="'+id+'">'+label+'</button>').join("")+'</div>'
   :'<p>Say or write the answer before revealing it.</p><button class="button primary" data-study="reveal">Reveal answer</button>')+
  '<button class="text-button" data-study="close-deck">Finish this session</button></section>';
 } else {
  body='<div class="study-layout"><section class="panel study-panel"><h2>Review deck</h2><label class="field">Subject<select id="card-scope">'+scopeOptions+'</select></label><label class="field">Study mode<select id="deck-mode">'+[["due","Due and new cards"],["all","All cards"],["saved","Saved concepts"]].map(([id,label])=>'<option value="'+id+'"'+(id===study.deckMode?" selected":"")+'>'+label+'</option>').join("")+'</select></label><p class="empty">'+qty(cards.length,"card")+' available. Sessions contain up to 20 cards.</p><button class="button primary" data-study="start-deck"'+(!cards.length?" disabled":"")+'>Start review</button></section>'+
  '<section class="panel study-panel"><h2>Create a flashcard</h2><form id="personal-card"><label class="field">Prompt<input name="term" maxlength="180" required></label><label class="field">Answer<textarea name="definition" required maxlength="3000" rows="3"></textarea></label><button class="button" type="submit">Save flashcard</button></form><p class="empty">'+study.personal.length+' personal cards</p>'+
  (study.personal.length?'<details><summary>Manage my cards</summary>'+study.personal.map(c=>'<div class="action-line"><span>'+escapeText(c.term)+'</span><button class="button danger" data-study="delete-card" data-id="'+escapeText(c.id)+'">Delete</button></div>').join("")+'</details>':"")+'</section></div>';
 }
 main.innerHTML=intro("Spaced review","Flashcards","Recall the answer first, then rate it to schedule your next review.","quiz")+body;
}
function nextCard(rating){
 const c=study.deck[study.cardIndex];
 const previous=study.cards[c.id]?.interval||0;
 const interval={again:0,hard:Math.max(1,Math.round(previous*1.2)),good:Math.max(2,Math.round(previous*2)),easy:Math.max(4,Math.round(previous*2.8))}[rating];
 study.cards[c.id]={interval,due:Date.now()+(interval?interval*oneDay:10*60*1000)};
 saveStudy("cards");track("cards");
 study.cardIndex++;
 study.revealed=false;
 if(study.cardIndex===study.deck.length){study.deck=[];study.cardIndex=0;say("Flashcard session complete");}
 renderCards();
 (main.querySelector(".flashcard h2")||main.querySelector("[data-study=start-deck]")||main).focus();
}
function renderBuilder(){
 const requested=location.hash.split("/")[1];
 if((requested==="atlas"||unitById(requested))&&study.builderRoute!==requested)study.builder.unit=requested;
 study.builderRoute=requested;
 const {unit,mode,count}=study.builder;
 const selected=(a,b)=>a===b?" selected":"";
 main.innerHTML=intro("Exam preparation","Quiz builder","Choose a subject and question style, or mix everything into one practice exam.","quiz")+
 '<div class="study-layout"><section class="panel study-panel"><h2>Build a practice round</h2><form id="quiz-builder"><label class="field">Subject<select name="unit">'+unitOptions(unit,'<option value="atlas"'+selected(unit,"atlas")+'>Brain atlas locations</option>')+'</select></label>'+
 '<label class="field">Question style<select name="mode">'+[["mixed","Mixed practice"],["scenario","Match a scenario to a concept"],["recall","Identify the term"],["definition","Choose the definition"]].map(([id,label])=>'<option value="'+id+'"'+selected(id,mode)+'>'+label+'</option>').join("")+'</select></label>'+
 '<label class="field">Questions per round<select name="count">'+[5,10,15,25,40,60].map(n=>'<option'+selected(n,count)+'>'+n+'</option>').join("")+'</select></label>'+
 '<p class="empty" id="builder-availability"></p><button class="button primary" type="submit">Start quiz</button></form></section>'+
 '<aside class="panel study-panel"><h2>Focused practice</h2><p>Brain atlas questions ask you to identify a highlighted region. Mixed practice combines application, recall, and definitions.</p><div class="course-unit-links">'+call("#quiz","Quick five-question quizzes")+call("#advanced/quiz","Advanced challenge quizzes")+call("#profiles/practice","Personality and clinical cases")+'</div>'+
 '<p class="empty">'+qty(Object.keys(study.mistakes).length,"missed prompt")+' in your review queue.</p><button class="button" data-study="review-misses"'+(Object.keys(study.mistakes).length?"":" disabled")+'>Review missed prompts</button></aside></div>';
 updateBuilderCount(document.getElementById("quiz-builder"));
}
function questionPool(unit,mode){
 const definitions=unit==="all"?concepts:(unitById(unit)?.concepts||[]);
 const modes=mode==="mixed"?["scenario","recall","definition"]:[mode];
 const ids=definitions.flatMap(c=>modes.map(m=>m+":"+c.id));
 return unit==="atlas"?regions.map(r=>"spot:"+r.id):unit==="all"&&mode==="mixed"?[...ids,...regions.map(r=>"spot:"+r.id)]:ids;
}
function updateBuilderCount(form){
 const data=new FormData(form);
 const pool=questionPool(data.get("unit"),data.get("mode")).length;
 const n=Math.min(pool,Number(data.get("count")));
 document.getElementById("builder-availability").textContent=n+" questions this round · "+pool+" available for this selection";
}
function makeQuestion(id){
 const [mode,target]=id.split(":");
 if(mode==="spot"){
  const region=byId(target);
  if(!region)return null;
  const peers=regions.filter(r=>r.view===region.view&&r!==region);
  return ["Which structure is highlighted on the map?",region.name,...shuffle(peers).slice(0,3).map(r=>r.name),region.location,target,id];
 }
 const c=conceptById(target);
 if(!c)return null;
 const peers=shuffle(unitById(c.unit).concepts.filter(other=>other!==c)).slice(0,3);
 const prompt={scenario:c.example+" Which specific concept best fits?",recall:"Which term matches this definition? "+c.definition,definition:"Which definition best describes "+c.term+"?"}[mode];
 const key=mode==="definition"?"definition":"term";
 return [prompt,c[key],...peers.map(p=>p[key]),mode==="definition"?c.example:c.term+" — "+c.definition,"",id];
}
function navToQuiz(questions,label,settings={}){
 session=makeSession(questions,{label,restart:questions,...settings});
 location.hash="quiz";
 if(currentPage==="quiz"){renderQuiz();main.querySelector(".quiz-panel h2").focus();}
}
function finishTrackedQuiz(){
 const correct=session.questions.filter(q=>q.answer===q.data[1]).length;
 study.history.unshift({date:dayKey(),label:session.label,correct,total:session.questions.length});
 study.history=study.history.slice(0,80);
 saveStudy("history");
 track("questions",session.questions.length);
 for(const q of session.questions){
  const id=q.data[7]||"legacy:"+q.data[0];
  if(q.answer===q.data[1]){delete study.mistakes[id];continue;}
  const saved=study.mistakes[id];
  study.mistakes[id]={label:q.data[8]?.label||(q.data[7]?.startsWith("spot:")?byId(q.data[6]).name:conceptById(q.data[7]?.split(":")[1])?.term)||q.data[0],misses:(saved?.misses||0)+1,data:q.data};
 }
 saveStudy("mistakes");
}
function studyEvents(){
 main.addEventListener("input",event=>{
  if(event.target.id==="course-search"){study.query=event.target.value;paintCourse();}
 });
 main.addEventListener("change",event=>{
  if(event.target.id==="card-scope"){study.cardScope=event.target.value;renderCards();document.getElementById("card-scope").focus();}
  if(event.target.id==="deck-mode"){study.deckMode=event.target.value;renderCards();document.getElementById("deck-mode").focus();}
  if(event.target.closest("#quiz-builder"))updateBuilderCount(event.target.form);
 });
 main.addEventListener("submit",event=>{
  const form=event.target;
  if(!["study-goal","personal-card","quiz-builder"].includes(form.id))return;
  event.preventDefault();
  const data=new FormData(form);
  if(form.id==="study-goal"){
   study.goal={date:data.get("date"),unit:data.get("unit"),daily:Number(data.get("daily"))};
   saveStudy("goal");renderHome();say("Study plan saved");
  }
  if(form.id==="personal-card"){
   const term=data.get("term").trim(),definition=data.get("definition").trim();
   if(!term||!definition)return;
   study.personal.push({id:"personal-"+makeId(),unit:"personal",term,definition,example:""});
   saveStudy("personal");
   study.cardScope="personal";
   study.deckMode="all";
   history.replaceState(null,"","#cards");
   renderCards();say("Flashcard saved");
  }
  if(form.id==="quiz-builder"){
   study.builder={unit:data.get("unit"),mode:data.get("mode"),count:Number(data.get("count"))};
   const {unit,mode,count}=study.builder;
   let pool=shuffle(questionPool(unit,mode));
   if(mode==="mixed"){
    // Put one question per concept first, then use the remaining variants if needed.
    const used=new Set(),first=[],rest=[];
    for(const id of pool){const target=id.split(":")[1];(used.has(target)?rest:first).push(id);used.add(target);}
    pool=[...first,...rest];
   }
   const questions=pool.slice(0,count).map(makeQuestion);
   navToQuiz(questions,unit==="all"?"Mixed psychology":unit==="atlas"?"Brain atlas locations":unitById(unit).name);
  }
 });
 main.addEventListener("click",event=>{
  const el=event.target.closest("[data-study]");
  if(!el)return;
  const {study:action,id}=el.dataset;
  if(action==="favorites"){study.favorites=!study.favorites;el.setAttribute("aria-pressed",study.favorites);paintCourse();}
  if(action==="learned"||action==="bookmarks"){
   const set=study[action];
   if(set.has(id))set.delete(id);else {set.add(id);if(action==="learned")track("concepts");}
   saveStudy(action);paintCourse();main.querySelector('[data-study="'+action+'"][data-id="'+id+'"]')?.focus();
  }
  if(action==="concept-note"){const c=conceptById(id);newNote("",c.term,c.definition+"\n\nExample: "+c.example);}
  if(action==="start-deck"){
   const pool=shuffle(deckPool(study.cardScope,study.deckMode));
   if(study.deckMode==="due")pool.sort((a,b)=>(study.cards[a.id]?.due??Infinity)-(study.cards[b.id]?.due??Infinity));
   study.deck=pool.slice(0,20);study.cardIndex=0;study.revealed=false;renderCards();main.querySelector(".flashcard h2").focus();
  }
  if(action==="close-deck"){study.deck=[];study.cardIndex=0;renderCards();main.querySelector("#card-scope").focus();}
  if(action==="reveal"){study.revealed=true;renderCards();main.querySelector(".flashcard h2").focus();}
  if(action==="rate")nextCard(id);
  if(action==="delete-card"&&confirm("Delete this personal flashcard?")){
   study.personal=study.personal.filter(c=>c.id!==id);delete study.cards[id];saveStudy("personal");saveStudy("cards");renderCards();say("Flashcard deleted");
  }
  if(action==="review-misses"){
   const questions=shuffle(Object.values(study.mistakes)).slice(0,25).map(m=>m.data);
   if(questions.length)navToQuiz(questions,"Missed questions");
  }
 });
}

function exportNotes(){
 const blob=new Blob([JSON.stringify({format:"psyche-lab-notes",version:1,notes},null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob);
 const link=document.createElement("a");
 link.href=url;
 link.download="psyche-lab-notes-"+dayKey()+".json";
 document.body.append(link);
 link.click();
 link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),3000);
}
async function importNotes(file){
 if(!file)return;
 const report=message=>{
  const status=document.getElementById("backup-status");
  if(status)status.textContent=message;else say(message);
 };
 try{
  if(file.size>10*1024*1024)throw Error();
  const data=JSON.parse(await file.text());
  if(data.format!=="psyche-lab-notes"||data.version!==1||!Array.isArray(data.notes))throw Error();
  const incoming=data.notes.map(note=>{
   if(!note||["id","title","body","region"].some(key=>typeof note[key]!=="string")||!note.id||!Number.isFinite(note.updated))throw Error();
   const {id,title,body,region,updated}=note;
   return {id,title,body,region:byId(region)?region:"",updated};
  });
  const ids=new Set(notes.map(note=>note.id));
  const added=incoming.filter(note=>{if(ids.has(note.id))return false;ids.add(note.id);return true;});
  notes=[...notes,...added].sort((a,b)=>b.updated-a.updated);
  const persisted=save("notes",notes);
  if(currentPage==="notes"){paintNotes();document.getElementById("import-notes").value="";}
  report(qty(added.length,"note")+" imported."+(!persisted?" Browser storage is unavailable.":""));
 }catch{
  const field=document.getElementById("import-notes");
  if(field)field.value="";
  report("Choose a valid Psyche Lab notebook backup under 10 MB.");
 }
}
