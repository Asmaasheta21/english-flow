"use client";

import { useState } from "react";
import { Wand2, Sparkles, CheckCircle, AlertCircle, Lightbulb, RotateCcw, Copy, Check, TrendingUp, Target, BookOpen, Zap, Award } from "lucide-react";
import { useProgress } from "../hooks/useProgress";

interface CorrectionResult {
  original: string;
  corrected: string;
  natural: string;
  professional: string;
  grammarNotes: string[];
  vocabularyUpgrades: string[];
  toneImprovements: string[];
  estimatedCEFR: string;
  weakSkill: string;
  recommendedNext: string;
  confidence: number;
}

function mockAICorrection(text: string): CorrectionResult {
  let corrected = text;
  let grammarNotes: string[] = [];
  let vocabUpgrades: string[] = [];
  let toneImprovements: string[] = [];
  let weakSkill = "";

  // Grammar checks
  if (text.toLowerCase().includes("i want")) {
    corrected = corrected.replace(/i want/gi, "I'd like");
    grammarNotes.push("Replace 'I want' with 'I'd like' for a more polite and professional tone.");
    weakSkill = "Politeness markers";
  }
  if (text.toLowerCase().includes("can you")) {
    corrected = corrected.replace(/can you/gi, "could you");
    grammarNotes.push("Use 'Could you' instead of 'Can you' to soften requests.");
    if (!weakSkill) weakSkill = "Modal verbs for politeness";
  }
  if (text.toLowerCase().includes("very")) {
    corrected = corrected.replace(/very\s+(\w+)/gi, (match, p1) => {
      const strongerWords: Record<string, string> = {
        good: "excellent", bad: "terrible", happy: "thrilled", sad: "devastated",
        tired: "exhausted", angry: "furious", big: "enormous", small: "tiny",
        important: "crucial", difficult: "challenging", nice: "delightful"
      };
      return strongerWords[p1.toLowerCase()] || match;
    });
    grammarNotes.push("Avoid 'very' + adjective. Use stronger, more specific adjectives instead.");
    if (!weakSkill) weakSkill = "Vocabulary precision";
  }
  if (/\bi'm\b/gi.test(text) && text.split(/[.!?]/).length < 3) {
    grammarNotes.push("Try varying your sentence structure. Starting every sentence with 'I' can feel repetitive.");
    if (!weakSkill) weakSkill = "Sentence variety";
  }
  if (!text.includes("?") && !text.includes("!") && text.length > 100) {
    toneImprovements.push("Your writing is informative but could benefit from a rhetorical question or exclamation to create engagement.");
  }
  if (text.toLowerCase().includes("sorry")) {
    toneImprovements.push("You apologize frequently. Consider replacing 'Sorry for the delay' with 'Thank you for your patience' to reframe positively.");
    if (!weakSkill) weakSkill = "Confidence in communication";
  }
  if (text.split(/\.|\?|!/).filter(s => s.trim().length > 0).length < 3) {
    grammarNotes.push("Consider expanding with one more sentence to provide context or a closing thought.");
  }

  // Vocabulary upgrades based on patterns
  if (text.toLowerCase().includes("good")) {
    vocabUpgrades.push("'Good' → 'effective', 'valuable', 'beneficial', or 'advantageous' depending on context.");
  }
  if (text.toLowerCase().includes("bad")) {
    vocabUpgrades.push("'Bad' → 'problematic', 'unfavorable', 'concerning', or 'suboptimal' for professional contexts.");
  }
  if (text.toLowerCase().includes("think")) {
    vocabUpgrades.push("'Think' → 'believe', 'consider', 'maintain', or 'am convinced' to sound more assertive.");
  }
  if (text.toLowerCase().includes("show")) {
    vocabUpgrades.push("'Show' → 'demonstrate', 'illustrate', 'reveal', or 'highlight' for stronger impact.");
  }

  // Natural version: keep meaning but make it conversational
  const natural = corrected
    .replace(/I would like to inquire/gi, "I'm wondering")
    .replace(/Please do not hesitate/gi, "Feel free")
    .replace(/at your earliest convenience/gi, "when you can")
    .replace(/pursuant to/gi, "following");

  // Professional version: elevate for business contexts
  const professional = corrected
    .replace(/I'd like/gi, "I would like to propose")
    .replace(/could you/gi, "would you be so kind as to")
    .replace(/good/gi, "highly favorable")
    .replace(/bad/gi, "suboptimal");

  // Determine CEFR level based on complexity
  const sentenceCount = text.split(/[.!?]/).filter(s => s.trim().length > 0).length;
  const avgWordLength = text.replace(/[^a-zA-Z\s]/g, "").split(/\s+/).filter(w => w.length > 0).reduce((a, b) => a + b.length, 0) / (text.split(/\s+/).filter(w => w.length > 0).length || 1);
  const hasComplexStructures = /\b(however|nevertheless|furthermore|consequently|although|despite|whereas)\b/gi.test(text);

  let estimatedCEFR = "A2";
  if (sentenceCount >= 5 && avgWordLength > 5 && hasComplexStructures) estimatedCEFR = "C1";
  else if (sentenceCount >= 4 && avgWordLength > 4.5) estimatedCEFR = "B2";
  else if (sentenceCount >= 3 && avgWordLength > 4) estimatedCEFR = "B1";
  else if (sentenceCount >= 2 && avgWordLength > 3.5) estimatedCEFR = "A2";
  else estimatedCEFR = "A1";

  if (!weakSkill) {
    const skills = ["Sentence variety", "Vocabulary precision", "Grammar accuracy", "Tone adjustment", "Formal register"];
    weakSkill = skills[Math.floor(Math.random() * skills.length)];
  }

  const recommendations = [
    "Try rewriting the same message in 3 different tones: casual, professional, and empathetic.",
    "Practice using transition words: 'Furthermore', 'Consequently', 'Nevertheless'.",
    "Record yourself reading your writing aloud. If it feels unnatural, simplify it.",
    "Replace 3 weak adjectives with stronger synonyms in your next message.",
    "Write a follow-up email to this message. Keep it under 50 words.",
    "Try using the passive voice strategically to sound more objective.",
  ];

  const confidence = Math.min(95, 55 + (grammarNotes.length === 0 ? 15 : 0) + (vocabUpgrades.length > 0 ? 10 : 0) + (toneImprovements.length > 0 ? 10 : 0) + (sentenceCount >= 3 ? 10 : 0));

  return {
    original: text,
    corrected,
    natural,
    professional,
    grammarNotes: grammarNotes.length > 0 ? grammarNotes : ["No major grammar issues detected. Keep practicing!"],
    vocabularyUpgrades: vocabUpgrades.length > 0 ? vocabUpgrades : ["Your vocabulary use is solid. Try exploring C1-level collocations next."],
    toneImprovements: toneImprovements.length > 0 ? toneImprovements : ["Your tone is consistent. Experiment with varying formality levels."],
    estimatedCEFR,
    weakSkill,
    recommendedNext: recommendations[Math.floor(Math.random() * recommendations.length)],
    confidence,
  };
}

export default function AICorrectionPage() {
  const { progress, saveAICorrection } = useProgress();
  const [input, setInput] = useState("");
  const [result, setResult] = useState<CorrectionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCorrect = () => {
    if (!input.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const res = mockAICorrection(input);
      setResult(res);
      saveAICorrection({
        estimatedCEFR: res.estimatedCEFR,
        weakSkills: [res.weakSkill],
        recommendedPractice: res.recommendedNext,
        improvementScore: res.confidence,
      });
      setLoading(false);
    }, 1500);
  };

  const copyText = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const examples = [
    "I want to ask for a raise but I don't know how.",
    "Can you help me with this project? I'm stuck.",
    "I'm very sorry for the delay. I'll send it soon.",
    "This is good but I think we need more time.",
    "We should talk about the budget because it's bad.",
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="section-container py-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
              <Wand2 className="w-7 h-7 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">AI English Coach</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Write it. We'll make it sharper, clearer, and more confident.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        <div className="max-w-3xl mx-auto">
          {/* Stats bar */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-3 text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400">Corrections</p>
              <p className="text-xl font-bold text-purple-600">{progress.aiCorrectionsCount}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-3 text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400">Est. Level</p>
              <p className="text-xl font-bold text-coral-600">{progress.estimatedLevel}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-3 text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400">Writing Score</p>
              <p className="text-xl font-bold text-teal-600">{progress.writingImprovementScore}%</p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 md:p-8 mb-6">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Your sentence or paragraph:
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Write something in English and we'll improve it..."
              className="w-full p-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 focus:border-purple-300 focus:outline-none resize-none min-h-[150px] text-gray-800 dark:text-gray-100 bg-transparent"
            />
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-gray-500 dark:text-gray-400">Try:</span>
                {examples.map((ex) => (
                  <button key={ex} onClick={() => setInput(ex)}
                    className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-purple-100 dark:hover:bg-purple-900/30 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                    {ex.length > 30 ? ex.slice(0, 30) + "..." : ex}
                  </button>
                ))}
              </div>
              <button onClick={handleCorrect} disabled={!input.trim() || loading}
                className="btn-primary flex items-center gap-2 disabled:opacity-50">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 animate-spin" /> Analyzing...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Wand2 className="w-5 h-5" /> Correct My English
                  </span>
                )}
              </button>
            </div>
          </div>

          {result && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              {/* Three Versions */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <VersionCard
                  title="Corrected"
                  text={result.corrected}
                  icon={<CheckCircle className="w-5 h-5 text-green-500" />}
                  color="green"
                  onCopy={() => copyText(result.corrected, "corrected")}
                  copied={copiedField === "corrected"}
                />
                <VersionCard
                  title="Natural"
                  text={result.natural}
                  icon={<Sparkles className="w-5 h-5 text-amber-500" />}
                  color="amber"
                  onCopy={() => copyText(result.natural, "natural")}
                  copied={copiedField === "natural"}
                />
                <VersionCard
                  title="Professional"
                  text={result.professional}
                  icon={<Award className="w-5 h-5 text-blue-500" />}
                  color="blue"
                  onCopy={() => copyText(result.professional, "professional")}
                  copied={copiedField === "professional"}
                />
              </div>

              {/* Grammar & Vocabulary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
                  <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-amber-500" /> Grammar Notes
                  </h3>
                  <ul className="space-y-2">
                    {result.grammarNotes.map((note, i) => (
                      <li key={i} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                        <span className="text-amber-500 mt-0.5">•</span> {note}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
                  <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-purple-500" /> Vocabulary Upgrades
                  </h3>
                  <ul className="space-y-2">
                    {result.vocabularyUpgrades.map((up, i) => (
                      <li key={i} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                        <span className="text-purple-500 mt-0.5">•</span> {up}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tone */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
                <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-coral-500" /> Tone & Confidence
                </h3>
                <ul className="space-y-2">
                  {result.toneImprovements.map((t, i) => (
                    <li key={i} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                      <span className="text-coral-500 mt-0.5">•</span> {t}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Assessment */}
              <div className="bg-gradient-to-r from-purple-50 to-coral-50 dark:from-purple-900/20 dark:to-coral-900/20 rounded-2xl border border-purple-200 dark:border-purple-800 p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Estimated CEFR Level</p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                      <TrendingUp className="w-5 h-5 text-purple-500" />
                      <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">{result.estimatedCEFR}</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Weak Skill Detected</p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                      <Target className="w-5 h-5 text-coral-500" />
                      <span className="text-lg font-bold text-gray-900 dark:text-gray-100">{result.weakSkill}</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Confidence Score</p>
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div className="bg-gradient-to-r from-coral-500 to-purple-500 h-full rounded-full" style={{ width: `${result.confidence}%` }} />
                      </div>
                      <span className="font-bold text-gray-900 dark:text-gray-100">{result.confidence}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendation */}
              <div className="bg-teal-50 dark:bg-teal-900/20 rounded-xl p-4 border border-teal-200 dark:border-teal-800">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-teal-600 dark:text-teal-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-teal-800 dark:text-teal-300">Recommended Next Practice</p>
                    <p className="text-sm text-teal-700 dark:text-teal-400 mt-1">{result.recommendedNext}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function VersionCard({ title, text, icon, color, onCopy, copied }: {
  title: string;
  text: string;
  icon: React.ReactNode;
  color: string;
  onCopy: () => void;
  copied: boolean;
}) {
  const colorMap: Record<string, string> = {
    green: "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
    amber: "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800",
    blue: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800",
  };
  return (
    <div className={`rounded-2xl border p-4 ${colorMap[color] || "bg-gray-50 border-gray-200"}`}>
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">{icon} {title}</h4>
        <button onClick={onCopy} className="text-xs text-gray-500 hover:text-purple-600 flex items-center gap-1">
          {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed">{text}</p>
    </div>
  );
}
