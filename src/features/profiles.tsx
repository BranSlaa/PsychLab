"use client";

import {useState} from "react";
import {clinicalQuestions, comparisons, focusedUnits, profileById, profiles, unitById} from "@/lib/catalog";
import {authoredQuestion} from "@/lib/questions";
import {qty} from "@/lib/study-store";
import type {OnStart} from "./quiz";
import {Button, CardLink, Detail, External, Field, Intro, LinkButton, Panel, UnitOptions} from "./ui";

const title = "Personality and clinical psychology";
export function Profiles({id, onStart, addNote}: {id: string; onStart: OnStart; addNote: (region: string, title: string, body: string) => void}) {
  const [query, setQuery] = useState("");
  const [unit, setUnit] = useState("all");
  const profile = profileById(id);
  if (profile) {
    const related = comparisons.filter(pair => pair.left === profile.id || pair.right === profile.id);
    return <>
      <Intro kicker={profile.kind} title={profile.name}>{profile.summary}</Intro>
      <div className="flow mb-4"><LinkButton href="#profiles">All profiles</LinkButton>
        <LinkButton href={"#course/" + profile.unit}>Study related terms</LinkButton>
        <LinkButton href={"#cards/" + profile.unit}>Review flashcards</LinkButton></div>
      <div className="card-grid">{[
        ["How it is studied or assessed", profile.pattern], ["What helps distinguish it", profile.distinction], ["Study example", profile.example],
      ].map(([heading, message]) => <Panel key={heading}><h2>{heading}</h2><p className="text-muted">{message}</p></Panel>)}
        <Panel><h2>Source readings</h2><ul className="list-disc space-y-1 pl-5">{profile.sources.map(([label, url]) =>
          <li key={url}><External href={url}>{label}</External></li>)}</ul></Panel></div>
      <Panel className="mt-4"><h2>Practice and comparison</h2><div className="flow mt-3">
        <Button variant="primary" onClick={() => onStart(clinicalQuestions.filter(q => q.focus === profile.id).map(authoredQuestion),
          {title: profile.name, returnTo: "#profiles/" + profile.id})}>Practice two cases</Button>
        <Button onClick={() => addNote("", profile.name, profile.summary + "\n\nWhat helps distinguish it\n" + profile.distinction)}>Make a note</Button>
        {related.map(pair => <LinkButton key={pair.name} href={"#profiles/compare/" + pair.left + "/" + pair.right}>
          Compare with {profileById(pair.left === profile.id ? pair.right : pair.left)?.name}</LinkButton>)}
      </div></Panel>
    </>;
  }
  const filter = query.trim().toLowerCase();
  const visible = profiles.filter(profile => (unit === "all" || unit === profile.unit) &&
    [profile.name, profile.kind, profile.aliases, profile.summary].join(" ").toLowerCase().includes(filter));
  return <>
    <Intro kicker={title} title="Traits and conditions">Study how psychologists define these topics, where patterns overlap, and what evidence distinguishes them.</Intro>
    <Panel className="mb-4">
      <div className="card-grid">
        <Field label="Search profiles"><input className="input" type="search" value={query} onChange={event => setQuery(event.target.value)}
          placeholder="Try Machiavellianism, ADHD, or trauma" /></Field>
        <Field label="Topic"><select className="input" value={unit} onChange={event => setUnit(event.target.value)}><UnitOptions scope="focused" /></select></Field>
      </div>
      <div className="flow mt-3"><LinkButton href="#profiles/compare" primary>Compare profiles</LinkButton>
        <LinkButton href="#profiles/practice">Practice cases</LinkButton></div>
    </Panel>
    <div className="flow mb-2 justify-between"><h2>Profiles</h2><span className="subtle" aria-live="polite">{qty(visible.length, "profile")}</span></div>
    {visible.length ? <div className="card-grid">{visible.map(profile =>
      <CardLink key={profile.id} title={profile.name} href={"#profiles/" + profile.id} label={profile.kind}>{profile.summary}</CardLink>)}</div> :
      <Panel>No profiles match this search and topic.</Panel>}
    <h2 className="mt-6">Focused vocabulary</h2>
    <div className="card-grid">{focusedUnits.map(unit => <CardLink key={unit.id} href={"#course/" + unit.id} title={unit.name}>
      <p>{unit.description}</p><p className="subtle mt-2">{qty(unit.concepts.length, "term")} with flashcards</p></CardLink>)}</div>
  </>;
}
export function CompareProfiles({left, right}: {left: string; right: string}) {
  const [pair, setPair] = useState([profileById(left)?.id || "ocd", profileById(right)?.id || "ocpd"]);
  const selected = comparisons.find(item => pair.includes(item.left) && pair.includes(item.right));
  return <>
    <Intro kicker={title} title="Compare profiles">Compare terms, conditions, and overlapping features side by side.</Intro>
    <div className="flow mb-4"><LinkButton href="#profiles">All profiles</LinkButton><LinkButton href="#profiles/practice">Practice cases</LinkButton></div>
    <Panel className="mb-4"><div className="card-grid mb-3">{pair.map((id, side) =>
      <Field key={side} label={side ? "Second profile" : "First profile"}>
        <select className="input" value={id} onChange={event => setPair(pair.map((value, index) => side === index ? event.target.value : value))}>
          {profiles.map(profile => <option value={profile.id} key={profile.id}>{profile.name}</option>)}</select>
      </Field>)}</div>
      <Field label="Common comparisons"><select className="input" value={selected?.name ?? ""} onChange={event => {
        const item = comparisons.find(entry => entry.name === event.target.value);
        if (item) setPair([item.left, item.right]);
      }}>
        <option value="" disabled>Choose a comparison</option>{comparisons.map(item => <option key={item.name}>{item.name}</option>)}
      </select></Field></Panel>
    {selected && <Panel className="mb-4"><h2>Overlap and distinction</h2><Detail title="Where they overlap">{selected.overlap}</Detail>
      <Detail title="Key distinction">{selected.distinction}</Detail></Panel>}
    <div className="card-grid">{pair.map((id, side) => {
      const profile = profileById(id)!;
      return <Panel key={side}><span className="pill mb-2">{profile.kind}</span><h2>{profile.name}</h2>
        <p className="mb-2 text-muted">{profile.summary}</p><Detail title="What helps distinguish it">{profile.distinction}</Detail>
        <LinkButton href={"#profiles/" + id}>Read full profile</LinkButton></Panel>;
    })}</div>
  </>;
}
