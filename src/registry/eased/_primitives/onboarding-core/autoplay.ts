"use client";

import { useCallback, useEffect, useRef, useState, type SyntheticEvent } from "react";
import { useSafeReducedMotion } from "../../lib/motion";

/** What a script gets: waits that end early when someone takes over, and a typist. */
export type AutoplayContext = {
  /** Resolves after `ms`; rejects (and so ends the script) once the visitor takes over. */
  wait: (ms: number) => Promise<void>;
  /** Types `text` into `onText` a character at a time, `perChar` ms apart (default 70). */
  type: (text: string, onText: (value: string) => void, perChar?: number) => Promise<void>;
  signal: AbortSignal;
};

export type AutoplayScript = (play: AutoplayContext) => Promise<void>;

export type AutoplayOptions = {
  /** Start once this turns true, e.g. when the stage scrolls into view. Default true. */
  enabled?: boolean;
  /** The beat before the first move, ms. Default 900. */
  delay?: number;
};

export type Autoplay = {
  /** The script is running. */
  playing: boolean;
  /** Someone pressed or typed inside the stage, so the script stopped for good. */
  takenOver: boolean;
  /** Run the script again from the top. Your script resets the flow first. */
  replay: () => void;
  /**
   * Whether the visitor caused the change landing now: true from the first real press or key
   * inside the stage until `replay()`, so every reader agrees and a second read changes nothing.
   * Script moves, the first mount and the script ending never count. Pass it as the shell's `manageFocus`, so focus follows the
   * visitor's moves only, under reduced motion (where no script runs) too.
   */
  byVisitor: () => boolean;
  /** Spread on the stage: a real press or key inside it stops the script. */
  stageProps: {
    onPointerDownCapture: (event: SyntheticEvent) => void;
    onKeyDownCapture: (event: SyntheticEvent) => void;
  };
};

const STOPPED = "eased-autoplay-stopped";

/**
 * Plays a flow on its own for a demo: a beat after `enabled`, the script types and picks as
 * a person would, through the same calls a person's input makes. The first real press or key
 * inside the stage hands over: the script stops where it is and never resumes until Replay.
 * Under reduced motion it never starts by itself; Replay still runs it.
 */
export function useAutoplay(script: AutoplayScript, { enabled = true, delay = 900 }: AutoplayOptions = {}): Autoplay {
  const reduced = useSafeReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [takenOver, setTakenOver] = useState(false);
  const [run, setRun] = useState(0);
  const controller = useRef<AbortController | null>(null);
  const pressed = useRef(false);
  const latest = useRef(script);
  useEffect(() => {
    latest.current = script;
  });

  // Run 0 is the automatic one: it waits for `enabled`, and never plays under reduced motion.
  const auto = run === 0;
  const go = !takenOver && (auto ? enabled && !reduced : true);
  useEffect(() => {
    if (!go) return;
    const ctrl = new AbortController();
    controller.current = ctrl;
    const { signal } = ctrl;
    const wait = (ms: number) =>
      new Promise<void>((resolve, reject) => {
        if (signal.aborted) return reject(new Error(STOPPED));
        const t = window.setTimeout(resolve, ms);
        const abort = () => {
          window.clearTimeout(t);
          reject(new Error(STOPPED));
        };
        signal.addEventListener("abort", abort, { once: true });
      });
    const type = async (text: string, onText: (value: string) => void, perChar = 70) => {
      for (let i = 1; i <= text.length; i++) {
        await wait(perChar);
        onText(text.slice(0, i));
      }
    };
    const start = window.setTimeout(() => {
      setPlaying(true);
      latest
        .current({ wait, type, signal })
        .catch(() => {})
        .finally(() => {
          if (!signal.aborted) setPlaying(false);
        });
    }, auto ? delay : 250);
    return () => {
      window.clearTimeout(start);
      ctrl.abort();
    };
  }, [go, auto, run, delay]);

  const stop = useCallback((event: SyntheticEvent) => {
    if (!event.nativeEvent.isTrusted) return;
    pressed.current = true;
    if (!controller.current) return;
    controller.current.abort();
    controller.current = null;
    setPlaying(false);
    setTakenOver(true);
  }, []);

  const replay = useCallback(() => {
    controller.current?.abort();
    pressed.current = false;
    setTakenOver(false);
    setPlaying(false);
    setRun((r) => r + 1);
  }, []);

  const byVisitor = useCallback(() => pressed.current, []);

  return { playing, takenOver, replay, byVisitor, stageProps: { onPointerDownCapture: stop, onKeyDownCapture: stop } };
}
