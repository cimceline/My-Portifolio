import { CHANNELS, CONTACT_EMAIL, MESSAGE_LIMIT } from "/src/data.js";
import Icon from "/src/components/Icon.jsx";
import SectionHead from "/src/components/SectionHead.jsx";

const { useState, useEffect, useRef } = React;

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ text: "", type: "" });
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  const copyTimer = useRef(null);

  useEffect(() => () => {
    clearTimeout(timer.current);
    clearTimeout(copyTimer.current);
  }, []);

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: "" }));
    if (status.text) setStatus({ text: "", type: "" });
  }

  function validate() {
    const next = {};
    if (!values.name.trim()) next.name = "Please tell me your name.";
    if (!values.email.trim()) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) next.email = "That email address does not look valid.";
    if (!values.message.trim()) next.message = "Please add a short description of the work.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function submit(event) {
    event.preventDefault();
    if (!validate()) {
      clearTimeout(timer.current);
      setStatus({ text: "Please fix the highlighted fields.", type: "error" });
      return;
    }
    const subject = encodeURIComponent("Portfolio inquiry from " + values.name.trim());
    const body = encodeURIComponent(values.message.trim() + "\n\n— " + values.name.trim() + " (" + values.email.trim() + ")");
    setStatus({ text: "Opening your mail client…", type: "" });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setStatus((current) => current.text === "Opening your mail client…" ? { text: "Draft ready — check your mail client.", type: "success" } : current);
    }, 1200);
    window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
  }

  async function copyEmail() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const helper = document.createElement("textarea");
        helper.value = CONTACT_EMAIL;
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      setStatus({ text: "Copy failed — select the address manually.", type: "error" });
    }
  }

  const fieldClass = (field) =>
    "w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-900 " +
    (errors[field] ? "border-red-500 focus:border-red-500" : "border-slate-200 focus:border-sky-500 focus:ring-sky-500/10 dark:border-slate-700");

  return (
    <section id="contact" className="bg-slate-50 py-16 dark:bg-white/[0.02] sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead icon="send" eyebrow="Contact channel" title="Let's build" accent="together" />

        <div className="grid gap-5 lg:grid-cols-[2fr_3fr]">
          <aside data-reveal className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Direct channels</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Reach out through any active link below — responses typically land within 24 hours.</p>

            <ul className="mt-5 grid gap-2">
              {CHANNELS.map((channel) => (
                <li key={channel.label}>
                  <a href={channel.href} target="_blank" rel="noreferrer noopener" className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:-translate-y-0.5 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400"><Icon name={channel.icon} className="h-4 w-4" /></span>
                    <span className="flex-1 text-sm font-bold text-slate-800 dark:text-white">{channel.label}</span>
                    <Icon name="external" className="h-4 w-4 text-slate-400" />
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2">
                <a href={"mailto:" + CONTACT_EMAIL} className="flex flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:-translate-y-0.5 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400"><Icon name="mail" className="h-4 w-4" /></span>
                  <span className="flex-1 text-sm font-bold text-slate-800 dark:text-white">{CONTACT_EMAIL}</span>
                  <Icon name="external" className="h-4 w-4 text-slate-400" />
                </a>
                <button type="button" onClick={copyEmail} className="relative grid h-14 w-12 shrink-0 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition hover:border-sky-300 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300" aria-label={copied ? "Email address copied" : "Copy email address"} title={copied ? "Copied!" : "Copy email address"}>
                  <Icon name="copy" className={"absolute h-4 w-4 transition " + (copied ? "scale-50 opacity-0" : "opacity-100")} />
                  <Icon name="check" className={"absolute h-4 w-4 text-sky-500 transition " + (copied ? "scale-100 opacity-100" : "scale-50 opacity-0")} />
                </button>
              </li>
            </ul>

            <p className="mt-6 flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3 py-3 text-xs font-bold text-sky-700 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-sky-500" /> Available for project engagements
            </p>
            <p className="mt-3 flex items-center gap-2 text-xs text-slate-400"><Icon name="clock" className="h-4 w-4 text-sky-500" /> Typical reply time: within 24 hours</p>
          </aside>

          <div data-reveal className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-8">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white"><Icon name="at" className="h-5 w-5 text-sky-500" /> Send a message</h3>

            <form onSubmit={submit} noValidate className="mt-6">
              <div className="mb-4">
                <label htmlFor="contact-name" className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"><Icon name="user" className="h-3.5 w-3.5 text-sky-500" /> Name</label>
                <input id="contact-name" type="text" value={values.name} onChange={(e) => update("name", e.target.value)} placeholder="Your full name" autoComplete="name" className={fieldClass("name")} />
                {errors.name && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.name}</p>}
              </div>

              <div className="mb-4">
                <label htmlFor="contact-email" className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"><Icon name="mail" className="h-3.5 w-3.5 text-sky-500" /> Email</label>
                <input id="contact-email" type="email" value={values.email} onChange={(e) => update("email", e.target.value)} placeholder="you@company.com" autoComplete="email" className={fieldClass("email")} />
                {errors.email && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.email}</p>}
              </div>

              <div className="mb-4">
                <label htmlFor="contact-message" className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"><Icon name="message" className="h-3.5 w-3.5 text-sky-500" /> Message</label>
                <textarea id="contact-message" rows="5" maxLength={MESSAGE_LIMIT} value={values.message} onChange={(e) => update("message", e.target.value)} placeholder="Tell me about the project, timeline and stack…" aria-describedby="messageCount" className={fieldClass("message")} />
                <div className="mt-1.5 flex flex-wrap justify-between gap-2 text-xs text-slate-400">
                  <span>Be specific — stack, scope and timeline help.</span>
                  <span id="messageCount" className={"font-mono " + (values.message.length >= MESSAGE_LIMIT * 0.9 ? "font-bold text-sky-600 dark:text-sky-400" : "")}>{values.message.length} / {MESSAGE_LIMIT}</span>
                </div>
                {errors.message && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.message}</p>}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:-translate-y-0.5 hover:bg-sky-600">
                  Send message <Icon name="send" className="h-4 w-4" />
                </button>
                <p className={"text-sm font-bold " + (status.type === "error" ? "text-red-500" : "text-sky-600 dark:text-sky-400")} role="status" aria-live="polite">
                  {status.type === "success" && <span className="mr-1">✓</span>}
                  {status.text}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
