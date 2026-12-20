import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Image } from "@/components/ui/image";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function InteractiveServicesList({ services = [] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const activeService = services[activeIdx] || services[0];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 12, rotateY: x * 12 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section id="services-section" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12 items-start">
        {/* Left Side: Section Heading "Solutions for your digital growth" + Sticky 3D Tilt Preview Card */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              INTERACTIVE SERVICES SHOWCASE
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-tight">
              Solutions for your{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                digital growth
              </span>
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Hover over any service on the right — it expands smoothly and updates the interactive 3D-tilting live preview card below.
            </p>
          </div>

          {/* 3D Cursor-Tilt Preview Card */}
          <AnimatePresence mode="wait">
            {activeService && (
              <motion.div
                key={activeService.id || activeService.title}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  rotateX: tilt.rotateX,
                  rotateY: tilt.rotateY,
                }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ transformStyle: "preserve-3d" }}
                className="overflow-hidden rounded-2xl border-2 border-primary/55 bg-card p-4 shadow-[0_0_50px_rgba(245,158,11,0.18)]"
              >
                <div className="relative h-56 w-full overflow-hidden rounded-xl border border-primary/30 bg-background">
                  <Image
                    src={activeService.previewImage}
                    alt={activeService.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <Badge className="bg-primary text-primary-foreground font-mono text-xs font-bold">
                      {activeService.id} // LIVE PREVIEW
                    </Badge>
                    <span className="rounded-lg bg-background/85 px-2.5 py-1 font-mono text-[11px] font-bold text-primary backdrop-blur">
                      {activeService.priceTag}
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="font-mono text-[11px] font-bold uppercase text-primary">
                    {activeService.category}
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {activeService.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {activeService.description}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Interactive Expandable Service List */}
        <div className="lg:col-span-7 space-y-3">
          {services.map((svc, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <motion.div
                key={svc.id || svc.title}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                whileHover={{ x: 6 }}
                className={`group cursor-pointer rounded-2xl border p-5 transition-all duration-300 ${
                  isSelected
                    ? "border-primary bg-gradient-to-r from-primary/15 via-card to-card shadow-[0_0_35px_rgba(245,158,11,0.14)]"
                    : "border-border/60 bg-card/70 hover:border-primary/40"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-extrabold transition ${
                        isSelected
                          ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(245,158,11,0.5)]"
                          : "bg-secondary text-muted-foreground group-hover:text-primary"
                      }`}
                    >
                      {svc.id || `0${idx + 1}`}
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-xl font-bold text-foreground group-hover:text-primary transition">
                        {svc.title}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        {svc.category}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground rotate-45"
                        : "border-border bg-secondary/60 text-muted-foreground"
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                {/* Smooth Expand on Hover */}
                <AnimatePresence initial={false}>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3.5 pl-14 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {svc.description}
                      </p>
                      <div className="mt-3 pl-14 flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-primary/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-primary">
                          {svc.priceTag}
                        </span>
                        {(svc.tags || []).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-border bg-secondary/70 px-2.5 py-0.5 font-mono text-[11px] text-secondary-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}