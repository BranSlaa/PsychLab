import type {ButtonHTMLAttributes, ReactNode} from "react";
import {curriculum} from "@/lib/catalog";

export function Intro({kicker, title, children}: {kicker?: string; title: string; children?: string}) {
  return <header className="mb-6">
    {kicker && <p className="eyebrow">{kicker}</p>}
    <h1 className="mb-2 text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1.05] tracking-[-0.055em]">{title}</h1>
    {children && <p className="max-w-3xl text-[1.05rem] text-muted">{children}</p>}
  </header>;
}
export function Panel({children, className = ""}: {children: ReactNode; className?: string}) {
  return <section className={"panel " + className}>{children}</section>;
}
export function Button({variant, className = "", type = "button", ...props}: ButtonHTMLAttributes<HTMLButtonElement> & {variant?: "primary" | "danger"}) {
  return <button type={type} className={["btn", variant && "btn-" + variant, className].filter(Boolean).join(" ")} {...props} />;
}
export function LinkButton({href, children, primary}: {href: string; children: ReactNode; primary?: boolean}) {
  return <a className={"btn" + (primary ? " btn-primary" : "")} href={href}>{children}</a>;
}
export function External({href, children}: {href: string; children: ReactNode}) {
  return <a className="green-link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
export function Field({label, children}: {label: string; children: ReactNode}) {
  return <label className="field">{label}{children}</label>;
}
export function Detail({title, children}: {title: string; children: ReactNode}) {
  return <div className="detail"><strong className="block text-sm">{title}</strong><div className="text-muted">{children}</div></div>;
}
export function UnitOptions({scope = "all", extras = []}: {scope?: "all" | "advanced" | "focused"; extras?: [string, string][]}) {
  const levels = [{id: "intro", label: "Introductory"}, {id: "advanced", label: "Advanced"}, {id: "focused", label: "Traits and conditions"}, {id: "sociology", label: "Sociology of Children and Youth"}];
  return <><option value="all">All subjects</option>{levels.filter(level => scope === "all" || scope === level.id).map(level =>
    <optgroup key={level.id} label={level.label}>{curriculum.filter(unit => (unit.level || "intro") === level.id).map(unit =>
      <option value={unit.id} key={unit.id}>{unit.name}</option>)}</optgroup>)}
    {extras.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</>;
}
export function CardLink({href, title, label, children}: {href: string; title: string; label?: string; children?: ReactNode}) {
  return <a href={href} className="panel block text-ink transition-colors hover:border-[#8fae94] hover:bg-[#fafcf8]">
    {label && <span className="pill mb-1">{label}</span>}
    <h2>{title}</h2><div className="text-muted">{children}</div>
  </a>;
}
