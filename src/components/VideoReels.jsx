import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import { Eye, Play, Volume2, VolumeX, X } from "lucide-react";

export default function VideoReels({ reels = [] }) {
  const [playingReelId, setPlayingReelId] = useState(null);
  const [muted, setMuted] = useState(false);
  const voiceAudioRef = useRef(null);

  const activeReel = reels.find((r) => r.id === playingReelId);

  useEffect(() => {
    const audioEl = voiceAudioRef.current;
    if (!audioEl) return;
    if (activeReel && activeReel.audioUrl && !muted) {
      audioEl.src = activeReel.audioUrl;
      audioEl.currentTime = 0;
      audioEl.play().catch(() => {});
    } else {
      audioEl.pause();
    }
  }, [activeReel, muted]);

  return (
    <section id="reels-section" className="bg-background py-20 sm:py-24">
      {/* Synced MP3 Voiceover Player for Reels */}
      <audio ref={voiceAudioRef} preload="auto" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <Volume2 className="h-4 w-4" />
              INTERACTIVE SYSTEM &amp; PRODUCT WALKTHROUGHS (WITH EMBEDDED AUDIO)
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Software &amp; Product Demo Reels
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-secondary px-4 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground transition"
            >
              {muted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" /> Audio Muted
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" /> Audio Enabled
                </>
              )}
            </button>
          </div>
        </div>

        {/* Responsive Row of Sleek Smartphone-Aspect-Ratio (9:16) Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reels.map((reel, idx) => {
            const isPlaying = playingReelId === reel.id;
            return (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative aspect-[9/16] w-full overflow-hidden rounded-[2.25rem] border-4 border-primary/30 bg-card shadow-[0_8px_30px_rgb(0,0,0,0.08)]"
              >
                {/* Smartphone Top Notch Pill */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 h-1.5 w-16 rounded-full bg-background/70 backdrop-blur" />

                {isPlaying ? (
                  <div className="relative h-full w-full bg-black">
                    <video
                      src={reel.videoUrl}
                      controls
                      autoPlay
                      loop
                      muted={muted}
                      playsInline
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-4 left-4 z-30 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[10px] font-mono font-bold text-primary-foreground shadow">
                      <Volume2 className="h-3 w-3 animate-pulse" />
                      AUDIO PLAYING
                    </div>
                    <button
                      type="button"
                      onClick={() => setPlayingReelId(null)}
                      aria-label="Close video"
                      className="absolute top-4 right-4 z-30 rounded-full bg-card/90 p-2 text-foreground shadow-md"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayingReelId(reel.id)}
                    className="relative h-full w-full text-left block"
                  >
                    <Image
                      src={reel.thumbnail}
                      alt={reel.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                    {/* Center Play Overlay Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-transform duration-300 group-hover:scale-110">
                        <Play className="h-6 w-6 fill-current ml-0.5" />
                      </span>
                    </div>

                    {/* Top Views & Audio Pill */}
                    <div className="absolute top-6 left-4 right-4 flex items-center justify-between text-[11px] font-mono font-bold text-white">
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary/90 px-3 py-1 text-primary-foreground backdrop-blur">
                        <Volume2 className="h-3 w-3" />
                        {reel.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 backdrop-blur">
                        <Eye className="h-3 w-3" />
                        {reel.views}
                      </span>
                    </div>

                    {/* Bottom Video Title */}
                    <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                      <h3 className="font-display text-base font-bold leading-snug">
                        {reel.title}
                      </h3>
                      <span className="font-mono text-[11px] text-emerald-300 font-semibold">
                        Tap to play 9:16 reel with audio →
                      </span>
                    </div>
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}