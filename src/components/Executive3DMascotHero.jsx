import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import Interactive3DAvatarCanvas from "@/components/Interactive3DAvatarCanvas";
import {
  Activity,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Pause,
  Plus,
  ShieldCheck,
  Sparkles,
  Upload,
  Video,
  Volume2,
} from "lucide-react";

const THREE_EXECUTIVE_PILLARS = [
  {
    num: "PILLAR 01",
    title: "Full-Stack Platform & Healthcare MIS Engineering",
    subtitle: "C# · ASP.NET MVC · SQL Server · Oracle · Angular · FHIR/HL7 · Next.js",
    icon: Code2,
    description:
      "20+ years architecting fault-tolerant government healthcare (HISDU Punjab), enterprise (Saudi Binladin Group KSA, World Call), and commercial SaaS platforms—powering VizMedCare 360° CareFlow (vizmedcare.com), VizPharma 360° Cold-Chain OS (vizpharma.com), and VizSehat (vizsehat.com).",
    highlights: [
      "VizMedCare 360° CareFlow: 8 connected hospital workspaces, Gemini AI Hub & PHC/MSDS readiness",
      "VizPharma 360° Cloud OS: 2°C–8°C cold-chain telemetry, FEFO expiry control & SAR/AED/USD Send Care Home",
      "High-volume SQL Server, Oracle & PostgreSQL schemas, stored procedures, triggers & Crystal Reports",
    ],
  },
  {
    num: "PILLAR 02",
    title: "Managing Direction & C-Level Technical Advisory",
    subtitle: "VizPro Solutions (vizprosolutions.com) · Strategy, Compliance & QA Governance",
    icon: Briefcase,
    description:
      "As Managing Director of VizPro Solutions, I align hospital MD/MS leaders, pharmacy chains, and enterprise CTOs with clear-scope software delivery, regulatory readiness, and 100% clinician/owner acceptance verification.",
    highlights: [
      "One Commercial Front Door (vizprosolutions.com) + One Engineering Backbone (viztechsol.com)",
      "Regional Regulatory Architecture: Pakistan (PHC/SHCC/DRAP/FBR), KSA (PDPL/NPHIES) & UAE Health ICT",
      "End-to-end SDLC leadership: requirements discovery, use-case modeling & multi-disciplinary team direction",
    ],
  },
  {
    num: "PILLAR 03",
    title: "Enterprise Asset & Systems Modernization (IBM Maximo / MAS)",
    subtitle: "VizTech Solutions (viztechsol.com) · IBM Maximo MAS & Executive BI",
    icon: ShieldCheck,
    description:
      "In partnership with Practice Lead & IBM Champion Adnan Sheeraz, we deliver SaaS/PaaS/IaaS cloud infrastructure, IBM Maximo 7.6 to MAS migrations, native Bio-Med Desk workflows, and Cognos / Power BI / Tableau analytics.",
    highlights: [
      "Medical & Plant Asset Registry: CT, MRI, Ventilators, Dialysis, Chillers & Critical Utilities",
      "Risk-Based PM vs AEM Maintenance Scheduling & FDA 21 CFR Part 11 / JCI / ECRI Audit Trails",
      "VizCatalyst Executive KPIs across IBM Cognos, Microsoft Power BI, Tableau & Crystal Reports",
    ],
  },
];

const ORBIT_BADGES = [
  { label: "Healthcare SaaS · VizMedCare 360°", pos: "top-4 left-3" },
  { label: "Cold-Chain ERP · VizPharma 360°", pos: "top-14 right-3" },
  { label: "MAS & Cloud · VizTechSol", pos: "bottom-20 left-3" },
  { label: "C-Level MD Strategy · VizPro", pos: "bottom-8 right-3" },
];

export default function Executive3DMascotHero({
  persona,
  customAvatarUrl,
  onUploadClick,
  onOpenEditor,
}) {
  const avatarSrc = customAvatarUrl || persona.avatarUrl;
  const audioRef = useRef(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  // 3D viewport mode: "webgl-3d" (Interactive Three.js 3D Executive Scene), "pixar-3d" (3D Pixar Animated Character), or "video-3d" (Live 3D Video)
  const [viewportMode, setViewportMode] = useState("webgl-3d");
  const [activeStation, setActiveStation] = useState(0);
  const [nodStatus, setNodStatus] = useState(
    "Interactive 3D Executive Avatar · Tracking Cursor & Ready"
  );

  const toggleIntroAudio = () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    if (isPlayingAudio) {
      audioEl.pause();
      setIsPlayingAudio(false);
    } else {
      audioEl.play().catch(() => {});
      setIsPlayingAudio(true);
    }
  };

  const triggerConfidentNod = (stationKey, message) => {
    setActiveStation(stationKey);
    setNodStatus(message);
  };

  return (
    <section className="relative overflow-hidden py-8 sm:py-12">
      {/* Embedded Studio Voiceover Audio */}
      <audio
        ref={audioRef}
        src={persona.audioUrl}
        preload="auto"
        onEnded={() => setIsPlayingAudio(false)}
      />

      {/* Subtle Giant PORTFOLIO Outline Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-2 z-0 flex justify-center overflow-hidden opacity-70"
      >
        <span className="outline-portfolio-watermark font-display text-[17vw] font-extrabold uppercase tracking-tighter leading-none whitespace-nowrap">
          PORTFOLIO
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* ===================================================================
            HERO SECTION — THE 3D EXECUTIVE MASCOT (Asymmetrical Split)
        ==================================================================== */}
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          {/* LEFT CONTENT: Managing Director & Principal Full-Stack Consultant */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6 rounded-[2.25rem] border border-border bg-card/95 p-6 sm:p-10 shadow-[0_12px_40px_rgb(0,0,0,0.06)] backdrop-blur-xl"
          >
            {/* Executive Tag */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/40 bg-secondary px-4 py-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-primary">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
              </span>
              <span>
                MANAGING DIRECTOR • PRINCIPAL CONSULTANT • SOFTWARE ARCHITECT
              </span>
            </div>

            {/* Power Headline */}
            <div className="space-y-2">
              <p className="font-serif-italic text-xl sm:text-2xl text-primary">
                {persona.name} — Managing Director @ VizPro Solutions &amp; VizTech Solutions
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.08]">
                I Bridge High-Level Business Strategy with{" "}
                <span className="text-primary">
                  Mission-Critical Full-Stack Engineering.
                </span>
              </h1>
            </div>

            {/* Executive Summary */}
            <p className="text-xs sm:text-base text-muted-foreground leading-relaxed">
              Directing scalable healthcare &amp; enterprise software operations (
              <strong className="text-foreground">vizprosolutions.com</strong>,{" "}
              <strong className="text-foreground">vizmedcare.com</strong>,{" "}
              <strong className="text-foreground">viztechsol.com</strong>,{" "}
              <strong className="text-foreground">vizpharma.com</strong>), architecting fault-tolerant{" "}
              <strong className="text-foreground">
                C#, ASP.NET MVC, SQL Server, Oracle &amp; Angular
              </strong>{" "}
              infrastructure (20+ years across HISDU Punjab, Saudi Binladin Group KSA &amp; World Call), and delivering{" "}
              <strong className="text-foreground">IBM Maximo MAS</strong> &amp; Executive BI across Pakistan, Saudi Arabia, and the UAE.
            </p>

            {/* High-Ticket CTAs (Triggers Confident Avatar Nod on Click) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#contact-section"
                onClick={() =>
                  triggerConfidentNod(
                    5,
                    "Executive Nod: Ready for Q1 Enterprise Advisory & Full-Stack Delivery!"
                  )
                }
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-xs sm:text-sm font-extrabold text-primary-foreground shadow-[0_8px_28px_rgba(16,185,129,0.35)] hover:opacity-90 transition"
              >
                <Calendar className="h-4 w-4" />
                Retain as Consultant / Schedule Call
              </a>

              <a
                href="#gallery-section"
                onClick={() =>
                  triggerConfidentNod(
                    3,
                    "Presenting VizMedCare 360°, VizPharma 360°, VizTechSol & HISDU Case Studies!"
                  )
                }
                className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-secondary px-5 py-3.5 text-xs sm:text-sm font-bold text-foreground hover:bg-primary hover:text-primary-foreground transition"
              >
                View Architectural Case Studies
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => {
                  toggleIntroAudio();
                  triggerConfidentNod(
                    0,
                    "Playing Tayyaba Adnan's Executive Engineering Voiceover!"
                  );
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-xs font-bold transition ${
                  isPlayingAudio
                    ? "bg-primary text-primary-foreground animate-pulse"
                    : "border border-border bg-card text-primary hover:border-primary"
                }`}
              >
                {isPlayingAudio ? (
                  <>
                    <Pause className="h-3.5 w-3.5" /> Pause Audio
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5" /> Voiceover Intro
                  </>
                )}
              </button>
            </div>

            {/* Live Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border">
              <div className="rounded-2xl bg-secondary/70 p-3">
                <div className="font-display text-lg sm:text-xl font-extrabold text-primary">
                  20+ Yrs
                </div>
                <div className="text-[11px] font-semibold text-muted-foreground">
                  .NET, SQL &amp; MIS Leadership
                </div>
              </div>
              <div className="rounded-2xl bg-secondary/70 p-3">
                <div className="font-display text-lg sm:text-xl font-extrabold text-primary">
                  99.98%
                </div>
                <div className="text-[11px] font-semibold text-muted-foreground">
                  VizMedCare 360° Uptime
                </div>
              </div>
              <div className="rounded-2xl bg-secondary/70 p-3">
                <div className="font-display text-lg sm:text-xl font-extrabold text-primary">
                  4 Ventures
                </div>
                <div className="text-[11px] font-semibold text-muted-foreground">
                  VizMedCare · Pharma · Sehat · BI
                </div>
              </div>
              <div className="rounded-2xl bg-secondary/70 p-3">
                <div className="font-display text-lg sm:text-xl font-extrabold text-primary">
                  PK · KSA · UAE
                </div>
                <div className="text-[11px] font-semibold text-muted-foreground">
                  PHC, DRAP, NPHIES &amp; JCI
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT 3D VIEWPORT: WebGL Three.js 3D Executive Mascot + 3D Pixar + Live Video Switcher */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-[2.25rem] border-2 border-primary/40 bg-card/95 p-5 shadow-[0_14px_45px_rgba(16,185,129,0.14)] backdrop-blur-xl"
          >
            {/* Top Bar inside 3D Viewport */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-primary">
                3D EXECUTIVE VIEWPORT
              </span>

              <div className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary p-1">
                <button
                  type="button"
                  onClick={() => setViewportMode("webgl-3d")}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold transition ${
                    viewportMode === "webgl-3d"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  Interactive 3D Scene
                </button>
                <button
                  type="button"
                  onClick={() => setViewportMode("pixar-3d")}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold transition ${
                    viewportMode === "pixar-3d"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  3D Pixar Avatar
                </button>
                <button
                  type="button"
                  onClick={() => setViewportMode("video-3d")}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold transition ${
                    viewportMode === "video-3d"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  <Video className="h-3 w-3" />
                  3D Video
                </button>
              </div>
            </div>

            {/* Viewport Container with Orbiting Glass Badges */}
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-primary/30 bg-secondary/50">
              {viewportMode === "webgl-3d" && (
                <Interactive3DAvatarCanvas
                  activeStation={activeStation}
                  fallbackImageUrl={avatarSrc}
                />
              )}

              {viewportMode === "pixar-3d" && (
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-full w-full items-center justify-center p-2"
                >
                  <Image
                    src={avatarSrc}
                    alt={`${persona.name} — 3D Animated Executive Avatar`}
                    className="h-full w-full rounded-2xl object-cover object-top"
                  />
                </motion.div>
              )}

              {viewportMode === "video-3d" && (
                <video
                  src={persona.avatarVideoUrl}
                  autoPlay
                  loop
                  muted={!isPlayingAudio}
                  playsInline
                  controls
                  className="h-full w-full object-cover"
                />
              )}

              {/* Floating Glass Badges Orbiting the Avatar */}
              {ORBIT_BADGES.map((b, idx) => (
                <motion.div
                  key={b.label}
                  animate={{ y: [0, idx % 2 === 0 ? -6 : 6, 0] }}
                  transition={{
                    duration: 2.8 + idx * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`pointer-events-none absolute ${b.pos} z-20 rounded-xl border border-primary/40 bg-card/90 px-2.5 py-1 font-mono text-[10px] font-extrabold text-primary shadow-md backdrop-blur`}
                >
                  {b.label}
                </motion.div>
              ))}
            </div>

            {/* Bottom Reaction & Controls Bar */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border">
              <span className="font-mono text-[10px] font-bold text-primary truncate max-w-[240px]">
                {nodStatus}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onOpenEditor}
                  className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-[10px] font-bold text-primary hover:bg-primary hover:text-primary-foreground transition"
                >
                  <Plus className="h-3 w-3" /> + Skills
                </button>
                <button
                  type="button"
                  onClick={onUploadClick}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[10px] font-bold text-foreground hover:border-primary"
                >
                  <Upload className="h-3 w-3 text-primary" /> Swap
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ===================================================================
            SECTION 3: THREE PILLARS OF OPERATION (Interactive Bento Grid)
        ==================================================================== */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
                EXECUTIVE ARCHITECTURE // THREE PILLARS OF OPERATION
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-foreground">
                Strategy, Full-Stack Engineering &amp; Asset Intelligence
              </h2>
            </div>
            <span className="font-mono text-xs font-bold text-muted-foreground">
              VizPro Solutions · VizTech Solutions · 20+ Years Engineering
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {THREE_EXECUTIVE_PILLARS.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <motion.div
                  key={pillar.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="flex flex-col justify-between rounded-[2rem] border border-border bg-card p-6 sm:p-7 shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:border-primary/60 transition"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-primary/30 bg-secondary px-3 py-1 font-mono text-[11px] font-extrabold text-primary">
                        {pillar.num}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                        <IconComp className="h-5 w-5" />
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-extrabold text-foreground leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] font-bold text-primary">
                        {pillar.subtitle}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {pillar.description}
                    </p>

                    <ul className="space-y-2 pt-2 border-t border-border">
                      {pillar.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs font-semibold text-foreground"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}