import { PROFILE_URL } from "/src/data.js";
import Icon from "./Icon.jsx";

const { useState, useEffect } = React;

export default function Header({ theme, toggleTheme, activeSection }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const links = [
    ["home", "Home"],
    ["about", "About"],
    ["credentials", "Credentials"],
    ["projects", "Projects"],
    ["stack", "Stack"],
    ["contact", "Contact"],
  ];

  const linkClass = (id) =>
    "rounded-lg px-3 py-2 text-sm font-semibold transition " +
    (activeSection === id
      ? "text-sky-600 dark:text-sky-400"
      : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white");

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 h-16 border-b backdrop-blur-xl transition-colors " +
        (scrolled
          ? "border-slate-200 bg-white/95 shadow-sm dark:border-slate-800 dark:bg-[#06080b]/95"
          : "border-transparent bg-white/80 dark:bg-[#06080b]/80")
      }
    >
      <div className="mx-auto flex h-full max-w-6xl items-center gap-4 px-5 sm:px-8">
        <a href="#home" className="flex items-center gap-2" aria-label="Marie Celine Cyuzuzo — home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-500 text-sm font-black text-black shadow-md shadow-sky-500/30">
            CC
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
            CC<span className="text-slate-400">.DEV</span>
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map(([id, label]) => (
            <a key={id} href={"#" + id} className={linkClass(id)} aria-current={activeSection === id ? "true" : undefined}>
              {label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-sky-300 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} className="h-4 w-4" />
          </button>

          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-bold text-sky-700 transition hover:bg-sky-100 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300 sm:inline-flex"
          >
            <Icon name="github" className="h-4 w-4" />
            GitHub
          </a>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200 md:hidden"
            aria-expanded={open}
            aria-controls="mobileDrawer"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobileDrawer" className="border-t border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-[#06080b] md:hidden" aria-label="Mobile">
          <ul className="grid gap-1">
            {links.map(([id, label]) => (
              <li key={id}>
                <a
                  href={"#" + id}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-sky-50 dark:text-slate-200 dark:hover:bg-slate-900"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
