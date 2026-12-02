const labs = {
 correlation:{name:"Correlation",unit:"Research & statistics",description:"Change a relationship and see how the same x values produce different patterns."},
 memory:{name:"Digit span",unit:"Memory",description:"Try a short recall task, with forward or backward recall."},
 conditioning:{name:"Consequences",unit:"Learning",description:"Classify an outcome using what changed and what happened to the behavior."},
 signal:{name:"Signal detection",unit:"Sensation & perception",description:"Move a decision threshold and see the tradeoff between hits and false alarms."}
};
const labState={correlation:65,experiment:0,threshold:50,memory:{length:3,direction:"forward",phase:"ready",digits:"",reaction:""}};
const conditionScenes=[
 ["A teacher adds verbal praise after a student submits work early. Early submissions increase.","added","increase","Positive reinforcement increases behavior by adding a consequence."],
 ["A seat belt stops an annoying chime. Buckling up becomes more frequent.","removed","increase","Negative reinforcement increases behavior by removing an aversive stimulus."],
 ["A fine follows parking in a restricted area. The same driver parks there less often.","added","decrease","Positive punishment decreases behavior by adding a consequence."],
 ["A game removes points after an invalid move. Players make fewer invalid moves.","removed","decrease","Negative punishment decreases behavior by removing a consequence."]
];
const baselineX=[-2,-1.8,-1.6,-1.4,-1.2,-1,-.8,-.6,-.4,-.2,0,.2,.4,.6,.8,1,1.2,1.4,1.6,1.8,2];
const rawNoise=[.5,-1.4,1.2,-1.7,.4,1.7,-.2,1.1,-.8,1.5,-.9,-1.8,.1,.5,-1.3,-.4,1.4,-.6,1,-1.3,1.2];
function centered(values){
 const mean=values.reduce((sum,n)=>sum+n,0)/values.length;
 return values.map(n=>n-mean);
}
const dot=(a,b)=>a.reduce((sum,n,i)=>sum+n*b[i],0);
const centeredNoise=centered(rawNoise);
const slope=dot(baselineX,centeredNoise)/dot(baselineX,baselineX);
const noise=centeredNoise.map((n,i)=>n-slope*baselineX[i]);
const noiseScale=Math.sqrt(dot(baselineX,baselineX)/dot(noise,noise));
function plotCorrelation(){
 const selected=labState.correlation/100;
 const spread=Math.sqrt(1-selected*selected)*noiseScale;
 const points=baselineX.map((x,i)=>[x,selected*x+spread*noise[i]]);
 const point=(x,y)=>'<i style="left:'+((x+2.5)*20)+'%;top:'+((3-y)*100/6)+'%"></i>';
 document.getElementById("correlation-display").innerHTML='<div class="scatter" role="img" aria-label="Scatterplot showing Pearson correlation '+selected.toFixed(2)+'">'+points.map(([x,y])=>point(x,y)).join("")+'</div><p><strong>Pearson r = '+selected.toFixed(2)+'</strong></p>';
}
const signalSamples=[28,36,43,49,53,57,62,65,68,72,75,79,83,88,91];
const noiseSamples=[9,13,19,24,28,34,38,43,47,50,54,60,64,70,74];
function plotSignal(){
 const t=labState.threshold;
 const hit=signalSamples.filter(n=>n>=t).length;
 const falseAlarm=noiseSamples.filter(n=>n>=t).length;
 const samples=(arr,cls)=>arr.map(n=>'<i class="'+cls+'" style="left:'+n+'%"></i>').join("");
 document.getElementById("signal-display").innerHTML='<div class="signals" role="img" aria-label="Signal and noise samples along an evidence axis, with cutoff '+t+'"><div>'+samples(noiseSamples,"noise")+'</div><div>'+samples(signalSamples,"signal")+'</div><i class="threshold" style="left:'+t+'%"></i></div><p class="empty">Purple dots are noise-only trials. Green dots contain a signal. The line marks your criterion.</p>'+
 '<div class="outcomes">'+[["Hits",hit],["Misses",signalSamples.length-hit],["False alarms",falseAlarm],["Correct rejections",noiseSamples.length-falseAlarm]].map(([label,n])=>'<div><strong>'+n+'</strong><span>'+label+'</span></div>').join("")+'</div>';
}
function memoryLab(){
 const state=labState.memory;
 if(state.phase==="show")return '<p>Remember these digits in order.</p><div class="digit-display" role="status" aria-live="polite">'+state.digits.split("").join(" ")+'</div><button class="button" data-lab="hide-digits">Hide digits now</button>';
 if(state.phase==="answer")return '<form id="digit-answer"><label class="field">Enter the digits in '+state.direction+' order<input name="digits" inputmode="numeric" autocomplete="off" required></label><button class="button primary" type="submit">Check recall</button></form>';
 if(state.phase==="result")return '<p class="flash-answer">'+state.reaction+'</p><button class="button primary" data-lab="reset-memory">Try another sequence</button>';
 return '<form id="digit-setup"><label class="field">Digits<select name="length">'+Array.from({length:7},(_,i)=>i+3).map(n=>'<option'+(n===state.length?" selected":"")+'>'+n+'</option>').join("")+'</select></label><label class="field">Recall order<select name="direction"><option value="forward">Forward</option><option value="backward"'+(state.direction==="backward"?" selected":"")+'>Backward</option></select></label><p class="empty">You’ll have '+(state.length+1)+' seconds at the current setting. This exercise illustrates a memory task.</p><button class="button primary" type="submit">Show digits</button></form>';
}
function renderLab(){
 const id=location.hash.split("/")[1];
 const lab=Object.hasOwn(labs,id)?labs[id]:null;
 main.innerHTML=intro("Learn by doing",lab?lab.name:"Interactive labs",lab?lab.description:"Try short activities that make abstract psychology concepts easier to see.","lab");
 if(!lab){
  main.innerHTML+='<div class="unit-grid">'+Object.entries(labs).map(([key,l])=>'<a class="panel unit-card" href="#lab/'+key+'"><span class="eyebrow">'+escapeText(l.unit)+'</span><h2>'+escapeText(l.name)+'</h2><p>'+escapeText(l.description)+'</p></a>').join("")+'</div>';
  return;
 }
 const current=conditionScenes[labState.experiment];
 const form={
  correlation:'<label class="field">Relationship strength <output id="lab-value">'+labState.correlation+'</output><input id="correlation-slider" type="range" min="-100" max="100" value="'+labState.correlation+'"></label><div id="correlation-display"></div><p>Compare negative, zero, and positive values. At zero, this example has no linear correlation.</p>',
  signal:'<label class="field">Decision criterion <output id="lab-value">'+labState.threshold+'</output><input id="signal-slider" type="range" min="0" max="100" value="'+labState.threshold+'"></label><div id="signal-display"></div><p>Respond “signal present” when the evidence reaches your criterion. Notice how relaxing it changes hits and false alarms together.</p>',
  memory:memoryLab(),
  conditioning:'<form id="condition-lab"><p class="flash-answer">'+current[0]+'</p><label class="field">What happened to the consequence?<select name="change"><option value="added">Something was added</option><option value="removed">Something was removed</option></select></label><label class="field">How did the behavior change?<select name="effect"><option value="increase">It increased</option><option value="decrease">It decreased</option></select></label><div class="row-actions"><button class="button primary" type="submit">Check classification</button><button class="button" type="button" data-lab="next-condition">Next scenario</button></div><p id="condition-result" class="save-status" role="status"></p></form>'
 }[id];
 const subject={correlation:"methods",signal:"sensation",memory:"memory",conditioning:"learning"}[id];
 main.innerHTML+='<section class="panel study-panel lab-panel">'+form+'<div class="course-unit-links">'+call("#lab","All labs")+call("#course/"+subject,"Review this subject")+'</div></section>';
 if(id==="correlation")plotCorrelation();
 if(id==="signal")plotSignal();
}
function endMemoryDisplay(){
 const state=labState.memory;
 if(state.phase!=="show")return;
 state.phase="answer";
 if(location.hash==="#lab/memory"){renderLab();main.querySelector("#digit-answer input").focus();}
}
function labEvents(){
 let memoryTimer;
 main.addEventListener("input",event=>{
  const target=event.target;
  if(target.id==="correlation-slider"){labState.correlation=Number(target.value);document.getElementById("lab-value").value=target.value;plotCorrelation();}
  if(target.id==="signal-slider"){labState.threshold=Number(target.value);document.getElementById("lab-value").value=target.value;plotSignal();}
  if(target.closest("#digit-setup")&&target.name==="length"){
   const len=Number(target.value);
   target.form.querySelector(".empty").textContent="You’ll have "+(len+1)+" seconds at this setting. This exercise illustrates a memory task.";
  }
 });
 main.addEventListener("click",event=>{
  const el=event.target.closest("[data-lab]");
  if(!el)return;
  if(el.dataset.lab==="next-condition"){labState.experiment=(labState.experiment+1)%conditionScenes.length;renderLab();main.querySelector("#condition-lab select").focus();}
  if(el.dataset.lab==="hide-digits"){clearTimeout(memoryTimer);endMemoryDisplay();}
  if(el.dataset.lab==="reset-memory"){labState.memory.phase="ready";renderLab();main.querySelector("#digit-setup select").focus();}
 });
 main.addEventListener("submit",event=>{
  const form=event.target;
  if(!["digit-setup","digit-answer","condition-lab"].includes(form.id))return;
  event.preventDefault();
  const data=new FormData(form);
  const state=labState.memory;
  if(form.id==="condition-lab"){
   const [,change,effect,detail]=conditionScenes[labState.experiment];
   document.getElementById("condition-result").textContent=(data.get("change")===change&&data.get("effect")===effect?"Correct. ":"Review the two parts. ")+detail;
  }
  if(form.id==="digit-setup"){
   state.length=Number(data.get("length"));state.direction=data.get("direction");state.phase="show";
   state.digits=Array.from({length:state.length},()=>Math.floor(Math.random()*10)).join("");
   clearTimeout(memoryTimer);memoryTimer=setTimeout(endMemoryDisplay,(state.length+1)*1000);renderLab();
  }
  if(form.id==="digit-answer"){
   const expected=state.direction==="forward"?state.digits:[...state.digits].reverse().join("");
   const recalled=data.get("digits").replace(/\s/g,"");
   const matches=[...expected].filter((digit,i)=>digit===recalled[i]).length;
   state.reaction=expected===recalled?"Correct. You recalled all "+expected.length+" digits.":matches+" of "+expected.length+" digits in the correct position. The expected sequence was "+expected.split("").join(" ")+".";
   state.phase="result";renderLab();say(state.reaction);
  }
 });
}
