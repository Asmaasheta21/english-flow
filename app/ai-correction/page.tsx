"use client";

import { useState } from "react";
import { Wand2, Sparkles, CheckCircle, AlertCircle, Lightbulb, RotateCcw, Copy, Check } from "lucide-react";

interface CorrectionResult {
  original: string;
  corrected: string;
  improvements: string[];
  grammarIssues: string[];
  tone: string;
  confidence: number;
}

// Mock AI correction (in production, this would call OpenAI/Claude API)
function mockAICorrection(text: string): CorrectionResult {
  let corrected = text;
  let issues: string[] = [];
  let improvements: string[] = [];

  if (text.toLowerCase().includes("i want")) {
    corrected = corrected.replace(/i want/gi, "I'd like");
    issues.push("'I want' can sound demanding; 'I'd like' is more polite");
  }
  if (text.toLowerCase().includes("can you")) {
    corrected = corrected.replace(/can you/gi, "could you");
    issues.push("'Can you' is direct; 'Could you' is more polite and professional");
  }
  if (text.toLowerCase().includes("very")) {
    corrected = corrected.replace(/very\s+(\w+)/gi, (match, p1) => {
      const strongerWords: Record<string, string> = {
        good: "excellent", bad: "terrible", happy: "thrilled", sad: "devastated",
        tired: "exhausted", angry: "furious", big: "enormous", small: "tiny"
      };
      return strongerWords[p1.toLowerCase()] || match;
    });
    issues.push("'Very' is weak. Use stronger adjectives instead.");
  }
  if (text.toLowerCase().includes("sorry")) {
    improvements.push("You apologize frequently. Consider if an apology is necessary or if gratitude works better ('Thank you for your patience' instead of 'Sorry for the delay')");
  }
  if (text.split(".").length < 3) {
    improvements.push("Consider expanding with one more sentence for context");
  }
  if (!text.includes("?") && !text.includes("!")) {
    improvements.push("Your tone is flat. Consider adding enthusiasm or curiosity");
  }

  return {
    original: text,
    corrected,
    improvements: improvements.length > 0 ? improvements : ["Great structure! Consider adding a personal touch to make it more memorable."],
    grammarIssues: issues.length > 0 ? issues : ["No major grammar issues detected!"],
    tone: text.includes("!") ? "Enthusiastic" : text.includes("?") ? "Curious" : "Professional",
    confidence: Math.min(95, 60 + (issues.length === 0 ? 20 : 0) + (improvements.length < 2 ? 15 : 0))
  };
}

export default function AICorrectionPage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<CorrectionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCorrect = () => {
    if (!input.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setResult(mockAICorrection(input));
      setLoading(false);
    }, 1500);
  };

  const copyCorrected = () => {
    if (result) {
      navigator.clipboard.writeText(result.corrected);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const examples = [
    "I want to ask for a raise but I don't know how.",
    "Can you help me with this project? I'm stuck.",
    "I'm very sorry for the delay. I'll send it soon.",
    "This is good but I think we need more time.",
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
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">AI Sentence Correction</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Write it. We'll make it sharper, clearer, and more confident.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        <div className="max-w-3xl mx-auto">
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
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" /> Corrected Version
                  </h3>
                  <button onClick={copyCorrected} className="flex items-center gap-1 text-sm text-gray-500 hover:text-purple-600">
                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
                  <p className="text-lg text-gray-800 dark:text-gray-200">{result.corrected}</p>
                </div>
                {result.corrected !== result.original && (
                  <div className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    <span className="line-through">{result.original}</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
                  <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-amber-500" /> Grammar & Style
                  </h3>
                  <ul className="space-y-2">
                    {result.grammarIssues.map((issue, i) => (
                      <li key={i} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                        <span className="text-amber-500 mt-0.5">•</span> {issue}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
                  <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-purple-500" /> Improvements
                  </h3>
                  <ul className="space-y-2">
                    {result.improvements.map((imp, i) => (
                      <li key={i} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                        <span className="text-purple-500 mt-0.5">•</span> {imp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Detected Tone</p>
                    <p className="font-bold text-gray-900 dark:text-gray-100">{result.tone}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Confidence Score</p>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div className="bg-gradient-to-r from-coral-500 to-purple-500 h-full rounded-full" style={{ width: `${result.confidence}%` }} />
                      </div>
                      <span className="font-bold text-gray-900 dark:text-gray-100">{result.confidence}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 border border-amber-200 dark:border-amber-800">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">Coming Soon: Real AI</p>
                <p className="text-sm text-amber-700 dark:text-amber-400 mt-1">
                  This demo uses pattern matching. To connect real AI (OpenAI GPT-4 / Claude), 
                  add your API key in <code className="bg-amber-100 dark:bg-amber-900/40 px-1 rounded">.env.local</code>:
                </p>
                <code className="block mt-2 p-2 bg-white dark:bg-gray-800 rounded text-xs text-gray-700 dark:text-gray-300 font-mono">
                  OPENAI_API_KEY=sk-...<br/>
                  # Then update the mockAICorrection function to call the real API
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
