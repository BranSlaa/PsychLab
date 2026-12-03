"use client";

import {useEffect, useRef, useState} from "react";
import {book, quickTopics, regionById, unitById} from "@/lib/catalog";
import {
  advancedPool, authoredQuestion, clinicalPool, legacyQuestions, shuffle, standardPool, standardRound, startRound,
  type Question, type QuestionMode, type Round, type RoundOptions,
} from "@/lib/questions";
import {qty, storeResult, unpackStudyMistakes, useStudy} from "@/lib/study-store";
import {BrainMap} from "./atlas";
import {Button, External, Field, Intro, LinkButton, Panel, UnitOptions} from "./ui";

export type OnStart = (questions: Question[], options: RoundOptions) => void;
const modes: [QuestionMode, string][] = [["mixed", "Mixed practice"], ["scenario", "Match a scenario to a concept"],
  ["recall", "Identify the term"], ["definition", "Choose the definition"]];
type Kind = "standard" | "advanced" | "focused";
export function QuizBuilder({kind, unit, onStart}: {kind: Kind; unit: string; onStart: OnStart}) {
  const preset = unitById(unit) || unit === "atlas" || unit === "paradigms" ? unit : "all";
  const [subject, setSubject] = useState(preset);
  const [mode, setMode] = useState<QuestionMode>("mixed");
  const [count, setCount] = useState(kind === "standard" ? 15 : kind === "advanced" ? 10 : 8);
  const [exam, setExam] = useState(false);
  const study = useStudy();
  const standard = kind === "standard";
  const focused = kind === "focused";
  const levels: Record<Kind, string> = {standard: "Quiz builder", advanced: "Challenge quizzes", focused: "Practice cases"};
  const description = standard ? "Choose a subject and question style, or mix everything into one practice round." :
    focused ? "Use short fictional cases to practice interpreting what the evidence supports." :
    "Apply the concepts to research scenarios, data patterns, and difficult comparisons.";
  const pool = standard ? standardPool(subject, mode) : [];
  const written = standard ? [] : focused ? clinicalPool(subject) : advancedPool(subject);
  const size = standard ? pool.length : written.length;
  const selected = Math.min(count, size);
  const extras: [string, string][] = standard ? [["atlas", "Brain atlas locations"]] : focused ? [] : [["paradigms", "Research paradigms"]];
  const label = unitById(subject)?.name || extras.find(([id]) => id === subject)?.[1] ||
    (focused ? "Personality and clinical psychology" : standard ? "Mixed subjects" : "Advanced psychology");
  const prefix = focused ? "#profiles/practice" : "#advanced/quiz";
  function begin() {
    const questions = standard ? standardRound(subject, mode, count) : shuffle(written).slice(0, count).map(authoredQuestion);
    onStart(questions, {title: label, exam, returnTo: (standard ? "#builder" : prefix) + (subject === "all" ? "" : "/" + subject)});
  }
  return <>
    <Intro kicker={standard ? "Exam preparation" : focused ? "Personality and clinical psychology" : "Advanced psychology"}
      title={levels[kind]}>{description}</Intro>
    <div className="split">
      <Panel><h2>Build a {standard || focused ? "practice round" : "challenge"}</h2>
        <form className="grid gap-3" onSubmit={event => {event.preventDefault(); begin();}}>
          <Field label={focused ? "Topic" : standard ? "Subject" : "Focus"}>
            <select className="input" value={subject} onChange={event => setSubject(event.target.value)}>
              <UnitOptions scope={standard ? "all" : focused ? "focused" : "advanced"} extras={extras} />
            </select>
          </Field>
          {standard && <Field label="Question style"><select className="input" value={mode} onChange={event => setMode(event.target.value as QuestionMode)}>
            {modes.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></Field>}
          <Field label="Questions per round"><select className="input" value={count} onChange={event => setCount(Number(event.target.value))}>
            {(focused ? [4, 8, 14, 28] : [5, 10, 15, 25, 40, 60])
              .map(n => <option key={n}>{n}</option>)}</select></Field>
          {!standard && <Field label="Feedback"><select className="input" value={exam ? "exam" : "study"} onChange={event => setExam(event.target.value === "exam")}>
            <option value="study">After each answer</option><option value="exam">Exam mode · after the round</option></select></Field>}
          <p className="subtle" aria-live="polite">{qty(selected, "question")} this round · {size} available</p>
          <Button type="submit" className="justify-self-start" variant="primary" disabled={!selected}>
            {standard ? "Start quiz" : focused ? "Start practice cases" : "Start challenge"}</Button>
        </form></Panel>
      <Panel><h2>{standard ? "Focused practice" : "Review your reasoning"}</h2>
        <p className="mb-3 text-muted">{standard ? "Brain atlas questions ask you to identify a highlighted region. Mixed practice combines application, recall, and definitions." :
          "Explanations show how the strongest answer fits the evidence. Missed questions join your review queue."}</p>
        <div className="flow mb-3">{standard ? <>
          <LinkButton href="#quiz">Quick five-question quizzes</LinkButton><LinkButton href="#advanced/quiz">Advanced challenge quizzes</LinkButton>
          <LinkButton href="#profiles/practice">Personality and clinical cases</LinkButton>
        </> : focused ? <><LinkButton href="#profiles">All profiles</LinkButton><LinkButton href="#profiles/compare">Compare profiles</LinkButton></> :
          <><LinkButton href="#advanced">Advanced psychology</LinkButton><LinkButton href="#advanced/paradigms">Browse study designs</LinkButton>
            <LinkButton href="#builder">Standard quiz builder</LinkButton></>}</div>
        <p className="subtle mb-2">{qty(Object.keys(study.data.mistakes).length, "missed prompt")} in your review queue.</p>
        <Button disabled={!Object.keys(study.data.mistakes).length} onClick={() =>
          onStart(unpackStudyMistakes(study.data.mistakes), {title: "Missed questions"})}>Review missed prompts</Button>
      </Panel>
    </div>
  </>;
}

export function Quiz({round, setRound, onStart, go}: {round: Round | null; setRound: (round: Round | null) => void; onStart: OnStart; go: (hash: string) => void}) {
  const [topic, setTopic] = useState("brain");
  const focus = useRef<HTMLHeadingElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const study = useStudy();
  const item = round?.questions[round.index];
  useEffect(() => { focus.current?.focus(); }, [round?.index, round?.done, round?.questions.length]);
  useEffect(() => { if (item?.selected !== null && item?.selected !== undefined) feedback.current?.focus(); }, [item?.selected]);
  if (!round || !item) return <>
    <Intro kicker="Retrieval practice" title="Practice quizzes">Get instant feedback on five multiple-choice questions.</Intro>
    <Panel className="max-w-[51rem]"><h2 ref={focus} tabIndex={-1}>Choose a topic</h2>
      <div role="group" aria-label="Quiz topics" className="card-grid my-4">{Object.entries(quickTopics).map(([id, entry]) =>
        <Button key={id} aria-pressed={topic === id} onClick={() => setTopic(id)} className="items-start text-left">
          <span className="w-full"><strong className="block">{entry.name}</strong><span className="subtle">{entry.questions.length} questions</span></span>
        </Button>)}</div>
      <div className="flow"><Button variant="primary" onClick={() => onStart(legacyQuestions(topic), {title: quickTopics[topic].name})}>Start practice</Button>
        <LinkButton href="#builder">Open quiz builder</LinkButton></div>
      <p className="subtle mt-3">Review the topic in <External href={book + quickTopics[topic].source}>OpenStax Psychology 2e</External>.</p>
    </Panel></>;
  const missed = round.questions.filter(row => row.selected !== row.question.answer);
  const correct = round.questions.filter(row => row.selected === row.question.answer);
  const title = round.options.returnTo?.startsWith("#advanced") ? "Challenge quizzes" :
    round.options.returnTo?.startsWith("#profiles") ? "Practice cases" :
    round.options.returnTo?.startsWith("#sociology") ? "Sociology practice" :
    round.options.returnTo?.startsWith("#statistics") ? "Statistics practice" : "Practice quizzes";
  const region = item.question.region ? regionById(item.question.region) : undefined;
  function exit() {
    if (!round!.done && round!.questions.some(question => question.selected !== null) && !window.confirm("Leave this round? Your current answers will be cleared.")) return;
    const destination = round!.options.returnTo;
    setRound(null);
    if (destination) go(destination);
  }
  function advance() {
    if (!round || item?.selected === null) return;
    if (round.index + 1 === round.questions.length) {
      const complete = {...round, done: true};
      setRound(complete);
      storeResult(study.set, complete);
    } else setRound({...round, index: round.index + 1});
  }
  return <>
    <Intro kicker="Retrieval practice" title={title}>Use the explanations to guide your next review.</Intro>
    <Panel className="max-w-[51rem]">{round.done ? <>
      <p className="eyebrow">{round.options.title}</p>
      <h2 ref={focus} tabIndex={-1}>{correct.length} of {round.questions.length} correct</h2>
      <p className="mb-3 text-muted">{missed.length ? "Review the questions you missed, then try them again." : "You answered every question correctly."}</p>
      {missed.map(row => <AnswerReview key={row.question.id} q={row.question} selected={row.selected} />)}
      {correct.length > 0 && round.options.exam && <details className="mb-4 border-y border-line py-2">
        <summary>Review correct answers</summary>{correct.map(row => <AnswerReview key={row.question.id} q={row.question} />)}
      </details>}
      <div className="flow">
        {missed.length > 0 && <Button variant="primary" onClick={() => setRound(startRound(missed.map(row => row.question), {...round.options, exam: false}, round.original))}>
          Retry missed questions</Button>}
        <Button onClick={() => setRound(startRound(round.original, round.options))}>Restart round</Button>
        <Button onClick={exit}>{round.options.returnTo ? "Back to practice options" : "Choose a topic"}</Button>
        <LinkButton href="#home">Study hub</LinkButton>
      </div>
    </> : <>
      <p className="eyebrow">{round.options.title}{round.options.exam ? " · Exam mode" : ""} · Question {round.index + 1} of {round.questions.length}</p>
      <progress className="mb-4 block h-2 w-full" aria-label="Questions answered" max={round.questions.length} value={round.index + (item.selected === null ? 0 : 1)} />
      <h2 ref={focus} tabIndex={-1}>{item.question.prompt}</h2>
      {region && item.question.id.startsWith("spot:") && <>
        <BrainMap selected={region} /><details className="subtle"><summary>Location clue</summary><p className="mt-1">{region.location}</p></details>
      </>}
      <div className="my-3 grid gap-2">{item.choices.map((choice, index) => {
        const answered = item.selected !== null;
        const color = answered && round.options.exam && choice === item.selected ? "border-[#8ba990] bg-[#e7f0e4]" :
          answered && !round.options.exam && choice === item.question.answer ? "border-[#78a780] bg-[#e5f0e2]" :
          answered && !round.options.exam && choice === item.selected ? "border-[#c28581] bg-[#fff1ef]" : "border-line bg-white";
        return <button key={choice} disabled={answered} className={"flex items-start gap-2 rounded-lg border p-2.5 text-left enabled:hover:bg-mint disabled:cursor-default " + color}
          onClick={() => setRound({...round, questions: round.questions.map((row, i) => i === round.index ? {...row, selected: choice} : row)})}>
          <b aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded bg-mint">{String.fromCharCode(65 + index)}</b>{choice}</button>;
      })}</div>
      {item.selected !== null && <div id="feedback" ref={feedback} tabIndex={-1}
        className={"mb-3 rounded-lg p-3 " + (round.options.exam || item.selected === item.question.answer ? "bg-mint" : "bg-[#fff1ef]")}>
        {round.options.exam ? "Answer recorded. Review the explanation after the round." : <>
          <strong>{item.selected === item.question.answer ? "Correct." : "Correct answer: " + item.question.answer}</strong>{" "}{item.question.explanation}
          {item.question.reading && <div className="subtle mt-1"><External href={item.question.reading.url}>{item.question.reading.source}</External></div>}
        </>}
      </div>}
      <div className="flow"><Button variant="primary" disabled={item.selected === null} onClick={advance}>
        {round.index + 1 === round.questions.length ? "See results" : "Next question"}</Button>
        <Button onClick={exit}>{round.options.returnTo ? "Back to practice options" : "Choose a topic"}</Button></div>
    </>}</Panel>
  </>;
}
function AnswerReview({q, selected}: {q: Question; selected?: string | null}) {
  const region = q.region ? regionById(q.region) : undefined;
  return <div className="detail"><strong>{q.prompt}</strong>
    {selected && <p className="text-muted">Your answer: {selected}</p>}
    <p><strong>Correct answer:</strong> {q.answer}</p><p className="mb-1 text-muted">{q.explanation}</p>
    {region && <LinkButton href={"#atlas/" + region.id}>Review {region.name}</LinkButton>}
    {q.reading && <div className="subtle"><External href={q.reading.url}>{q.reading.source}</External></div>}
  </div>;
}
