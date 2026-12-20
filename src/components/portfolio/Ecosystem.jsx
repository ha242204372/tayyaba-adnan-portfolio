import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Globe } from "lucide-react";
import { PROFILE } from "@/data/tayyabaPortfolio";

export default function Ecosystem() {
  const { ventures, compliance } = PROFILE;
  const [activeId, setActiveId] = useState(ventures[0].id);
  const current = ventures.find((venture) => venture.id === activeId) ?? ventures[0];

  return (
    <section id="ecosystem" className="border-b border-border bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
              <Globe className="h-3.5 w-3.5" />
              The VizPro Business Ecosystem
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl">
              One ecosystem. Zero silos.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Four live platforms led by Tayyaba Adnan as Managing Director — commercial healthcare suites,
              a digital pharmacy, and the engineering and cloud backbone behind them.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {ventures.map((venture) => (
              <a
                key={venture.id}
                href={venture.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-background/60 px-3.5 py-1.5 font-mono text-[11px] font-bold text-primary transition hover:bg-primary hover:text-primary-foreground"
              >
                {venture.domain}
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {ventures.map((venture) => {
            const selected = venture.id === activeId;
            return (
              <button
                key={venture.id}
                type="button"
                onClick={() => setActiveId(venture.id)}
                className={`rounded-3xl border p-4 text-left transition ${
                  selected
                    ? "border-primary bg-primary text-primary-foreground shadow-[0_12px_30px_rgba(245,158,11,0.25)]"
                    : "border-border bg-card/70 text-foreground hover:border-primary/50"
                }`}
              >
                <span
                  className={`block font-mono text-[10px] font-bold uppercase tracking-[0.1em] ${
                    selected ? "text-primary-foreground/80" : "text-primary"
                  }`}
                >
                  {venture.domain}
                </span>
                <span className="mt-1 block font-display text-base font-extrabold sm:text-lg">{venture.name}</span>
                <span
                  className={`mt-1 block text-[11px] leading-snug ${
                    selected ? "text-primary-foreground/85" : "text-muted-foreground"
                  }`}
                >
                  {venture.role}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-8 rounded-[2rem] border border-primary/30 bg-card/80 p-6 sm:p-10"
        >
          <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                {current.name} — <span className="text-primary">{current.tagline}</span>
              </h3>
              <p className="text-xs font-semibold text-muted-foreground sm:text-sm">{current.role}</p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={current.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-extrabold text-primary-foreground transition hover:brightness-110"
              >
                Visit {current.domain}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              {current.appUrl && (
                <a
                  href={current.appUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-2.5 text-xs font-bold text-primary transition hover:bg-primary hover:text-primary-foreground"
                >
                  Launch cloud app
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <p className="text-sm leading-relaxed text-foreground/90">{current.summary}</p>
              <div className="grid grid-cols-2 gap-3">
                {current.kpis.map((kpi) => (
                  <div
                    key={kpi}
                    className="rounded-2xl border border-primary/25 bg-primary/10 p-3.5 font-mono text-[11px] font-extrabold text-primary"
                  >
                    {kpi}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-3xl border border-border bg-background/40 p-6 lg:col-span-7">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                Platform capabilities
              </p>
              <ul className="space-y-3">
                {current.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-xs font-semibold text-foreground sm:text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {compliance.map((item) => (
            <div key={item.title} className="rounded-2xl border border-border bg-card/60 p-4">
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.1em] text-primary">
                {item.title}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}