"use client";

import {useEffect, useRef, useState} from "react";
import {Button, CardLink, Field, Intro, LinkButton, Panel} from "./ui";

const labs: Record<string, {name: string; unit: string; subject: string; description: string}> = {
  correlation: {name: "Correlation", unit: "Research & statistics", subject: "methods", description: "Change a relationship and see how the same x values produce different patterns."},
  memory: {name: "Digit span", unit: "Memory", subject: "memory", description: "Try a short recall task, with forward or backward recall."},
  conditioning: {name: "Consequences", unit: "Learning", subject: "learning", description: "Classify an outcome using what changed and what happened to the behavior."},
  signal: {name: "Signal detection", unit: "Sensation & perception", subject: "sensation", description: "Move a decision threshold and see the tradeoff between hits and false alarms."},
};
const x = Array.from({length: 21}, (_, i) => (i - 10) / 5);
const raw = [.5,-1.4,1.2,-1.7,.4,1.7,-.2,1.1,-.8,1.5,-.9,-1.8,.1,.5,-1.3,-.4,1.4,-.6,1,-1.3,1.2];
const dot = (a: number[], b: number[]) => a.reduce((sum, n, i) => sum + n * b[i], 0);
const mean = raw.reduce((sum, n) => sum + n, 0) / raw.length;
const centered = raw.map(n => n - mean);
const slope = dot(x, centered) / dot(x, x);
const noise = centered.map((n, i) => n - slope * x[i]);
const scale = Math.sqrt(dot(x, x) / dot(noise, noise));
function Correlation() {
  const [value, setValue] = useState(65);
  const r = value / 100;
  const spread = Math.sqrt(1 - r * r) * scale;
  return <>
    <Field label="Relationship strength"><input className="accent-forest" type="range" value={value} min={-100} max={100} onChange={event => setValue(Number(event.target.value))} /></Field>
    <div className="board relative my-3 h-60 overflow-hidden rounded-lg border border-line" role="img" aria-label={"Scatterplot showing Pearson correlation " + r.toFixed(2)}>
      <span className="absolute inset-x-0 top-1/2 border-t border-[#718a75]" /><span className="absolute inset-y-0 left-1/2 border-l border-[#718a75]" />
      {x.map((n, i) => <span className="absolute size-2.5 -translate-1/2 rounded-full border border-white bg-[#2f7255]"
        key={n} style={{left: (n + 2.5) * 20 + "%", top: (3 - (r * n + spread * noise[i])) * 100 / 6 + "%"}} />)}
    </div>
    <p className="mb-2 font-bold">Pearson r = {r.toFixed(2)}</p><p className="text-muted">Compare negative, zero, and positive values. At zero, this example has no linear correlation.</p>
  </>;
}
const signal = [28,36,43,49,53,57,62,65,68,72,75,79,83,88,91];
const nonsignal = [9,13,19,24,28,34,38,43,47,50,54,60,64,70,74];
function Signal() {
  const [threshold, setThreshold] = useState(50);
  const hit = signal.filter(n => n >= threshold).length;
  const falseAlarm = nonsignal.filter(n => n >= threshold).length;
  return <>
    <Field label="Decision criterion"><input className="accent-forest" type="range" min="0" max="100" value={threshold} onChange={event => setThreshold(Number(event.target.value))} /></Field>
    <div className="relative my-3 grid h-24 grid-rows-2 divide-y divide-line overflow-hidden rounded-lg border border-line bg-mint"
      role="img" aria-label={"Signal and noise samples along an evidence axis, with cutoff " + threshold}>
      {[nonsignal, signal].map((samples, row) => <div className="relative" key={row}>{samples.map(n =>
        <span key={n} className={"absolute top-1/2 size-2.5 -translate-1/2 rounded-full border border-white " +
          (row ? "bg-[#2f7255]" : "bg-[#6d5785]")} style={{left: n + "%"}} />)}</div>)}
      <span className="absolute inset-y-0 border-l-2 border-dashed border-ink" style={{left: threshold + "%"}} />
    </div>
    <p className="subtle mb-2">Purple dots are noise-only trials. Green dots contain a signal. The line marks your criterion.</p>
    <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">{[
      ["Hits", hit], ["Misses", signal.length - hit], ["False alarms", falseAlarm], ["Correct rejections", nonsignal.length - falseAlarm],
    ].map(([label, count]) => <div className="rounded-lg bg-mint p-2" key={label}><strong className="block">{count}</strong><span className="subtle">{label}</span></div>)}</div>
    <p className="text-muted">Respond “signal present” when the evidence reaches your criterion. Notice how relaxing it changes hits and false alarms together.</p>
  </>;
}
function DigitSpan() {
  const [length, setLength] = useState(3);
  const [direction, setDirection] = useState("forward");
  const [phase, setPhase] = useState<"ready" | "show" | "answer" | "result">("ready");
  const [digits, setDigits] = useState("");
  const [message, setMessage] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (phase === "answer") input.current?.focus();
    if (phase !== "show") return;
    const timer = window.setTimeout(() => setPhase("answer"), 1000 * (length + 1));
    return () => window.clearTimeout(timer);
  }, [phase, length]);
  if (phase === "show") return <><p>Remember these digits in order.</p>
    <div className="my-3 rounded-lg bg-mint p-4 text-4xl tracking-wider" role="status">{digits.split("").join(" ")}</div>
    <Button onClick={() => setPhase("answer")}>Hide digits now</Button></>;
  if (phase === "answer") return <form className="grid gap-3" onSubmit={event => {
    event.preventDefault();
    const expected = direction === "forward" ? digits : [...digits].reverse().join("");
    const value = String(new FormData(event.currentTarget).get("digits")).replace(/\s/g, "");
    const matches = [...expected].filter((char, i) => char === value[i]).length;
    setMessage(value === expected ? "Correct. You recalled all " + expected.length + " digits." :
      matches + " of " + expected.length + " digits in the correct position. The expected sequence was " + expected.split("").join(" ") + ".");
    setPhase("result");
  }}><Field label={"Enter the digits in " + direction + " order"}><input ref={input} className="input" name="digits" inputMode="numeric" autoComplete="off" required /></Field>
    <Button variant="primary" type="submit" className="justify-self-start">Check recall</Button></form>;
  if (phase === "result") return <><p role="status" className="mb-3 text-xl text-forest">{message}</p>
    <Button variant="primary" onClick={() => setPhase("ready")}>Try another sequence</Button></>;
  return <form className="grid gap-3" onSubmit={event => {event.preventDefault(); setDigits(Array.from({length}, () => Math.floor(Math.random() * 10)).join("")); setPhase("show");}}>
    <Field label="Digits"><select className="input" value={length} onChange={event => setLength(Number(event.target.value))}>
      {Array.from({length: 7}, (_, i) => i + 3).map(n => <option key={n}>{n}</option>)}</select></Field>
    <Field label="Recall order"><select className="input" value={direction} onChange={event => setDirection(event.target.value)}>
      <option value="forward">Forward</option><option value="backward">Backward</option></select></Field>
    <p className="subtle">You’ll have {length + 1} seconds at this setting. This exercise illustrates a memory task.</p>
    <Button variant="primary" type="submit" className="justify-self-start">Show digits</Button></form>;
}
const scenarios = [
  ["A teacher adds verbal praise after a student submits work early. Early submissions increase.", "added", "increase", "Positive reinforcement increases behavior by adding a consequence."],
  ["A seat belt stops an annoying chime. Buckling up becomes more frequent.", "removed", "increase", "Negative reinforcement increases behavior by removing an aversive stimulus."],
  ["A fine follows parking in a restricted area. The same driver parks there less often.", "added", "decrease", "Positive punishment decreases behavior by adding a consequence."],
  ["A game removes points after an invalid move. Players make fewer invalid moves.", "removed", "decrease", "Negative punishment decreases behavior by removing a consequence."],
];
function Consequences() {
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [prompt, change, effect, answer] = scenarios[index];
  return <form key={index} className="grid gap-3" onSubmit={event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setFeedback((data.get("change") === change && data.get("effect") === effect ? "Correct. " : "Review the two parts. ") + answer);
  }}>
    <p className="text-lg text-forest">{prompt}</p>
    <Field label="What happened to the consequence?"><select className="input" name="change">
      <option value="added">Something was added</option><option value="removed">Something was removed</option></select></Field>
    <Field label="How did the behavior change?"><select className="input" name="effect"><option value="increase">It increased</option><option value="decrease">It decreased</option></select></Field>
    <div className="flow"><Button type="submit" variant="primary">Check classification</Button>
      <Button onClick={() => {setFeedback(""); setIndex((index + 1) % scenarios.length);}}>Next scenario</Button></div>
    <p role="status" className="subtle">{feedback}</p>
  </form>;
}
export function Labs({id}: {id: string}) {
  const info = Object.prototype.hasOwnProperty.call(labs, id) ? labs[id] : undefined;
  return <>
    <Intro kicker="Learn by doing" title={info?.name || "Interactive labs"}>{info?.description || "Try short activities that make abstract psychology concepts easier to see."}</Intro>
    {info ? <Panel className="max-w-[50rem]">
      {id === "correlation" ? <Correlation /> : id === "signal" ? <Signal /> : id === "memory" ? <DigitSpan /> : <Consequences />}
      <div className="flow mt-4"><LinkButton href="#lab">All labs</LinkButton><LinkButton href={"#course/" + info.subject}>Review this subject</LinkButton></div>
    </Panel> : <div className="card-grid">{Object.entries(labs).map(([id, lab]) =>
      <CardLink key={id} title={lab.name} label={lab.unit} href={"#lab/" + id}>{lab.description}</CardLink>)}</div>}
  </>;
}
