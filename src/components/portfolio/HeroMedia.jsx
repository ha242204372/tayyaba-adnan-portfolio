import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Play, Image as ImageIcon } from "lucide-react";
import AmbientMusic from "./AmbientMusic";
import { PROFILE } from "@/data/tayyabaPortfolio";

export default function HeroMedia({ className = "" }) {
  const [showVideo, setShowVideo] = useState(true);
  const [imageSrc, setImageSrc] = useState(PROFILE.media.image);
  const reduced = useReducedMotion();
  const videoRef = useRef(null);

  // The voiceover restarts the scene so the audio and her first movement line up.
  useEffect(() => {
    const restart = () => {
      const video = videoRef.current;
      if (!video) return;
      setShowVideo(true);
      video.currentTime = 0;
      video.play().catch(() => {});
    };
    window.addEventListener("hero:restart", restart);
    return () => window.removeEventListener("hero:restart", restart);
  }, []);

  return (
    <div className="relative h-full">
      {showVideo ? (
        <video
          ref={videoRef}
          className={className}
          poster={imageSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onError={() => setShowVideo(false)}
          aria-label="Tayyaba Adnan rising from the chair behind her desk and waving"
        >
          <source src={PROFILE.media.video} type="video/mp4" />
        </video>
      ) : (
        <motion.img
          src={imageSrc}
          onError={() => setImageSrc(PROFILE.media.imageFallback)}
          alt="Tayyaba Adnan in a dark executive office"
          className={className}
          animate={reduced ? {} : { scale: [1, 1.045, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <button
        type="button"
        onClick={() => setShowVideo((value) => !value)}
        className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/75 px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-primary backdrop-blur-md transition hover:bg-primary hover:text-primary-foreground"
      >
        {showVideo ? <ImageIcon className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        {showVideo ? "Show still" : "Play animation"}
      </button>

      <AmbientMusic />
    </div>
  );
}