const profileById=id=>clinicalProfiles.find(p=>p.id===id);
const focusUnit=id=>clinicalUnits.find(u=>u.id===id);
const clinicalQuestionCount=()=>profileCases.length;
const profileFilters={query:"",unit:"all",caseUnit:"all",count:8,exam:false};
let profilePair=["ocd","ocpd"];
const compareDetails=[
 ["Exploitative tendencies appear in some measures of both.","Machiavellianism emphasizes cynical, strategic interpersonal behavior. Psychopathy measures may also cover emotional and impulse-control features."],
 ["Grandiosity, entitlement, or vulnerability may appear in both discussions.","A trait scale measures a dimension. NPD assessment examines a pervasive pattern and its impact."],
 ["Some interpersonal and behavioral features overlap.","Psychopathy is a research and forensic construct. ASPD is a diagnosis with behavioral and developmental requirements."],
 ["Executive-function demands, overwhelm, and some social difficulties can overlap.","Autism assessment looks at social communication and restricted or repetitive patterns. ADHD centers on inattention or hyperactivity–impulsivity. Both can occur together."],
 ["Repetition and distress around change can look similar.","Ask what the behavior does in context. Predictability and sensory regulation differ from neutralizing an intrusive fear or sense of incompleteness, though motives can overlap."],
 ["Checking, order, or perfectionism may appear in both.","OCD involves obsessions or compulsions. OCPD centers on a pervasive pattern of perfectionism and control. A person can meet criteria for both."],
 ["Both can involve checking, comparison, avoidance, and time-consuming rituals.","Appearance-related preoccupation is central to BDD. In OCD, checking may have a range of other themes or functions."],
 ["ICD-11 PTSD and CPTSD share the core PTSD symptom pattern.","CPTSD additionally requires persistent problems with affect regulation, negative self-concept, and relationships."],
 ["Emotional and relationship difficulties, trauma exposure, and dissociation may overlap.","Examine the PTSD-linked symptom pattern, self-concept, and long-term course. Shared features alone do not distinguish the diagnoses, and co-occurrence is possible."]
];
function profileUnitOptions(value){
 return '<option value="all">All topics</option>'+clinicalUnits.map(u=>'<option value="'+u.id+'"'+(u.id===value?" selected":"")+'>'+escapeText(u.name)+'</option>').join("");
}
function profileReadings(p){
 return p.sources.map(([label,url])=>'<li>'+advancedSource(url,label)+'</li>').join("");
}
function renderProfiles(){
 const [,view,id]=location.hash.split("/");
 if(view==="compare"){renderProfileCompare();return;}
 if(view==="practice"){renderProfilePractice(id);return;}
 const profile=profileById(view);
 if(profile){renderProfileDetail(profile);return;}
 main.innerHTML=intro("Personality and clinical psychology","Traits and conditions","Study how psychologists define these topics, where patterns overlap, and what evidence distinguishes them.","layers")+
 '<section class="panel profile-controls"><div class="profile-toolbar"><label class="field">Search profiles<input id="profile-search" type="search" placeholder="Try Machiavellianism, ADHD, or trauma" value="'+escapeText(profileFilters.query)+'"></label><label class="field">Topic<select id="profile-topic">'+profileUnitOptions(profileFilters.unit)+'</select></label></div>'+
 '<div class="row-actions">'+call("#profiles/compare","Compare profiles",true)+call("#profiles/practice","Practice cases")+'</div></section>'+
 '<div id="profile-index"></div>'+
 '<div class="section-head"><h2>Focused vocabulary</h2></div><div class="unit-grid">'+clinicalUnits.map(u=>
 '<a class="panel unit-card" href="#course/'+u.id+'"><h2>'+escapeText(u.name)+'</h2><p>'+escapeText(u.description)+'</p><small>'+qty(u.concepts.length,"term")+' with flashcards</small></a>').join("")+'</div>';
 paintProfileIndex();
}
function paintProfileIndex(){
 const q=profileFilters.query.trim().toLowerCase();
 const matched=clinicalProfiles.filter(p=>(profileFilters.unit==="all"||profileFilters.unit===p.unit)&&[p.name,p.kind,p.aliases,p.summary].join(" ").toLowerCase().includes(q));
 document.getElementById("profile-index").innerHTML='<div class="section-head"><h2>Profiles</h2><span>'+qty(matched.length,"profile")+'</span></div>'+
 (matched.length?'<div class="unit-grid">'+matched.map(p=>'<a class="panel unit-card profile-card" href="#profiles/'+p.id+'"><span class="pill">'+escapeText(p.kind)+'</span><h2>'+escapeText(p.name)+'</h2><p>'+escapeText(p.summary)+'</p></a>').join("")+'</div>':
 '<p class="panel study-panel empty">No profiles match this search and topic.</p>');
}
function renderProfileDetail(p){
 const related=comparisonPairs.filter(pair=>pair.slice(0,2).includes(p.id));
 main.innerHTML=intro(p.kind,p.name,p.summary,"layers")+
 '<div class="course-unit-links">'+call("#profiles","All profiles")+call("#course/"+p.unit,"Study related terms")+call("#cards/"+p.unit,"Review flashcards")+'</div>'+
 '<div class="study-layout profile-detail">'+
 [["How it is studied or assessed",p.pattern],["What helps distinguish it",p.distinction],["Study example",p.example]].map(([title,body])=>'<section class="panel study-panel"><h2>'+title+'</h2><p>'+escapeText(body)+'</p></section>').join("")+
 '<section class="panel study-panel"><h2>Source readings</h2><ul class="profile-sources">'+profileReadings(p)+'</ul></section></div>'+
 '<div class="panel study-panel profile-actions"><h2>Practice and comparison</h2><div class="row-actions"><button class="button primary" data-profile-quiz="'+p.id+'">Practice two cases</button><button class="button" data-profile-note="'+p.id+'">Make a note</button>'+
 related.map(pair=>'<button class="button" data-profile-compare="'+pair[0]+'/'+pair[1]+'">Compare with '+escapeText(profileById(pair[0]===p.id?pair[1]:pair[0]).name)+'</button>').join("")+'</div></div>';
}
function renderProfileCompare(){
 main.innerHTML=intro("Personality and clinical psychology","Compare profiles","Compare terms, conditions, and overlapping features side by side.","layers")+
 '<div class="course-unit-links">'+call("#profiles","All profiles")+call("#profiles/practice","Practice cases")+'</div>'+
 '<section class="panel study-panel profile-controls"><div class="profile-toolbar compare-toolbar">'+profilePair.map((id,side)=>
 '<label class="field">'+(side===0?"First profile":"Second profile")+'<select data-compare-side="'+side+'">'+clinicalProfiles.map(p=>'<option value="'+p.id+'"'+(p.id===id?" selected":"")+'>'+escapeText(p.name)+'</option>').join("")+'</select></label>').join("")+'</div>'+
 '<label class="field">Common comparisons<select id="comparison-preset"><option value="">Choose a comparison</option>'+comparisonPairs.map(([a,b,label],i)=>'<option value="'+i+'"'+(a===profilePair[0]&&b===profilePair[1]?" selected":"")+'>'+escapeText(label)+'</option>').join("")+'</select></label></section><div id="profile-comparison"></div>';
 paintProfileComparison();
}
function paintProfileComparison(){
 const preset=comparisonPairs.findIndex(([a,b])=>profilePair.includes(a)&&profilePair.includes(b));
 const compare=compareDetails[preset];
 document.getElementById("profile-comparison").innerHTML=
 (compare?'<section class="panel study-panel comparison-summary"><h2>Overlap and distinction</h2><div class="detail-row"><strong>Where they overlap</strong><span>'+escapeText(compare[0])+'</span></div><div class="detail-row"><strong>Key distinction</strong><span>'+escapeText(compare[1])+'</span></div></section>':"")+
 '<div class="unit-grid">'+profilePair.map(id=>{
  const p=profileById(id);
  return '<article class="panel study-panel"><span class="pill">'+escapeText(p.kind)+'</span><h2>'+escapeText(p.name)+'</h2><p>'+escapeText(p.summary)+'</p><div class="detail-row"><strong>What helps distinguish it</strong><span>'+escapeText(p.distinction)+'</span></div>'+call("#profiles/"+id,"Read full profile")+'</article>';
 }).join("")+'</div>';
}
const profileCasePool=unit=>profileCases.filter(q=>unit==="all"||q.unit===unit);
function renderProfilePractice(id){
 if(focusUnit(id)&&id!==profileFilters.route)profileFilters.caseUnit=id;
 profileFilters.route=id;
 const {caseUnit,count,exam}=profileFilters;
 main.innerHTML=intro("Personality and clinical psychology","Practice cases","Use short fictional cases to practice interpreting what the information supports and what is still missing.","quiz")+
 '<div class="course-unit-links">'+call("#profiles","All profiles")+call("#profiles/compare","Compare profiles")+'</div>'+
 '<section class="panel study-panel quiz-panel"><h2>Build a practice round</h2><form id="profile-cases"><label class="field">Topic<select name="unit">'+profileUnitOptions(caseUnit)+'</select></label>'+
 '<label class="field">Questions per round<select name="count">'+[4,8,14,28].map(n=>'<option'+(n===count?" selected":"")+'>'+n+'</option>').join("")+'</select></label>'+
 '<label class="field">Feedback<select name="exam"><option value="study">After each answer</option><option value="exam"'+(exam?" selected":"")+'>Exam mode · after the round</option></select></label>'+
 '<p class="empty" id="profile-case-availability"></p><button class="button primary" type="submit">Start practice cases</button></form></section>';
 updateProfileCaseCount(document.getElementById("profile-cases"));
}
function updateProfileCaseCount(form){
 const data=new FormData(form);
 const available=profileCasePool(data.get("unit")).length;
 document.getElementById("profile-case-availability").textContent=qty(Math.min(available,Number(data.get("count"))),"question")+" this round · "+available+" available";
}
function profileEvents(){
 main.addEventListener("input",event=>{
  if(event.target.id==="profile-search"){profileFilters.query=event.target.value;paintProfileIndex();}
 });
 main.addEventListener("change",event=>{
  const target=event.target;
  if(target.id==="profile-topic"){profileFilters.unit=target.value;paintProfileIndex();}
  if(target.closest("#profile-cases"))updateProfileCaseCount(target.form);
  if(target.dataset.compareSide!==undefined){
   profilePair[Number(target.dataset.compareSide)]=target.value;
   const preset=comparisonPairs.findIndex(([a,b])=>a===profilePair[0]&&b===profilePair[1]);
   document.getElementById("comparison-preset").value=preset<0?"":String(preset);
   paintProfileComparison();
  }
  if(target.id==="comparison-preset"&&target.value!==""){
   profilePair=comparisonPairs[Number(target.value)].slice(0,2);
   main.querySelectorAll("[data-compare-side]").forEach((el,i)=>el.value=profilePair[i]);
   paintProfileComparison();
  }
 });
 main.addEventListener("submit",event=>{
  if(event.target.id!=="profile-cases")return;
  event.preventDefault();
  const data=new FormData(event.target);
  const caseUnit=data.get("unit"),count=Number(data.get("count")),exam=data.get("exam")==="exam";
  Object.assign(profileFilters,{caseUnit,count,exam});
  navToQuiz(shuffle(profileCasePool(caseUnit)).slice(0,count).map(serializeChallenge),focusUnit(caseUnit)?.name||"Personality and clinical psychology",{exam,returnTo:"#profiles/practice"+(caseUnit==="all"?"":"/"+caseUnit)});
 });
 main.addEventListener("click",event=>{
  const el=event.target.closest("[data-profile-quiz],[data-profile-compare],[data-profile-note]");
  if(!el)return;
  if(el.dataset.profileQuiz){
   const p=profileById(el.dataset.profileQuiz);
   navToQuiz(profileCases.filter(q=>q.focus===p.id).map(serializeChallenge),p.name,{returnTo:"#profiles/"+p.id});
  }
  if(el.dataset.profileCompare){profilePair=el.dataset.profileCompare.split("/");location.hash="profiles/compare";}
  if(el.dataset.profileNote){
   const p=profileById(el.dataset.profileNote);
   newNote("",p.name,p.summary+"\n\nWhat helps distinguish it\n"+p.distinction);
  }
 });
}
