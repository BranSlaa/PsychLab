"use client";

import {useEffect, useRef, useState} from "react";
import {regionById, regions} from "@/lib/catalog";
import {dayKey, qty, useStudy, type Note} from "@/lib/study-store";
import {Button, Field, Intro, LinkButton, Panel} from "./ui";

export function Notebook({active, setActive, addNote}: {active: string | null; setActive: (id: string | null) => void; addNote: () => void}) {
  const study = useStudy();
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const title = useRef<HTMLInputElement>(null);
  const note = study.data.notes.find(item => item.id === active) ?? study.data.notes[0];
  useEffect(() => { if (active) title.current?.focus({preventScroll: true}); }, [active]);
  const filtered = [...study.data.notes].sort((a, b) => b.updated - a.updated).filter(item =>
    [item.title, item.body, regionById(item.region)?.name ?? "General psychology"].some(value => value.toLowerCase().includes(query.trim().toLowerCase())));
  function update(key: "title" | "body" | "region", value: string) {
    if (note) study.set("notes", notes => notes.map(item => item.id === note.id ? {...item, [key]: value, updated: Date.now()} : item));
  }
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify({format: "psyche-lab-notes", version: 1, notes: study.data.notes}, null, 2)], {type: "application/json"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = "psyche-lab-notes-" + dayKey() + ".json";
    document.body.append(link); link.click(); link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 3000);
  }
  async function upload(file?: File) {
    if (!file) return;
    try {
      if (file.size > 10 * 1024 * 1024) throw Error();
      const value = JSON.parse(await file.text());
      if (value?.format !== "psyche-lab-notes" || value.version !== 1 || !Array.isArray(value.notes)) throw Error();
      const incoming: Note[] = value.notes.map((item: Note) => {
        if (!item || typeof item.id !== "string" || !item.id || typeof item.title !== "string" ||
          typeof item.body !== "string" || typeof item.region !== "string" || !Number.isFinite(item.updated)) throw Error();
        return {id: item.id, title: item.title, body: item.body, region: regionById(item.region) ? item.region : "", updated: item.updated};
      });
      let added = 0;
      study.set("notes", notes => {
        const ids = new Set(notes.map(item => item.id));
        const merged = [...notes];
        for (const item of incoming) if (!ids.has(item.id)) { ids.add(item.id); added++; merged.push(item); }
        return added ? merged.sort((a, b) => b.updated - a.updated) : notes;
      });
      setMessage(qty(added, "note") + " imported.");
    } catch { setMessage("Choose a valid Psyche Lab notebook backup under 10 MB."); }
  }
  function create() { setQuery(""); addNote(); }
  return <>
    <Intro kicker="Notebook" title="My notes">Keep lecture notes, study prompts, and observations from the brain atlas together.</Intro>
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(14rem,0.7fr)_minmax(0,1.6fr)]">
      <Panel><div className="flow justify-between"><h2>Notebook</h2><Button onClick={create}>New note</Button></div>
        <Field label="Find a note"><input className="input" type="search" value={query} onChange={event => setQuery(event.target.value)} /></Field>
        <div className="my-3 grid gap-2">{filtered.length ? filtered.map(item =>
          <Button className="justify-start text-left break-all" aria-pressed={item.id === note?.id} key={item.id} onClick={() => setActive(item.id)}>
            <span><strong className="block">{item.title.trim() || "Untitled note"}</strong>
              <span className="subtle">{regionById(item.region)?.name ?? "General psychology"}</span></span>
          </Button>) : <p className="subtle">{query ? "No matching notes." : "Your saved notes will appear here."}</p>}</div>
        <details className="border-t border-line pt-3"><summary>Notebook backup</summary>
          <p className="subtle my-2">Download your notes or merge a previous Psyche Lab backup.</p>
          <div className="flow"><Button onClick={download}>Export</Button>
            <label className="btn relative overflow-hidden focus-within:outline-2 focus-within:outline-offset-2">Import
              <input className="absolute inset-0 w-full cursor-pointer opacity-0" type="file" accept=".json,application/json" aria-label="Import notebook backup"
                onChange={event => {const file = event.target.files?.[0]; event.target.value = ""; void upload(file);}} /></label>
          </div><p role="status" className="subtle mt-2">{message}</p>
        </details></Panel>
      <Panel>{note ? <>
        <div className="flow justify-between"><h2>Edit note</h2><span role="status" className="subtle">{study.available ? "Saved on this browser" : "Browser storage is unavailable"}</span></div>
        <div className="grid gap-3">
          <Field label="Title"><input ref={title} value={note.title} placeholder="Untitled note" className="input" onChange={event => update("title", event.target.value)} /></Field>
          <Field label="Related region"><select className="input" value={note.region} onChange={event => update("region", event.target.value)}>
            <option value="">General psychology</option>{regions.map(region => <option key={region.id} value={region.id}>{region.name}</option>)}</select></Field>
          <Field label="Notes"><textarea className="input min-h-60 resize-y" placeholder="Write your notes here…" value={note.body} onChange={event => update("body", event.target.value)} /></Field>
          <div className="flow">{note.region && <LinkButton href={"#atlas/" + note.region}>View brain region</LinkButton>}
            <Button variant="danger" onClick={() => {
              if (window.confirm("Delete this note?")) {study.set("notes", notes => notes.filter(item => item.id !== note.id)); setActive(null);}
            }}>Delete note</Button></div>
        </div></> : <><h2>Start a note</h2><p className="subtle mb-3">Notes save automatically in this browser.</p>
          <Button variant="primary" onClick={create}>New note</Button></>}</Panel>
    </div>
  </>;
}
