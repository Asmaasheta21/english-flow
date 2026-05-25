"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { useProgress } from "../hooks/useProgress";
import situations from "../data/situations";
import {
  MessageCircle, CheckCircle, ArrowLeft, ArrowRight, Volume2,
  Film, Lightbulb, GraduationCap, Mic, ChevronDown, ChevronUp,
  Copy, Check
} from "lucide-react";

export default function SituationDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const situation = situations.find((s) => s.id === id);
  const { progress, completeSituation, updateStreak, markWordKnown } = useProgress();
  const [activeTab, setActiveTab] = useState<"expressions" | "movie" | "practice">("expressions");
  const [expandedAlt, setExpandedAlt] = useState<number | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [practiceAnswer, setPracticeAnswer] = useState("");
  const [showSample, setShowSample] = useState(false);

  if (!situation) {
    return (
      <div className="section-container py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Situation not found</h1>
        <Link href="/situations"><button className="btn-primary">Back to Situations</button></Link>
      </div>
    );
  }

  const isCompleted = progress.completedSituations.includes(situation.id);
  const prev = situations.find((s) => s.id === id - 1);
  const next = situations.find((s) => s.id === id + 1);

  const handleComplete = () => {
    if (!isCompleted) {
      completeSituation(situation.id);
      situation.relatedWords.forEach((w) => markWordKnown(w));
      updateStreak();
    }
  };

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = 0.9;
      window.speechSynthesis.speak(u);
    }
  };

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="section-container py-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/situations">
              <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
                <ArrowLeft className="w-5 h-5" /><span className="font-medium">All Situations</span>
              </button>
            </Link>
            <div className="flex items-center gap-2">
              {prev && <Link href={`/situations/${prev.id}`}><button className="p-2 rounded-lg hover:bg-gray-100"><ArrowLeft className="w-5 h-5 text-gray-600" /></button></Link>}
              <span className="text-sm font-medium text-gray-500">{situation.id} / {situations.length}</span>
              {next && <Link href={`/situations/${next.id}`}><button className="p-2 rounded-lg hover:bg-gray-100"><ArrowRight className="w-5 h-5 text-gray-600" /></button></Link>}
            </div>
          </div>

          <div className="flex items-start justify-between">
            <div>
              <span className="inline-block bg-coral-100 text-coral-700 text-xs font-bold px-3 py-1 rounded-full mb-3">{situation.category}</span>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl">{situation.emoji}</span>
                <h1 className="text-3xl font-bold text-gray-900">{situation.situation}</h1>
              </div>
              <p className="text-gray-600">{situation.context}</p>
            </div>
            {isCompleted && (
              <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-xl">
                <CheckCircle className="w-5 h-5" /><span className="font-semibold text-sm">Practiced</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Base Expression Banner */}
      <div className="bg-gradient-to-r from-coral-50 to-teal-50 border-b border-gray-200">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Base Expression</p>
              <div className="flex items-center gap-3">
                <p className="text-xl font-bold text-gray-900">{situation.baseExpression}</p>
                <p className="text-gray-500" dir="rtl">{situation.baseArabic}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => speak(situation.baseExpression)} className="p-3 rounded-xl bg-white shadow-sm hover:shadow-md transition-all text-coral-600">
                <Volume2 className="w-5 h-5" />
              </button>
              <button onClick={() => copyText(situation.baseExpression)} className="p-3 rounded-xl bg-white shadow-sm hover:shadow-md transition-all text-gray-600">
                {copied === situation.baseExpression ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="section-container">
          <div className="flex gap-1">
            {(["expressions", "movie", "practice"] as const).map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-medium text-sm border-b-2 transition-all ${
                  activeTab === tab ? "border-coral-500 text-coral-700" : "border-transparent text-gray-500 hover:text-gray-700"
                }`}>
                {tab === "expressions" && <span className="flex items-center gap-2"><GraduationCap className="w-4 h-4" /> Alternatives ({situation.alternatives.length})</span>}
                {tab === "movie" && <span className="flex items-center gap-2"><Film className="w-4 h-4" /> Movie Example</span>}
                {tab === "practice" && <span className="flex items-center gap-2"><Mic className="w-4 h-4" /> Express Yourself</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="section-container py-8">
        {/* Expressions Tab */}
        {activeTab === "expressions" && (
          <div className="max-w-3xl space-y-4">
            {situation.alternatives.map((alt, index) => (
              <div key={index} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <button onClick={() => setExpandedAlt(expandedAlt === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3 text-left">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      alt.tone === "formal" ? "bg-blue-100 text-blue-700" :
                      alt.tone === "casual" ? "bg-green-100 text-green-700" :
                      alt.tone === "polite" ? "bg-purple-100 text-purple-700" :
                      alt.tone === "direct" ? "bg-amber-100 text-amber-700" :
                      "bg-coral-100 text-coral-700"
                    }`}>{alt.tone}</span>
                    <h3 className="font-bold text-gray-900">{alt.expression}</h3>
                  </div>
                  {expandedAlt === index ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </button>
                {expandedAlt === index && (
                  <div className="px-6 pb-6 space-y-3">
                    <p className="text-gray-600"><span className="font-semibold text-gray-900">When to use:</span> {alt.whenToUse}</p>
                    <div className="bg-teal-50 rounded-xl p-4 flex items-start justify-between group">
                      <p className="text-gray-800 italic">"{alt.example}"</p>
                      <button onClick={() => speak(alt.example)} className="p-2 rounded-lg hover:bg-teal-100 text-gray-400 hover:text-teal-600 transition-colors opacity-0 group-hover:opacity-100">
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => copyText(alt.expression)} className="text-sm text-gray-500 hover:text-coral-600 flex items-center gap-1">
                        {copied === alt.expression ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />} Copy
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Related Words */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-500" /> Related Words to Learn
              </h3>
              <div className="flex flex-wrap gap-2">
                {situation.relatedWords.map((word) => (
                  <span key={word} className="px-4 py-2 bg-gray-100 rounded-xl text-sm font-medium text-gray-700 hover:bg-coral-50 hover:text-coral-700 transition-colors cursor-pointer"
                    onClick={() => speak(word)}>
                    {word}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Movie Tab */}
        {activeTab === "movie" && (
          <div className="max-w-3xl">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <Film className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">{situation.movieExample.movie}</h2>
                  <p className="text-sm text-gray-500">{situation.movieExample.scene}</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {situation.movieExample.dialogue.map((line, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-4 flex items-start justify-between group">
                    <p className="text-gray-800 font-medium">{line}</p>
                    <button onClick={() => speak(line)} className="p-2 rounded-lg hover:bg-gray-200 text-gray-400 hover:text-gray-600 transition-colors opacity-0 group-hover:opacity-100">
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                  <p className="text-amber-800 text-sm leading-relaxed">{situation.movieExample.note}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Practice Tab */}
        {activeTab === "practice" && (
          <div className="max-w-3xl">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                  <Mic className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">Express Yourself</h2>
                  <p className="text-sm text-gray-500">Write or say your response. Then compare with the sample.</p>
                </div>
              </div>

              <div className="bg-coral-50 rounded-xl p-4 mb-6 border border-coral-100">
                <p className="font-semibold text-coral-900 mb-2">Your Scenario:</p>
                <p className="text-coral-800">{situation.practice.prompt}</p>
              </div>

              <div className="space-y-2 mb-6">
                <p className="text-sm font-semibold text-gray-700">Hints:</p>
                {situation.practice.hints.map((hint, i) => (
                  <p key={i} className="text-sm text-gray-600 flex items-start gap-2">
                    <span className="text-coral-500 font-bold">{i + 1}.</span> {hint}
                  </p>
                ))}
              </div>

              <textarea
                value={practiceAnswer}
                onChange={(e) => setPracticeAnswer(e.target.value)}
                placeholder="Write your response here... (or practice saying it out loud!)"
                className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-coral-300 focus:outline-none resize-none min-h-[120px] text-gray-800"
              />

              <div className="flex items-center justify-between mt-4">
                <button
                  onClick={() => speak(practiceAnswer || situation.practice.prompt)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-50 text-teal-700 font-medium hover:bg-teal-100 transition-colors"
                >
                  <Volume2 className="w-4 h-4" /> Read Aloud
                </button>
                <button
                  onClick={() => setShowSample(!showSample)}
                  className="text-coral-600 font-semibold text-sm hover:text-coral-700"
                >
                  {showSample ? "Hide" : "Show"} Sample Answer
                </button>
              </div>

              {showSample && (
                <div className="mt-4 bg-teal-50 rounded-xl p-4 border border-teal-200 animate-in fade-in">
                  <p className="text-sm font-semibold text-teal-800 mb-1">Sample Answer:</p>
                  <p className="text-teal-900">{situation.practice.sampleAnswer}</p>
                  <button onClick={() => speak(situation.practice.sampleAnswer)} className="mt-2 flex items-center gap-2 text-sm text-teal-600 hover:text-teal-800">
                    <Volume2 className="w-4 h-4" /> Listen
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action */}
      <div className="bg-white border-t border-gray-200 sticky bottom-0 z-40">
        <div className="section-container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {prev && <Link href={`/situations/${prev.id}`}><button className="btn-secondary flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> Previous</button></Link>}
            </div>
            <div className="flex items-center gap-4">
              {!isCompleted ? (
                <button onClick={handleComplete} className="btn-primary flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" /> Mark as Practiced
                </button>
              ) : (
                <Link href={`/games?focus=${situation.category}`}>
                  <button className="btn-primary flex items-center gap-2 bg-teal-600 hover:bg-teal-700">
                    Play Related Games <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
              )}
              {next && <Link href={`/situations/${next.id}`}><button className="btn-secondary flex items-center gap-2">Next <ArrowRight className="w-4 h-4" /></button></Link>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
