"use client";

import {useState} from "react";
import {lessons,statsPractice} from "@/data/statistics-lessons";
import {calculate,formatStat,parseNumbers,type TestId,type TestResult} from "@/lib/statistics";
import type {OnStart} from "./quiz";
import {Button,CardLink,Detail,External,Field,Intro,LinkButton,Panel} from "./ui";

const name = "Psych Statistics";
const testIds=Object.keys(lessons) as TestId[];
const comparisonTests=["anova","kruskal","mann","welch","paired"] as const;
const relationshipTests=["pearson","spearman","chi"] as const;

export function Statistics({view,onStart}:{view:string;onStart:OnStart}) {
  if(view==="foundations")return <Foundations />;
  if(testIds.includes(view as TestId))return <TestLesson key={view} test={view as TestId} onStart={onStart} />;
  return <>
    <Intro kicker="Methods and data" title={name}>Choose a test, work through its equation, and check how changes in your data affect the result.</Intro>
    <div className="split mb-5">
      <TestChooser />
      <Panel>
        <h2>Start with the math</h2>
        <p className="mb-3 text-muted">Work out a mean, sample variance, standard deviation, and standard error, one operation at a time.</p>
        <LinkButton primary href="#statistics/foundations">Math foundations</LinkButton>
        <div className="detail mt-4">
          <p className="mb-3 text-muted">Practise calculations, test selection, and interpreting results with {statsPractice.length} scored questions.</p>
          <Button onClick={()=>onStart(statsPractice,{title:name,returnTo:"#statistics"})}>Start statistics practice</Button>
        </div>
      </Panel>
    </div>
    <h2>Compare groups</h2>
    <div className="card-grid my-3">{comparisonTests.map(test=><CardLink key={test} href={"#statistics/"+test} title={lessons[test].title}>{lessons[test].short}</CardLink>)}</div>
    <h2 className="mt-6">Measure relationships</h2>
    <div className="card-grid my-3">{relationshipTests.map(test=><CardLink key={test} href={"#statistics/"+test} title={lessons[test].title}>{lessons[test].short}</CardLink>)}</div>
  </>;
}

function TestChooser(){
  const [goal,setGoal]=useState("compare");
  const [design,setDesign]=useState("independent");
  const [groups,setGroups]=useState("two");
  const [target,setTarget]=useState("means");
  const [relation,setRelation]=useState("linear");
  const test=goal==="compare"?
    design==="paired"?(target==="means"&&groups==="two"?"paired":null):
      target==="means"?(groups==="two"?"welch":"anova"):(groups==="two"?"mann":"kruskal"):
    relation==="categorical"?"chi":relation==="rank"?"spearman":"pearson";
  return <Panel>
    <h2>Which test fits?</h2>
    <div className="grid gap-3">
      <Field label="Research question"><select className="input" value={goal} onChange={e=>setGoal(e.target.value)}>
        <option value="compare">Compare groups or occasions</option><option value="relate">Measure an association</option>
      </select></Field>
      {goal==="compare"?<>
        <Field label="Study design"><select className="input" value={design} onChange={e=>setDesign(e.target.value)}>
          <option value="independent">Different people in each group</option><option value="paired">Same people or matched pairs</option>
        </select></Field>
        <div className="card-grid">
          <Field label="Groups or occasions"><select className="input" value={groups} onChange={e=>setGroups(e.target.value)}>
            <option value="two">Two</option><option value="many">Three or more</option>
          </select></Field>
          <Field label="What to compare"><select className="input" value={target} onChange={e=>setTarget(e.target.value)}>
            <option value="means">Means of quantitative scores</option><option value="ranks">Ordinal scores or a rank-based comparison</option>
          </select></Field>
        </div>
      </>:<Field label="Variables and relationship"><select className="input" value={relation} onChange={e=>setRelation(e.target.value)}>
        <option value="linear">Two quantitative variables, linear association</option>
        <option value="rank">Two ordinal or quantitative variables, monotonic association</option>
        <option value="categorical">Two categorical variables, recorded as counts</option>
      </select></Field>}
      {test?<div aria-live="polite" className="rounded-lg bg-mint p-3"><p className="mb-2 text-muted">{lessons[test].use}</p>
        <LinkButton primary href={"#statistics/"+test}>{lessons[test].title}</LinkButton></div>:
        <p className="rounded-lg bg-mint p-3 text-muted" role="status">{groups==="two"?
          "For a rank-based analysis of matched pairs, consider the Wilcoxon signed-rank test when its assumptions fit, including symmetric paired differences for a location interpretation.":
          target==="means"?"For three or more matched conditions, consider repeated-measures ANOVA or a mixed model.":"For three or more matched conditions with ranks, consider the Friedman test."}</p>}
    </div>
  </Panel>;
}

function TestLesson({test,onStart}:{test:TestId;onStart:OnStart}){
  const lesson=lessons[test];
  return <>
    <Intro kicker={name} title={lesson.title}>{lesson.use}</Intro>
    <div className="flow mb-4"><LinkButton href="#statistics">All statistics lessons</LinkButton><LinkButton href="#statistics/foundations">Math foundations</LinkButton>
      <Button onClick={()=>onStart(statsPractice.filter(question=>question.id.startsWith("psych-stats:"+test+"-")),
        {title:lesson.title,returnTo:"#statistics/"+test})}>Practise this test</Button></div>
    <div className="grid gap-4 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:items-start">
      <Panel>
        <h2>Equation and assumptions</h2>
        <Detail title="Null hypothesis">{lesson.null}</Detail>
        {lesson.formula.map(([label,value])=><Detail key={label} title={label}><p className="mt-1 break-words font-mono text-sm text-ink">{value}</p></Detail>)}
        <Detail title="Check before interpreting"><ul className="mt-1 list-disc space-y-1 pl-5">{lesson.assumptions.map(text=><li key={text}>{text}</li>)}</ul></Detail>
        <Detail title="How to read the result">{lesson.interpretation}</Detail>
        <p className="subtle mt-2"><External href={lesson.source}>{lesson.sourceLabel}</External></p>
      </Panel>
      <Calculator test={test} />
    </div>
  </>;
}

function Calculator({test}:{test:TestId}){
  const lesson=lessons[test];
  const [inputs,setInputs]=useState(lesson.sample);
  const [sampleUsed,setSampleUsed]=useState(lesson.sample);
  const [result,setResult]=useState<TestResult|null>(()=>calculate(test,lesson.sample));
  const [error,setError]=useState("");
  const [alpha,setAlpha]=useState(0.05);
  const extra=test==="anova"||test==="kruskal";
  const minimum=test==="kruskal"?3:2;
  const stale=JSON.stringify(inputs)!==JSON.stringify(sampleUsed);
  function run(values:string[]){
    setError("");
    try{
      setResult(calculate(test,values));
      setSampleUsed(values);
    }catch(error){
      setResult(null);
      setError(error instanceof Error?error.message:"These values could not be calculated.");
    }
  }
  return <Panel>
    <h2>Work through the numbers</h2>
    <p className="mb-3 text-muted">{test==="chi"?"Separate counts with commas or spaces and put each row on its own line.":
      "Separate observations with commas, spaces, or line breaks. Paired values must appear in matching order."}</p>
    <form className="grid gap-3" onSubmit={event=>{event.preventDefault();run(inputs);}}>
      <div className={test==="chi"?"grid gap-3":"card-grid"}>
        {inputs.map((value,index)=><Field key={index} label={lesson.labels?.[index]||"Group "+(index+1)}>
          <textarea className="input min-h-20 resize-y font-mono text-sm" rows={test==="chi"?4:2} value={value}
            onChange={event=>setInputs(inputs.map((item,i)=>i===index?event.target.value:item))} />
        </Field>)}
      </div>
      {extra&&<div className="flow">
        <Button disabled={inputs.length>=12} onClick={()=>setInputs([...inputs,""])}>Add group</Button>
        <Button disabled={inputs.length<=minimum} onClick={()=>setInputs(inputs.slice(0,-1))}>Remove last group</Button>
      </div>}
      <div className="flow items-end">
        <Field label="Significance level α"><select className="input" value={alpha} onChange={event=>setAlpha(Number(event.target.value))}>
          <option value={0.01}>.01</option><option value={0.05}>.05</option><option value={0.1}>.10</option>
        </select></Field>
        <Button type="submit" variant="primary">Calculate</Button>
        <Button onClick={()=>{setInputs(lesson.sample);run(lesson.sample);}}>Load example</Button>
      </div>
    </form>
    {error&&<p className="mt-4 rounded-lg bg-[#fff1ef] p-3 text-[#873a38]" role="alert">{error}</p>}
    {result&&<section className="mt-5 border-t border-line pt-4" aria-label="Calculation results">
      <h2>Results</h2>
      {stale&&<p className="mb-2 subtle">Inputs changed. Calculate to update these results.</p>}
      <div className="flow mb-2" aria-live="polite">
        <span className="pill">{result.symbol} = {formatStat(result.statistic)}</span><span className="pill">p = {formatStat(result.p)}</span>
        {result.df&&<span className="pill">df = {result.df}</span>}
        {result.effect&&<span className="pill">{result.effect.label} = {formatStat(result.effect.value)}</span>}
      </div>
      <p className="subtle mb-2">{result.method}</p>
      <p className="mb-2 text-ink">{result.p<=alpha?"Reject the stated null":"Insufficient evidence to reject the stated null"} at α = {formatStat(alpha)}.</p>
      {result.warning&&<p className="mb-3 rounded-lg bg-[#fff6dd] p-2.5 text-sm text-[#584012]">{result.warning}</p>}
      <h3 className="mb-1 font-semibold">Substitute the sample values</h3>
      {result.steps.map(step=><Detail key={step.label} title={step.label}><span className="font-mono text-sm">{step.value}</span></Detail>)}
      {result.table&&<ResultsTable table={result.table} />}
      {result.ranks&&<details className="my-3 rounded-lg border border-line p-3">
        <summary className="font-medium">See pooled ranks</summary>
        <ResultsTable table={{caption:"Sorted observations and assigned ranks",headers:["Score","Group","Rank"],
          rows:result.ranks.slice(0,30).map(row=>[formatStat(row.value),"Group "+row.group,formatStat(row.rank)])}} />
        {result.ranks.length>30&&<p className="subtle">The table shows the first 30 observations. The calculation uses all ranks.</p>}
      </details>}
      {test!=="chi"&&<DataPlot test={test} inputs={sampleUsed} />}
    </section>}
  </Panel>;
}

function ResultsTable({table}:{table:{caption:string;headers:string[];rows:string[][]}}){
  return <div className="my-4 overflow-x-auto">
    <table className="w-full border-collapse text-left text-sm">
      <caption className="pb-1 text-left font-semibold">{table.caption}</caption>
      <thead><tr className="bg-mint">{table.headers.map(header=><th key={header} scope="col" className="px-2 py-2">{header}</th>)}</tr></thead>
      <tbody>{table.rows.map((row,i)=><tr key={i} className="border-b border-line">{row.map((value,j)=>j===0?
        <th key={j} scope="row" className="px-2 py-2 font-medium">{value}</th>:<td key={j} className="px-2 py-2">{value}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

const percent=(v:number,min:number,max:number)=>max===min?50:5+90*(v-min)/(max-min);
function DataPlot({test,inputs}:{test:TestId;inputs:string[]}){
  const groups=inputs.map((input,i)=>parseNumbers(input,"Sample "+(i+1)));
  const paired=test==="pearson"||test==="spearman";
  if(paired){
    const [x,y]=groups;
    const minX=Math.min(...x),maxX=Math.max(...x),minY=Math.min(...y),maxY=Math.max(...y);
    return <figure className="mt-4"><figcaption className="font-semibold">Paired values</figcaption>
      <div className="board relative mt-2 h-48 overflow-hidden rounded-lg border border-line" role="img" aria-label="Scatterplot of paired X and Y values">
        {x.map((v,i)=><span key={i} className="absolute size-2.5 -translate-1/2 rounded-full border border-white bg-forest"
          style={{left:percent(v,minX,maxX)+"%",top:100-percent(y[i],minY,maxY)+"%"}} />)}
      </div>
      <p className="subtle mt-1">X: {formatStat(minX)} to {formatStat(maxX)} · Y: {formatStat(minY)} to {formatStat(maxY)}</p>
    </figure>;
  }
  const all=groups.flat(),min=Math.min(...all),max=Math.max(...all);
  return <figure className="mt-4"><figcaption className="font-semibold">Group ranges and means</figcaption>
    <div className="board mt-2 grid gap-2 rounded-lg border border-line p-3" role="img" aria-label="Group ranges shown as lines with means as dots on a shared numerical scale">
      {groups.map((group,i)=>{
        const left=percent(Math.min(...group),min,max),right=percent(Math.max(...group),min,max),center=percent(group.reduce((a,b)=>a+b,0)/group.length,min,max);
        return <div className="grid grid-cols-[4.5rem_1fr] items-center text-sm" key={i}><span>Group {i+1}</span>
          <div className="relative h-5"><span className="absolute top-1/2 h-0.5 bg-[var(--subject-selection-border)]" style={{left:left+"%",width:right-left+"%"}} />
            <span className="absolute top-1/2 size-2.5 -translate-1/2 rounded-full bg-forest" style={{left:center+"%"}} /></div></div>;
      })}
    </div>
    <p className="subtle mt-1">Shared scale: {formatStat(min)} to {formatStat(max)}. A dot marks the mean.</p>
  </figure>;
}

function Foundations(){
  const [sample,setSample]=useState("2, 4, 6, 8, 10");
  let math:{values:number[];mean:number;deviations:number[];ss:number;variance:number}|undefined;
  let error="";
  try{
    const values=parseNumbers(sample,"Sample");
    if(values.length<2)throw Error("Enter at least two observations.");
    const mean=values.reduce((a,b)=>a+b,0)/values.length;
    const deviations=values.map(x=>x-mean),ss=deviations.reduce((a,b)=>a+b*b,0);
    math={values,mean,deviations,ss,variance:ss/(values.length-1)};
  }catch(e){error=e instanceof Error?e.message:"Enter a valid sample.";}
  return <>
    <Intro kicker={name} title="Math foundations">See how one sample becomes a mean, variance, standard deviation, and standard error.</Intro>
    <div className="flow mb-4"><LinkButton href="#statistics">All statistics lessons</LinkButton></div>
    <div className="split">
      <Panel>
        <h2>Sample summaries</h2>
        <Field label="Sample"><textarea className="input font-mono" rows={2} value={sample} onChange={e=>setSample(e.target.value)} /></Field>
        {error&&<p className="mt-3 text-[#873a38]" role="status">{error}</p>}
        {math&&<>
          <Detail title="Mean x̄ = Σxᵢ / n">{formatStat(math.mean)} across {math.values.length} observations</Detail>
          <Detail title="Sum of squared deviations">{formatStat(math.ss)}</Detail>
          <Detail title="Sample variance s² = SS / (n − 1)">{formatStat(math.variance)}</Detail>
          <Detail title="Sample standard deviation s = √s²">{formatStat(Math.sqrt(math.variance))}</Detail>
          <Detail title="Standard error of the mean SE = s / √n">{formatStat(Math.sqrt(math.variance/math.values.length))}</Detail>
          <ResultsTable table={{caption:"Deviation arithmetic",headers:["Observation","xᵢ − x̄","(xᵢ − x̄)²"],
            rows:math.values.slice(0,20).map((v,i)=>[formatStat(v),formatStat(math!.deviations[i]),formatStat(math!.deviations[i]**2)])}} />
          {math.values.length>20&&<p className="subtle">The table shows the first 20 observations. The summaries use the full sample.</p>}
        </>}
      </Panel>
      <Panel>
        <h2>Read an inferential result</h2>
        <Detail title="Standard deviation and standard error">Standard deviation describes spread among observations. The standard error describes the estimated sampling variability of a statistic.</Detail>
        <Detail title="Degrees of freedom">Degrees of freedom depend on the model and the quantities estimated from the observations. For sample variance, the sample mean fixes one constraint, leaving n − 1.</Detail>
        <Detail title="p-value">Under the null and the test’s assumptions, the p-value is the probability of a statistic at least as extreme as the observed one, in the relevant tail or tails.</Detail>
        <Detail title="Effect size">An effect size describes magnitude or direction on a specified scale. A p-value also depends on sample size and precision.</Detail>
        <Detail title="Tied ranks">Averaging positions preserves their sum. Values 10, 20, 20, and 30 receive ranks 1, 2.5, 2.5, and 4.</Detail>
        <p className="subtle mt-2"><External href="https://itl.nist.gov/div898/handbook/prc/section4/prc431.htm">NIST · Variance and ANOVA foundations</External></p>
      </Panel>
    </div>
  </>;
}
