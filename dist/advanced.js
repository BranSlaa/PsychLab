const advancedSettings={unit:"all",count:10,exam:false};
let paradigmSearch="";
let lensPair=[0,1];
const advancedQuestions=[...challengeBank,...paradigms.map(p=>p.question)];
const advancedQuestionCount=()=>advancedQuestions.length;
const paradigmById=id=>paradigms.find(p=>p.id===id);
const advancedSource=(url,label)=>'<a href="'+escapeText(url)+'" target="_blank" rel="noopener">'+escapeText(label)+'</a>';
function serializeChallenge(q){
 const unit=unitById(q.unit);
 return [q.prompt,q.correct,...q.options,q.explanation,"","advanced:"+q.id,{label:q.label||unit.name,url:q.url||unit.url,source:q.source||"Topic reading"}];
}
function questionReading(q){
 const reading=q[8];
 return reading?'<div class="question-source">'+advancedSource(reading.url,reading.source)+'</div>':"";
}
function advancedEntry(title,description,url,glyph,extra=""){
 return '<a class="panel unit-card advanced-entry" href="'+url+'"><span class="entry-icon">'+icon(glyph)+'</span><h2>'+escapeText(title)+'</h2><p>'+escapeText(description)+'</p>'+extra+'</a>';
}
function renderAdvanced(){
 const [,page,detail]=location.hash.split("/");
 if(page==="quiz"){renderAdvancedBuilder(detail);return;}
 if(page==="paradigms"){renderParadigms(detail);return;}
 if(page==="lenses"){renderLenses();return;}
 main.innerHTML=intro("Research and reasoning","Advanced psychology","Study competing explanations, evaluate research designs, and practice applying the evidence.","lab")+
 '<div class="advanced-grid">'+
 advancedEntry("Challenge quizzes",advancedQuestionCount()+" case questions covering interpretation, calculations, and study design.","#advanced/quiz","quiz")+
 advancedEntry("Research paradigms",paradigms.length+" classic tasks with illustrative results, critical controls, and a design question.","#advanced/paradigms","lab")+
 advancedEntry("Theoretical perspectives","Compare how two perspectives explain the same pattern of behavior.","#advanced/lenses","layers")+'</div>'+
 '<div class="section-head"><h2>Advanced subjects</h2>'+call("#course","Full course library")+'</div>'+
 '<div class="unit-grid">'+advancedUnits.map(unit=>{
  const learned=unit.concepts.filter(c=>study.learned.has(c.id)).length;
  const available=challengePool(unit.id).length;
  return '<article class="panel unit-card advanced-unit"><h3>'+escapeText(unit.name)+'</h3><p>'+escapeText(unit.description)+'</p><progress class="study-progress" aria-label="Learned concepts" value="'+learned+'" max="'+unit.concepts.length+'"></progress>'+
  '<small>'+learned+' / '+unit.concepts.length+' learned · '+qty(available,"case question")+'</small>'+
  '<div class="row-actions">'+call("#course/"+unit.id,"Study terms")+call("#advanced/quiz/"+unit.id,"Take a challenge")+'</div></article>';
 }).join("")+'</div>';
}
function challengePool(scope){
 return scope==="paradigms"?paradigms.map(p=>p.question):scope==="all"?advancedQuestions:advancedQuestions.filter(q=>q.unit===scope);
}
function renderAdvancedBuilder(detail){
 if(detail&&detail!==advancedSettings.route&&(advancedUnits.some(u=>u.id===detail)||detail==="paradigms"))advancedSettings.unit=detail;
 advancedSettings.route=detail;
 const {unit,count,exam}=advancedSettings;
 main.innerHTML=intro("Advanced psychology","Challenge quizzes","Apply the concepts to research scenarios, data patterns, and difficult comparisons.","quiz")+
 '<div class="course-unit-links">'+call("#advanced","Advanced psychology")+call("#builder","Standard quiz builder")+'</div>'+
 '<div class="study-layout"><section class="panel study-panel"><h2>Build a challenge</h2><form id="advanced-quiz-form">'+
 '<label class="field">Focus<select name="unit"><option value="all">All advanced subjects</option>'+
 advancedUnits.map(u=>'<option value="'+u.id+'"'+(u.id===unit?" selected":"")+'>'+escapeText(u.name)+'</option>').join("")+
 '<option value="paradigms"'+(unit==="paradigms"?" selected":"")+'>Research paradigms</option></select></label>'+
 '<label class="field">Questions per round<select name="count">'+[5,10,15,25,40,60].map(n=>'<option'+(count===n?" selected":"")+'>'+n+'</option>').join("")+'</select></label>'+
 '<label class="field">Feedback<select name="exam"><option value="study">After each answer</option><option value="exam"'+(exam?" selected":"")+'>Exam mode · after the round</option></select></label><p id="advanced-availability" class="empty"></p><button class="button primary" type="submit">Start challenge</button></form></section>'+
 '<aside class="panel study-panel"><h2>Review your reasoning</h2><p>Explanations cover why the strongest answer fits the evidence. Missed questions join your review queue in the Study hub.</p>'+
 '<div class="course-unit-links">'+call("#advanced/paradigms","Browse study designs")+call("#home","Review misses")+'</div></aside></div>';
 updateChallengeAvailability(document.getElementById("advanced-quiz-form"));
}
function updateChallengeAvailability(form){
 const settings=new FormData(form);
 const available=challengePool(settings.get("unit")).length;
 const selected=Math.min(available,Number(settings.get("count")));
 document.getElementById("advanced-availability").textContent=qty(selected,"question")+" this round · "+available+" available for this selection";
}
function renderParadigms(id){
 const paradigm=paradigmById(id);
 if(paradigm){
  main.innerHTML=intro("Research paradigms",paradigm.name,unitById(paradigm.unit).name,"lab")+
  '<div class="course-unit-links">'+call("#advanced/paradigms","All paradigms")+call("#course/"+paradigm.unit,"Study related terms")+'</div>'+
  '<div class="study-layout paradigm-detail">'+
  [["Design",paradigm.design],["What to measure",paradigm.measure],["How to read the result",paradigm.pattern],["Alternative explanations",paradigm.limit]].map(([title,body])=>
   '<section class="panel study-panel"><h2>'+title+'</h2><p>'+escapeText(body)+'</p></section>').join("")+'</div>'+
  '<section class="panel study-panel paradigm-practice"><div><h2>Design challenge</h2><p>Apply the controls and predictions to a new question about this paradigm.</p></div><button class="button primary" data-advanced="paradigm-quiz" data-id="'+id+'">Test this paradigm</button></section>'+
  '<p class="source">Original study: '+advancedSource(paradigm.url,paradigm.source)+'.</p>';
  return;
 }
 main.innerHTML=intro("Advanced psychology","Research paradigms","Compare what researchers manipulate, what they measure, and which explanations each design can distinguish.","lab")+
 '<div class="course-tools">'+call("#advanced","Advanced psychology")+'<label class="sr-only" for="paradigm-search">Search research paradigms</label><input id="paradigm-search" class="search" type="search" placeholder="Search by task, subject, or method" value="'+escapeText(paradigmSearch)+'">'+call("#advanced/quiz/paradigms","Quiz paradigms")+'</div><div id="paradigm-results"></div>';
 paintParadigmIndex();
}
function paintParadigmIndex(){
 const query=paradigmSearch.trim().toLowerCase();
 const filtered=paradigms.filter(p=>[p.name,unitById(p.unit).name,p.source,p.design,p.measure].join(" ").toLowerCase().includes(query));
 document.getElementById("paradigm-results").innerHTML=filtered.length?'<div class="unit-grid">'+filtered.map(p=>
  '<a class="panel unit-card paradigm-card" href="#advanced/paradigms/'+p.id+'"><span class="eyebrow">'+escapeText(unitById(p.unit).name)+'</span><h2>'+escapeText(p.name)+'</h2><p>'+escapeText(p.design)+'</p><small>'+escapeText(p.source)+'</small></a>').join("")+'</div>':'<p class="panel study-panel empty">No matching paradigms.</p>';
}
function renderLenses(){
 main.innerHTML=intro("Advanced psychology","Theoretical perspectives","Compare explanations by asking what each one predicts and how you could test it.","layers")+
 '<div class="course-unit-links">'+call("#advanced","Advanced psychology")+call("#course/foundations","Foundations")+'</div>'+
 '<section class="panel study-panel case-panel"><h2>Shared case</h2><p>A student who speaks comfortably in small groups begins avoiding graded presentations. They still attend class and contribute in writing.</p><div class="study-layout">'+
 lensPair.map((index,side)=>'<label class="field">'+(side===0?"First perspective":"Second perspective")+'<select data-lens="'+side+'">'+
 lenses.map((l,i)=>'<option value="'+i+'"'+(i===index?" selected":"")+'>'+escapeText(l.name)+'</option>').join("")+'</select></label>').join("")+'</div></section>'+
 '<div id="lens-results" class="unit-grid"></div>';
 paintLenses();
}
function paintLenses(){
 document.getElementById("lens-results").innerHTML=lensPair.map(index=>{
  const l=lenses[index];
  return '<article class="panel study-panel lens-card"><h2>'+escapeText(l.name)+'</h2><div class="detail-row"><strong>Question</strong><span>'+escapeText(l.question)+'</span></div><div class="detail-row"><strong>Prediction</strong><span>'+escapeText(l.prediction)+'</span></div><div class="detail-row"><strong>Possible test</strong><span>'+escapeText(l.test)+'</span></div></article>';
 }).join("");
}
function advancedEvents(){
 main.addEventListener("input",event=>{
  if(event.target.id==="paradigm-search"){paradigmSearch=event.target.value;paintParadigmIndex();}
 });
 main.addEventListener("change",event=>{
  if(event.target.closest("#advanced-quiz-form")) updateChallengeAvailability(event.target.form);
  if(event.target.dataset.lens!==undefined){lensPair[Number(event.target.dataset.lens)]=Number(event.target.value);paintLenses();}
 });
 main.addEventListener("submit",event=>{
  if(event.target.id!=="advanced-quiz-form")return;
  event.preventDefault();
  const data=new FormData(event.target);
  const unit=data.get("unit"),count=Number(data.get("count")),exam=data.get("exam")==="exam";
  Object.assign(advancedSettings,{unit,count,exam});
  const label=unit==="all"?"Advanced psychology":unit==="paradigms"?"Research paradigms":unitById(unit).name;
  const questions=shuffle(challengePool(unit)).slice(0,count).map(serializeChallenge);
  const returnTo="#advanced/quiz"+(unit==="all"?"":"/"+unit);
  navToQuiz(questions,label,{exam,returnTo});
 });
 main.addEventListener("click",event=>{
  const el=event.target.closest("[data-advanced]");
  if(el?.dataset.advanced!=="paradigm-quiz")return;
  const paradigm=paradigmById(el.dataset.id);
  navToQuiz([serializeChallenge(paradigm.question)],paradigm.name,{returnTo:"#advanced/paradigms/"+paradigm.id});
 });
}
