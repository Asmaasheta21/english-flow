"use client";

import { useProgress } from "../hooks/useProgress";
import situations from "../data/situations";
import wordWebs from "../data/wordWebs";
import {
  BarChart3, Trophy, Flame, MessageCircle, Brain,
  Target, RotateCcw, TrendingUp, Award, Zap, Mic,
  Gamepad2, CheckCircle
} from "lucide-react";
import Link from "next/link";

export default function ProgressPage() {
  const { progress, getGameAccuracy, reset } = useProgress();

  const completedSituations = progress.completedSituations.length;
  const totalSituations = situations.length;
  const knownWords = progress.knownWords.length;
  const totalWords = wordWebs.length;
  const gameAccuracy = getGameAccuracy();
  const voiceAttempts = progress.voiceAttempts;

  const getLevel = () => {
    if (completedSituations === 0) return "Observer";
    if (completedSituations <= 5) return "Starter";
    if (completedSituations <= 10) return "Practitioner";
    if (completedSituations <= 15) return "Confident Speaker";
    return "Fluent Expresser";
  };

  const getMotivation = () => {
    if (completedSituations === 0) return "Every confident speaker started with one sentence. Pick a situation and begin!";
    if (completedSituations === totalSituations) return "Incredible! You've mastered all situations. You're ready for real-world conversations!";
    if (progress.streak >= 5) return "You're on fire! Consistency is the secret to thinking in English.";
    if (voiceAttempts >= 10) return "Your voice is getting stronger! Keep speaking out loud.";
    if (gameAccuracy >= 80) return "Amazing game scores! Your instincts are sharpening.";
    return "Keep going! Every situation you practice rewires your brain for English expression.";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="section-container py-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-7 h-7 text-green-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Your Progress</h1>
              <p className="text-gray-600 mt-1">Track your journey to confident expression</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section-container py-12">
        {/* Motivation Card */}
        <div className="bg-gradient-to-r from-coral-600 to-teal-600 rounded-2xl p-6 md:p-8 text-white mb-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold mb-1">{getLevel()}</h2>
              <p className="text-coral-100">{getMotivation()}</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="w-10 h-10 bg-coral-100 rounded-xl flex items-center justify-center mb-3">
              <MessageCircle className="w-5 h-5 text-coral-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{completedSituations}</p>
            <p className="text-sm text-gray-500">Situations Done</p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
              <Brain className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{knownWords}</p>
            <p className="text-sm text-gray-500">Words Mastered</p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center mb-3">
              <Target className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{gameAccuracy}%</p>
            <p className="text-sm text-gray-500">Game Accuracy</p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center mb-3">
              <Flame className="w-5 h-5 text-orange-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{progress.streak}</p>
            <p className="text-sm text-gray-500">Day Streak</p>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 flex items-center gap-4">
            <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center">
              <Mic className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{voiceAttempts}</p>
              <p className="text-sm text-gray-500">Voice Practices</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 flex items-center gap-4">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
              <Gamepad2 className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{Object.keys(progress.gameScores).length}</p>
              <p className="text-sm text-gray-500">Games Played</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{progress.confidenceLevel}%</p>
              <p className="text-sm text-gray-500">Confidence Level</p>
            </div>
          </div>
        </div>

        {/* Situations Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-coral-600" /> Situation Progress
            </h3>
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {situations.map((s) => {
                const isDone = progress.completedSituations.includes(s.id);
                return (
                  <div key={s.id} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isDone ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"}`}>
                      {isDone ? <Trophy className="w-4 h-4" /> : <span className="text-xs font-bold">{s.id}</span>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${isDone ? "text-gray-900" : "text-gray-500"}`}>{s.situation}</p>
                    </div>
                    {isDone && <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">Done</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-6">
              <Award className="w-5 h-5 text-amber-600" /> Achievements
            </h3>
            <div className="space-y-3">
              {[
                { icon: MessageCircle, title: "First Words", desc: "Practice your first situation", unlocked: completedSituations >= 1, color: "coral" },
                { icon: Brain, title: "Word Collector", desc: "Master 10 words in Word Web", unlocked: knownWords >= 10, color: "purple" },
                { icon: Target, title: "Game Master", desc: "Get 80% accuracy in any game", unlocked: gameAccuracy >= 80, color: "amber" },
                { icon: Mic, title: "Voice Brave", desc: "Practice speaking 10 times", unlocked: voiceAttempts >= 10, color: "teal" },
                { icon: Flame, title: "On Fire", desc: "Maintain a 5-day streak", unlocked: progress.streak >= 5, color: "orange" },
                { icon: Trophy, title: "Expresser", desc: "Complete all 20 situations", unlocked: completedSituations === totalSituations, color: "green" },
              ].map((a) => {
                const Icon = a.icon;
                return (
                  <div key={a.title} className={`flex items-center gap-3 p-3 rounded-xl ${a.unlocked ? "bg-gray-50" : "bg-gray-50/50 opacity-50"}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${a.unlocked ? `bg-${a.color}-100 text-${a.color}-600` : "bg-gray-200 text-gray-400"}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${a.unlocked ? "text-gray-900" : "text-gray-500"}`}>{a.title}</p>
                      <p className="text-xs text-gray-400">{a.desc}</p>
                    </div>
                    {a.unlocked && <CheckCircle className="w-5 h-5 text-green-500 ml-auto shrink-0" />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-2xl border border-gray-100 p-6">
          <div>
            <h3 className="font-bold text-gray-900">Keep the momentum</h3>
            <p className="text-sm text-gray-500">Pick up where you left off</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/situations">
              <button className="btn-primary flex items-center gap-2">
                <MessageCircle className="w-4 h-4" /> Go to Situations
              </button>
            </Link>
            <button onClick={() => { if (confirm("Reset all progress?")) reset(); }}
              className="p-3 rounded-xl bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all" title="Reset Progress">
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
