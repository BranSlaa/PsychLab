"use client";

import {useEffect, useRef, useState, useSyncExternalStore} from "react";
import {regions} from "@/lib/catalog";
import {startRound, type Round} from "@/lib/questions";
import {StudyProvider, uniqueId, useStudy} from "@/lib/study-store";
import {AdvancedLanding, Paradigms, Perspectives} from "./advanced";
import {Atlas} from "./atlas";
import {Flashcards} from "./cards";
import {Course, Hub} from "./course";
import {PsychologyHistory} from "./history";
import {Labs} from "./labs";
import {Notebook} from "./notebook";
import {CompareProfiles, Profiles} from "./profiles";
import {Quiz, QuizBuilder, type OnStart} from "./quiz";
import {Sociology} from "./sociology";
import {Statistics} from "./statistics";

const navigation = [
  ["home", "Study hub"], ["course", "Course library"], ["history", "History of psychology"], ["advanced", "Advanced psychology"],
  ["profiles", "Traits and conditions"], ["atlas", "Brain atlas"], ["notes", "My notes"],
  ["cards", "Flashcards"], ["builder", "Quiz builder"], ["lab", "Interactive labs"], ["sociology", "Children and youth sociology"], ["statistics", "Psych statistics"],
];
const paths = [
  "m3 10 9-7 9 7v10h-6v-6H9v6H3Z",
  "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5",
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3 2",
  "M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2Z",
  "M16 20v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12 0h4v-2a4 4 0 0 0-2-3.5M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm6-7a4 4 0 0 1 0 7",
  "M12 5a3 3 0 0 0-5.7-1.3 3.4 3.4 0 0 0-3 4.7A3.8 3.8 0 0 0 3.8 15a3.6 3.6 0 0 0 3.3 4.6A2.8 2.8 0 0 0 12 18m0-13a3 3 0 0 1 5.7-1.3 3.4 3.4 0 0 1 3 4.7 3.8 3.8 0 0 1-.5 6.6 3.6 3.6 0 0 1-3.3 4.6A2.8 2.8 0 0 1 12 18V5M6.3 3.7c-.1 1.8.7 3 2 3.6M3.3 8.4c1.6-.2 2.8.4 3.5 1.7m-3 4.9c1.5.1 2.7-.5 3.4-1.6m10.5-9.7c.1 1.8-.7 3-2 3.6m5 1.1c-1.6-.2-2.8.4-3.5 1.7m3 4.9c-1.5.1-2.7-.5-3.4-1.6",
  "M5 4h14v16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 12h14M8 8h7M8 11h5",
  "M7 5h14v15H7Zm10 0V3H5a2 2 0 0 0-2 2v12h4m3-7h8m-8 4h6",
  "M5 5h14v16H5Zm4 0V2h6v3m-6 7 2 2 4-4m-6 7h6",
  "M9 3h6m-5 0v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M8 16h8",
  "M12 5v15m0-15C9 3 6 3 3 4v14c3-1 6-1 9 2 3-3 6-3 9-2V4c-3-1-6-1-9 1Z",
  "M4 4v16h17M8 16v-4m5 4V6m5 10V9",
];
function Icon({index, large = false}: {index: number; large?: boolean}) {
  return <svg className={large ? "size-6 shrink-0" : "size-4 shrink-0"} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={paths[index]} /></svg>;
}
function subscribe(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}
const browserRoute = () => window.location.hash.slice(1) || "home";
const firstRoute = () => "home";
function go(destination: string) {
  const hash = destination.startsWith("#") ? destination : "#" + destination;
  if (window.location.hash !== hash) window.location.hash = hash;
}

export function Workspace() { return <StudyProvider><StudyApp /></StudyProvider>; }
function StudyApp() {
  const route = useSyncExternalStore(subscribe, browserRoute, firstRoute);
  const [requested, sub = "", detail = "", extra = ""] = route.split("/");
  const page = requested === "quiz" || navigation.some(([value]) => value === requested) ? requested : "home";
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [round, setRound] = useState<Round | null>(null);
  const {data, set, ready} = useStudy();
  const main = useRef<HTMLElement>(null);
  const previousRoute = useRef("");
  useEffect(() => {
    if (previousRoute.current && previousRoute.current !== route) {
      const sameAtlas = route.startsWith("atlas/") && previousRoute.current.startsWith("atlas");
      if (!sameAtlas) {
        window.scrollTo(0, 0);
        if (page !== "quiz" && page !== "notes") main.current?.focus({preventScroll: true});
      }
    }
    previousRoute.current = route;
  }, [route, page]);
  const onStart: OnStart = (questions, options) => {
    if (!questions.length) return;
    setRound(startRound(questions, options));
    go("quiz");
  };
  function addNote(region = "", title = "", body = "") {
    const id = uniqueId();
    set("notes", notes => [{id, region, title, body, updated: Date.now()}, ...notes]);
    setActiveNote(id); go("notes");
  }
  const returnTo = round?.options.returnTo;
  const quizPage = returnTo?.startsWith("#profiles") ? "profiles" : returnTo?.startsWith("#advanced") ? "advanced" :
    returnTo?.startsWith("#sociology") ? "sociology" : returnTo?.startsWith("#statistics") ? "statistics" : "builder";
  const selectedPage = page === "quiz" ? quizPage : page;
  const subject = selectedPage === "sociology" ? "Sociology" : selectedPage === "statistics" ? "Statistics" : "Psychology";
  const label = page === "quiz" ? quizPage === "profiles" ? "Practice cases" : quizPage === "advanced" ? "Challenge quizzes" : quizPage === "sociology" ? "Sociology practice" : quizPage === "statistics" ? "Statistics practice" : "Practice quizzes" :
    navigation.find(([id]) => id === page)?.[1];
  const cards = page === "cards";
  return <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:bg-white focus:p-2"
      onClick={event => {event.preventDefault(); main.current?.focus();}}>Skip to content</a>
    <aside className="flex flex-col gap-2 bg-sidebar px-3 py-3 text-[#f3f8ed] md:fixed md:inset-y-0 md:left-0 md:w-48 md:overflow-auto md:px-3 md:py-6 xl:w-58 xl:px-4">
      <a href="#home" className="mb-1 flex items-center gap-3 px-1 text-white md:mb-8">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#d7ebc9] text-forest"><Icon index={4} large /></span>
        <span className="text-[1.35rem] leading-none font-semibold tracking-[-0.04em]">Psyche<span className="text-[#b3d9a3]">Lab</span>
          <small className="mt-1 block text-[0.65rem] tracking-[0.15em] text-[#b6c8b9]">PSYCHOLOGY STUDIO</small>
        </span>
      </a>
      <nav aria-label="Study workspace" className="flex flex-wrap gap-1 md:block">
        <p className="hidden px-2 pb-2 text-xs font-semibold tracking-widest text-[#b2c5b6] md:block">WORKSPACE</p>
        {navigation.map(([id, name], index) => <a key={id} href={"#" + id} data-subject={id} aria-current={selectedPage === id ? "page" : undefined}
          className={"subject-nav flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm md:mb-1 md:py-2.5 " +
            (selectedPage === id ? "font-semibold text-sidebar" : "hover:bg-[#2a4134]")}>
          <Icon index={index} />{name}
        </a>)}
      </nav>
      <div className="mt-auto hidden rounded-xl border border-[#40584a] p-3 text-sm md:block">
        <div className="mb-2 flex items-center gap-2 font-semibold"><Icon index={2} />Study progress</div>
        <p className="text-[#bdcdc0]">{data.visited.filter(id => regions.some(region => region.id === id)).length} of {regions.length} regions explored</p>
        <progress aria-label="Brain regions explored" value={data.visited.length} max={regions.length} className="my-1 block h-2 w-full" />
        <p className="text-[#bdcdc0]">{data.attempts} {data.attempts === 1 ? "quiz" : "quizzes"} completed</p>
      </div>
    </aside>
    <div className="study-content min-h-screen md:ml-48 xl:ml-58" data-subject={selectedPage}>
      <header className="flex min-h-14 items-center gap-2 border-b border-line bg-[#fcfdfb] px-4 text-sm text-muted sm:px-7 md:min-h-16 xl:px-12">
        <span>Study workspace</span><span aria-hidden="true">/</span><strong className="text-ink">{label}</strong>
        <span className="pill ml-auto hidden sm:inline-block">{subject}</span>
      </header>
      <main id="main" tabIndex={-1} ref={main} className="mx-auto max-w-[94rem] px-4 pt-7 sm:px-7 sm:pt-10 xl:px-12 xl:pt-12">
        {!ready ? <p className="subtle" role="status">Loading your study workspace…</p> : <>
          {page === "home" && <Hub onStart={onStart} />}
          {page === "course" && <Course key={sub} id={sub} addNote={addNote} />}
          {page === "history" && <PsychologyHistory id={sub} />}
          {page === "atlas" && <Atlas id={sub} go={go} addNote={addNote} />}
          {page === "notes" && <Notebook active={activeNote} setActive={setActiveNote} addNote={addNote} />}
          <div hidden={!cards}><Flashcards unit={cards ? sub : ""} /></div>
          {page === "builder" && <QuizBuilder key={"standard-" + sub} kind="standard" unit={sub} onStart={onStart} />}
          {page === "quiz" && <Quiz round={round} setRound={setRound} go={go} onStart={onStart} />}
          {page === "lab" && <Labs id={sub} />}
          {page === "sociology" && <Sociology view={sub} detail={detail} onStart={onStart} />}
          {page === "statistics" && <Statistics view={sub} onStart={onStart} />}
          {page === "advanced" && (sub === "quiz" ? <QuizBuilder key={"advanced-" + detail} kind="advanced" unit={detail} onStart={onStart} /> :
            sub === "paradigms" ? <Paradigms id={detail} onStart={onStart} /> : sub === "lenses" ? <Perspectives /> : <AdvancedLanding />)}
          {page === "profiles" && (sub === "compare" ? <CompareProfiles key={detail + "/" + extra} left={detail} right={extra} /> :
            sub === "practice" ? <QuizBuilder key={"focused-" + detail} kind="focused" unit={detail} onStart={onStart} /> :
            <Profiles id={sub} onStart={onStart} addNote={addNote} />)}
        </>}
      </main>
      <footer className="mx-auto mt-6 max-w-[94rem] px-4 pb-6 text-xs tracking-widest text-muted sm:px-7 xl:px-12">PSYCHE LAB · PSYCHOLOGY STUDY SPACE</footer>
    </div>
  </>;
}
