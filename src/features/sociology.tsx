"use client";

import {useEffect, useRef, useState} from "react";
import courseQuestions from "@/data/sociology-quizzes.json";
import {readings, sociologyCases, sociologyModules} from "@/data/sociology-study";
import {useStudy} from "@/lib/study-store";
import type {OnStart} from "./quiz";
import {Button, External, Field, Intro, LinkButton, Panel} from "./ui";

type CourseQuestion = (typeof courseQuestions)[number];
type Module = (typeof sociologyModules)[number];
const courseTitle = "Sociology of Children and Youth";
const questionId = ({quiz, number}: CourseQuestion) => quiz + "-" + number;
const inQuiz = (quiz: number) => courseQuestions.filter(question => question.quiz === quiz);

export function Sociology({view, detail, onStart}: {view: string; detail: string; onStart: OnStart}) {
  const module = sociologyModules.find(item => String(item.quiz) === detail);
  if (view === "quiz" && module) return <CourseQuiz key={module.quiz} module={module} />;
  return <CourseOverview onStart={onStart} />;
}

function CourseOverview({onStart}: {onStart: OnStart}) {
  const {data} = useStudy();
  const answered = courseQuestions.filter(question => data.sociologyResponses[questionId(question)]?.selected != null).length;
  const flagged = courseQuestions.filter(question => data.sociologyResponses[questionId(question)]?.flagged).length;
  const start = (module?: Module) => onStart(
    sociologyCases.filter(question => !module || question.quiz === module.quiz),
    {title:module?.title || courseTitle, returnTo:"#sociology"},
  );
  return <>
    <Intro kicker="Course study" title={courseTitle}>
      Review the questions you received in class, study the concepts behind them, and practise applying them to new examples.
    </Intro>
    <div className="split mb-5">
      <Panel>
        <h2>Course quiz review</h2>
        <div className="flow mb-2">
          <span className="pill">{answered} / {courseQuestions.length} answered</span>
          {flagged > 0 && <span className="pill">{flagged} flagged</span>}
        </div>
        <progress className="my-3 block h-2 w-full" value={answered} max={courseQuestions.length} aria-label="Course questions answered" />
        <p className="text-muted">The five supplied quizzes came without an answer key. Your selections and flags are saved for self-review.</p>
      </Panel>
      <Panel>
        <h2>Scored practice</h2>
        <p className="mb-3 text-muted">{sociologyCases.length} new questions with explanations and reading links. Missed questions go into your usual Psyche Lab review queue.</p>
        <Button variant="primary" onClick={() => start()}>Start mixed practice</Button>
      </Panel>
    </div>
    <h2>Topics and quizzes</h2>
    <div className="card-grid my-3">
      {sociologyModules.map(item => {
        const questions = inQuiz(item.quiz);
        const count = questions.filter(question => {
          const saved = data.sociologyResponses[questionId(question)];
          return saved && saved.selected !== null;
        }).length;
        return <Panel key={item.id} className="flex flex-col">
          <p className="eyebrow">Quiz {item.quiz}</p>
          <h2>{item.title}</h2>
          <p className="mb-3 text-muted">{item.description}</p>
          <p className="mb-3 subtle">{item.chapter}</p>
          <p className="mb-3 text-sm font-semibold">{count} / {questions.length} answered</p>
          <div className="flow mt-auto">
            <LinkButton primary href={"#sociology/quiz/" + item.quiz}>Review Quiz {item.quiz}</LinkButton>
            <LinkButton href={"#course/" + item.id}>Study terms</LinkButton>
            <LinkButton href={"#cards/" + item.id}>Flashcards</LinkButton>
            <Button onClick={() => start(item)}>Practise this topic</Button>
          </div>
        </Panel>;
      })}
    </div>
    <h2 className="mt-6">Course texts</h2>
    <div className="card-grid">
      {readings.map(book => <Panel key={book.url}><h3 className="mb-1 font-semibold"><External href={book.url}>{book.title}</External></h3>
        <p className="text-muted">{book.author}</p></Panel>)}
    </div>
  </>;
}

function CourseQuiz({module}: {module: Module}) {
  const {data, set, available} = useStudy();
  const questions = inQuiz(module.quiz);
  const answers = data.sociologyResponses;
  const [index, setIndex] = useState(() => {
    const unanswered = questions.findIndex(question => answers[questionId(question)]?.selected == null);
    return unanswered < 0 ? 0 : unanswered;
  });
  const [flaggedOnly, setFlaggedOnly] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const visible = flaggedOnly ? questions.filter(question => answers[questionId(question)]?.flagged) : questions;
  const position = Math.min(index, visible.length - 1);
  const item = visible[position];
  const id = item ? questionId(item) : "";
  const selected = answers[id]?.selected ?? null;
  const flagged = answers[id]?.flagged ?? false;
  const answered = questions.filter(question => answers[questionId(question)]?.selected != null).length;

  useEffect(() => {heading.current?.focus({preventScroll:true});}, [id]);

  function record(update: {selected?: number | null; flagged?: boolean}) {
    if (!id) return;
    set("sociologyResponses", current => ({
      ...current,
      [id]: {selected:current[id]?.selected ?? null, flagged:current[id]?.flagged ?? false, ...update},
    }));
  }

  return <>
    <Intro kicker={courseTitle} title={"Review Quiz " + module.quiz}>{module.title}</Intro>
    <div className="flow mb-4">
      <LinkButton href="#sociology">All course quizzes</LinkButton>
      <LinkButton href={"#course/" + module.id}>Study related terms</LinkButton>
      <span className="pill">{answered} / {questions.length} answered</span>
    </div>
    <Panel className="max-w-[54rem]">
      <div className="flow mb-4 justify-between">
        <Field label="Jump to question">
          <select className="input" value={item?.number ?? ""} disabled={!visible.length} onChange={event =>
            setIndex(visible.findIndex(question => question.number === Number(event.target.value)))}>
            {!visible.length && <option value="">No flagged questions</option>}
            {visible.map(question => <option key={question.number} value={question.number}>Question {question.number}{answers[questionId(question)]?.flagged ? " · Flagged" : ""}</option>)}
          </select>
        </Field>
        <Button aria-pressed={flaggedOnly} onClick={() => {setFlaggedOnly(!flaggedOnly); setIndex(0);}}>Flagged only</Button>
      </div>
      {item ? <>
        <h2 ref={heading} tabIndex={-1}>Question {item.number}</h2>
        <fieldset className="min-w-0">
          <legend className="mb-3 font-semibold">{item.prompt}</legend>
          <div className="grid gap-2">
            {item.options.map((option, i) => <label key={i}
              className="flex cursor-pointer items-start gap-3 rounded-lg border border-line p-3 has-checked:border-[var(--subject-selection-border)] has-checked:bg-mint">
              <input className="mt-1 accent-forest" type="radio" name={"course-" + id} checked={selected === i}
                onChange={() => record({selected:i})} /> <span>{option}</span>
            </label>)}
          </div>
        </fieldset>
        <div className="flow my-4">
          <Button aria-pressed={flagged} onClick={() => record({flagged:!flagged})}>{flagged ? "Remove flag" : "Flag for review"}</Button>
          <Button disabled={selected === null} onClick={() => record({selected:null})}>Clear selection</Button>
        </div>
        <div className="flow justify-between border-t border-line pt-3">
          <Button disabled={position === 0} onClick={() => setIndex(position - 1)}>Previous question</Button>
          {position + 1 < visible.length ? <Button variant="primary" onClick={() => setIndex(position + 1)}>Next question</Button> :
            <LinkButton primary href="#sociology">Back to course</LinkButton>}
        </div>
      </> : <p className="text-muted">Flag a question during review to revisit it here.</p>}
      <p className="subtle mt-3" role="status">{available ? "Self-review · choices are saved in this browser." : "Browser storage is unavailable. Choices are available for this session."}</p>
    </Panel>
  </>;
}
