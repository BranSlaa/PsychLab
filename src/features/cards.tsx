"use client";

import {useEffect, useRef, useState} from "react";
import {concepts, regions, unitById} from "@/lib/catalog";
import {shuffle} from "@/lib/questions";
import {oneDay, qty, track, uniqueId, useStudy, type Card} from "@/lib/study-store";
import {Button, Field, Intro, LinkButton, Panel, UnitOptions} from "./ui";

type Mode = "due" | "all" | "saved";
type Rating = "again" | "hard" | "good" | "easy";
const atlasCards: Card[] = regions.map(region => ({id: "atlas-" + region.id, unit: "atlas", term: region.name, definition: region.summary, example: region.location, region: region.id}));
const labels: Record<string, string> = {atlas: "Brain atlas", personal: "My cards"};
export function Flashcards({unit}: {unit: string}) {
  const {data, set} = useStudy();
  const [subject, setSubject] = useState(unit || "all");
  const [mode, setMode] = useState<Mode>("due");
  const [session, setSession] = useState<{deck: Card[]; index: number; revealed: boolean} | null>(null);
  const [message, setMessage] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const card = session?.deck[session.index];
  useEffect(() => { if (unit) setSubject(unit); }, [unit]);
  useEffect(() => { if (card) heading.current?.focus(); }, [card, session?.revealed]);
  const pool = [...concepts, ...atlasCards, ...data.personal].filter(item => (subject === "all" || subject === item.unit) &&
    (mode === "all" || (mode === "due" ? (data.cards[item.id]?.due ?? 0) <= Date.now() : data.bookmarks.includes(item.id))));
  function start() {
    const deck = shuffle(pool);
    if (mode === "due") {
      deck.sort((a, b) => (data.cards[a.id]?.due ?? Infinity) - (data.cards[b.id]?.due ?? Infinity));
    }
    setMessage("");
    setSession({deck: deck.slice(0, 20), index: 0, revealed: false});
  }
  function rate(rating: Rating) {
    if (!session || !card) return;
    const prior = data.cards[card.id]?.interval ?? 0;
    const interval = {again: 0, hard: Math.max(1, Math.round(prior * 1.2)),
      good: Math.max(2, Math.round(prior * 2)), easy: Math.max(4, Math.round(prior * 2.8))}[rating];
    const due = Date.now() + (interval ? interval * oneDay : 10 * 60 * 1000);
    set("cards", cards => ({...cards, [card.id]: {interval, due}}));
    track(set, "cards");
    if (session.index + 1 === session.deck.length) {setSession(null); setMessage("Flashcard session complete.");}
    else setSession({...session, index: session.index + 1, revealed: false});
  }
  return <>
    <Intro kicker="Spaced review" title="Flashcards">Recall the answer first, then rate it to schedule your next review.</Intro>
    {card && session ? <Panel className="max-w-[47rem] bg-linear-to-br from-white to-[#f3f8ef] sm:p-9">
      <div className="flow justify-between"><p className="eyebrow">{unitById(card.unit)?.name || labels[card.unit]}</p><span className="pill">{session.index + 1} / {session.deck.length}</span></div>
      <h2 ref={heading} tabIndex={-1}>{card.term}</h2>
      {session.revealed ? <>
        <p className="my-3 text-xl text-forest">{card.definition}</p>
        {card.example && <p className="my-3 rounded-lg bg-mint p-3">{card.example}</p>}
        {card.region && <LinkButton href={"#atlas/" + card.region}>View in atlas</LinkButton>}
        <p className="subtle mt-3 mb-2">How well did you recall it?</p>
        <div className="flow">{(["again", "hard", "good", "easy"] as Rating[]).map(rating =>
          <Button className="capitalize" key={rating} variant={rating === "good" ? "primary" : undefined} onClick={() => rate(rating)}>{rating}</Button>)}</div>
      </> : <><p className="mb-3 text-muted">Say or write the answer before revealing it.</p>
        <Button variant="primary" onClick={() => setSession({...session, revealed: true})}>Reveal answer</Button></>}
      <button type="button" className="green-link mt-4 block text-sm" onClick={() => setSession(null)}>Finish this session</button>
    </Panel> : <div className="split items-start"><Panel>
      <h2>Review deck</h2><div className="grid gap-3">
        <Field label="Subject"><select className="input" value={subject} onChange={event => setSubject(event.target.value)}>
          <UnitOptions extras={[["atlas", "Brain atlas"], ["personal", "My cards"]]} /></select></Field>
        <Field label="Study mode"><select className="input" value={mode} onChange={event => setMode(event.target.value as Mode)}>
          <option value="due">Due and new cards</option><option value="all">All cards</option><option value="saved">Saved concepts</option></select></Field>
        <p className="subtle">{qty(pool.length, "card")} available. Sessions contain up to 20 cards.</p>
        <div className="flow"><Button variant="primary" onClick={start} disabled={!pool.length}>Start review</Button><p className="subtle" role="status">{message}</p></div>
      </div></Panel>
      <Panel><h2>Create a flashcard</h2><form className="grid gap-3" onSubmit={event => {
        event.preventDefault();
        const form = event.currentTarget;
        const values = new FormData(form);
        const term = String(values.get("term")).trim(), definition = String(values.get("definition")).trim();
        if (!term || !definition) return;
        set("personal", items => [...items, {id: "personal-" + uniqueId(), unit: "personal", term, definition, example: ""}]);
        setSubject("personal"); setMode("all"); setMessage("Flashcard saved."); form.reset();
      }}>
        <Field label="Prompt"><input className="input" name="term" maxLength={180} required /></Field>
        <Field label="Answer"><textarea className="input" name="definition" required maxLength={3000} rows={3} /></Field>
        <Button type="submit" className="justify-self-start">Save flashcard</Button>
      </form>
      <p className="subtle my-2">{qty(data.personal.length, "personal card")}</p>
      {data.personal.length > 0 && <details><summary>Manage my cards</summary>{data.personal.map(item =>
        <div className="detail flex items-center justify-between gap-3" key={item.id}><span className="break-all">{item.term}</span>
          <Button variant="danger" onClick={() => {
            if (!window.confirm("Delete this personal flashcard?")) return;
            set("personal", items => items.filter(card => card.id !== item.id));
            set("cards", cards => Object.fromEntries(Object.entries(cards).filter(([id]) => id !== item.id)));
            setMessage("Flashcard deleted.");
          }}>Delete</Button></div>)}</details>}</Panel></div>}
  </>;
}
