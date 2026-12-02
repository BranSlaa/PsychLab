"use client";

import {useState} from "react";
import {advancedUnits, lenses, paradigms, unitById} from "@/lib/catalog";
import {advancedPool, authoredQuestion} from "@/lib/questions";
import {qty, useStudy} from "@/lib/study-store";
import type {OnStart} from "./quiz";
import {Button, CardLink, Detail, External, Field, Intro, LinkButton, Panel} from "./ui";

export function AdvancedLanding() {
  const {data} = useStudy();
  return <>
    <Intro kicker="Research and reasoning" title="Advanced psychology">Study competing explanations, evaluate research designs, and practice applying the evidence.</Intro>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      <CardLink href="#advanced/quiz" title="Challenge quizzes">{advancedPool("all").length} case questions covering interpretation, calculations, and study design.</CardLink>
      <CardLink href="#advanced/paradigms" title="Research paradigms">{paradigms.length} classic tasks with illustrative results, critical controls, and a design question.</CardLink>
      <CardLink href="#advanced/lenses" title="Theoretical perspectives">Compare how two perspectives explain the same pattern of behavior.</CardLink>
    </div>
    <div className="flow mt-6 mb-3 justify-between"><h2>Advanced subjects</h2><LinkButton href="#course">Full course library</LinkButton></div>
    <div className="card-grid">{advancedUnits.map(unit => {
      const learned = unit.concepts.filter(concept => data.learned.includes(concept.id)).length;
      return <Panel key={unit.id}><h2>{unit.name}</h2><p className="text-muted">{unit.description}</p>
        <progress className="my-2 block h-2 w-full" aria-label="Learned concepts" value={learned} max={unit.concepts.length} />
        <p className="subtle mb-3">{learned} / {unit.concepts.length} learned · {qty(advancedPool(unit.id).length, "case question")}</p>
        <div className="flow"><LinkButton href={"#course/" + unit.id}>Study terms</LinkButton>
          <LinkButton href={"#advanced/quiz/" + unit.id}>Take a challenge</LinkButton></div>
      </Panel>;
    })}</div>
  </>;
}
export function Paradigms({id, onStart}: {id: string; onStart: OnStart}) {
  const [query, setQuery] = useState("");
  const paradigm = paradigms.find(item => item.id === id);
  if (paradigm) return <>
    <Intro kicker="Research paradigms" title={paradigm.name}>{unitById(paradigm.unit)?.name}</Intro>
    <div className="flow mb-4"><LinkButton href="#advanced/paradigms">All paradigms</LinkButton><LinkButton href={"#course/" + paradigm.unit}>Study related terms</LinkButton></div>
    <div className="card-grid">{[
      ["Design", paradigm.design], ["What to measure", paradigm.measure], ["How to read the result", paradigm.pattern], ["Alternative explanations", paradigm.limit],
    ].map(([title, text]) => <Panel key={title}><h2>{title}</h2><p className="text-muted">{text}</p></Panel>)}</div>
    <Panel className="mt-4 flex flex-wrap items-center justify-between gap-3"><div><h2>Design challenge</h2><p className="text-muted">Apply the controls and predictions to a new question.</p></div>
      <Button variant="primary" onClick={() => onStart([authoredQuestion(paradigm.question)], {title: paradigm.name, returnTo: "#advanced/paradigms/" + id})}>
        Test this paradigm</Button></Panel>
    <p className="subtle mt-3">Original study: <External href={paradigm.url}>{paradigm.source}</External>.</p>
  </>;
  const matched = paradigms.filter(item => [item.name, unitById(item.unit)?.name, item.source, item.design, item.measure].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <Intro kicker="Advanced psychology" title="Research paradigms">Compare what researchers manipulate, what they measure, and which explanations each design can distinguish.</Intro>
    <div className="flow mb-4"><LinkButton href="#advanced">Advanced psychology</LinkButton>
      <label className="min-w-[min(15rem,100%)] flex-1"><span className="sr-only">Search research paradigms</span>
        <input className="input" type="search" value={query} placeholder="Search by task, subject, or method" onChange={event => setQuery(event.target.value)} /></label>
      <LinkButton href="#advanced/quiz/paradigms">Quiz paradigms</LinkButton></div>
    {matched.length ? <div className="card-grid">{matched.map(item => <CardLink key={item.id} title={item.name} href={"#advanced/paradigms/" + item.id}
      label={unitById(item.unit)?.name}><p>{item.design}</p><p className="subtle mt-2">{item.source}</p></CardLink>)}</div> :
      <Panel>No matching paradigms.</Panel>}
  </>;
}
export function Perspectives() {
  const [pair, setPair] = useState([0, 1]);
  return <>
    <Intro kicker="Advanced psychology" title="Theoretical perspectives">Compare explanations by asking what each predicts and how you could test it.</Intro>
    <div className="flow mb-4"><LinkButton href="#advanced">Advanced psychology</LinkButton><LinkButton href="#course/foundations">Foundations</LinkButton></div>
    <Panel className="mb-3"><h2>Shared case</h2><p className="mb-3 text-muted">A student who speaks comfortably in small groups begins avoiding graded presentations. They still attend class and contribute in writing.</p>
      <div className="card-grid">{pair.map((index, side) => <Field key={side} label={side ? "Second perspective" : "First perspective"}>
        <select className="input" value={index} onChange={event => setPair(pair.map((value, i) => i === side ? Number(event.target.value) : value))}>
          {lenses.map((lens, i) => <option key={lens.name} value={i}>{lens.name}</option>)}</select>
      </Field>)}</div></Panel>
    <div className="card-grid">{pair.map((index, side) => {
      const lens = lenses[index];
      return <Panel key={side}><h2>{lens.name}</h2><Detail title="Question">{lens.question}</Detail>
        <Detail title="Prediction">{lens.prediction}</Detail><Detail title="Possible test">{lens.test}</Detail></Panel>;
    })}</div>
  </>;
}
