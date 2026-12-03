"use client";

import {useRef, useState} from "react";
import {book, concepts, curriculum, regions, unitById} from "@/lib/catalog";
import {questionCount} from "@/lib/questions";
import {blankActivity, dayKey, oneDay, qty, track, unpackStudyMistakes, useStudy} from "@/lib/study-store";
import type {OnStart} from "./quiz";
import {Button, CardLink, External, Field, Intro, LinkButton, Panel, UnitOptions} from "./ui";

export function Hub({onStart}: {onStart: OnStart}) {
  const {data, set} = useStudy();
  const {goal} = data;
  const activity = data.daily[dayKey()] ?? blankActivity;
  const total = Object.values(activity).reduce((sum, count) => sum + count, 0);
  const due = [...concepts, ...regions.map(region => ({id: "atlas-" + region.id})), ...data.personal].filter(card => (data.cards[card.id]?.due ?? 0) <= Date.now()).length;
  const delta = goal.date ? Math.round((Date.parse(goal.date + "T12:00:00") - Date.parse(dayKey() + "T12:00:00")) / oneDay) : null;
  const exam = delta === null ? "Set an exam date to count down here." : delta < 0 ? "Your selected exam date has passed." :
    delta === 0 ? "Your exam is today." : qty(delta, "day") + " until your exam.";
  const scope = goal.unit === "all" ? "" : "/" + goal.unit;
  const misses = Object.values(data.mistakes).sort((a, b) => b.misses - a.misses).slice(0, 3);
  const [saved, setSaved] = useState(false);
  return <>
    <Intro kicker="Your study workspace" title="Study hub">Plan your next session and pick up where you left off.</Intro>
    <div className="mb-4 grid grid-cols-2 gap-3 xl:grid-cols-4">{[
      [curriculum.length, "course units", "#course"], [data.learned.length + " / " + concepts.length, "concepts learned", "#course"],
      [due, "flashcards ready", "#cards"], [questionCount, "practice prompts", "#builder"],
    ].map(([value, label, href]) => <a className="panel block py-4 hover:border-[#8fae94]" key={label} href={String(href)}>
      <strong className="block font-serif text-3xl font-normal text-forest">{value}</strong><span className="subtle">{label}</span></a>)}</div>
    <div className="split items-start">
      <Panel><div className="flow justify-between"><div><p className="eyebrow">Daily plan</p><h2>Today’s study session</h2></div>
        <span className="pill">{total} / {goal.daily} actions</span></div>
        <progress className="my-2 block h-2 w-full" aria-label="Daily study target" max={goal.daily} value={Math.min(total, goal.daily)} />
        {[
          ["Learn a concept", qty(activity.concepts, "concept") + " marked learned today", "Open lessons", "#course" + scope],
          ["Recall from memory", qty(activity.cards, "card") + " reviewed today", "Review cards", "#cards" + scope],
          ["Apply your knowledge", qty(activity.questions, "question") + " answered today", "Build a quiz", "#builder" + scope],
        ].map(([title, desc, label, href]) => <div className="detail flex items-center justify-between gap-3" key={title}>
          <div><strong>{title}</strong><p className="subtle">{desc}</p></div><LinkButton href={href}>{label}</LinkButton>
        </div>)}</Panel>
      <Panel><p className="eyebrow">Exam plan</p><h2>{unitById(goal.unit)?.name || "All subjects"}</h2><p className="mb-3 text-muted">{exam}</p>
        <form className="grid gap-3" onChange={() => setSaved(false)} onSubmit={event => {
          event.preventDefault(); const form = new FormData(event.currentTarget);
          set("goal", () => ({date: String(form.get("date")), unit: String(form.get("unit")), daily: Number(form.get("daily"))}));
          setSaved(true);
        }}>
          <Field label="Exam date"><input className="input" name="date" type="date" defaultValue={goal.date} /></Field>
          <Field label="Focus subject"><select className="input" name="unit" defaultValue={goal.unit}><UnitOptions /></select></Field>
          <Field label="Daily study actions"><input className="input" name="daily" type="number" min="1" max="200" required defaultValue={goal.daily} /></Field>
          <div className="flow"><Button type="submit" variant="primary">Save plan</Button>{saved && <span role="status" className="subtle">Study plan saved</span>}</div>
        </form></Panel>
      <Panel><h2>Recent quiz results</h2>{data.history.length ? data.history.slice(0, 5).map((entry, index) =>
        <div className="detail flex justify-between gap-3" key={index}><div><strong>{entry.label}</strong><p className="subtle">{entry.date}</p></div>
          <span className="pill self-center">{entry.correct} / {entry.total}</span></div>) : <p className="subtle">Completed quizzes will appear here.</p>}</Panel>
      <Panel><h2>Review trouble spots</h2><p className="subtle mb-2">{misses.length ? "Retry missed prompts from across your quizzes." : "Missed prompts will appear here after a quiz."}</p>
        {misses.map((entry, index) => <div className="detail" key={index}><strong>{entry.label}</strong>
          <p className="subtle">{entry.misses} {entry.misses === 1 ? "miss" : "misses"}</p></div>)}
        {misses.length ? <Button variant="primary" onClick={() => onStart(unpackStudyMistakes(data.mistakes), {title: "Missed questions"})}>
          Practice missed prompts</Button> : <LinkButton href="#builder">Build a quiz</LinkButton>}</Panel>
    </div>
  </>;
}

export function Course({id, addNote}: {id: string; addNote: (region: string, title: string, body: string) => void}) {
  const {data, set} = useStudy();
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState(false);
  const unit = unitById(id);
  const term = query.trim().toLowerCase();
  const matched = (unit?.concepts || concepts).filter(concept => (!saved || data.bookmarks.includes(concept.id)) &&
    (!term || [concept.term, concept.definition, concept.example].join(" ").toLowerCase().includes(term)));
  function choose(key: "learned" | "bookmarks", id: string) {
    const marked = data[key].includes(id);
    set(key, previous => marked ? previous.filter(s => s !== id) : [...previous, id]);
    if (key === "learned" && !marked) track(set, "concepts");
  }
  return <>
    <Intro kicker="Course library" title={unit?.name || "Explore psychology"}>{unit?.description || "Study core terms and see how they apply to everyday examples."}</Intro>
    <div className="flow mb-3">
      {unit && <LinkButton href="#course">All subjects</LinkButton>}
      <label className="min-w-[min(15rem,100%)] flex-1"><span className="sr-only">Search concepts</span>
        <input className="input" type="search" value={query} placeholder="Search concepts, definitions, and examples" onChange={event => setQuery(event.target.value)} /></label>
      <Button aria-pressed={saved} onClick={() => setSaved(!saved)}>Saved concepts</Button>
    </div>
    {unit && <div className="flow mb-4">
      <LinkButton href={"#cards/" + unit.id}>Study flashcards</LinkButton>
      <LinkButton href={unit.level === "advanced" ? "#advanced/quiz/" + unit.id : unit.level === "focused" ? "#profiles/practice/" + unit.id : "#builder/" + unit.id}>
        {unit.level === "advanced" ? "Challenge quiz" : unit.level === "focused" ? "Practice cases" : "Quiz this subject"}</LinkButton>
      <External href={unit.url || book + unit.source}>{unit.url ? "Related reading" : "Read the OpenStax chapter"}</External>
    </div>}
    {!unit && !term && !saved ? [
      ["intro", "Introductory subjects"], ["advanced", "Advanced subjects"], ["focused", "Personality and clinical psychology"], ["sociology", "Sociology of Children and Youth"],
    ].map(([level, title]) => <section className="mb-6" key={level}><div className="flow mb-2 justify-between">
      <h2>{title}</h2>{level === "advanced" && <LinkButton href="#advanced">Advanced psychology</LinkButton>}
      {level === "focused" && <LinkButton href="#profiles">Browse profiles</LinkButton>}
      {level === "sociology" && <LinkButton href="#sociology">Course quizzes and readings</LinkButton>}</div>
      <div className="card-grid">{curriculum.filter(item => (item.level || "intro") === level).map(item => {
        const learned = item.concepts.filter(concept => data.learned.includes(concept.id)).length;
        return <CardLink key={item.id} href={"#course/" + item.id} title={item.name} label={qty(item.concepts.length, "concept")}>
          <p>{item.description}</p><progress className="my-2 block h-2 w-full" aria-label="Learned concepts" max={item.concepts.length} value={learned} />
          <p className="subtle">{learned} / {item.concepts.length} learned</p>
        </CardLink>;
      })}</div></section>) : <>
      <h2>{qty(matched.length, "concept")}</h2>
      {matched.length ? <div className="card-grid">{matched.map(concept => <Panel key={concept.id} className="flex flex-col">
        <p className="eyebrow">{unitById(concept.unit)?.name}</p><h3 className="mb-2 text-lg font-bold">{concept.term}</h3>
        <p className="mb-2">{concept.definition}</p>
        <p className="mb-3 rounded-r-lg border-l-3 border-[#a6c2a3] bg-mint p-2.5 text-forest"><strong>Example</strong> {concept.example}</p>
        <div className="flow mt-auto">
          <Button aria-pressed={data.learned.includes(concept.id)} onClick={() => choose("learned", concept.id)}>
            {data.learned.includes(concept.id) ? "Learned" : "Mark as learned"}</Button>
          <Button aria-pressed={data.bookmarks.includes(concept.id)} onClick={() => choose("bookmarks", concept.id)}>
            {data.bookmarks.includes(concept.id) ? "Saved" : "Save concept"}</Button>
          <Button onClick={() => addNote("", concept.term, concept.definition + "\n\nExample: " + concept.example)}>Add note</Button>
        </div>
      </Panel>)}</div> : <Panel><p className="subtle">No concepts match your filters.</p></Panel>}
    </>}
  </>;
}
