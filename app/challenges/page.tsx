"use client";

import { useState, useEffect } from "react";
import { useProgress } from "../hooks/useProgress";
import { dailyChallenges, getTodayChallenge } from "../data/challenges";
import { DailyChallenge } from "../data/challenges";
import {
  Calendar, CheckCircle, Flame, Trophy, Mic, PenTool, Headphones, Brain,
  ArrowRight, Volume2, RotateCcw, Sparkles, Lock
} from "lucide-react";

export default function ChallengesPage() {
  const { progress, updateStreak } = useProgress();
  const [completedDays, setCompletedDays] = useState<string[]>([]);
  const [selectedChallenge, setSelectedChallenge] = useState<DailyChallenge | null>(null);
  const [userResponse, setUserResponse] = useState("");
  const [showExample, setShowExample] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("english-flow-challenges");
    if (saved) setCompletedDays(JSON.parse(saved));
    setSelectedChallenge(getTodayChallenge());
  }, []);

  const markComplete = (day: string) => {
    if (!completedDays.includes(day)) {
      const updated = [...completedDays, day];
      setCompletedDays(updated);
      localStorage.setItem("english-flow-challenges", JSON.stringify(updated));
      updateStreak();
      setIsCompleted(true);
    }
  };

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = 0.9;
      window.speechSynthesis.speak(u);
    }
  };

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "speak": return Mic;
      case "write": return PenTool;
      case "listen": return Headphones;
      case "think": return Brain;
      default: return Sparkles;
    }
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case "speak": return "bg-coral-100 text-coral-700 dark:bg-coral-900/30 dark:text-coral-300";
      case "write": return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
      case "listen": return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300";
      case "think": return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const today = new Date().toISOString().split("T")[0];
  const todayChallenge = getTodayChallenge();
  const streak = completedDays.filter(d => {
    const date = new Date(d);
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    return diff <= 30;
  }).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center">
                <Calendar className="w-7 h-7 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Daily Challenges</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">30 days to confident expression</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-orange-50 dark:bg-orange-900/20 rounded-xl px-4 py-2">
                <Flame className="w-5 h-5 text-orange-500" />
                <span className="font-bold text-orange-700 dark:text-orange-300">{streak} day streak</span>
              </div>
              <div className="flex items-center gap-2 bg-purple-50 dark:bg-purple-900/20 rounded-xl px-4 py-2">
                <Trophy className="w-5 h-5 text-purple-500" />
                <span className="font-bold text-purple-700 dark:text-purple-300">{completedDays.length}/30</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Challenge List */}
          <div className="lg:col-span-1 space-y-2 max-h-[600px] overflow-y-auto">
            {dailyChallenges.map((c) => {
              const isDone = completedDays.includes(c.day);
              const isToday = c.day === today;
              const Icon = getCategoryIcon(c.category);
              return (
                <button key={c.id} onClick={() => { setSelectedChallenge(c); setUserResponse(""); setShowExample(false); setIsCompleted(isDone); }}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    selectedChallenge?.id === c.id
                      ? "border-amber-300 bg-amber-50 dark:bg-amber-900/20 shadow-md"
                      : isDone
                      ? "border-green-200 bg-green-50/50 dark:bg-green-900/10"
                      : "border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-amber-200"
                  }`}>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{c.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-gray-900 dark:text-gray-100 truncate">{c.title}</span>
                        {isDone && <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />}
                        {isToday && <span className="text-xs bg-coral-100 dark:bg-coral-900/30 text-coral-700 dark:text-coral-300 px-2 py-0.5 rounded-full">TODAY</span>}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${getCategoryColor(c.category)}`}>
                          <Icon className="w-3 h-3 inline mr-1" />{c.category}
                        </span>
                        <span className="text-xs text-gray-500">+{c.xpReward} XP</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Challenge Detail */}
          <div className="lg:col-span-2">
            {selectedChallenge ? (
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{selectedChallenge.emoji}</span>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{selectedChallenge.title}</h2>
                    <p className="text-gray-600 dark:text-gray-400">{selectedChallenge.description}</p>
                  </div>
                </div>

                <div className={`p-4 rounded-xl mb-6 ${getCategoryColor(selectedChallenge.category)}`}>
                  <p className="font-semibold">Your Task:</p>
                  <p className="mt-1">{selectedChallenge.task}</p>
                </div>

                <div className="space-y-2 mb-6">
                  <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm">Hints:</p>
                  {selectedChallenge.hints.map((hint, i) => (
                    <p key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                      <span className="text-amber-500 font-bold">{i + 1}.</span> {hint}
                    </p>
                  ))}
                </div>

                <textarea
                  value={userResponse}
                  onChange={(e) => setUserResponse(e.target.value)}
                  placeholder="Write or reflect on your response here..."
                  className="w-full p-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 focus:border-amber-300 focus:outline-none resize-none min-h-[120px] text-gray-800 dark:text-gray-100 bg-transparent"
                />

                <div className="flex items-center justify-between mt-4">
                  <button onClick={() => speak(selectedChallenge.task)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300 font-medium hover:bg-teal-100 dark:hover:bg-teal-900/30 transition-colors">
                    <Volume2 className="w-4 h-4" /> Read Task
                  </button>
                  <button onClick={() => setShowExample(!showExample)} className="text-amber-600 dark:text-amber-400 font-semibold text-sm hover:text-amber-700">
                    {showExample ? "Hide" : "Show"} Example
                  </button>
                </div>

                {showExample && (
                  <div className="mt-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 border border-amber-200 dark:border-amber-800 animate-in fade-in">
                    <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-1">Example:</p>
                    <p className="text-amber-900 dark:text-amber-200">{selectedChallenge.example}</p>
                    <button onClick={() => speak(selectedChallenge.example)} className="mt-2 flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400 hover:text-amber-800">
                      <Volume2 className="w-4 h-4" /> Listen
                    </button>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between">
                  <button onClick={() => { setSelectedChallenge(getTodayChallenge()); setUserResponse(""); setShowExample(false); }}
                    className="flex items-center gap-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                    <RotateCcw className="w-4 h-4" /> Back to Today
                  </button>
                  {!isCompleted ? (
                    <button onClick={() => markComplete(selectedChallenge.day)}
                      disabled={!userResponse.trim()}
                      className="btn-primary flex items-center gap-2 disabled:opacity-50">
                      <CheckCircle className="w-5 h-5" /> Complete Challenge (+{selectedChallenge.xpReward} XP)
                    </button>
                  ) : (
                    <span className="flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold">
                      <CheckCircle className="w-5 h-5" /> Completed!
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-12 text-center">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">Select a challenge to begin</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
