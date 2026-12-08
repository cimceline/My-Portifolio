import { FILTERS, PROFILE_URL, PROJECTS } from "../data.js";
import Icon from "./Icon.jsx";
import SectionHead from "./SectionHead.jsx";

const { useState } = React;

export default function Projects() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = PROJECTS.filter((project) => {
    const q = query.trim().toLowerCase();
    const haystack = (project.title + " " + project.desc + " " + project.handle + " " + project.tech.join(" ") + " " + project.keys).toLowerCase();
    const matchesQuery = !q || haystack.indexOf(q) !== -1;
    const matchesFilter = filter === "all" || project.keys.split(" ").indexOf(filter) !== -1;
    return matchesQuery && matchesFilter;
  });

  return (
    <section id="projects" className="bg-slate-50 py-16 dark:bg-white/[0.02] sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          icon="layers"
          eyebrow="Featured repositories"
          title="Engineering"
          accent="feature grid"
          action={
            <a href={PROFILE_URL} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              <Icon name="github" className="h-4 w-4" /> All repositories <Icon name="arrow-up-right" className="h-4 w-4" />
            </a>
          }
        />

        <div className="mb-4 grid gap-3">
          <div className="relative">
            <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-500" />
            <label htmlFor="projectSearch" className="sr-only">Search projects</label>
            <input
              id="projectSearch"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects, stacks, keywords…"
              className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-11 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Clear search">
                <Icon name="close" className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
            {FILTERS.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={filter === key}
                className={"rounded-lg border px-3 py-1.5 text-xs font-bold transition " + (filter === key ? "border-sky-500 bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300" : "border-slate-300 bg-white text-slate-600 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300")}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-5 text-xs font-semibold text-slate-500 dark:text-slate-400" role="status" aria-live="polite">
          {filtered.length === PROJECTS.length ? "Showing all " + filtered.length + " projects" : "Showing " + filtered.length + " of " + PROJECTS.length + " projects"}
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900/60">
            <p className="font-bold text-slate-800 dark:text-white">No projects match that search.</p>
            <button type="button" onClick={() => { setQuery(""); setFilter("all"); }} className="mt-4 rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200">
              Clear search &amp; filters
            </button>
          </div>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((project) => (
              <li key={project.handle} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/60">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-sky-50 text-sky-600 transition group-hover:scale-105 dark:bg-sky-950/40 dark:text-sky-400">
                    <Icon name={project.icon} className="h-5 w-5" />
                  </span>
                  <span className="rounded-lg bg-sky-50 px-2 py-1 font-mono text-[0.65rem] font-semibold text-sky-700 dark:bg-sky-950/40 dark:text-sky-300">handle: {project.handle}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.desc}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <li key={tech} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[0.68rem] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">{tech}</li>
                  ))}
                </ul>
                <a href={PROFILE_URL} target="_blank" rel="noreferrer noopener" className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-sm font-bold text-slate-500 transition group-hover:text-sky-600 dark:border-slate-800 dark:text-slate-400" aria-label={"View the " + project.title + " repository on GitHub"}>
                  <span className="inline-flex items-center gap-2"><Icon name="github" className="h-4 w-4" /> View repository</span>
                  <Icon name="arrow-up-right" className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
