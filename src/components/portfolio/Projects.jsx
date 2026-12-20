import { motion } from "framer-motion";
import { Building2, TrendingUp } from "lucide-react";
import TiltCard from "./TiltCard";
import { PROFILE } from "@/data/tayyabaPortfolio";

export default function Projects() {
  return (
    <section id="projects" className="border-y border-border bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
            Selected Projects · 2005 – 2026
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl">
            Government healthcare &amp; enterprise systems
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {PROFILE.projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (index % 2) * 0.06 }}
            >
            <TiltCard className="flex h-full flex-col rounded-[1.75rem] border border-border bg-card/80 p-6 transition hover:border-primary/45 hover:shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
                <Building2 className="h-3.5 w-3.5" />
                {project.period}
              </div>
              <h3 className="mt-2 font-display text-lg font-bold leading-snug text-foreground">{project.title}</h3>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                {project.organization}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{project.description}</p>

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-primary/25 bg-primary/10 p-3">
                <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <p className="text-[11px] leading-relaxed text-foreground/90">{project.measurable_result}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/70 pt-4">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] font-semibold text-muted-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}