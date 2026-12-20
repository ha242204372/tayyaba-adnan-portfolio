import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Image } from "@/components/ui/image";
import { Maximize2, TrendingUp, X } from "lucide-react";

export default function DesignGallery({ designs = [] }) {
  const [selectedBanner, setSelectedBanner] = useState(null);

  return (
    <section id="gallery-section" className="bg-secondary/60 py-20 sm:py-24 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Title: "Production Systems & Measurable Impact" */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary">
              FEATURED CASE STUDIES // ENGINEERING IMPACT GRID
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Production Systems &amp; Measurable Impact
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xs">
            Click any of the 4 production case studies to inspect architecture details in full-screen Lightbox view.
          </p>
        </div>

        {/* 4 High-Impact Case Study Cards with Big Bold KPI Callouts & Tech Badges */}
        <div className="grid gap-6 md:grid-cols-2">
          {designs.map((item, idx) => (
            <motion.div
              key={item.id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onClick={() => setSelectedBanner(item)}
              className="group cursor-pointer flex flex-col justify-between overflow-hidden rounded-[2rem] border border-border bg-card p-5 shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition hover:border-primary/60"
            >
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-secondary">
                  <Image
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Big Bold KPI Metric Callout Badge */}
                  {item.kpiCallout && (
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-primary/40 bg-card/95 px-3.5 py-2 shadow-lg backdrop-blur">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-primary">
                        <TrendingUp className="h-4 w-4" />
                        {item.kpiCallout}
                      </span>
                      <Maximize2 className="h-4 w-4 text-primary" />
                    </div>
                  )}
                </div>

                <div className="mt-5 space-y-2.5 px-1">
                  <span className="font-mono text-[11px] font-bold uppercase text-primary">
                    {item.tag}
                  </span>
                  <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition">
                    {item.title}
                  </h3>
                  {item.problemSolved && (
                    <p className="text-xs text-foreground/90 font-medium leading-relaxed">
                      <strong>Key Problem Solved:</strong> {item.problemSolved}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              {/* Technical Stack Badges */}
              {item.stack && (
                <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-border/70 px-1">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-primary/25 bg-secondary px-2.5 py-1 font-mono text-[11px] font-bold text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedBanner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBanner(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-xs font-bold uppercase text-primary">
                    {selectedBanner.tag}
                  </span>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {selectedBanner.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedBanner(null)}
                  className="rounded-full bg-secondary p-2 text-foreground hover:bg-primary hover:text-primary-foreground transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-border">
                <Image
                  src={selectedBanner.image}
                  alt={selectedBanner.title}
                  className="max-h-[65vh] w-full object-contain bg-secondary"
                />
              </div>

              <div className="space-y-1">
                {selectedBanner.kpiCallout && (
                  <div className="font-mono text-xs font-extrabold text-primary">
                    IMPACT KPI: {selectedBanner.kpiCallout}
                  </div>
                )}
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {selectedBanner.subtitle}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}