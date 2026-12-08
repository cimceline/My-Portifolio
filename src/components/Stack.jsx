import { STACK } from "../data.js";
import Icon from "./Icon.jsx";
import SectionHead from "./SectionHead.jsx";

export default function Stack() {
  return (
    <section id="stack" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead icon="code" eyebrow="Technical arsenal" title="Full" accent="stack badges grid" lede="The tools I reach for across the four layers of every system I ship." />
        <ul className="grid gap-5 sm:grid-cols-2">
          {STACK.map((group) => (
            <li key={group.title} data-reveal className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400"><Icon name={group.icon} className="h-5 w-5" /></span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{group.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.chips.map((chip) => (
                  <li key={chip} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">{chip}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
