import Icon from "./Icon.jsx";

export default function SectionHead({ icon, eyebrow, title, accent, lede, action }) {
  return (
    <header className={"mb-10 " + (action ? "flex flex-wrap items-end justify-between gap-6" : "")}>
      <div>
        <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-600 dark:text-sky-400">
          <Icon name={icon} className="h-4 w-4" />
          {eyebrow}
        </p>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {title} {accent && <span className="text-sky-500">{accent}</span>}
        </h2>
        {lede && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            {lede}
          </p>
        )}
      </div>
      {action}
    </header>
  );
}
