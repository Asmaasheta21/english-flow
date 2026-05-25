"use client";

import { useState, useEffect, useCallback } from "react";
import { UserProgress, LevelProgress } from "../types";

const STORAGE_KEY = "english-flow-progress";

const defaultCEFRProgress: Record<string, LevelProgress> = {
  A1: { completed: 0, total: 10 },
  A2: { completed: 0, total: 10 },
  B1: { completed: 0, total: 10 },
  B2: { completed: 0, total: 10 },
  C1: { completed: 0, total: 10 },
};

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
  aiCorrectionsCount: 0,
  writingSamplesCount: 0,
  estimatedLevel: "A1",
  weakSkills: [],
  lastRecommendedPractice: "",
  writingImprovementScore: 0,
  levelProgressByCEFR: defaultCEFRProgress,
};

function migrate(stored: any): UserProgress {
  // Backward compatibility: fill missing fields with defaults
  return {
    ...defaultProgress,
    ...stored,
    levelProgressByCEFR: {
      ...defaultCEFRProgress,
      ...(stored.levelProgressByCEFR || {}),
    },
    weakSkills: stored.weakSkills || [],
    lastRecommendedPractice: stored.lastRecommendedPractice || "",
    estimatedLevel: stored.estimatedLevel || "A1",
    aiCorrectionsCount: stored.aiCorrectionsCount || 0,
    writingSamplesCount: stored.writingSamplesCount || 0,
    writingImprovementScore: stored.writingImprovementScore || 0,
  };
}

function load(): UserProgress {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return migrate(JSON.parse(stored));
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

  const saveAICorrection = useCallback((result: {
    estimatedCEFR?: string;
    weakSkills?: string[];
    recommendedPractice?: string;
    improvementScore?: number;
  }) => {
    setProgress(prev => {
      const newCount = prev.aiCorrectionsCount + 1;
      const newSamples = prev.writingSamplesCount + 1;
      const level = result.estimatedCEFR || prev.estimatedLevel;
      const weak = Array.from(new Set([...prev.weakSkills, ...(result.weakSkills || [])]));
      const rec = result.recommendedPractice || prev.lastRecommendedPractice;
      const score = result.improvementScore
        ? Math.round((prev.writingImprovementScore * prev.writingSamplesCount + result.improvementScore) / newSamples)
        : prev.writingImprovementScore;

      const cefrProgress = { ...prev.levelProgressByCEFR };
      if (level && cefrProgress[level]) {
        cefrProgress[level] = {
          ...cefrProgress[level],
          completed: Math.min(cefrProgress[level].total, cefrProgress[level].completed + 1),
        };
      }

      return {
        ...prev,
        aiCorrectionsCount: newCount,
        writingSamplesCount: newSamples,
        estimatedLevel: level,
        weakSkills: weak,
        lastRecommendedPractice: rec,
        writingImprovementScore: score,
        levelProgressByCEFR: cefrProgress,
      };
    });
  }, []);

  const reset = useCallback(() => setProgress(defaultProgress), []);

  const getGameAccuracy = useCallback(() => {
    const scores = Object.values(progress.gameScores);
    return scores.length ? Math.round(scores.reduce((a,b) => a+b, 0) / scores.length) : 0;
  }, [progress.gameScores]);

  return {
    progress, loaded,
    completeSituation, markWordKnown, markWordPractice,
    saveGameScore, updateStreak, addVoiceAttempt, updateConfidence, saveAICorrection, reset, getGameAccuracy
  };
}
