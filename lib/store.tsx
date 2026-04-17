"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { UserProgress } from "./types";
import { loadProgress, recordAnswer as record, saveProgress, resetProgress as reset } from "./progress";

interface ProgressContextValue {
  progress: UserProgress;
  ready: boolean;
  recordAnswer: (kanaId: string, correct: boolean) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>({
    kana: {},
    xp: 0,
    streak: 0,
    lastStudyDate: "",
    totalCorrect: 0,
    totalIncorrect: 0,
  });
  const [ready, setReady] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    setProgress(loadProgress());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveProgress(progress);
  }, [progress, ready]);

  const recordAnswer = useCallback((kanaId: string, correct: boolean) => {
    setProgress((prev) => record(prev, kanaId, correct));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(reset());
  }, []);

  return (
    <ProgressContext.Provider value={{ progress, ready, recordAnswer, resetProgress }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}
