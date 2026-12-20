import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import {
  ArrowRight,
  Award,
  Calendar,
  Linkedin,
  MessageCircle,
  Pause,
  Play,
  Plus,
  Sparkles,
  Upload,
  Video,
  Volume2,
} from "lucide-react";

export default function Hero({
  persona,
  customAvatarUrl,
  onUploadClick,
  onOpenEditor,
  extraSkills = [],
}) {
  const avatarSrc = customAvatarUrl || persona.avatarUrl;
  const audioRef = useRef(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  // Show animated 3D avatar mode: "pixar-animated" (3D Pixar cartoon with live motion badges) or "video-loop" (Live 3D Video loop)
  const [avatarMode, setAvatarMode] = useState("pixar-animated");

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

  // Combine default '+' checklist with any newly added user skills
  const checklistItems = [
    ...persona.checklist,
    ...extraSkills
      .filter((s) => !persona.checklist.includes(s.name))
      .slice(0, 3)
      .map((s) => s.name),
  ];

  return (
    <section className="relative overflow-hidden bg-background pt-8 pb-20 sm:pt-12 sm:pb-24">
      {/* Embedded Hidden MP3 Audio Element for Hero Voiceover */}
      <audio
        ref={audioRef}
        src={persona.audioUrl}
        preload="auto"
        onEnded={() => setIsPlayingAudio(false)}
      />

      {/* ===================================================================
          ENORMOUS HOLLOW OUTLINE WATERMARK: "PORTFOLIO" SPANNING FULL WIDTH
      ==================================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-10 sm:top-14 z-0 flex justify-center overflow-hidden"
      >
        <span className="outline-portfolio-watermark font-display text-[17.5vw] font-extrabold uppercase tracking-tighter leading-none whitespace-nowrap">
          PORTFOLIO
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Status Pill */}
        <div className="flex justify-center lg:justify-start mb-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/35 bg-secondary px-4 py-1.5 text-xs font-bold text-primary shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
            </span>
            <span>{persona.topBadge}</span>
          </div>
        </div>

        {/* 3-Column Magazine + Enterprise Architect Layout */}
        <div className="grid gap-8 lg:grid-cols-12 items-center pt-2">
          {/* LEFT CONTENT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 space-y-5 order-2 lg:order-1"
          >
            <div>
              <p className="font-serif-italic text-2xl sm:text-3xl text-primary">
                Hi! I am {persona.name}
              </p>
              <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.08]">
                {persona.headline}
              </h1>
            </div>

            {/* Professional Title Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-secondary px-3.5 py-1 text-[11px] font-bold text-primary">
              <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>{persona.roleTitle}</span>
            </div>

            {/* Neumorphic / Soft Rounded "Summary" Card + Embedded Voiceover Audio Player */}
            <div className="rounded-3xl border border-border bg-card/95 p-5 shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">
                  Architecture Overview
                </span>
                <button
                  type="button"
                  onClick={toggleIntroAudio}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold transition shadow-sm ${
                    isPlayingAudio
                      ? "bg-primary text-primary-foreground animate-pulse"
                      : "border border-primary/40 bg-secondary text-primary hover:bg-primary hover:text-primary-foreground"
                  }`}
                >
                  {isPlayingAudio ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      Pause Audio
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" />
                      Play Audio Intro
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                {persona.subHeadline || persona.summary}
              </p>
            </div>

            {/* Primary & Secondary Action Row */}
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#contact-section"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs sm:text-sm font-extrabold text-primary-foreground shadow-[0_8px_25px_rgba(16,185,129,0.3)] hover:opacity-90 transition"
              >
                <Calendar className="h-4 w-4" />
                Schedule Discovery Call
              </a>
              <a
                href="#gallery-section"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-3 text-xs font-bold text-foreground hover:border-primary hover:text-primary transition"
              >
                Explore Case Studies
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* CENTERPIECE: Animated 3D Pixar Character Avatar + Live Video Loop Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-4 flex flex-col items-center justify-center order-1 lg:order-2 relative"
          >
            {/* Floating Mode Toggle: "3D Pixar Animated Avatar" vs "Live 3D Video Loop" */}
            <div className="mb-3 z-20 flex items-center gap-1.5 rounded-full border border-primary/40 bg-card/95 p-1 shadow-md backdrop-blur">
              <button
                type="button"
                onClick={() => setAvatarMode("pixar-animated")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-extrabold transition ${
                  avatarMode === "pixar-animated"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                <Sparkles className="h-3 w-3" />
                3D Animated Avatar
              </button>
              <button
                type="button"
                onClick={() => setAvatarMode("video-loop")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-extrabold transition ${
                  avatarMode === "video-loop"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                <Video className="h-3 w-3" />
                Live 3D Video
              </button>
            </div>

            <motion.div
              animate={{
                y: [0, -14, 0],
                rotateZ: [0, 1.2, 0, -1.2, 0],
              }}
              transition={{
                duration: 4.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full max-w-[360px] sm:max-w-[400px] flex flex-col items-center"
            >
              {/* Animated Pulsing Emerald Aura Behind 3D Avatar */}
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.6, 0.35] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-6 rounded-full bg-primary/20 blur-2xl"
              />

              {avatarMode === "video-loop" ? (
                <div className="relative w-full overflow-hidden rounded-[2.5rem] border-2 border-primary/50 bg-black shadow-[0_20px_60px_rgba(16,185,129,0.22)]">
                  <video
                    src={persona.avatarVideoUrl}
                    autoPlay
                    loop
                    muted={!isPlayingAudio}
                    playsInline
                    controls
                    className="h-[430px] sm:h-[470px] w-full object-cover"
                  />
                </div>
              ) : (
                <div className="relative w-full overflow-hidden rounded-b-[3rem]">
                  <Image
                    src={avatarSrc}
                    alt={`${persona.name} — 3D Pixar Animated Software Engineer Avatar`}
                    className="h-[430px] sm:h-[470px] w-full object-cover object-top mix-blend-multiply dark:mix-blend-normal"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background to-transparent" />

                  {/* Floating Animated Code Orbit Badges around the 3D Avatar */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity }}
                    className="absolute top-6 left-3 rounded-2xl border border-primary/40 bg-card/95 px-3 py-1.5 font-mono text-[11px] font-extrabold text-primary shadow-lg backdrop-blur"
                  >
                    C# · .NET MVC
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity }}
                    className="absolute top-12 right-3 rounded-2xl border border-primary/40 bg-card/95 px-3 py-1.5 font-mono text-[11px] font-extrabold text-primary shadow-lg backdrop-blur"
                  >
                    SQL · HISDU MIS
                  </motion.div>

                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="absolute bottom-14 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full border border-primary/50 bg-card/95 px-4 py-1 text-xs font-extrabold text-primary shadow-xl backdrop-blur whitespace-nowrap"
                  >
                    <Award className="h-3.5 w-3.5 text-primary" />
                    <span>{persona.experienceBadge || "20+ Years Software Engineering"}</span>
                  </motion.div>
                </div>
              )}

              {/* Subtle Floating Upload / Swap "/public/hero-avatar.png" Pill */}
              <button
                type="button"
                onClick={onUploadClick}
                className="-mt-4 relative z-20 inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-card px-4 py-1.5 text-[11px] font-bold text-foreground shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:bg-primary hover:text-primary-foreground transition whitespace-nowrap"
              >
                <Upload className="h-3 w-3 text-primary" />
                Swap /hero-avatar.png
              </button>
            </motion.div>
          </motion.div>

          {/* RIGHT CONTENT COLUMN: '+' Bullet Checklist of Core Engineering & VizPro Capabilities */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-4 space-y-5 order-3 lg:pl-4"
          >
            <div className="rounded-3xl border border-border bg-card/95 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">
                  Core Engineering Stack
                </span>
                <button
                  type="button"
                  onClick={onOpenEditor}
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" /> Add / Edit
                </button>
              </div>

              <ul className="space-y-3">
                {checklistItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-xs sm:text-sm font-bold text-foreground"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 font-mono text-sm font-extrabold text-primary border border-primary/30">
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social / Direct Pill Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/923204184342"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs sm:text-sm font-bold text-primary-foreground shadow-[0_8px_25px_rgba(16,185,129,0.28)] hover:opacity-90 transition"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{persona.socialHandle}</span>
              </a>

              <a
                href="https://www.linkedin.com/in/tayyaba-adnan-enterprise"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-secondary px-4 py-2.5 text-xs font-bold text-foreground hover:bg-primary hover:text-primary-foreground transition"
              >
                <Linkedin className="h-4 w-4 text-primary" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Trust Strip */}
        <div className="mt-10 rounded-2xl border border-border bg-secondary/70 px-5 py-3.5 text-center font-mono text-xs font-semibold text-muted-foreground">
          {persona.trustStrip}
        </div>
      </div>
    </section>
  );
}