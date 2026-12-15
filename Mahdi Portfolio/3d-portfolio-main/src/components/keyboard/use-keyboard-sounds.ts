"use client";

import { useCallback, useEffect, useRef } from "react";
import { assetPath } from "@/lib/asset-path";

type SoundState = {
  context: AudioContext;
  buffers: Partial<Record<"press" | "release", AudioBuffer>>;
};

function playSynthSwitchClick(context: AudioContext, pressed: boolean) {
  const now = context.currentTime;
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(pressed ? 240 : 480, now);
  osc.frequency.exponentialRampToValueAtTime(pressed ? 85 : 220, now + 0.045);

  gain.gain.setValueAtTime(pressed ? 0.35 : 0.2, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);

  osc.connect(gain).connect(context.destination);
  osc.start(now);
  osc.stop(now + 0.052);
}

function playBufferOrFallback(state: SoundState, pressed: boolean) {
  const buffer = state.buffers[pressed ? "press" : "release"];
  if (!buffer) {
    playSynthSwitchClick(state.context, pressed);
    return;
  }
  const source = state.context.createBufferSource();
  const gain = state.context.createGain();
  source.buffer = buffer;
  gain.gain.value = 0.85;
  source.connect(gain).connect(state.context.destination);
  source.onended = () => {
    source.disconnect();
    gain.disconnect();
  };
  source.start();
}

export function useKeyboardSounds() {
  const audio = useRef<SoundState | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const context = new AudioCtx();
    const state: SoundState = { context, buffers: {} };
    audio.current = state;
    const controller = new AbortController();

    const unlock = () => {
      if (context.state === "suspended") {
        void context.resume().catch(() => {});
      }
    };
    window.addEventListener("pointerdown", unlock, true);
    window.addEventListener("keydown", unlock, true);
    window.addEventListener("touchstart", unlock, true);

    void Promise.all(
      (["press", "release"] as const).map(async (name) => {
        const response = await fetch(
          assetPath(`/assets/keycap-sounds/${name}.mp3`),
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error(`Keyboard sound: HTTP ${response.status}`);
        }
        const buffer = await context.decodeAudioData(
          await response.arrayBuffer()
        );
        if (!controller.signal.aborted) {
          state.buffers[name] = buffer;
        }
      })
    ).catch((error: unknown) => {
      if (!controller.signal.aborted) {
        console.warn("Keyboard mp3 unavailable, using Web Audio synth fallback", error);
      }
    });

    return () => {
      controller.abort();
      window.removeEventListener("pointerdown", unlock, true);
      window.removeEventListener("keydown", unlock, true);
      window.removeEventListener("touchstart", unlock, true);
      audio.current = null;
      void context.close().catch(() => {});
    };
  }, []);

  return useCallback((pressed: boolean) => {
    const state = audio.current;
    if (!state) return;

    if (state.context.state === "running") {
      playBufferOrFallback(state, pressed);
      return;
    }

    if (state.context.state === "suspended") {
      void state.context
        .resume()
        .then(() => {
          if (audio.current === state && state.context.state === "running") {
            playBufferOrFallback(state, pressed);
          }
        })
        .catch(() => {});
    }
  }, []);
}
