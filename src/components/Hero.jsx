import Icon from "./Icon.jsx";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-24 sm:pt-28 lg:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-sky-500" />
            Available for project engagements
          </p>

          <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
            Marie Celine
            <br />
            <span className="text-sky-500">Cyuzuzo</span>
          </h1>

          <p className="mt-5 flex items-center gap-2 text-lg font-semibold text-slate-700 dark:text-slate-200">
            <span className="font-mono text-sky-500">//</span>
            Full Stack Developer
            <span className="caret" />
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            I build production-grade web systems end to end — from relational schema and
            asynchronous API layers to component-driven, responsive interfaces that stay fast
            under real user load.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:-translate-y-0.5 hover:bg-sky-600">
              View Projects
              <Icon name="arrow-right" className="h-4 w-4" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:-translate-y-0.5 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white">
              <Icon name="mail" className="h-4 w-4" />
              Get in touch
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
            <li className="flex items-center gap-2"><Icon name="zap" className="h-4 w-4 text-sky-500" /> Async-first backends</li>
            <li className="flex items-center gap-2"><Icon name="cloud" className="h-4 w-4 text-sky-500" /> Cloud-ready deployments</li>
            <li className="flex items-center gap-2"><Icon name="target" className="h-4 w-4 text-sky-500" /> Open to engagements</li>
          </ul>
        </div>

        <div data-reveal className="relative mx-auto w-full max-w-sm">
          <div className="portrait-glow absolute -inset-6 rounded-[2.5rem] bg-sky-500/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-2xl dark:border-slate-800">
            <img src="assets/images/profile-transparent.png" alt="Portrait of Marie Celine Cyuzuzo, Full Stack Developer" width="1000" height="1031" className="block w-full" />
            <div className="portrait-sheen pointer-events-none absolute inset-0" />
          </div>
          <div className="absolute -left-3 top-8 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-xs text-slate-600 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-300">
            <Icon name="badge-check" className="h-5 w-5 text-sky-500" />
            <span><strong className="block text-slate-900 dark:text-white">Certified</strong>Software Development</span>
          </div>
          <div className="absolute -right-3 bottom-8 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-xs text-slate-600 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-300">
            <Icon name="code" className="h-5 w-5 text-sky-500" />
            <span><strong className="block text-slate-900 dark:text-white">Full Stack</strong>React · Node · SQL</span>
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-6 left-1/2 hidden h-10 w-10 -translate-x-1/2 place-items-center rounded-full border border-slate-200 text-slate-500 dark:border-slate-700 md:grid" aria-label="Scroll to about section">
        <Icon name="chevron-down" className="h-5 w-5" />
      </a>
    </section>
  );
}
