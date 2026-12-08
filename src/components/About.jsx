import { FACTS, TIMELINE, VALUES } from "/src/data.js";
import Icon from "/src/components/Icon.jsx";
import SectionHead from "/src/components/SectionHead.jsx";

export default function About() {
  return (
    <section id="about" className="bg-slate-50 py-16 dark:bg-white/[0.02] sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead icon="user" eyebrow="Profile" title="About" accent="the engineer" />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14" data-reveal>
          <div>
            <p className="text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-100">
              I am a Rwandan full-stack developer who enjoys turning messy operational
              requirements into dependable software — relational models, documented REST APIs
              and interfaces that people can actually use.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              My work centres on multi-role platforms: academic and professional portfolio
              systems, a church marriage registry with an immutable audit trail, garage service
              management, and hospital operations tooling.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              I am comfortable owning a feature from database design through to the deployment
              pipeline, and I care about the details that keep systems maintainable long after
              the first release.
            </p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {FACTS.map((fact) => (
                <div key={fact.label} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400">
                    <Icon name={fact.icon} className="h-4 w-4" />
                  </span>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">{fact.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">{fact.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <ol className="relative border-l border-slate-200 pl-6 dark:border-slate-800">
            {TIMELINE.map((item) => (
              <li key={item.title} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[2.15rem] grid h-7 w-7 place-items-center rounded-full border border-sky-200 bg-white text-sky-600 dark:border-sky-900 dark:bg-slate-900 dark:text-sky-400">
                  <Icon name={item.icon} className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">{item.tag}</span>
                <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {VALUES.map((value) => (
            <li key={value.title} data-reveal className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400">
                <Icon name={value.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{value.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
