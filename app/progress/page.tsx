"use client";

import { useProgress } from "../hooks/useProgress";
import situations from "../data/situations";
import wordWebs from "../data/wordWebs";
import { learningPath, getNextLevel, getLevelDescription } from "../data/learningPath";
import {
  BarChart3, Trophy, Flame, MessageCircle, Brain,
  Target, RotateCcw, TrendingUp, Award, Zap, Mic,
  Gamepad2, CheckCircle, Wand2, BookOpen, ArrowRight,
  Lightbulb, ChevronRight, Star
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
  const aiCount = progress.aiCorrectionsCount;

  const currentLevel = progress.estimatedLevel || "A1";
  const nextLevel = getNextLevel(currentLevel);
  const levelData = learningPath.find(l => l.level === currentLevel);

  const cefrKeys = ["A1", "A2", "B1", "B2", "C1"];
  const currentLevelIndex = cefrKeys.indexOf(currentLevel);

  const getLevel = () => {
    if (completedSituations === 0) return "Observer";
    if (completedSituations <= 5) return "Starter";
    if (completedSituations <= 10) return "Practitioner";
    if (completedSituations <= 15) return "Confident Speaker";
    if (completedSituations <= 25) return "Advanced Communicator";
    return "Fluent Expresser";
  };

  const getMotivation = () => {
    if (completedSituations === 0) return "Every confident speaker started with one sentence. Pick a situation and begin!";
    if (completedSituations === totalSituations) return "Incredible! You've mastered all situations. You're ready for real-world conversations!";
    if (progress.streak >= 5) return "You're on fire! Consistency is the secret to thinking in English.";
    if (voiceAttempts >= 10) return "Your voice is getting stronger! Keep speaking out loud.";
    if (gameAccuracy >= 80) return "Amazing game scores! Your instincts are sharpening.";
    if (aiCount >= 5) return "Your writing is getting sharper with every AI review. Keep practicing!";
    return "Keep going! Every situation you practice rewires your brain for English expression.";
  };

  const skillBreakdown = [
    { label: "Vocabulary", value: Math.min(100, Math.round((knownWords / totalWords) * 100)), icon: Brain, color: "purple" },
    { label: "Situations", value: Math.min(100, Math.round((completedSituations / totalSituations) * 100)), icon: MessageCircle, color: "coral" },
    { label: "Speaking", value: Math.min(100, voiceAttempts * 5), icon: Mic, color: "teal" },
    { label: "Writing", value: Math.min(100, progress.writingImprovementScore), icon: Wand2, color: "amber" },
    { label: "Games", value: Math.min(100, gameAccuracy), icon: Gamepad2, color: "green" },
  ];

  const weakAreas = progress.weakSkills.length > 0
    ? progress.weakSkills
    : ["Start practicing to identify weak areas"];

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
              <p className="text-gray-600 mt-1">Track your journey from A1 to C1</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section-container py-12">
        {/* CEFR Level Banner */}
        <div className="bg-gradient-to-r from-coral-600 to-purple-600 rounded-2xl p-6 md:p-8 text-white mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                <Star className="w-8 h-8" />
              </div>
              <div>
                <p className="text-white/80 text-sm font-medium mb-1">Current Level</p>
                <h2 className="text-3xl font-bold">{currentLevel} — {getLevel()}</h2>
                <p className="text-white/90 mt-1">{getLevelDescription(currentLevel)}</p>
              </div>
            </div>
            {nextLevel && (
              <div className="text-center md:text-right">
                <p className="text-white/80 text-sm font-medium mb-1">Next Milestone</p>
                <p className="text-2xl font-bold">{nextLevel}</p>
                <div className="w-32 bg-white/20 rounded-full h-2 mt-2 mx-auto md:ml-auto">
                  <div className="bg-white h-full rounded-full" style={{ width: `${Math.min(100, (currentLevelIndex / 4) * 100 + 20)}%` }} />
                </div>
              </div>
            )}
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

        {/* Skill Breakdown */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 mb-8">
          <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-6">
            <Zap className="w-5 h-5 text-coral-600" /> Skill Breakdown
          </h3>
          <div className="space-y-4">
            {skillBreakdown.map((skill) => {
              const Icon = skill.icon;
              return (
                <div key={skill.label}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <Icon className={`w-4 h-4 text-${skill.color}-600`} />
                      <span className="text-sm font-medium text-gray-700">{skill.label}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">{skill.value}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div className={`bg-${skill.color}-500 h-full rounded-full transition-all`} style={{ width: `${skill.value}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Feedback & Weak Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-4">
              <Wand2 className="w-5 h-5 text-purple-600" /> AI Feedback Summary
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-xl">
                <span className="text-sm text-gray-700">AI Corrections Used</span>
                <span className="font-bold text-purple-700">{aiCount}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-xl">
                <span className="text-sm text-gray-700">Writing Samples</span>
                <span className="font-bold text-purple-700">{progress.writingSamplesCount}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-xl">
                <span className="text-sm text-gray-700">Writing Score</span>
                <span className="font-bold text-purple-700">{progress.writingImprovementScore}%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-xl">
                <span className="text-sm text-gray-700">Last Recommendation</span>
                <span className="font-bold text-purple-700 text-right text-xs max-w-[50%]">
                  {progress.lastRecommendedPractice || "No feedback yet"}
                </span>
              </div>
            </div>
            <Link href="/ai-correction">
              <button className="btn-primary w-full mt-4 flex items-center justify-center gap-2">
                <Wand2 className="w-4 h-4" /> Get AI Feedback
              </button>
            </Link>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-amber-600" /> Weak Areas
            </h3>
            <div className="space-y-2">
              {weakAreas.slice(0, 5).map((skill, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl">
                  <Target className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="text-sm text-gray-800">{skill}</span>
                </div>
              ))}
            </div>
            {progress.lastRecommendedPractice && (
              <div className="mt-4 p-3 bg-teal-50 rounded-xl border border-teal-200">
                <p className="text-xs font-semibold text-teal-700 mb-1">Recommended Next Action</p>
                <p className="text-sm text-teal-800">{progress.lastRecommendedPractice}</p>
              </div>
            )}
          </div>
        </div>

        {/* A1→C1 Learning Path */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 mb-8">
          <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-coral-600" /> A1 → C1 Learning Path
          </h3>
          <div className="space-y-4">
            {learningPath.map((level, idx) => {
              const isActive = level.level === currentLevel;
              const isCompleted = idx < currentLevelIndex;
              return (
                <div key={level.level} className={`flex items-start gap-4 p-4 rounded-xl border-2 transition-all ${
                  isActive ? "border-coral-300 bg-coral-50 shadow-sm" :
                  isCompleted ? "border-green-200 bg-green-50/50" :
                  "border-gray-100 bg-white"
                }`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm ${
                    isActive ? "bg-coral-500 text-white" :
                    isCompleted ? "bg-green-500 text-white" :
                    "bg-gray-100 text-gray-400"
                  }`}>
                    {isCompleted ? <CheckCircle className="w-5 h-5" /> : level.level}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className={`font-bold ${isActive ? "text-coral-700" : isCompleted ? "text-gray-900" : "text-gray-500"}`}>
                        {level.title}
                      </h4>
                      {isActive && <span className="text-xs bg-coral-100 text-coral-700 px-2 py-0.5 rounded-full font-medium">Current</span>}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{level.goal}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {level.skillsToMaster.slice(0, 3).map(skill => (
                        <span key={skill} className="text-xs bg-white border border-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 shrink-0 mt-1 ${isActive ? "text-coral-500" : "text-gray-300"}`} />
                </div>
              );
            })}
          </div>
        </div>

        {/* CEFR Progress Bars */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 mb-8">
          <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-6">
            <BookOpen className="w-5 h-5 text-teal-600" /> Level Progress by CEFR
          </h3>
          <div className="space-y-4">
            {cefrKeys.map((key) => {
              const lp = progress.levelProgressByCEFR[key] || { completed: 0, total: 10 };
              const pct = Math.round((lp.completed / lp.total) * 100);
              return (
                <div key={key}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{key}</span>
                    <span className="text-sm font-bold text-gray-900">{lp.completed}/{lp.total}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div className="bg-teal-500 h-full rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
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
                { icon: Wand2, title: "AI Writer", desc: "Get 5 AI corrections", unlocked: aiCount >= 5, color: "purple" },
                { icon: Trophy, title: "Expresser", desc: "Complete all situations", unlocked: completedSituations === totalSituations, color: "green" },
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
