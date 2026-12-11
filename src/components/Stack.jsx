import React from "react";
import { stackGroups } from "../data/stack";
import { SectionHeader, TechChip } from "./ui";

const Stack = () => (
  <section id="stack" className="border-y border-ink-800 bg-ink-900/50 py-24 md:py-32">
    <div className="container-site">
      <SectionHeader
        path="/stack"
        title="Stack técnico"
        subtitle="Las herramientas con las que construyo, agrupadas por dónde las uso."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stackGroups.map(({ key, title, note, items, wide }, i) => (
          <article
            key={key}
            className={`reveal card p-6 ${wide ? "lg:col-span-2" : ""} ${key === "backend" || key === "ai" ? "border-accent/30" : ""}`}
            style={{ "--d": `${(i % 3) * 70}ms` }}
          >
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h3 className="text-lg font-semibold text-paper">{title}</h3>
              <span className="font-mono text-xs text-muted">{String(items.length).padStart(2, "0")}</span>
            </div>
            {note && <p className="-mt-3 mb-5 text-sm text-muted">{note}</p>}
            <div className="flex flex-wrap gap-2">
              {items.map((t) => (
                <TechChip key={t} name={t} size="md" />
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Stack;
