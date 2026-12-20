import { useEffect, useRef, useState } from "react";
import { Music2, VolumeX } from "lucide-react";
import { PROFILE } from "@/data/tayyabaPortfolio";

/**
 * Soft background score for the hero scene, with a mute toggle.
 * Browsers block autoplay, so it starts on the visitor's first interaction.
 */
export default function AmbientMusic() {
  const audioRef = useRef(null);
  const [on, setOn] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.3;
    audio.play().catch(() => {});
    const unlock = () => {
      if (audio.paused) audio.play().catch(() => {});
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={PROFILE.media.music}
        loop
        preload="auto"
        onPlay={() => setOn(true)}
        onPause={() => setOn(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={on ? "Mute background music" : "Play background music"}
        className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/75 px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-primary backdrop-blur-md transition hover:bg-primary hover:text-primary-foreground"
      >
        {on ? <Music2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
        {on ? "Music" : "Muted"}
      </button>
    </>
  );
}