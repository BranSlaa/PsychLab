"use client";

import {createContext, useContext, useEffect, useRef, useState, type ReactNode} from "react";
import {conceptById, regionById} from "./catalog";
import {packQuestion, shuffle, unpackQuestion, type Round, type StoredQuestion} from "./questions";

export interface Note {id: string; title: string; body: string; region: string; updated: number}
export interface Card {id: string; unit: string; term: string; definition: string; example: string; region?: string}
export interface Activity {cards: number; questions: number; concepts: number}
export interface Goal {date: string; unit: string; daily: number}
interface Data {
  notes: Note[]; visited: string[]; attempts: number; learned: string[]; bookmarks: string[];
  cards: Record<string, {interval: number; due: number}>; personal: Card[];
  history: {date: string; label: string; correct: number; total: number}[];
  mistakes: Record<string, {label: string; misses: number; data: StoredQuestion}>;
  goal: Goal; daily: Record<string, Activity>;
  sociologyResponses: Record<string, {selected: number | null; flagged: boolean}>;
}
type SetData = <K extends keyof Data>(key: K, updater: (current: Data[K]) => Data[K]) => void;
const empty: Data = {notes: [], visited: [], attempts: 0, learned: [], bookmarks: [], cards: {}, personal: [],
  history: [], mistakes: {}, goal: {date: "", unit: "all", daily: 15}, daily: {}, sociologyResponses: {}};
const StudyContext = createContext<{data: Data; set: SetData; ready: boolean; available: boolean} | null>(null);
export const blankActivity: Activity = {cards: 0, questions: 0, concepts: 0};
export const oneDay = 86400000;
export const uniqueId = () => globalThis.crypto?.randomUUID?.() || Date.now() + "-" + Math.random().toString(36).slice(2);
export const qty = (n: number, word: string) => n + " " + word + (n === 1 ? "" : "s");
export const dayKey = (date = new Date()) => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
const keys = Object.keys(empty) as (keyof Data)[];
const prefix = "psyche-study-";

export function StudyProvider({children}: {children: ReactNode}) {
  const [data, setData] = useState(empty);
  const ref = useRef(empty);
  const [ready, setReady] = useState(false);
  const [available, setAvailable] = useState(true);
  useEffect(() => {
    const snapshot = {...empty};
    for (const key of keys) {
      try { Object.assign(snapshot, {[key]: JSON.parse(localStorage.getItem(prefix + key) ?? "null") ?? empty[key]}); }
      catch { /* Keep this key's default. */ }
    }
    ref.current = snapshot;
    setData(snapshot);
    setReady(true);
    function handleStorage(event: StorageEvent) {
      const key = event.key?.slice(prefix.length) as keyof Data | undefined;
      if (!event.key?.startsWith(prefix) || !key || !keys.includes(key)) return;
      try {
        ref.current = {...ref.current, [key]: JSON.parse(event.newValue ?? "null") ?? empty[key]};
        setData(ref.current);
      } catch { /* Preserve the last valid value. */ }
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);
  const set: SetData = (key, update) => {
    const value = update(ref.current[key]);
    if (Object.is(value, ref.current[key])) return;
    ref.current = {...ref.current, [key]: value};
    setData(ref.current);
    try { localStorage.setItem(prefix + key, JSON.stringify(value)); setAvailable(true); }
    catch { setAvailable(false); }
  };
  return <StudyContext.Provider value={{data, set, ready, available}}>{children}</StudyContext.Provider>;
}
export function useStudy() {
  const state = useContext(StudyContext);
  if (!state) throw new Error("A study provider is required.");
  return state;
}
export function track(set: SetData, action: keyof Activity, count = 1) {
  const day = dayKey();
  set("daily", daily => {
    const previous = daily[day] ?? blankActivity;
    return {...daily, [day]: {...previous, [action]: previous[action] + count}};
  });
}
export function storeResult(set: SetData, round: Round) {
  const correct = round.questions.filter(item => item.selected === item.question.answer).length;
  set("attempts", count => count + 1);
  set("history", history => [{date: dayKey(), label: round.options.title, correct, total: round.questions.length}, ...history].slice(0, 80));
  track(set, "questions", round.questions.length);
  set("mistakes", mistakes => {
    const next = {...mistakes};
    for (const {question, selected} of round.questions) {
      if (selected === question.answer) { delete next[question.id]; continue; }
      const label = question.reading?.label || (question.region ? regionById(question.region)?.name :
        conceptById(question.id.split(":")[1])?.term) || question.prompt;
      next[question.id] = {label, misses: (next[question.id]?.misses ?? 0) + 1, data: packQuestion(question)};
    }
    return next;
  });
}

export function unpackStudyMistakes(mistakes: Data["mistakes"]) {
  return shuffle(Object.values(mistakes)).slice(0, 25).map(mistake => unpackQuestion(mistake.data));
}
