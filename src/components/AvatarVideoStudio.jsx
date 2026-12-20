import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AVATAR_IMAGE_URL, AVATAR_VIDEO_URL } from "@/data/initialPortfolioData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  Briefcase,
  CheckCircle2,
  Code2,
  Download,
  Film,
  Layers,
  Loader2,
  Maximize2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  User,
  Video,
  Volume2,
  VolumeX,
  Wand2,
} from "lucide-react";

const VIDEO_SCENES = [
  {
    id: "intro",
    label: "1. Avatar Intro",
    badge: "FOUNDER & PRINCIPAL ARCHITECT",
    caption:
      "Hi, I'm Tayyaba Adnan — 20+ Years building Healthcare MIS & Enterprise .NET Systems across Pakistan & Saudi Arabia.",
  },
  {
    id: "skills",
    label: "2. Skills Orbit",
    badge: "CORE TECH & ENGINEERING STACK",
    caption:
      "Full-stack mastery in C#, ASP.NET MVC, Angular, SQL Server, Oracle & Crystal Reports.",
  },
  {
    id: "business",
    label: "3. My Business",
    badge: "PRODUCTS · TECH DEV · CONSULTING",
    caption:
      "Delivering Turnkey Software Products, Custom .NET Development & IT Consulting for Startups, SMBs & Large Enterprises.",
  },
  {
    id: "projects",
    label: "4. Top Projects",
    badge: "10+ GOVT & ENTERPRISE SYSTEMS",
    caption:
      "Creator of HISDU Biometric Attendance, Healthcare HRMIS, DHQ/THQ Medicine Inventory, Saudi Binladin & World Call Systems.",
  },
];

// Orbit positions around the 3D Avatar inside the Video Player
const ORBIT_SLOTS = [
  { top: "10%", left: "4%" },
  { top: "10%", right: "4%" },
  { top: "34%", left: "3%" },
  { top: "34%", right: "3%" },
  { top: "58%", left: "4%" },
  { top: "58%", right: "4%" },
  { top: "78%", left: "8%" },
  { top: "78%", right: "8%" },
];

export default function AvatarVideoStudio({
  profile,
  skills = [],
  projects = [],
  onSaveProfile,
  onAddSkill,
  onDeleteSkill,
  onExportStandalone,
}) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [avatarMode, setAvatarMode] = useState("video"); // "video" | "avatar3d"
  const [layoutStyle, setLayoutStyle] = useState("orbit"); // "orbit" | "cards"
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  // Editor Panel Tabs: "skills" | "business" | "avatar"
  const [editorTab, setEditorTab] = useState("skills");
  const [quickSkillName, setQuickSkillName] = useState("");
  const [quickSkillPct, setQuickSkillPct] = useState(95);
  const [quickSkillCat, setQuickSkillCat] = useState("Application Development");

  // Editable Video Script / Business Headline
  const [customTagline, setCustomTagline] = useState(
    profile.headline ||
      "Founder & Principal Software Architect | Healthcare, MIS & Enterprise Applications"
  );
  const [businessPitch, setBusinessPitch] = useState(
    "Turnkey Software Products (HRMIS, Biometric, Inventory) · Custom .NET Development · Business Consulting for Startups, Chhotay Businesses & Bari Companies"
  );

  const videoRef = useRef(null);
  const currentScene = VIDEO_SCENES[sceneIdx];

  // Auto-advance scenes while playing
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % VIDEO_SCENES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Optional Web Speech API voiceover for the Avatar
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!voiceEnabled || !isPlaying) {
      window.speechSynthesis.cancel();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(currentScene.caption);
    utterance.rate = 1.0;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
    return () => window.speechSynthesis.cancel();
  }, [sceneIdx, voiceEnabled, isPlaying, currentScene.caption]);

  const handleQuickAddSkill = async (e) => {
    e.preventDefault();
    if (!quickSkillName.trim()) {
      toast.error("Skill ka naam likhein (e.g. .NET Core, Power BI, Azure)");
      return;
    }
    await onAddSkill({
      name: quickSkillName.trim(),
      category: quickSkillCat,
      proficiency: Number(quickSkillPct) || 92,
      evidence: "Added via Live Avatar Video Studio",
    });
    setQuickSkillName("");
    setSceneIdx(1); // Jump to Skills Orbit scene so user sees it immediately
    toast.success(`"${quickSkillName}" Avatar Video mein add ho gaya!`);
  };

  const handleSaveVideoText = async () => {
    await onSaveProfile({
      headline: customTagline,
      founder_positioning: businessPitch,
    });
    toast.success("Avatar Video headline aur business info update ho gayi!");
  };

  // Render & Download real .webm Animated Video with Avatar + Current Skills + Business Info
  const handleDownloadEditedVideo = async () => {
    if (typeof window === "undefined" || typeof MediaRecorder === "undefined") {
      window.open(AVATAR_VIDEO_URL, "_blank");
      return;
    }
    setIsRecording(true);
    toast.info("Aapki customized Avatar + Skills Video render ho rahi hai (6s)...");

    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1280;
      canvas.height = 720;
      const ctx = canvas.getContext("2d");

      // Load Avatar Image for Canvas rendering
      const avatarImg = new window.Image();
      avatarImg.crossOrigin = "anonymous";
      avatarImg.src = profile.profile_image_url || AVATAR_IMAGE_URL;
      await new Promise((res) => {
        avatarImg.onload = res;
        avatarImg.onerror = res;
      });

      const stream = canvas.captureStream(30);
      const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : "video/webm";
      const recorder = new MediaRecorder(stream, { mimeType });
      const chunks = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      const finished = new Promise((resolve) => {
        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: "video/webm" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "Tayyaba_Adnan_Avatar_Portfolio_Video.webm";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          resolve();
        };
      });

      recorder.start();

      const visibleSkills = skills.slice(0, 8);
      const totalFrames = 180;

      for (let f = 0; f < totalFrames; f++) {
        const p = f / totalFrames;
        // Dark Cyber Studio Background
        const grad = ctx.createLinearGradient(0, 0, 1280, 720);
        grad.addColorStop(0, "#050b16");
        grad.addColorStop(1, "#091e1a");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1280, 720);

        // Glowing Radar Rings behind Avatar
        ctx.strokeStyle = "rgba(11, 217, 139, 0.25)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(640, 330, 150 + Math.sin(p * Math.PI * 4) * 12, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = "rgba(8, 200, 248, 0.2)";
        ctx.beginPath();
        ctx.arc(640, 330, 220 + Math.cos(p * Math.PI * 4) * 15, 0, Math.PI * 2);
        ctx.stroke();

        // Draw Center 3D Avatar Circle
        if (avatarImg.complete && avatarImg.naturalWidth > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(640, 310, 125, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(avatarImg, 515, 185, 250, 250);
          ctx.restore();
        }
        ctx.strokeStyle = "#0bd98b";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(640, 310, 125, 0, Math.PI * 2);
        ctx.stroke();

        // Draw Orbiting Skills around the Avatar
        visibleSkills.forEach((sk, idx) => {
          const angle = (idx / visibleSkills.length) * Math.PI * 2 + p * 1.4;
          const rx = 360;
          const ry = 175;
          const sx = 640 + Math.cos(angle) * rx - 115;
          const sy = 310 + Math.sin(angle) * ry - 24;

          ctx.fillStyle = "rgba(13, 25, 42, 0.92)";
          ctx.strokeStyle = "#08c8f8";
          ctx.lineWidth = 2;
          ctx.fillRect(sx, sy, 230, 48);
          ctx.strokeRect(sx, sy, 230, 48);

          ctx.fillStyle = "#0bd98b";
          ctx.font = "bold 15px sans-serif";
          ctx.fillText(
            `${sk.name.slice(0, 22)} (${sk.proficiency || 90}%)`,
            sx + 12,
            sy + 30
          );
        });

        // Header Name & Title
        ctx.fillStyle = "#0bd98b";
        ctx.font = "bold 20px monospace";
        ctx.fillText(
          "TAYYABA ADNAN · 3D AVATAR PORTFOLIO & BUSINESS SHOWCASE",
          60,
          52
        );

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 36px sans-serif";
        ctx.fillText(customTagline.slice(0, 62), 60, 98);

        // Bottom Business Banner
        ctx.fillStyle = "rgba(11, 217, 139, 0.14)";
        ctx.fillRect(60, 565, 1160, 115);
        ctx.fillStyle = "#08c8f8";
        ctx.font = "bold 20px sans-serif";
        ctx.fillText(
          "BUSINESS SOLUTIONS: STARTUPS · CHHOTAY BUSINESSES (SMBS) · BARI COMPANIES",
          85,
          602
        );
        ctx.fillStyle = "#ffffff";
        ctx.font = "21px sans-serif";
        ctx.fillText(businessPitch.slice(0, 88), 85, 636);
        ctx.fillStyle = "#0bd98b";
        ctx.font = "bold 19px monospace";
        ctx.fillText(
          `Contact: ${profile.phone}  |  ${profile.email}  |  ${profile.location}`,
          85,
          666
        );

        await new Promise((r) => setTimeout(r, 33));
      }

      recorder.stop();
      await finished;
      toast.success("Downloaded Tayyaba_Adnan_Avatar_Portfolio_Video.webm!");
    } catch {
      window.open(AVATAR_VIDEO_URL, "_blank");
    } finally {
      setIsRecording(false);
    }
  };

  const orbitSkills = skills.slice(0, 8);

  return (
    <section className="relative z-10 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Clean Title Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3.5 py-1 font-mono text-xs font-bold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              INTERACTIVE 3D AVATAR VIDEO & SKILLS STUDIO
            </div>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
              {profile.owner_name} — Animated Avatar Portfolio
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              onClick={handleDownloadEditedVideo}
              disabled={isRecording}
              className="gap-1.5 font-bold shadow-[0_0_20px_rgba(11,217,139,0.35)]"
            >
              {isRecording ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Rendering Video...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" /> Download Edited Video (.webm)
                </>
              )}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={onExportStandalone}
              className="gap-1.5 text-xs border-primary/40"
            >
              <Download className="h-3.5 w-3.5 text-primary" />
              Standalone HTML (No Base44)
            </Button>
          </div>
        </div>

        {/* MAIN 2-COLUMN WORKSPACE: LEFT = ANIMATED AVATAR VIDEO STAGE (7 cols) | RIGHT = LIVE VIDEO & SKILLS EDITOR (5 cols) */}
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* LEFT: 3D ANIMATED AVATAR VIDEO PLAYER STAGE */}
          <div
            className={`lg:col-span-7 rounded-3xl border-2 border-primary/60 bg-card/95 p-3 sm:p-4 shadow-[0_0_50px_rgba(11,217,139,0.18)] ${
              isFullscreen ? "fixed inset-4 z-50 flex flex-col justify-between" : ""
            }`}
          >
            {/* Video Player Top Controls */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  {isPlaying && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  )}
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
                </span>
                <span className="font-mono text-xs font-bold text-primary">
                  {currentScene.badge}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setAvatarMode((m) => (m === "video" ? "avatar3d" : "video"))
                  }
                  className="rounded-lg border border-primary/40 bg-primary/15 px-2.5 py-1 text-[11px] font-bold text-primary hover:bg-primary/25 transition"
                >
                  {avatarMode === "video" ? "Switch to 3D Avatar Orbit" : "Switch to 3D Video"}
                </button>
                <button
                  type="button"
                  onClick={() => setVoiceEnabled((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg bg-secondary px-2.5 py-1 text-[11px] font-semibold text-foreground hover:bg-secondary/80 transition"
                >
                  {voiceEnabled ? (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-primary" /> Voice On
                    </>
                  ) : (
                    <>
                      <VolumeX className="h-3.5 w-3.5 text-muted-foreground" /> Voice Off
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
                      <Pause className="h-3.5 w-3.5 text-primary" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-primary" /> Play
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setIsFullscreen((f) => !f)}
                  className="rounded-lg bg-secondary p-1.5 text-foreground hover:bg-secondary/80"
                  title="Toggle Fullscreen"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* THE ANIMATED AVATAR + FLOATING SKILLS STAGE */}
            <div className="relative h-[430px] sm:h-[470px] w-full overflow-hidden rounded-2xl border border-primary/30 bg-background">
              {/* Background Layer: Either Live 3D Avatar Video MP4 OR Animated Holographic Studio */}
              {avatarMode === "video" ? (
                <video
                  ref={videoRef}
                  src={AVATAR_VIDEO_URL}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover opacity-85"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-background via-secondary/60 to-background">
                  {/* Rotating Hologram Rings */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                    className="absolute h-72 w-72 rounded-full border-2 border-dashed border-primary/40"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                    className="absolute h-56 w-56 rounded-full border border-accent/40"
                  />
                </div>
              )}

              {/* Dark Vignette for High Contrast Overlays */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/25 to-background/50" />

              {/* Center Floating 3D Avatar Badge (When in 3D Avatar Orbit mode or Corner PIP in Video mode) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className={
                  avatarMode === "avatar3d"
                    ? "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
                    : "absolute left-4 top-4 z-20 flex items-center gap-3 rounded-2xl border border-primary/50 bg-background/85 p-2 pr-4 backdrop-blur-md shadow-lg"
                }
              >
                <Image
                  src={profile.profile_image_url || AVATAR_IMAGE_URL}
                  alt={profile.owner_name}
                  className={
                    avatarMode === "avatar3d"
                      ? "h-36 w-36 sm:h-44 sm:w-44 rounded-full object-cover border-4 border-primary shadow-[0_0_40px_rgba(11,217,139,0.5)]"
                      : "h-12 w-12 rounded-xl object-cover border-2 border-primary"
                  }
                />
                <div className={avatarMode === "avatar3d" ? "mt-2 text-center" : ""}>
                  <div className="font-display text-xs sm:text-sm font-bold text-foreground">
                    {profile.owner_name}
                  </div>
                  <div className="font-mono text-[10px] text-primary">
                    20+ Yrs .NET & Healthcare MIS
                  </div>
                </div>
              </motion.div>

              {/* FLOATING ANIMATED SKILL NODES AROUND THE AVATAR (Live Editable!) */}
              <div className="absolute inset-0 z-20 pointer-events-none">
                {orbitSkills.map((sk, idx) => {
                  const pos = ORBIT_SLOTS[idx % ORBIT_SLOTS.length];
                  return (
                    <motion.div
                      key={sk.id || sk.name}
                      style={pos}
                      animate={{
                        y: [0, idx % 2 === 0 ? -7 : 7, 0],
                        scale: sceneIdx === 1 ? 1.06 : 0.96,
                      }}
                      transition={{
                        duration: 2.6 + (idx % 3) * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-auto absolute flex items-center gap-2 rounded-xl border border-primary/60 bg-background/90 px-3 py-1.5 shadow-[0_0_20px_rgba(11,217,139,0.25)] backdrop-blur-md"
                    >
                      <span className="h-2 w-2 rounded-full bg-primary" />
                      <span className="font-heading text-xs font-bold text-foreground">
                        {sk.name.length > 22 ? `${sk.name.slice(0, 22)}…` : sk.name}
                      </span>
                      <span className="rounded bg-primary/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-primary">
                        {sk.proficiency || 90}%
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* BOTTOM ANIMATED SCENE CAPTION & BUSINESS BANNER OVERLAY */}
              <div className="absolute inset-x-3 bottom-3 z-30 rounded-2xl border border-primary/40 bg-background/90 p-3.5 backdrop-blur-md shadow-xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentScene.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-accent">
                        ● LIVE SCENE: {currentScene.label}
                      </span>
                      <span className="font-mono text-[10px] text-primary">
                        {skills.length} Skills · {projects.length} Enterprise Projects
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                      {sceneIdx === 0
                        ? customTagline
                        : sceneIdx === 2
                        ? businessPitch
                        : currentScene.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Scene Selector Buttons Under Video */}
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {VIDEO_SCENES.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSceneIdx(idx)}
                  className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                    sceneIdx === idx
                      ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(11,217,139,0.4)]"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: SIMPLE LIVE VIDEO & SKILLS EDITOR ("jahan se skills add karne karo video editing ke liye") */}
          <div className="lg:col-span-5 rounded-3xl border border-primary/40 bg-card/95 p-5 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h2 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
                  <Film className="h-5 w-5 text-primary" />
                  Live Avatar Video & Skills Editor
                </h2>
                <p className="text-xs text-muted-foreground">
                  Yahan se Skills aur Business Info add/edit karein — video mein foran update hoga!
                </p>
              </div>
            </div>

            {/* 3 Simple Tabs */}
            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-secondary p-1">
              <button
                type="button"
                onClick={() => setEditorTab("skills")}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  editorTab === "skills"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                + Skills ({skills.length})
              </button>
              <button
                type="button"
                onClick={() => setEditorTab("business")}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  editorTab === "business"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Business & Text
              </button>
              <button
                type="button"
                onClick={() => setEditorTab("avatar")}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  editorTab === "avatar"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Avatar Style
              </button>
            </div>

            {/* TAB 1: ADD / EDIT SKILLS ON THE VIDEO */}
            {editorTab === "skills" && (
              <div className="space-y-4">
                <form onSubmit={handleQuickAddSkill} className="space-y-3 rounded-2xl border border-primary/30 bg-background/80 p-3.5">
                  <div className="text-xs font-bold text-primary">
                    Add New Skill to Avatar Video
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <Input
                        placeholder="e.g., .NET Core API, React, Power BI"
                        value={quickSkillName}
                        onChange={(e) => setQuickSkillName(e.target.value)}
                        className="h-9 text-xs"
                      />
                    </div>
                    <div>
                      <Input
                        type="number"
                        min={50}
                        max={100}
                        value={quickSkillPct}
                        onChange={(e) => setQuickSkillPct(e.target.value)}
                        className="h-9 text-xs font-mono"
                        title="Proficiency %"
                      />
                    </div>
                  </div>
                  <Button type="submit" size="sm" className="w-full gap-1.5 text-xs font-bold">
                    <Plus className="h-4 w-4" />
                    Add Skill to Video Now
                  </Button>
                </form>

                {/* Active Skills Floating in Video */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-foreground">
                      Active Skills on Video ({skills.length})
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      Click × to remove
                    </span>
                  </div>
                  <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1">
                    {skills.map((sk, idx) => (
                      <div
                        key={sk.id || idx}
                        className="flex items-center justify-between rounded-xl border border-border bg-background/70 px-3 py-2 text-xs"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                          <span className="font-semibold text-foreground truncate">
                            {sk.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Badge variant="secondary" className="font-mono text-[10px]">
                            {sk.proficiency || 90}%
                          </Badge>
                          {sk.id && (
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteSkill(sk.id);
                                toast.success(`Removed "${sk.name}" from video`);
                              }}
                              className="text-muted-foreground hover:text-destructive p-0.5"
                              title="Remove Skill"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: EDIT VIDEO HEADLINE & BUSINESS INFO */}
            {editorTab === "business" && (
              <div className="space-y-3.5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">
                    Video Headline (Tayyaba Adnan)
                  </label>
                  <Input
                    value={customTagline}
                    onChange={(e) => setCustomTagline(e.target.value)}
                    className="text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">
                    Business Offerings Overlay (Products, Tech Dev, Consulting)
                  </label>
                  <Textarea
                    rows={3}
                    value={businessPitch}
                    onChange={(e) => setBusinessPitch(e.target.value)}
                    className="text-xs"
                  />
                </div>
                <Button onClick={handleSaveVideoText} size="sm" className="w-full gap-1.5 text-xs font-bold">
                  <CheckCircle2 className="h-4 w-4" />
                  Update Video Text & Save
                </Button>
              </div>
            )}

            {/* TAB 3: AVATAR MODE & VOICEOVER */}
            {editorTab === "avatar" && (
              <div className="space-y-3.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAvatarMode("video")}
                    className={`rounded-xl border p-3 text-left transition ${
                      avatarMode === "video"
                        ? "border-primary bg-primary/15"
                        : "border-border bg-background/60"
                    }`}
                  >
                    <div className="text-xs font-bold text-foreground">3D Animated Video</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">
                      Full 3D Character typing at holographic desk
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAvatarMode("avatar3d")}
                    className={`rounded-xl border p-3 text-left transition ${
                      avatarMode === "avatar3d"
                        ? "border-primary bg-primary/15"
                        : "border-border bg-background/60"
                    }`}
                  >
                    <div className="text-xs font-bold text-foreground">3D Avatar Orbit</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">
                      Center 3D Portrait with radar rings & skills
                    </div>
                  </button>
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setVoiceEnabled((v) => !v)}
                  className="w-full gap-2 text-xs"
                >
                  {voiceEnabled ? <Volume2 className="h-4 w-4 text-primary" /> : <VolumeX className="h-4 w-4" />}
                  {voiceEnabled ? "Mute Avatar Voiceover" : "Enable Avatar Voiceover (TTS)"}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}