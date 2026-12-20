import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import TayyabaPortfolioReel from "@/components/TayyabaPortfolioReel";
import {
  Award,
  Briefcase,
  Cpu,
  Download,
  Globe,
  Layers,
  Mail,
  MapPin,
  MonitorPlay,
  Phone,
  Play,
  Sparkles,
  Terminal,
  Wand2,
} from "lucide-react";

const TECH_MARQUEE_ITEMS = [
  "TAYYABA ADNAN // PRINCIPAL .NET ARCHITECT",
  "TURNKEY SOFTWARE PRODUCTS",
  "CUSTOM TECH DEVELOPMENT",
  "BUSINESS & ARCHITECTURE CONSULTING",
  "HEALTHCARE MIS (HISDU PUNJAB)",
  "SAUDI BINLADIN GROUP (KSA)",
  "WORLD CALL TELECOM SYSTEMS",
  "STARTUPS · SMBS · LARGE ENTERPRISES",
  "C# · ASP.NET MVC · ANGULAR · SQL SERVER · ORACLE",
];

export default function AnimatedHeroAndVideo({
  profile,
  skills,
  projects,
  projectsCount,
  audit,
  onPolishClick,
  onExportStandalone,
  onStartAutoTour,
  isTourRunning,
}) {
  const [monitorZoomed, setMonitorZoomed] = useState(false);

  return (
    <>
      {/* REFERENCE-STYLE 3D DARK CYBER WORKSPACE & MONITOR PORTAL HERO */}
      <section className="relative z-10 overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Reference Banner ("Client: I want to see your portfolio & business") */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/40 bg-card/85 px-5 py-3 shadow-[0_0_25px_rgba(11,217,139,0.12)] backdrop-blur-md"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1 font-mono text-xs font-extrabold text-primary-foreground">
                <Terminal className="h-3.5 w-3.5" />
                CLIENT PROMPT
              </span>
              <span className="font-heading text-sm sm:text-base font-bold text-foreground">
                “I want to see your portfolio, enterprise systems & business solutions.”
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onStartAutoTour}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-1.5 text-xs font-extrabold text-accent-foreground shadow hover:opacity-95 transition"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                {isTourRunning ? "Stop 3D Auto-Tour" : "Play Full 3D Page Tour"}
              </button>
              <button
                type="button"
                onClick={() => setMonitorZoomed((z) => !z)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-primary/50 bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary/20 transition"
              >
                <MonitorPlay className="h-3.5 w-3.5" />
                {monitorZoomed ? "Exit Monitor Zoom" : "Zoom Into 3D Monitor"}
              </button>
            </div>
          </motion.div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Cyber-Emerald Identity & Business Founder Pitch */}
            <motion.div
              animate={{
                scale: monitorZoomed ? 0.96 : 1,
                opacity: monitorZoomed ? 0.85 : 1,
              }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-5"
            >
              <div className="inline-flex flex-wrap items-center gap-2">
                <span className="rounded-lg border border-primary/40 bg-primary/15 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-primary">
                  ● {profile.role_tag}
                </span>
                <span className="rounded-full bg-accent/20 border border-accent/50 px-3.5 py-1 font-mono text-xs font-bold text-accent">
                  {profile.years_experience || "20+ Years (2005–2026)"}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
                {profile.owner_name}
              </h1>

              <p className="text-lg sm:text-2xl font-semibold text-primary max-w-2xl leading-snug">
                {profile.headline}
              </p>

              <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
                Building interactive, mission-critical <strong className="text-foreground">Government Healthcare Information Systems (HISDU)</strong>, <strong className="text-foreground">Turnkey Enterprise Software Products</strong>, and <strong className="text-foreground">Full-Stack .NET & SQL Server Architectures</strong> for Startups, SMBs, and Large Enterprises across Pakistan & Saudi Arabia.
              </p>

              {/* Business Venture Quick Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {[
                  {
                    tag: "01 / PRODUCTS",
                    title: "Turnkey MIS Suites",
                    desc: "HRMIS, Biometric Attendance & Inventory",
                  },
                  {
                    tag: "02 / DEVELOPMENT",
                    title: "Custom .NET & Angular",
                    desc: "C#, MVC, Web Forms, SQL Server & Oracle",
                  },
                  {
                    tag: "03 / CONSULTING",
                    title: "Business & IT Advisory",
                    desc: "For Startups, SMBs & Large Enterprises",
                  },
                ].map((b) => (
                  <motion.a
                    key={b.tag}
                    href="#business-section"
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="rounded-2xl border border-primary/30 bg-card/85 p-3.5 shadow-[0_0_20px_rgba(11,217,139,0.08)] hover:border-primary transition block"
                  >
                    <div className="font-mono text-[10px] font-bold text-accent">
                      {b.tag}
                    </div>
                    <div className="font-display text-sm font-bold text-foreground mt-0.5">
                      {b.title}
                    </div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">
                      {b.desc}
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Location & Direct Contact Strip */}
              <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm text-muted-foreground pt-1">
                <span className="flex items-center gap-1.5 text-foreground font-medium">
                  <MapPin className="h-4 w-4 text-primary" />
                  {profile.location}
                </span>
                <a
                  href={`tel:${profile.phone}`}
                  className="flex items-center gap-1.5 text-foreground font-medium hover:text-primary transition"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  {profile.phone}
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-1.5 text-foreground font-medium hover:text-primary transition"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  {profile.email}
                </a>
                <span className="flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-accent" />
                  {profile.regions_served || "Pakistan & Saudi Arabia"}
                </span>
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#business-section"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-xs sm:text-sm font-extrabold text-primary-foreground shadow-[0_0_25px_rgba(11,217,139,0.35)] hover:opacity-95 transition"
                >
                  <Briefcase className="h-4 w-4" />
                  Explore Business & Products
                </a>
                <a
                  href="#projects-section"
                  className="inline-flex items-center gap-2 rounded-xl border border-accent/50 bg-accent/15 px-5 py-3 text-xs sm:text-sm font-bold text-accent hover:bg-accent/25 transition"
                >
                  <Layers className="h-4 w-4" />
                  View {projectsCount} Live Systems
                </a>
                <button
                  type="button"
                  onClick={onExportStandalone}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/80 px-4 py-3 text-xs font-semibold text-foreground hover:border-primary/50 transition"
                >
                  <Download className="h-4 w-4 text-primary" />
                  Standalone HTML (No Base44 Dependency)
                </button>
              </div>
            </motion.div>

            {/* Right Column: 3D MONITOR WORKSPACE & INTERACTIVE REEL (Matching Reference Video Monitor Zoom) */}
            <motion.div
              animate={{
                scale: monitorZoomed ? 1.07 : 1,
                rotateY: monitorZoomed ? 0 : -4,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              className="lg:col-span-5"
            >
              <div className="relative">
                {/* Neon Cyber Monitor Stand / Frame */}
                <div className="rounded-3xl border-2 border-primary/60 bg-card/90 p-2 shadow-[0_0_50px_rgba(11,217,139,0.2)] backdrop-blur-xl">
                  <div className="flex items-center justify-between border-b border-border px-3 py-2 text-[11px] font-mono">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-destructive" />
                      <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                      <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                      <span className="ml-2 text-primary font-bold">
                        TAYYABA_WORKSPACE_3D.EXE
                      </span>
                    </div>
                    <span className="text-muted-foreground">60 FPS · WEBGL</span>
                  </div>

                  <TayyabaPortfolioReel
                    profile={profile}
                    skills={skills}
                    projects={projects}
                  />
                </div>
                {/* 3D Monitor Pedestal */}
                <div className="mx-auto h-4 w-28 bg-gradient-to-b from-primary/40 to-primary/10 border-x border-primary/40" />
                <div className="mx-auto h-2 w-48 rounded-full bg-primary/40 shadow-[0_0_20px_rgba(11,217,139,0.5)]" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ANIMATED CONTINUOUS CYBER MARQUEE RIBBON */}
      <div className="relative z-10 overflow-hidden border-y border-primary/30 bg-card/90 py-3.5 backdrop-blur">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-10 whitespace-nowrap"
        >
          {[...TECH_MARQUEE_ITEMS, ...TECH_MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 text-xs font-mono font-bold tracking-wider text-foreground"
            >
              <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_#0bd98b]" />
              <span>{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </>
  );
}