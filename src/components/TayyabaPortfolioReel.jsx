import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GENERATED_SHOWCASE_VIDEO_URL } from "@/data/initialPortfolioData";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Building2,
  CheckCircle2,
  Code2,
  Download,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Maximize2,
  Pause,
  Phone,
  Play,
  RotateCcw,
  Sparkles,
  Video,
} from "lucide-react";

const REEL_SCENES = [
  {
    id: "hook",
    duration: 4500,
    tag: "01 / THE ASK",
    title: "When a Client Asks for Your Portfolio...",
  },
  {
    id: "identity",
    duration: 5500,
    tag: "02 / EXECUTIVE PROFILE",
    title: "Tayyaba Adnan — 20+ Years of .NET Excellence",
  },
  {
    id: "healthcare",
    duration: 6000,
    tag: "03 / GOVT HEALTHCARE SYSTEMS",
    title: "HISDU — Government of Punjab Platforms",
  },
  {
    id: "enterprise",
    duration: 5500,
    tag: "04 / KSA & TELECOM ENTERPRISE",
    title: "Saudi Binladin Group & World Call Telecom",
  },
  {
    id: "stack",
    duration: 5500,
    tag: "05 / TECHNICAL ARCHITECTURE",
    title: "Full-Stack .NET, Angular & SQL Server Mastery",
  },
  {
    id: "cta",
    duration: 5500,
    tag: "06 / COLLABORATE",
    title: "Ready for Startups, SMBs & Enterprise Systems",
  },
];

export default function TayyabaPortfolioReel({ profile }) {
  const [viewTab, setViewTab] = useState("both"); // "both" | "video" | "interactive"
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isExportingVideo, setIsExportingVideo] = useState(false);
  const videoRef = useRef(null);

  const currentScene = REEL_SCENES[sceneIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setElapsedMs((prev) => {
        if (prev + 100 >= currentScene.duration) {
          setSceneIndex((s) => (s + 1) % REEL_SCENES.length);
          return 0;
        }
        return prev + 100;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying, currentScene.duration]);

  const selectScene = useCallback((idx) => {
    setSceneIndex(idx);
    setElapsedMs(0);
  }, []);

  const restartReel = () => {
    setSceneIndex(0);
    setElapsedMs(0);
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  // Generates a real standalone .webm animated video of Tayyaba Adnan's portfolio using HTML5 Canvas + MediaRecorder
  const handleDownloadCustomVideo = async () => {
    if (typeof window === "undefined" || typeof MediaRecorder === "undefined") {
      window.open(GENERATED_SHOWCASE_VIDEO_URL, "_blank");
      return;
    }
    setIsExportingVideo(true);
    toast.info("Generating Tayyaba Adnan's animated video file (6 seconds)...");

    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1280;
      canvas.height = 720;
      const ctx = canvas.getContext("2d");

      const stream = canvas.captureStream(30);
      const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : "video/webm";
      const recorder = new MediaRecorder(stream, { mimeType });
      const chunks = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      const donePromise = new Promise((resolve) => {
        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: "video/webm" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "Tayyaba_Adnan_Animated_Portfolio.webm";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          resolve();
        };
      });

      recorder.start();

      const totalFrames = 180; // 6 seconds at 30fps
      for (let f = 0; f < totalFrames; f++) {
        const progress = f / totalFrames;
        // Deep Emerald Gradient Background
        const grad = ctx.createLinearGradient(0, 0, 1280, 720);
        grad.addColorStop(0, "#0d3524");
        grad.addColorStop(1, "#071c13");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1280, 720);

        // Animated Golden Glow Circle
        ctx.beginPath();
        ctx.arc(
          250 + Math.sin(progress * Math.PI * 2) * 140,
          200 + Math.cos(progress * Math.PI * 2) * 80,
          220,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = "rgba(230, 157, 18, 0.14)";
        ctx.fill();

        // Top Gold Accent Bar
        ctx.fillStyle = "#e69d12";
        ctx.fillRect(80, 60, 1120 * progress, 6);

        ctx.fillStyle = "#e69d12";
        ctx.font = "bold 20px sans-serif";
        ctx.fillText(
          "FOUNDER & PRINCIPAL .NET ARCHITECT · 20+ YEARS EXPERIENCE",
          80,
          115
        );

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 64px serif";
        ctx.fillText(profile.owner_name || "Tayyaba Adnan", 80, 195);

        ctx.fillStyle = "#d2e8dd";
        ctx.font = "28px sans-serif";
        ctx.fillText(
          "Healthcare MIS (HISDU) · Enterprise .NET · SQL Server & Oracle",
          80,
          245
        );

        // Animated Slide Content based on time
        if (progress < 0.34) {
          ctx.fillStyle = "rgba(255,255,255,0.1)";
          ctx.fillRect(80, 290, 1120, 280);
          ctx.fillStyle = "#e69d12";
          ctx.font = "bold 28px sans-serif";
          ctx.fillText("01 / GOVERNMENT HEALTHCARE SYSTEMS (HISDU)", 115, 345);
          ctx.fillStyle = "#ffffff";
          ctx.font = "24px sans-serif";
          ctx.fillText("• Biometric Attendance Management System (2020)", 115, 400);
          ctx.fillText("• Healthcare HRMIS Provincial Portal (2017–2018)", 115, 445);
          ctx.fillText("• DHQ & THQ Hospital Medicine Inventory MIS (2017)", 115, 490);
          ctx.fillText("• ADP Schemes MIS & GMP Pharmaceutical Audit Portal", 115, 535);
        } else if (progress < 0.67) {
          ctx.fillStyle = "rgba(255,255,255,0.1)";
          ctx.fillRect(80, 290, 1120, 280);
          ctx.fillStyle = "#e69d12";
          ctx.font = "bold 28px sans-serif";
          ctx.fillText(
            "02 / SAUDI BINLADIN GROUP (KSA) & WORLD CALL TELECOM",
            115,
            345
          );
          ctx.fillStyle = "#ffffff";
          ctx.font = "24px sans-serif";
          ctx.fillText(
            "• Jeddah Site Attendance, IT Asset Inventory & Sadeem Hotel",
            115,
            400
          );
          ctx.fillText(
            "• World Call GPS Network Alarm Monitoring & Telecom Prefix MIS",
            115,
            445
          );
          ctx.fillText(
            "• C# (96%) · ASP.NET MVC/Web Forms (96%) · SQL Server & Oracle (95%)",
            115,
            490
          );
          ctx.fillText(
            "• AngularJS / Angular 4 · Bootstrap · Crystal Reports · Full SDLC",
            115,
            535
          );
        } else {
          ctx.fillStyle = "rgba(230, 157, 18, 0.2)";
          ctx.fillRect(80, 290, 1120, 280);
          ctx.fillStyle = "#e69d12";
          ctx.font = "bold 30px sans-serif";
          ctx.fillText(
            "03 / READY FOR STARTUPS, SMBS & ENTERPRISE CONSULTING",
            115,
            355
          );
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 28px sans-serif";
          ctx.fillText(
            `Location: ${profile.location}  |  Phone: ${profile.phone}`,
            115,
            425
          );
          ctx.fillText(`Email: ${profile.email}`, 115, 480);
          ctx.fillStyle = "#e69d12";
          ctx.font = "22px sans-serif";
          ctx.fillText(
            "Turnkey Healthcare MIS Products · Custom .NET Development · Database Consulting",
            115,
            535
          );
        }

        // Footer
        ctx.fillStyle = "#9dc4b0";
        ctx.font = "20px monospace";
        ctx.fillText(
          "TAYYABA ADNAN · EXECUTIVE PORTFOLIO REEL · PAKISTAN & SAUDI ARABIA",
          80,
          655
        );

        await new Promise((r) => setTimeout(r, 33));
      }

      recorder.stop();
      await donePromise;
      toast.success("Downloaded Tayyaba_Adnan_Animated_Portfolio.webm!");
    } catch {
      window.open(GENERATED_SHOWCASE_VIDEO_URL, "_blank");
    } finally {
      setIsExportingVideo(false);
    }
  };

  const sceneProgress = Math.min(100, Math.round((elapsedMs / currentScene.duration) * 100));

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-primary/40 bg-background/95 text-foreground shadow-2xl transition-all ${
        isExpanded ? "fixed inset-4 z-50 flex flex-col justify-between p-6 overflow-y-auto" : "p-4 sm:p-5"
      }`}
    >
      {/* Top Mode & Download Bar */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
            </span>
            <span className="font-mono text-xs font-extrabold tracking-wider uppercase text-accent">
              AI Animated Portfolio Video + Reel
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleDownloadCustomVideo}
              disabled={isExportingVideo}
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1 text-[11px] font-bold text-accent-foreground shadow hover:opacity-95 transition"
            >
              {isExportingVideo ? (
                <>
                  <Loader2 className="h-3 w-3 animate-spin" /> Rendering Video...
                </>
              ) : (
                <>
                  <Download className="h-3 w-3" /> Download Video
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1 rounded-lg bg-secondary px-2.5 py-1 text-[11px] font-semibold text-foreground hover:bg-secondary/80 transition"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3 w-3 text-primary" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 text-primary" /> Play
                </>
              )}
            </button>
            <button
              type="button"
              onClick={restartReel}
              className="rounded-lg bg-secondary p-1.5 text-foreground hover:bg-secondary/80 transition"
              title="Restart Video"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsExpanded((e) => !e)}
              className="rounded-lg bg-secondary p-1.5 text-foreground hover:bg-secondary/80 transition"
              title="Fullscreen Cinema View"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Story Timeline Progress Bars */}
        <div className="grid grid-cols-6 gap-1.5">
          {REEL_SCENES.map((scene, idx) => {
            const width =
              idx < sceneIndex ? 100 : idx === sceneIndex ? sceneProgress : 0;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => selectScene(idx)}
                className="group relative h-1.5 w-full overflow-hidden rounded-full bg-secondary"
                title={scene.title}
              >
                <div
                  className="h-full bg-primary transition-all duration-100"
                  style={{ width: `${width}%` }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. REAL AI GENERATED ANIMATED MP4 VIDEO PLAYER WITH KINETIC OVERLAY */}
      <div className="relative mt-3 overflow-hidden rounded-2xl border border-accent/40 bg-black shadow-lg">
        <video
          ref={videoRef}
          src={profile.video_url || GENERATED_SHOWCASE_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          controls
          className="h-48 sm:h-56 w-full object-cover opacity-90"
        >
          Your browser does not support HTML5 video.
        </video>

        {/* Live Animated Lower-Third Overlay on the Video */}
        <div className="pointer-events-none absolute inset-x-0 bottom-10 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 py-2.5">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
                {currentScene.tag}
              </span>
              <div className="font-display text-sm sm:text-base font-bold text-white">
                {profile.owner_name} — {currentScene.title}
              </div>
            </div>
            <Badge className="bg-accent text-accent-foreground font-mono text-[10px]">
              LIVE 3D REEL
            </Badge>
          </div>
        </div>
      </div>

      {/* 2. SYNCHRONIZED MOTION-GRAPHICS SLIDE STAGE */}
      <div className="relative mt-3 min-h-[250px] flex flex-col justify-center overflow-hidden rounded-2xl border border-primary/30 bg-secondary/90 p-4 text-foreground">
        <AnimatePresence mode="wait">
          {/* SCENE 1: CLIENT CHAT HOOK */}
          {sceneIndex === 0 && (
            <motion.div
              key="scene-hook"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="space-y-3 relative z-10"
            >
              <div className="max-w-xs rounded-2xl rounded-tl-sm bg-background text-foreground p-3 shadow-lg">
                <div className="text-[10px] font-mono font-bold uppercase text-muted-foreground">
                  Client / Recruiter
                </div>
                <p className="mt-0.5 text-xs font-bold">
                  “Show me your real Healthcare MIS & .NET Enterprise portfolio.”
                </p>
              </div>

              <div className="ml-auto max-w-sm rounded-2xl rounded-tr-sm bg-accent text-accent-foreground p-3 shadow-xl">
                <div className="text-[10px] font-mono font-bold uppercase opacity-80">
                  {profile.owner_name} · Principal .NET Architect
                </div>
                <p className="mt-0.5 text-xs font-extrabold">
                  “Here are 20+ years (2005–2026) & 10+ Government Healthcare, Telecom & Enterprise systems delivered across Pakistan & Saudi Arabia!”
                </p>
              </div>
            </motion.div>
          )}

          {/* SCENE 2: EXECUTIVE IDENTITY */}
          {sceneIndex === 1 && (
            <motion.div
              key="scene-identity"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-2.5 relative z-10"
            >
              <Badge className="bg-accent text-accent-foreground font-mono text-[10px]">
                SINCE 2005 · PAKISTAN & SAUDI ARABIA
              </Badge>
              <h3 className="font-display text-2xl font-bold tracking-tight">
                {profile.owner_name}
              </h3>
              <p className="text-xs text-foreground/90">{profile.headline}</p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                {[
                  { label: "Experience", val: "20+ Years (.NET)" },
                  { label: "Education", val: "MCS & BSCS (Hons)" },
                  { label: "Gov Healthcare", val: "HISDU Punjab" },
                  { label: "KSA Enterprise", val: "Saudi Binladin Group" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-background/70 p-2.5 border border-primary/25"
                  >
                    <div className="text-[10px] font-mono uppercase text-foreground/70">
                      {item.label}
                    </div>
                    <div className="text-xs font-bold text-accent">{item.val}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* SCENE 3: GOVERNMENT HEALTHCARE SYSTEMS (HISDU) */}
          {sceneIndex === 2 && (
            <motion.div
              key="scene-healthcare"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="space-y-2 relative z-10"
            >
              <div className="flex items-center gap-1.5 text-accent text-[11px] font-mono font-bold uppercase">
                <Building2 className="h-3.5 w-3.5" />
                HISDU · Government of Punjab (2016–2026)
              </div>
              <div className="space-y-1.5">
                {[
                  "Biometric Attendance Management System (2020) — C#, Angular, SQL",
                  "Healthcare HRMIS Portal (2017–2018) — Postings, Transfers & Leave",
                  "DHQ / THQ Medicine Inventory MIS (2017) — Hospital Stock Portal",
                  "ADP Schemes MIS, GMP Audit & Prescription Systems",
                ].map((sys) => (
                  <div
                    key={sys}
                    className="rounded-lg bg-background/70 px-3 py-2 border border-primary/25 text-xs font-semibold flex items-center justify-between gap-2"
                  >
                    <span>{sys}</span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* SCENE 4: SAUDI BINLADIN GROUP & WORLD CALL TELECOM */}
          {sceneIndex === 3 && (
            <motion.div
              key="scene-enterprise"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-2.5 relative z-10"
            >
              <div className="flex items-center gap-1.5 text-accent text-[11px] font-mono font-bold uppercase">
                <Globe className="h-3.5 w-3.5" />
                International & Telecom Enterprise Systems
              </div>
              <div className="rounded-xl bg-background/70 p-3 border border-accent/40">
                <div className="text-[11px] font-mono text-accent font-bold">
                  SAUDI BINLADIN GROUP · JEDDAH (2012–2015)
                </div>
                <div className="text-xs font-bold mt-0.5">
                  Site Attendance, IT Asset Inventory & Sadeem Hotel Portal
                </div>
              </div>
              <div className="rounded-xl bg-background/70 p-3 border border-primary/30">
                <div className="text-[11px] font-mono text-accent font-bold">
                  WORLD CALL TELECOM · OMAN TELECOM CO. (2008–2012)
                </div>
                <div className="text-xs font-bold mt-0.5">
                  GPS Network Alarm Monitoring, Helpdesk & Telecom Prefix MIS
                </div>
              </div>
            </motion.div>
          )}

          {/* SCENE 5: TECH STACK ANIMATED BARS */}
          {sceneIndex === 4 && (
            <motion.div
              key="scene-stack"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-2.5 relative z-10"
            >
              <div className="flex items-center gap-1.5 text-accent text-[11px] font-mono font-bold uppercase">
                <Code2 className="h-3.5 w-3.5" />
                Production-Tested Technical Stack
              </div>
              <div className="space-y-2">
                {[
                  { name: "C#, ASP.NET MVC, Web Forms & ADO.NET", pct: 96 },
                  { name: "SQL Server, Oracle, Stored Procs & Triggers", pct: 95 },
                  { name: "AngularJS, Angular 4, JS, jQuery & Bootstrap", pct: 91 },
                  { name: "Requirements, Use-Case Modeling & Crystal Reports", pct: 95 },
                ].map((bar) => (
                  <div key={bar.name} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold">
                      <span>{bar.name}</span>
                      <span className="font-mono text-accent">{bar.pct}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-primary-foreground/15 overflow-hidden">
                      <div
                        style={{ width: `${bar.pct}%` }}
                        className="h-full bg-accent rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* SCENE 6: CALL TO ACTION */}
          {sceneIndex === 5 && (
            <motion.div
              key="scene-cta"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-2.5 text-center relative z-10"
            >
              <h3 className="font-display text-xl font-bold text-accent">
                Let’s Build Your Next Enterprise System
              </h3>
              <p className="text-xs text-foreground/90">
                Turnkey Healthcare MIS Products · Custom .NET Development · Database Consulting
              </p>
              <div className="rounded-xl bg-background/70 p-3 border border-primary/30 text-xs space-y-1">
                <div className="font-bold">{profile.owner_name}</div>
                <div className="flex flex-wrap items-center justify-center gap-3 text-foreground/90">
                  <span>{profile.phone}</span>
                  <span>·</span>
                  <span>{profile.email}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Scene Selector Pills */}
      <div className="flex items-center justify-between gap-1.5 pt-2.5 overflow-x-auto">
        {REEL_SCENES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => selectScene(idx)}
            className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold transition shrink-0 ${
              idx === sceneIndex
                ? "bg-primary text-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            Scene 0{idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
}