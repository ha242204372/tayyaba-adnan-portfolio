import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, Mail } from "lucide-react";
import HeroMedia from "./HeroMedia";
import VoiceIntro from "./VoiceIntro";
import { PROFILE } from "@/data/tayyabaPortfolio";

export default function ProfileHero() {
  return (
    <section id="profile" className="relative isolate overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-[420px] w-[520px] rounded-full bg-primary/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          style={{ perspective: 1400 }}
          className="grid gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-stretch lg:gap-12 lg:py-16"
        >
          <motion.div
            initial={{ opacity: 0, rotateY: -16, x: -36, scale: 0.94 }}
            animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative order-1 lg:h-full"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 bottom-0 h-1/2 rounded-full bg-primary/25 blur-[60px]"
            />
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-primary/25 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
              <HeroMedia className="aspect-[4/5] w-full object-cover object-center brightness-110 contrast-105 saturate-110 lg:aspect-auto lg:h-full" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/70 to-transparent" />
              <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/70 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-primary backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Animated introduction
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, rotateX: 10, y: 28 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: "preserve-3d" }}
            className="order-2 space-y-6 lg:max-w-xl lg:self-center"
          >
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
              Managing Director &amp; Full-Stack Engineer
            </span>

            <div className="space-y-2">
              <h1 className="font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.04em] text-foreground sm:text-5xl lg:text-6xl">
                {PROFILE.name}
              </h1>
              <p className="text-sm font-semibold text-muted-foreground sm:text-base">{PROFILE.role}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {PROFILE.badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-primary backdrop-blur-md"
                >
                  <BriefcaseBusiness className="h-3.5 w-3.5" />
                  {badge}
                </span>
              ))}
            </div>

            <h2 className="font-display text-xl font-extrabold leading-snug tracking-[-0.02em] text-foreground sm:text-2xl">
              {PROFILE.headline}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{PROFILE.intro}</p>

            <dl className="flex flex-wrap gap-x-8 gap-y-3 border-y border-border/70 py-4">
              {PROFILE.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-lg font-extrabold text-primary">{stat.value}</dt>
                  <dd className="mt-0.5 max-w-[16rem] text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-extrabold text-primary-foreground shadow-[0_12px_34px_rgba(245,158,11,0.3)] transition hover:brightness-110"
              >
                Book an executive call
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-5 py-3.5 text-sm font-bold text-foreground backdrop-blur-md transition hover:border-primary/50 hover:text-primary"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>

            <VoiceIntro />

            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {PROFILE.contact.location}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}