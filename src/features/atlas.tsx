"use client";

import {useEffect, useId, useRef} from "react";
import {atlasViews, book, folds, regionById, regions, type Region} from "@/lib/catalog";
import {useStudy} from "@/lib/study-store";
import {Button, Detail, External, Intro, LinkButton, Panel} from "./ui";

const defaults: Record<string, string> = {Surface: "frontal", "Deep structures": "hippocampus", "Cortical areas": "motor", "Brainstem detail": "midbrain"};
const captions: Record<string, string> = {Surface: "Side view", "Deep structures": "Cutaway view",
  "Cortical areas": "Approximate locations on side view", "Brainstem detail": "Enlarged side view"};
const surface = [regions[5], regions[4], ...regions.slice(0, 4)];

export function BrainMap({selected, onSelect}: {selected: Region; onSelect?: (id: string) => void}) {
  const shadow = useId();
  const isSurface = selected.view === "Surface";
  const isStem = selected.view === "Brainstem detail";
  const isDeep = selected.view === "Deep structures";
  const items = isSurface ? surface : regions.filter(region => region.view === selected.view);
  const [x, y] = selected.xy;
  const ridges = folds.map(line => <path key={line} d={line} />);
  function paint(region: Region, interactive: boolean) {
    const active = region.id === selected.id;
    return <path key={region.id} d={region.shape} fill={onSelect || active ? region.color : "#c6d4c9"}
      stroke={active ? "#223e31" : "#587363"} strokeWidth={active ? 3.2 : 1.5} strokeLinejoin="round"
      className={interactive ? "cursor-pointer hover:brightness-110" : undefined}
      role={interactive ? "button" : undefined} tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? region.name : undefined} aria-pressed={interactive ? active : undefined}
      onClick={interactive ? () => onSelect?.(region.id) : undefined}
      onKeyDown={interactive ? event => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect?.(region.id); }
      } : undefined}>
      {interactive && <title>{region.name}</title>}
    </path>;
  }
  return <div className={"board relative grid place-items-center overflow-hidden rounded-xl border border-line " +
    (onSelect ? "min-h-56 sm:min-h-72" : "my-3 max-w-[36rem]")}>
    <svg viewBox="17 20 520 310" className={"w-full max-w-[42rem] " + (onSelect ? "" : "max-h-60")}
      role={onSelect ? "group" : "img"} aria-label={onSelect ? captions[selected.view] + " of the brain" : "Map with one structure highlighted"}>
      <defs><filter id={shadow}><feGaussianBlur stdDeviation="6" /></filter></defs>
      <ellipse cx="287" cy="294" rx={isStem ? 107 : 244} ry="15" fill="#314f40" opacity=".12" filter={"url(#" + shadow + ")"} />
      {isStem ? <>
        <path d="M300 75C332 45 403 57 430 92C468 135 443 204 395 218C361 229 323 219 306 199Z" fill="#dae8da" opacity=".55" stroke="#a0b3a3" />
        <path d="M339 104Q397 72 427 112M337 126Q409 93 438 137M329 153Q402 123 430 163M326 177Q382 162 414 186" fill="none" stroke="#587363" opacity=".4" />
      </> : !isSurface && <g aria-hidden="true" opacity=".25" pointerEvents="none">
        {surface.map(region => paint(region, false))}
        <g stroke="#263d37" strokeWidth="1.8" fill="none">{ridges}</g>
      </g>}
      {isDeep && <path d="M188 175C208 90 326 72 399 104C439 121 458 151 444 177C433 202 407 193 398 167C384 131 346 120 316 125C267 128 241 153 224 185Z" fill="#fbfbec" stroke="#a7b7a1" strokeWidth="1.5" opacity=".86" />}
      {items.map(region => paint(region, !!onSelect))}
      {isSurface && <g fill="none" strokeLinecap="round" strokeLinejoin="round" pointerEvents="none">
        <g transform="translate(0 2)" stroke="#fcfff6" strokeWidth="3.1" opacity=".48">{ridges}</g>
        <g stroke="#263d37" strokeWidth="1.8" opacity=".34">{ridges}</g>
      </g>}
      <g pointerEvents="none"><circle cx={x} cy={y} r="13" fill="white" opacity=".65" />
        <circle cx={x} cy={y} r="7" fill="#234332" stroke="white" strokeWidth="2" /></g>
    </svg>
    {onSelect && <div className="absolute inset-x-3 bottom-2 flex justify-between text-xs font-semibold tracking-wider text-muted"><span>FRONT</span><span>BACK</span></div>}
  </div>;
}
export function Atlas({id, go, addNote}: {id: string; go: (hash: string) => void; addNote: (region: string) => void}) {
  const {data, set} = useStudy();
  const last = useRef({...defaults});
  const region = regionById(id) || regionById(last.current.Surface)!;
  useEffect(() => {
    last.current[region.view] = region.id;
    if (!data.visited.includes(region.id)) set("visited", visited => visited.includes(region.id) ? visited : [...visited, region.id]);
  }, [region, data.visited, set]);
  const select = (next: string) => go("atlas/" + next);
  return <>
    <Intro kicker="Neuroanatomy" title="Brain atlas">Select a brain region to see where it sits and what it helps you do.</Intro>
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
      <figure className="panel">
        <div className="flow mb-3 justify-between"><strong>Brain map</strong>
          <div className="flow" role="group" aria-label="Atlas view">{atlasViews.map(view =>
            <Button key={view} aria-pressed={region.view === view} onClick={() => select(last.current[view])}>{view}</Button>)}</div>
        </div>
        <BrainMap selected={region} onSelect={select} />
        <figcaption className="subtle mt-2 flex flex-wrap justify-between gap-2"><span>{captions[region.view]} · Schematic</span><span>{regions.length} regions across four views</span></figcaption>
      </figure>
      <Panel className="flex flex-col">
        <p className="eyebrow">{region.view}</p>
        <h2>{region.name}</h2><p className="mb-3 text-muted">{region.summary}</p>
        <Detail title="Where it is">{region.location}</Detail><Detail title="In everyday life">{region.example}</Detail>
        <Button className="mt-auto self-start" onClick={() => addNote(region.id)}>Add a note</Button>
      </Panel>
    </div>
    <div className="flow mt-6 mb-3 justify-between"><h2>Brain regions</h2><LinkButton href="#builder/atlas">Practice location quiz</LinkButton></div>
    <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 xl:grid-cols-4">{regions.map(item =>
      <Button className="justify-start gap-2 text-left" key={item.id} aria-pressed={item.id === region.id} onClick={() => select(item.id)}>
        <span className="size-2.5 shrink-0 rounded-full border border-black/10" style={{background: item.color}} />{item.name}</Button>)}</div>
    <p className="subtle mt-4">Read more in <External href={book + "3-4-the-brain-and-spinal-cord"}>OpenStax Psychology 2e</External>.</p>
  </>;
}
