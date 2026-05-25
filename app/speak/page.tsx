"use client";

import { useState, useEffect, useRef } from "react";
import { useProgress } from "../hooks/useProgress";
import situations from "../data/situations";
import wordWebs from "../data/wordWebs";
import {
  Mic, Volume2, RotateCcw, CheckCircle, ArrowRight,
  MessageCircle, Brain, Sparkles, Zap, Flame
} from "lucide-react";

export default function SpeakPage() {
  const { progress, addVoiceAttempt, updateStreak } = useProgress();
  const [selectedCategory, setSelectedCategory] = useState<"situations" | "words">("situations");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [streakCount, setStreakCount] = useState(0);
  const [hasSpeechRecognition, setHasSpeechRecognition] = useState(false);

  const recognitionRef = useRef<any>(null);

  const items = selectedCategory === "situations"
    ? situations.map(s => ({ text: s.baseExpression, context: s.situation, source: s.movieExample.dialogue[0] }))
    : wordWebs.flatMap(w => w.commonPhrases.slice(0, 3).map(p => ({ text: p, context: `Using "${w.word}"`, source: "" })));

  const current = items[currentIndex];

  useEffect(() => {
    if (typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      setHasSpeechRecognition(true);
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = "en-US";
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const text = event.results[0][0].transcript;
        setTranscript(text);
        setIsListening(false);
        setShowFeedback(true);
        addVoiceAttempt();
        setStreakCount(s => s + 1);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const startListening = () => {
    if (recognitionRef.current) {
      setTranscript("");
      setShowFeedback(false);
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  const handleNext = () => {
    setCurrentIndex(i => (i + 1) % items.length);
    setTranscript("");
    setShowFeedback(false);
    updateStreak();
  };

  const getSimilarity = (a: string, b: string) => {
    const cleanA = a.toLowerCase().replace(/[^a-z\s]/g, "").trim();
    const cleanB = b.toLowerCase().replace(/[^a-z\s]/g, "").trim();
    const wordsA = cleanA.split(/\s+/);
    const wordsB = cleanB.split(/\s+/);
    const matches = wordsA.filter(w => wordsB.includes(w)).length;
    return Math.round((matches / Math.max(wordsA.length, wordsB.length)) * 100);
  };

  const similarity = transcript ? getSimilarity(transcript, current.text) : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="section-container py-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center">
              <Mic className="w-7 h-7 text-teal-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Speak Practice</h1>
              <p className="text-gray-600 mt-1">Listen, repeat, build confidence. Your voice matters.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        <div className="max-w-2xl mx-auto">
          {/* Category Selector */}
          <div className="flex items-center gap-2 mb-6">
            <button onClick={() => { setSelectedCategory("situations"); setCurrentIndex(0); setTranscript(""); setShowFeedback(false); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedCategory === "situations" ? "bg-coral-100 text-coral-700" : "bg-gray-100 text-gray-600"
              }`}>
              <MessageCircle className="w-4 h-4" /> Situations
            </button>
            <button onClick={() => { setSelectedCategory("words"); setCurrentIndex(0); setTranscript(""); setShowFeedback(false); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedCategory === "words" ? "bg-purple-100 text-purple-700" : "bg-gray-100 text-gray-600"
              }`}>
              <Brain className="w-4 h-4" /> Common Phrases
            </button>
          </div>

          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
              <span>Phrase {currentIndex + 1} of {items.length}</span>
              <span className="flex items-center gap-1"><Flame className="w-4 h-4 text-orange-500" /> Streak: {streakCount}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-teal-500 h-full rounded-full transition-all" style={{ width: `${((currentIndex + 1) / items.length) * 100}%` }} />
            </div>
          </div>

          {/* Main Card */}
          <div className="bg-white rounded-3xl border border-gray-100 p-8 md:p-10 text-center">
            <span className="inline-block bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1 rounded-full mb-4">
              {current.context}
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              "{current.text}"
            </h2>

            {current.source && (
              <p className="text-gray-500 text-sm mb-6 italic">{current.source}</p>
            )}

            {/* Listen Button */}
            <button onClick={() => speak(current.text)}
              className="mb-8 p-4 bg-teal-50 rounded-2xl border-2 border-teal-200 hover:border-teal-300 transition-all group w-full">
              <Volume2 className="w-8 h-8 text-teal-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-teal-800 font-medium">Listen to native pronunciation</p>
            </button>

            {/* Record Button */}
            <div className="mb-6">
              {!hasSpeechRecognition ? (
                <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                  <p className="text-amber-800 text-sm">
                    ⚠️ Your browser doesn't support voice recognition. Try Chrome or Edge for the full experience.
                    <br />You can still practice by saying it out loud!
                  </p>
                </div>
              ) : (
                <button onClick={startListening} disabled={isListening}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                    isListening
                      ? "bg-red-100 text-red-700 animate-pulse"
                      : "bg-gradient-to-r from-coral-500 to-coral-600 text-white hover:shadow-lg"
                  }`}>
                  {isListening ? (
                    <span className="flex items-center justify-center gap-2">
                      <Mic className="w-6 h-6" /> Listening... Speak now!
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Mic className="w-6 h-6" /> Tap & Speak
                    </span>
                  )}
                </button>
              )}
            </div>

            {/* Feedback */}
            {showFeedback && transcript && (
              <div className={`p-4 rounded-xl border-2 mb-6 animate-in fade-in ${
                similarity >= 70 ? "bg-green-50 border-green-200" :
                similarity >= 40 ? "bg-amber-50 border-amber-200" :
                "bg-red-50 border-red-200"
              }`}>
                <div className="flex items-center gap-2 mb-2 justify-center">
                  {similarity >= 70 ? <CheckCircle className="w-5 h-5 text-green-600" /> :
                   similarity >= 40 ? <Sparkles className="w-5 h-5 text-amber-600" /> :
                   <RotateCcw className="w-5 h-5 text-red-600" />}
                  <span className={`font-bold ${
                    similarity >= 70 ? "text-green-700" :
                    similarity >= 40 ? "text-amber-700" :
                    "text-red-700"
                  }`}>
                    {similarity >= 70 ? "Great job!" : similarity >= 40 ? "Getting there!" : "Try again!"}
                  </span>
                  <span className="text-sm text-gray-500">({similarity}% match)</span>
                </div>
                <p className="text-gray-700 text-sm">You said: "{transcript}"</p>
                {similarity < 70 && (
                  <p className="text-gray-500 text-xs mt-2">Tip: Listen again and focus on the rhythm and stress.</p>
                )}
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button onClick={() => { setCurrentIndex(i => (i - 1 + items.length) % items.length); setTranscript(""); setShowFeedback(false); }}
                className="p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors">
                <RotateCcw className="w-5 h-5 text-gray-600" />
              </button>
              <button onClick={handleNext} className="btn-teal flex items-center gap-2">
                Next Phrase <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tips */}
          <div className="mt-8 bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" /> Speaking Tips
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-teal-500 font-bold">1.</span> Don't worry about accent — clarity beats perfection.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-500 font-bold">2.</span> Record yourself daily. Compare week 1 to week 4.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-500 font-bold">3.</span> Shadow native speakers — copy their rhythm, not just words.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-500 font-bold">4.</span> Think in English for 5 minutes every morning.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
