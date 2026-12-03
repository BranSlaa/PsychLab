import {advancedQuestions, book, clinicalQuestions, conceptById, concepts, quickTopics, regionById, regions, unitById, type AuthoredQuestion} from "./catalog";

import {sociologyCases} from "@/data/sociology-study";
import {statsPractice} from "@/data/statistics-lessons";

export type QuestionMode = "mixed" | "scenario" | "recall" | "definition";
export interface Reading { label: string; source: string; url: string }
export interface Question { id: string; prompt: string; answer: string; distractors: string[]; explanation: string; region?: string; reading?: Reading }
export type StoredQuestion = [string, string, string, string, string, string, string?, string?, Reading?];
export interface RoundOptions { title: string; exam?: boolean; returnTo?: string }
export interface Round { options: RoundOptions; original: Question[]; questions: {question: Question; choices: string[]; selected: string | null}[]; index: number; done: boolean }
export function shuffle<T>(items: T[]): T[] {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const index = Math.floor(Math.random() * (i + 1));
    [list[i], list[index]] = [list[index], list[i]];
  }
  return list;
}
export function unpackQuestion([prompt, answer, a, b, c, explanation, region, id, reading]: StoredQuestion): Question {
  return {id: id || "legacy:" + prompt, prompt, answer, distractors: [a, b, c], explanation, region, reading};
}
export function packQuestion(q: Question): StoredQuestion {
  return [q.prompt, q.answer, q.distractors[0], q.distractors[1], q.distractors[2], q.explanation, q.region || "", q.id, q.reading];
}
export function startRound(questions: Question[], options: RoundOptions, original = questions): Round {
  return {options, original, questions: shuffle(questions).map(question => ({
    question, choices: shuffle([question.answer, ...question.distractors]), selected: null,
  })), index: 0, done: false};
}
export function legacyQuestions(topic: string) {
  return quickTopics[topic].questions.map(row => unpackQuestion(row as StoredQuestion));
}
export function authoredQuestion(q: AuthoredQuestion): Question {
  const unit = unitById(q.unit);
  return {id: "advanced:" + q.id, prompt: q.prompt, answer: q.correct, distractors: q.options, explanation: q.explanation,
    reading: {label: q.label || unit?.name || "Psychology", source: q.source || "Topic reading", url: q.url || unit?.url || book + "preface"}};
}
export function advancedPool(unit: string) {
  return advancedQuestions.filter(q => unit === "all" || (unit === "paradigms" ? q.id.startsWith("paradigm-") : q.unit === unit));
}
export function clinicalPool(unit: string) {
  return clinicalQuestions.filter(q => unit === "all" || q.unit === unit);
}
export function standardPool(unit: string, mode: QuestionMode) {
  const list = unit === "all" ? concepts : unitById(unit)?.concepts ?? [];
  const modes = mode === "mixed" ? ["scenario", "recall", "definition"] : [mode];
  const ids = list.flatMap(concept => modes.map(name => name + ":" + concept.id));
  const spots = regions.map(region => "spot:" + region.id);
  return unit === "atlas" ? spots : unit === "all" && mode === "mixed" ? [...ids, ...spots] : ids;
}
export function standardQuestion(id: string): Question {
  const [mode, target] = id.split(":");
  if (mode === "spot") {
    const region = regionById(target)!;
    const peers = regions.filter(other => other.view === region.view && other !== region);
    return {id, prompt: "Which structure is highlighted on the map?", answer: region.name,
      distractors: shuffle(peers).slice(0, 3).map(other => other.name), explanation: region.location, region: region.id};
  }
  const concept = conceptById(target)!;
  const peers = shuffle(unitById(concept.unit)!.concepts.filter(other => other !== concept)).slice(0, 3);
  const key = mode === "definition" ? "definition" : "term";
  const prompt = mode === "scenario" ? concept.example + " Which specific concept best fits?" :
    mode === "recall" ? "Which term matches this definition? " + concept.definition : "Which definition best describes " + concept.term + "?";
  return {id, prompt, answer: concept[key], distractors: peers.map(peer => peer[key]),
    explanation: mode === "definition" ? concept.example : concept.term + " — " + concept.definition};
}
export function standardRound(unit: string, mode: QuestionMode, count: number) {
  const ids = shuffle(standardPool(unit, mode));
  if (mode !== "mixed") return ids.slice(0, count).map(standardQuestion);
  const seen = new Set<string>();
  const first: string[] = [], variants: string[] = [];
  for (const id of ids) {
    const target = id.split(":")[1];
    (seen.has(target) ? variants : first).push(id);
    seen.add(target);
  }
  return [...first, ...variants].slice(0, count).map(standardQuestion);
}
export const questionCount = concepts.length * 3 + regions.length + advancedQuestions.length + clinicalQuestions.length + sociologyCases.length + statsPractice.length +
  Object.values(quickTopics).reduce((sum, topic) => sum + topic.questions.length, 0);
