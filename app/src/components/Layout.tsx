import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { NavLink, Outlet, useLocation } from "react-router";
import { useEffect } from "react";

const nav = [
  { to: "/", label: "Discover", end: true },
  { to: "/collection", label: "My collection", end: false },
  { to: "/how-it-works", label: "How it works", end: false },
];

export function Layout() {
  const location = useLocation();
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0 });
  }, [location.pathname, location.hash]);

  return (
    <div className="flex min-h-dvh flex-col bg-ink">
      <a href="#main" className="visually-hidden focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-2 focus:text-ink" style={{}}>
        Skip to content
      </a>
      <header className="on-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-4">
          <NavLink to="/" className="display text-2xl text-gold-bright" aria-label="Perfume Passport, home">
            Perfume Passport
          </NavLink>
          <nav aria-label="Main">
            <ul className="flex gap-6 text-sm">
              {nav.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    end={n.end}
                    className={({ isActive }) =>
                      `border-b pb-0.5 transition-colors ${isActive ? "border-gold-bright text-paper" : "border-transparent text-paper/70 hover:text-paper"}`
                    }
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <div className="flex-1 [perspective:1600px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            id="main"
            key={location.pathname}
            className="origin-left"
            initial={reduce ? false : { opacity: 0, rotateY: -4, x: 18 }}
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, rotateY: 3, x: -12 }}
            transition={{ duration: 0.28, ease: [0.3, 0.7, 0.3, 1] }}
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>

      <footer className="on-ink text-paper/70">
        <div className="mx-auto max-w-6xl px-5 py-8 text-sm leading-relaxed">
          <p>Every fact on a passport has a source and a date. Where something is my opinion, it says so.</p>
          <p className="mt-1">Bottles are drawn illustrations, not photographs. Perfume names belong to their houses.</p>
          <p className="mt-3 text-paper/65">Perfume Passport, a personal project by Aleks Arriola.</p>
        </div>
      </footer>
    </div>
  );
}
