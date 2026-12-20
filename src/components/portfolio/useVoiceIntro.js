import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// Plays the recorded studio voiceover and derives live captions from playback
// progress. Falls back to the browser's own speech engine when no audio file
// (or no working playback) is available.
export default function useVoiceIntro(text, audioUrl) {
  const words = useMemo(() => text.trim().split(/\s+/), [text]);
  const offsets = useMemo(() => {
    const list = [];
    let index = 0;
    for (const word of words) {
      list.push(index);
      index += word.length + 1;
    }
    return list;
  }, [words]);

  const [status, setStatus] = useState("idle");
  const [spoken, setSpoken] = useState(0);
  const audioRef = useRef(null);
  const timer = useRef(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearInterval(timer.current);
      if (audioRef.current) audioRef.current.pause();
      if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  const speakWithBrowser = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      let count = 1;
      setStatus("speaking");
      timer.current = setInterval(() => {
        count += 1;
        setSpoken(count);
        if (count >= words.length) {
          clearInterval(timer.current);
          setStatus("idle");
        }
      }, 340);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.95;
    utterance.pitch = 1;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((voice) => /female|samantha|zira|aria|jenny|sonia|michelle/i.test(voice.name)) ||
      voices.find((voice) => voice.lang === "en-US");
    if (preferred) utterance.voice = preferred;
    utterance.onboundary = (event) => {
      let index = 0;
      while (index + 1 < offsets.length && offsets[index + 1] <= event.charIndex) index += 1;
      setSpoken(index + 1);
    };
    utterance.onend = () => setStatus("idle");
    utterance.onerror = () => setStatus("idle");
    window.speechSynthesis.speak(utterance);
  }, [offsets, text, words.length]);

  const start = useCallback(() => {
    setSpoken(1);
    setStatus("speaking");

    if (!audioUrl) {
      speakWithBrowser();
      return;
    }

    const audio = audioRef.current ?? new Audio(audioUrl);
    audioRef.current = audio;
    audio.currentTime = 0;
    audio.ontimeupdate = () => {
      if (!audio.duration) return;
      const progress = audio.currentTime / audio.duration;
      setSpoken(Math.max(1, Math.round(progress * words.length)));
    };
    audio.onended = () => {
      setStatus("idle");
      audio.currentTime = 0;
    };
    audio.onerror = () => {
      audioRef.current = null;
      speakWithBrowser();
    };
    audio.play().catch(() => {
      audioRef.current = null;
      speakWithBrowser();
    });
  }, [audioUrl, speakWithBrowser, words.length]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      if (status === "speaking") {
        audio.pause();
        setStatus("paused");
      } else if (status === "paused") {
        audio.play();
        setStatus("speaking");
      }
      return;
    }
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (status === "speaking") {
      window.speechSynthesis.pause();
      setStatus("paused");
    } else if (status === "paused") {
      window.speechSynthesis.resume();
      setStatus("speaking");
    }
  }, [status]);

  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel();
    setStatus("idle");
    setSpoken(0);
  }, []);

  return { status, spoken, words, start, pause, stop };
}