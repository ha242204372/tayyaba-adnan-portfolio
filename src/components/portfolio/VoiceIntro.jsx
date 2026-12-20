import { AudioLines, Pause, Play, VolumeX } from "lucide-react";
import useVoiceIntro from "./useVoiceIntro";
import { PROFILE } from "@/data/tayyabaPortfolio";

export default function VoiceIntro() {
  const { status, spoken, words, start, pause, stop } = useVoiceIntro(
    PROFILE.voiceIntro,
    PROFILE.voiceAudio
  );
  const active = status !== "idle";
  const caption = words.slice(Math.max(0, spoken - 18), spoken).join(" ");

  // Restart the hero scene so the voiceover begins exactly as she leaves her chair.
  const beginIntro = () => {
    window.dispatchEvent(new Event("hero:restart"));
    start();
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {!active ? (
          <button
            type="button"
            onClick={beginIntro}
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/12 px-5 py-2.5 text-xs font-extrabold text-primary backdrop-blur-md transition hover:bg-primary hover:text-primary-foreground"
          >
            <Play className="h-4 w-4" />
            Hear Introduction
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={pause}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-extrabold text-primary-foreground transition hover:brightness-110"
            >
              {status === "speaking" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {status === "speaking" ? "Pause" : "Resume"}
            </button>
            <button
              type="button"
              onClick={stop}
              aria-label="Mute introduction"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-2.5 text-xs font-bold text-muted-foreground backdrop-blur-md transition hover:text-foreground"
            >
              <VolumeX className="h-4 w-4" />
              Mute
            </button>
          </>
        )}
      </div>

      <div
        aria-live="polite"
        className="max-w-md rounded-2xl border border-border bg-card/60 px-4 py-3 backdrop-blur-md"
      >
        <div className="mb-1.5 inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
          <AudioLines className="h-3.5 w-3.5" />
          {status === "speaking" ? "Live captions" : status === "paused" ? "Paused" : "Voice introduction"}
        </div>
        <p className="min-h-[34px] text-xs leading-relaxed text-foreground/90">
          {caption || (
            <span className="text-muted-foreground">
              Tap “Hear Introduction” for a short welcome in my own voice.
            </span>
          )}
        </p>
      </div>
    </div>
  );
}