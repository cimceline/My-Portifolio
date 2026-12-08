import Header from "/src/components/Header.jsx";
import Hero from "/src/components/Hero.jsx";
import About from "/src/components/About.jsx";
import Credentials from "/src/components/Credentials.jsx";
import Projects from "/src/components/Projects.jsx";
import Stack from "/src/components/Stack.jsx";
import Contact from "/src/components/Contact.jsx";
import Footer from "/src/components/Footer.jsx";
import Icon from "/src/components/Icon.jsx";

const { useState, useEffect } = React;

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("ccdev-theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    } catch (err) {
      return "light";
    }
  });
  const [showTop, setShowTop] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("ccdev-theme", theme);
    } catch (err) {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#06080b" : "#ffffff");
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 620);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
    if (!sections.length || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const targets = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <React.Fragment>
      <Header theme={theme} toggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} activeSection={activeSection} />

      <main id="main" className="pt-0">
        <Hero />
        <About />
        <Credentials />
        <Projects />
        <Stack />
        <Contact />
      </main>

      <Footer />

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={"fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full bg-sky-500 text-white shadow-lg transition " + (showTop ? "opacity-100" : "pointer-events-none opacity-0")}
        aria-label="Back to top"
      >
        <Icon name="arrow-up" className="h-5 w-5" />
      </button>
    </React.Fragment>
  );
}
