import Icon from "/src/components/Icon.jsx";
import SectionHead from "/src/components/SectionHead.jsx";

const chips = ["Advanced Database Design", "Microservices Architecture", "Blockchain Technology", "Cloud Computing (AWS / Azure)", "DevOps & CI/CD", "React & Redux", "Node.js & Express"];

export default function Credentials() {
  return (
    <section id="credentials" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          icon="award"
          eyebrow="Academic accreditation"
          title="Credentials &"
          accent="certification"
          lede="A formally accredited software development programme, completed with a verifiable certificate of completion."
        />
        <article data-reveal className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400">
                <Icon name="award" className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Vocational Training &amp; Skills Development Programme</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Certificate of Completion in Software Development</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <Icon name="building" className="h-4 w-4 text-sky-500" />
                  Issued by <strong className="text-slate-800 dark:text-slate-100">E-Notifier Ltd</strong>
                </p>
              </div>
            </div>
            <p className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 font-mono text-xs font-semibold text-sky-700 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300">
              ID: ENOT-2026-00162
            </p>
          </div>
          <hr className="my-6 border-slate-200 dark:border-slate-800" />
          <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            <Icon name="book" className="h-4 w-4 text-sky-500" /> Core curriculum
          </h4>
          <ul className="mt-4 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <li key={chip} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">{chip}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
