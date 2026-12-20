import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Image } from "@/components/ui/image";
import { ArrowUpRight, Layers, TrendingUp } from "lucide-react";

export default function BentoProjectsGrid({ projects = [] }) {
  // Exact filter tabs from Step 2 Master Prompt: All, Web, Apps, Creative
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Web", "Apps", "Creative"];

  const visibleProjects = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter(
      (p) => (p.category || "").toLowerCase() === filter.toLowerCase()
    );
  }, [projects, filter]);

  return (
    <section id="projects-section" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-primary">
            <Layers className="h-3.5 w-3.5" />
            PORTFOLIO SHOWCASE
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
            Recent projects
          </h2>
        </div>

        {/* Filter Tabs (All, Web, Apps, Creative) */}
        <div className="flex flex-wrap gap-2 rounded-2xl border border-border bg-card/80 p-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                filter === cat
                  ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(245,158,11,0.35)]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Bento-Style Project Cards */}
      <div className="grid gap-6 lg:grid-cols-12">
        {visibleProjects.map((proj, idx) => {
          const spanClass =
            filter === "All" && proj.bentoSpan ? proj.bentoSpan : "lg:col-span-6";
          return (
            <motion.article
              key={proj.title + idx}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className={`${spanClass} group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card/90 p-5 sm:p-6 shadow-2xl hover:border-primary/60 transition`}
            >
              <div>
                <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-xl border border-border bg-background">
                  {proj.previewImage && (
                    <Image
                      src={proj.previewImage}
                      alt={proj.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <Badge className="bg-background/85 text-primary border border-primary/40 font-mono text-[11px] backdrop-blur">
                      {proj.category || "Enterprise"} · {proj.organization}
                    </Badge>
                    <span className="rounded-lg bg-primary px-2.5 py-1 font-mono text-[11px] font-extrabold text-primary-foreground">
                      {proj.period}
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition">
                      {proj.title}
                    </h3>
                    <a
                      href="#whatsapp-cta"
                      aria-label={`Inquire about ${proj.title}`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {proj.solution || proj.description}
                  </p>

                  <div className="rounded-xl border border-primary/30 bg-primary/10 p-3 text-xs">
                    <div className="flex items-center gap-1.5 font-mono font-bold uppercase text-primary">
                      <TrendingUp className="h-3.5 w-3.5" />
                      Impact & Result
                    </div>
                    <p className="mt-1 text-foreground font-medium">
                      {proj.result || proj.measurable_result}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 pt-3 border-t border-border/60">
                {(proj.tech || proj.tools || []).map((t) => (
                  <span
                    key={t}
                    className="rounded-lg bg-secondary px-2.5 py-1 font-mono text-[11px] font-semibold text-secondary-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}