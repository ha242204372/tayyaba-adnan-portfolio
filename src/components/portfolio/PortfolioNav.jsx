import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import { PROFILE } from "@/data/tayyabaPortfolio";

const LINKS = [
  { label: "Profile", href: "#profile" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "What We Offer", href: "#offerings" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

const SECTION_IDS = LINKS.map((link) => link.href.slice(1));

/** Tracks which portfolio section is currently in view, for the active link state. */
function useActiveSection() {
  const [active, setActive] = useState("profile");

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function PortfolioNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const linkClass = (href) =>
    `relative rounded-full px-3 py-1.5 transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
      active === href.slice(1) ? "text-primary" : ""
    }`;

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl"
    >
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reduced ? scrollYProgress : progress, transformOrigin: "0% 50%" }}
        className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-primary via-accent to-primary"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#profile" className="flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          <motion.span
            whileHover={reduced ? undefined : { rotate: 10, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 320, damping: 18 }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/40 bg-primary/15 font-display text-xs font-extrabold text-primary"
          >
            TA
          </motion.span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-bold text-foreground">{PROFILE.name}</span>
            <span className="block font-mono text-[10px] font-semibold text-primary">
              Managing Director · VizPro Solutions
            </span>
          </span>
        </a>

        <nav aria-label="Portfolio sections" className="hidden items-center gap-1 text-xs font-bold text-muted-foreground lg:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} aria-current={active === link.href.slice(1) ? "location" : undefined} className={linkClass(link.href)}>
              {active === link.href.slice(1) && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full border border-primary/30 bg-primary/12"
                />
              )}
              <span className="relative">{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <motion.a
            href={PROFILE.contact.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            whileHover={reduced ? undefined : { scale: 1.04, boxShadow: "0 10px 30px rgba(245,158,11,0.35)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-extrabold text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp Booking</span>
            <span className="sm:hidden">Book</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Portfolio sections"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border/70 bg-background/95 lg:hidden"
          >
            <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-4 py-4 sm:px-6">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active === link.href.slice(1) ? "location" : undefined}
                    className={`block rounded-xl border px-4 py-3 text-sm font-bold transition ${
                      active === link.href.slice(1)
                        ? "border-primary/50 bg-primary/12 text-primary"
                        : "border-border text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
