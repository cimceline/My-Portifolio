import { CHANNELS, CONTACT_EMAIL } from "../data.js";
import Icon from "./Icon.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-[#06080b]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-500 text-sm font-black text-black">CC</span>
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">CC<span className="text-slate-400">.DEV</span></span>
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400">Marie Celine Cyuzuzo — Full Stack Developer. Full-stack web architectures, event-driven backends, database design and component-driven interfaces.</p>
            <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-400"><Icon name="shield" className="h-4 w-4 text-sky-500" /> Certified by E-Notifier Ltd · ID: ENOT-2026-00162</p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Navigate</h2>
            <ul className="mt-4 grid gap-2 text-sm text-slate-500 dark:text-slate-400">
              <li><a href="#home" className="hover:text-sky-600">Home</a></li>
              <li><a href="#about" className="hover:text-sky-600">About</a></li>
              <li><a href="#credentials" className="hover:text-sky-600">Credentials</a></li>
              <li><a href="#projects" className="hover:text-sky-600">Projects</a></li>
              <li><a href="#stack" className="hover:text-sky-600">Stack</a></li>
              <li><a href="#contact" className="hover:text-sky-600">Contact</a></li>
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Connect</h2>
            <ul className="mt-4 flex gap-2">
              {CHANNELS.concat({ icon: "mail", label: "Email", href: "mailto:" + CONTACT_EMAIL }).map((item) => (
                <li key={item.label}>
                  <a href={item.href} target={item.href.indexOf("mailto") === 0 ? undefined : "_blank"} rel="noreferrer noopener" aria-label={item.label} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-sky-300 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300">
                    <Icon name={item.icon} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-400 dark:border-slate-800">
          <p>&copy; {new Date().getFullYear()} CC.DEV — Marie Celine Cyuzuzo. All rights reserved.</p>
          <p className="flex items-center gap-1">Crafted with <Icon name="heart" className="h-3.5 w-3.5 text-sky-500" /> React &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
