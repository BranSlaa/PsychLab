"use client";

import {useState} from "react";
import {historyComparisons, historyEntriesByEra, historyEras, historyReading, historySources, historyThemes, type HistoryEra, type HistoryTheme} from "@/data/psychology-history";
import {historyProfileDetails} from "@/data/psychology-history-profiles";
import {Button, External, Field, Intro, LinkButton, Panel} from "./ui";

const eras = Object.keys(historyEras) as HistoryEra[];
const themes = Object.keys(historyThemes) as HistoryTheme[];
const profiles = eras.flatMap(era => historyEntriesByEra[era].map(entry => ({era, entry})));
const profilesById = new Map(profiles.map(profile => [profile.entry[0], profile]));
const profileLink = (id: string) => "#history/" + id;
const normalize = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const profileSearchText = new Map(profiles.map(({entry: [id, date, name, context, entryThemes, contribution, significance]}) => {
  const details = historyProfileDetails[id];
  return [id, normalize([
    id, date, name, context, ...entryThemes.map(theme => historyThemes[theme]), contribution, significance,
    details?.years, ...(details?.sections.flatMap(section => [section.title, ...section.paragraphs]) ?? []),
    ...(details?.works?.flatMap(work => [work.year, work.title, work.note]) ?? []),
  ].join(" "))];
}));

export function PsychologyHistory({id}: {id: string}) {
  const [query, setQuery] = useState("");
  const [eraFilter, setEraFilter] = useState<HistoryEra | "">("");
  const [themeFilter, setThemeFilter] = useState<HistoryTheme | "">("");
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  const groups = eras.filter(era => !eraFilter || era === eraFilter).map(era => ({
    era,
    entries: historyEntriesByEra[era].filter(([id, , , , entryThemes]) => {
      if (themeFilter && !entryThemes.includes(themeFilter)) return false;
      if (!words.length) return true;
      const text = profileSearchText.get(id) ?? "";
      return words.every(word => text.includes(word));
    }),
  })).filter(group => group.entries.length > 0);
  const visibleCount = groups.reduce((total, {entries}) => total + entries.length, 0);
  const filtering = words.length > 0 || Boolean(eraFilter || themeFilter);
  const profile = profilesById.get(id);

  if (profile) {
    const [currentId, date, name, context, entryThemes, contribution, significance, source] = profile.entry;
    const details = historyProfileDetails[currentId];
    const sources = typeof source === "string" ? [source] : source ?? [];
    const comparisons = historyComparisons.filter(comparison => comparison.profiles.some(id => id === currentId));
    const nearby = historyEntriesByEra[profile.era];
    const index = nearby.indexOf(profile.entry);
    const previous = nearby[index - 1];
    const next = nearby[index + 1];
    return <>
      <div className="flow mb-4"><LinkButton href="#history">Back to the timeline</LinkButton></div>
      <Intro kicker={historyEras[profile.era].title} title={name}>{date + " · " + context}</Intro>
      <div className="split">
        <Panel>
          <div className="flow mb-5">
            {details?.years && <span className="pill">{details.years}</span>}
            {entryThemes.map(theme => <span className="pill" key={theme}>{historyThemes[theme]}</span>)}
          </div>
          <h2>Contribution</h2>
          <p className="mb-5 max-w-[68ch] leading-relaxed text-muted">{contribution}</p>
          <h2>Why it matters</h2>
          <p className="max-w-[68ch] leading-relaxed text-muted">{significance}</p>
          {details?.sections.map(section => <section className="detail mt-5 pt-5" key={section.title}>
            <h2>{section.title}</h2>
            <div className="max-w-[68ch] space-y-3 leading-relaxed text-muted">
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>)}
          {sources.length > 0 && <ul className="detail mt-4 grid gap-1 text-sm">
            {sources.map(key => <li key={key}><External href={historySources[key].href}>{historySources[key].label}</External></li>)}
          </ul>}
        </Panel>
        <div className="grid content-start gap-4">
          {details?.works && <Panel>
            <h2>Key works and studies</h2>
            <ul className="grid gap-3">
              {details.works.map(work => <li className="detail" key={work.title}>
                <p className="text-sm font-semibold text-forest">{work.year}</p>
                <h3 className="mt-1 font-semibold">{work.href ? <External href={work.href}>{work.title}</External> : work.title}</h3>
                <p className="subtle mt-1">{work.note}</p>
              </li>)}
            </ul>
          </Panel>}
          {details?.related && <Panel>
            <h2>Related profiles</h2>
            <ProfileLinks ids={details.related} />
          </Panel>}
          {(previous || next) && <Panel>
            <h2>Nearby in the timeline</h2>
            <ul className="grid gap-2">
              {[previous, next].filter(Boolean).map(entry => <li key={entry[0]}>
                <a href={profileLink(entry[0])} className="green-link">{entry[2]}</a> <span className="subtle">· {entry[1]}</span>
              </li>)}
            </ul>
          </Panel>}
          {comparisons.map(comparison => <Panel key={comparison.title}>
            <h2>{comparison.title}</h2>
            <p className="mb-2 text-muted">{comparison.prompt}</p>
            <ProfileLinks ids={comparison.profiles.filter(id => id !== currentId)} />
          </Panel>)}
        </div>
      </div>
    </>;
  }

  return <>
    <Intro title="History of Psychology" kicker="Psychology">
      Trace how people have studied thought, perception, emotion, and behavior, from ancient medicine and philosophy to experiments and open science.
    </Intro>
    {id && <p className="mb-4 text-muted" role="status">That profile could not be found. Browse the timeline below.</p>}
    <Panel className="mb-5">
      <h2>Explore the timeline</h2>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.2fr)_repeat(2,minmax(0,1fr))]">
        <Field label="Search people and ideas"><input className="input" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Hippocrates, memory, or behaviorism" /></Field>
        <Field label="Era"><select className="input" value={eraFilter} onChange={event => setEraFilter(event.target.value as HistoryEra | "")}>
          <option value="">All eras</option>
          {eras.map(era => <option key={era} value={era}>{historyEras[era].title}</option>)}
        </select></Field>
        <Field label="Theme"><select className="input" value={themeFilter} onChange={event => setThemeFilter(event.target.value as HistoryTheme | "")}>
          <option value="">All themes</option>
          {themes.map(theme => <option key={theme} value={theme}>{historyThemes[theme]}</option>)}
        </select></Field>
      </div>
      <div className="flow mt-3">
        <p className="subtle" role="status">{visibleCount} of {profiles.length} profiles and milestones</p>
        {filtering && <Button onClick={() => {setQuery(""); setEraFilter(""); setThemeFilter("");}}>Clear filters</Button>}
      </div>
      <p className="subtle mt-2">Dates refer to a contribution or period of activity. Ancient dates are approximate and some eras overlap.</p>
    </Panel>
    {!visibleCount && <Panel><h2>No matching profiles</h2><p className="text-muted">Try a different name or idea, or broaden the era and theme.</p></Panel>}
    <div className="grid gap-7 xl:grid-cols-[minmax(0,1.75fr)_minmax(16rem,0.85fr)] xl:items-start">
      <div className="grid min-w-0 gap-7" aria-label="Historical timeline">
        {groups.map(({era, entries}) => <section key={era} aria-labelledby={"era-" + era} className="min-w-0">
          <p className="eyebrow">{historyEras[era].period}</p>
          <h2 id={"era-" + era}>{historyEras[era].title}</h2>
          <p className="mb-4 max-w-[65ch] text-muted">{historyEras[era].context}</p>
          <ol className="grid gap-3 border-l-2 border-[#cadcc7] pl-4 sm:pl-5">
            {entries.map(([id, date, name, context, , contribution]) => <li key={id} className="relative">
              <span className="absolute top-6 -left-[1.38rem] size-2.5 rounded-full border-2 border-base bg-forest sm:-left-[1.63rem]" aria-hidden="true" />
              <Panel className="px-4 py-3 sm:px-5 sm:py-4">
                <p className="mb-1 text-sm font-semibold text-forest">{date}</p>
                <h3 className="text-lg font-semibold"><a className="green-link" href={profileLink(id)}>{name}</a></h3>
                <p className="subtle mb-2">{context}</p>
                <p className="text-muted">{contribution}</p>
              </Panel>
            </li>)}
          </ol>
        </section>)}
      </div>
      {!filtering && <aside className="grid gap-4" aria-label="History study resources">
        <Panel>
          <h2>Compare ideas across eras</h2>
          <div className="grid gap-3">
            {historyComparisons.map(comparison => <section key={comparison.title} className="detail">
              <h3 className="mb-1 font-semibold">{comparison.title}</h3>
              <p className="subtle mb-2">{comparison.prompt}</p>
              <ProfileLinks ids={comparison.profiles} />
            </section>)}
          </div>
        </Panel>
        <Panel>
          <h2>Sources and further reading</h2>
          <ul className="grid gap-2 text-sm">{historyReading.map(key => <li key={key}><External href={historySources[key].href}>{historySources[key].label}</External></li>)}</ul>
        </Panel>
      </aside>}
    </div>
  </>;
}

function ProfileLinks({ids}: {ids: readonly string[]}) {
  return <ul className="grid gap-1 text-sm">{ids.map(id => {
    const profile = profilesById.get(id);
    return profile && <li key={id}><a className="green-link" href={profileLink(id)}>{profile.entry[2]}</a></li>;
  })}</ul>;
}
