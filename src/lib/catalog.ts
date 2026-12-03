import atlas from "@/data/atlas.json";
import courses from "@/data/curriculum.json";
import quick from "@/data/quickQuiz.json";
import advanced from "@/data/advanced.json";
import focused from "@/data/profiles.json";
import {sociologyUnits} from "@/data/sociology-study";

export interface Concept { id: string; unit: string; term: string; definition: string; example: string }
export interface Unit { id: string; name: string; description: string; source?: string; url?: string; level?: string; concepts: Concept[] }
export interface Region { id: string; name: string; view: string; color: string; xy: number[]; shape: string; summary: string; location: string; example: string }
export interface AuthoredQuestion { id: string; unit: string; prompt: string; correct: string; options: string[]; explanation: string; label?: string; source?: string; url?: string; focus?: string }
export const curriculum: Unit[] = [...courses, ...sociologyUnits];
export const concepts = curriculum.flatMap(unit => unit.concepts);
export const unitById = (id: string) => curriculum.find(unit => unit.id === id);
export const conceptById = (id: string) => concepts.find(concept => concept.id === id);
export const regions: Region[] = atlas.regions;
export const regionById = (id: string) => regions.find(region => region.id === id);
export const atlasViews = atlas.views;
export const folds = atlas.folds;
export const quickTopics: Record<string, { name: string; source: string; questions: string[][] }> = quick;
export const advancedUnits = curriculum.filter(unit => unit.level === "advanced");
export const focusedUnits = curriculum.filter(unit => unit.level === "focused");
export const {paradigms, lenses} = advanced;
export const advancedQuestions: AuthoredQuestion[] = [...advanced.challenges, ...advanced.paradigms.map(p => p.question)];
export const {records: profiles, comparisons} = focused;
export const clinicalQuestions: AuthoredQuestion[] = focused.cases;
export const profileById = (id: string) => profiles.find(profile => profile.id === id);
export const book = "https://openstax.org/books/psychology-2e/pages/";
