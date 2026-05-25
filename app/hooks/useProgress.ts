"use client";

import { useState, useEffect, useCallback } from "react";
import { UserProgress } from "../types";

const STORAGE_KEY = "english-flow-progress";

const defaultProgress: UserProgress = {
  completedSituations: [],
  knownWords: [],
  practiceWords: [],
  gameScores: {},
  streak: 0,
  lastStudyDate: null,
  totalWordsLearned: 0,
  voiceAttempts: 0,
  confidenceLevel: 0,
};

function load(): UserProgress {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) { console.error(e); }
  return defaultProgress;
}

function save(p: UserProgress) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { setProgress(load()); setLoaded(true); }, []);
  useEffect(() => { if (loaded) save(progress); }, [progress, loaded]);

  const completeSituation = useCallback((id: number) => {
    setProgress(prev => prev.completedSituations.includes(id) ? prev : {
      ...prev, completedSituations: [...prev.completedSituations, id]
    });
  }, []);

  const markWordKnown = useCallback((word: string) => {
    setProgress(prev => prev.knownWords.includes(word) ? prev : {
      ...prev, knownWords: [...prev.knownWords, word], totalWordsLearned: prev.totalWordsLearned + 1
    });
  }, []);

  const markWordPractice = useCallback((word: string) => {
    setProgress(prev => prev.practiceWords.includes(word) ? prev : {
      ...prev, practiceWords: [...prev.practiceWords, word]
    });
  }, []);

  const saveGameScore = useCallback((game: string, score: number) => {
    setProgress(prev => ({
      ...prev, gameScores: { ...prev.gameScores, [game]: Math.max(prev.gameScores[game] || 0, score) }
    }));
  }, []);

  const updateStreak = useCallback(() => {
    setProgress(prev => {
      const today = new Date().toISOString().split("T")[0];
      if (prev.lastStudyDate === today) return prev;
      const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
      const ystr = yesterday.toISOString().split("T")[0];
      const streak = prev.lastStudyDate === ystr ? prev.streak + 1 : 1;
      return { ...prev, streak, lastStudyDate: today };
    });
  }, []);

  const addVoiceAttempt = useCallback(() => {
    setProgress(prev => ({ ...prev, voiceAttempts: prev.voiceAttempts + 1 }));
  }, []);

  const updateConfidence = useCallback((level: number) => {
    setProgress(prev => ({ ...prev, confidenceLevel: Math.max(prev.confidenceLevel, level) }));
  }, []);

  const reset = useCallback(() => setProgress(defaultProgress), []);

  const getGameAccuracy = useCallback(() => {
    const scores = Object.values(progress.gameScores);
    return scores.length ? Math.round(scores.reduce((a,b) => a+b, 0) / scores.length) : 0;
  }, [progress.gameScores]);

  return {
    progress, loaded,
    completeSituation, markWordKnown, markWordPractice,
    saveGameScore, updateStreak, addVoiceAttempt, updateConfidence, reset, getGameAccuracy
  };
}
