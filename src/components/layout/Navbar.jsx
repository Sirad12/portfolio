import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import GooeyNav from "../GooeyNav";
import "./Navbar.css";

const liens = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#apropos" },
  { label: "Stack technique", short: "Stack", href: "#stack" },
  { label: "Projets", href: "#projets" },
  { label: "Activités", href: "#au-dela" },
  { label: "Contact", href: "#contact" },
];

const DESKTOP_QUERY = "(min-width: 768px)";

const readDesktop = () => typeof window !== "undefined" && window.matchMedia(DESKTOP_QUERY).matches;

const initialActive = () => {
  if (typeof window === "undefined") return 0;
  const index = liens.findIndex((lien) => lien.href === window.location.hash);
  return index === -1 ? 0 : index;
};

export default function Navbar({ dark, onToggleTheme, heroRef }) {
  const [compact, setCompact] = useState(false);
  const [isDesktop, setIsDesktop] = useState(readDesktop);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(initialActive);
  const panelRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const sync = () => setIsDesktop(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const collapsed = compact && !isDesktop;

  const pillItems = useMemo(
    () =>
      liens.map(({ label, short, href }) => ({
        label: !isDesktop && short ? short : label,
        href,
      })),
    [isDesktop]
  );

  useEffect(() => {
    const hero = heroRef?.current;
    if (!hero || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setCompact(!entry.isIntersecting),
      { rootMargin: "-90% 0px 0px 0px", threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [heroRef]);

  useEffect(() => {
    if (!collapsed) setOpen(false);
  }, [collapsed]);

  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    let timer = 0;
    const update = () => {
      const line = window.innerHeight * 0.45;
      let index = 0;
      liens.forEach((lien, i) => {
        const el = document.getElementById(lien.href.slice(1));
        if (el && el.getBoundingClientRect().top <= line) index = i;
      });
      if (index !== activeRef.current) setActive(index);
    };
    const onScroll = () => {
      clearTimeout(timer);
      timer = window.setTimeout(update, 120);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (panelRef.current?.contains(event.target)) return;
      if (toggleRef.current?.contains(event.target)) return;
      setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const themeLabel = dark ? "Passer au thème clair" : "Passer au thème sombre";

  return (
    <div className="navbar">
      <div className={`navbar-full${collapsed ? " is-hidden" : ""}`} aria-hidden={collapsed}>
        <div className="barre">
          <GooeyNav
            items={pillItems}
            activeIndex={active}
            onChange={(index) => setActive(index)}
            particleCount={12}
            animationTime={600}
            colors={[1, 2, 3, 4]}
          />
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={dark ? "Thème clair" : "Thème sombre"}
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </div>

      <button
        ref={toggleRef}
        type="button"
        className={`navbar-toggle${collapsed ? " is-visible" : ""}`}
        onClick={() => {
          if (!collapsed) return;
          setOpen((value) => !value);
        }}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        aria-controls="nav-panel"
        aria-hidden={!collapsed}
        tabIndex={collapsed ? 0 : -1}
      >
        <span className={`menu-icon${open ? " is-open" : ""}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div className="nav-panel-slot">
        <AnimatePresence>
          {open && collapsed && (
            <motion.nav
              id="nav-panel"
              ref={panelRef}
              className="nav-panel"
              aria-label="Menu de navigation"
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top right" }}
            >
              <ul className="nav-panel-links">
                {liens.map((lien, index) => (
                  <li key={lien.href}>
                    <a
                      href={lien.href}
                      className={`nav-panel-link${active === index ? " is-active" : ""}`}
                      aria-current={active === index ? "location" : undefined}
                      onClick={() => {
                        setActive(index);
                        setOpen(false);
                      }}
                    >
                      {lien.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="nav-panel-sep" />
              <button type="button" className="nav-panel-theme" onClick={onToggleTheme} aria-label={themeLabel}>
                <span className="nav-panel-theme-icon" aria-hidden="true">
                  {dark ? "☀️" : "🌙"}
                </span>
                <span>{dark ? "Thème clair" : "Thème sombre"}</span>
              </button>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
