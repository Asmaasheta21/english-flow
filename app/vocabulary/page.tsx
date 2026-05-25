"use client";

import { useState } from "react";
import { useProgress } from "../hooks/useProgress";
import wordWebs from "../data/wordWebs";
import { Brain, Volume2, ArrowRight, Search, Filter, BookOpen } from "lucide-react";

export default function VocabularyPage() {
  const { progress, markWordKnown, markWordPractice } = useProgress();
  const [selectedWord, setSelectedWord] = useState(wordWebs[0]);
  const [filter, setFilter] = useState<"all" | "A1" | "A2" | "B1" | "B2" | "C1">("all");
  const [search, setSearch] = useState("");

  const filtered = wordWebs.filter((w) => {
    const matchFilter = filter === "all" || w.level === filter;
    const matchSearch = w.word.toLowerCase().includes(search.toLowerCase()) ||
                        w.meaning.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = 0.9;
      window.speechSynthesis.speak(u);
    }
  };

  const isKnown = (word: string) => progress.knownWords.includes(word);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center">
                <Brain className="w-7 h-7 text-purple-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Word Web</h1>
                <p className="text-gray-600 mt-1">Master one word with all its connections</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search words..."
                  className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:border-purple-300 focus:outline-none w-48"
                />
              </div>
              <Filter className="w-5 h-5 text-gray-400" />
              {(["all", "A1", "A2", "B1", "B2", "C1"] as const).map((l) => (
                <button key={l} onClick={() => setFilter(l)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium ${filter === l ? "bg-purple-100 text-purple-700" : "bg-gray-100 text-gray-600"}`}>
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Word List */}
          <div className="lg:col-span-1 space-y-2">
            {filtered.map((w) => (
              <button key={w.word} onClick={() => setSelectedWord(w)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  selectedWord.word === w.word ? "border-purple-300 bg-purple-50 shadow-md" : "border-gray-100 bg-white hover:border-purple-200"
                }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900">{w.word}</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{w.level}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-1">{w.meaning}</p>
                  </div>
                  {isKnown(w.word) && <span className="text-green-500 text-xs font-bold">✓</span>}
                </div>
              </button>
            ))}
          </div>

          {/* Word Detail */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-4xl font-bold text-gray-900">{selectedWord.word}</h2>
                    <button onClick={() => speak(selectedWord.word)} className="p-2 rounded-lg hover:bg-purple-50 text-gray-400 hover:text-purple-600 transition-colors">
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-gray-600">{selectedWord.meaning}</p>
                  <p className="text-gray-500 text-sm mt-1" dir="rtl">{selectedWord.arabic}</p>
                </div>
                <div className="flex items-center gap-2">
                  {!isKnown(selectedWord.word) ? (
                    <button onClick={() => markWordKnown(selectedWord.word)}
                      className="px-4 py-2 rounded-xl bg-green-100 text-green-700 text-sm font-semibold hover:bg-green-200 transition-colors">
                      Mark Known
                    </button>
                  ) : (
                    <span className="px-4 py-2 rounded-xl bg-green-50 text-green-700 text-sm font-semibold">Known ✓</span>
                  )}
                </div>
              </div>

              {/* Common Phrases */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-purple-500" /> Common Phrases
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedWord.commonPhrases.map((phrase) => (
                    <button key={phrase} onClick={() => speak(phrase)}
                      className="px-4 py-2 bg-purple-50 rounded-xl text-sm font-medium text-purple-700 hover:bg-purple-100 transition-colors">
                      {phrase}
                    </button>
                  ))}
                </div>
              </div>

              {/* Word Web Nodes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedWord.nodes.map((node, i) => (
                  <div key={i} className={`p-4 rounded-xl border ${
                    node.type === "synonym" ? "bg-blue-50 border-blue-200" :
                    node.type === "antonym" ? "bg-red-50 border-red-200" :
                    node.type === "collocation" ? "bg-green-50 border-green-200" :
                    node.type === "idiom" ? "bg-amber-50 border-amber-200" :
                    "bg-gray-50 border-gray-200"
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        node.type === "synonym" ? "bg-blue-100 text-blue-700" :
                        node.type === "antonym" ? "bg-red-100 text-red-700" :
                        node.type === "collocation" ? "bg-green-100 text-green-700" :
                        node.type === "idiom" ? "bg-amber-100 text-amber-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>{node.type}</span>
                      <span className="font-bold text-gray-900">{node.word}</span>
                    </div>
                    <p className="text-sm text-gray-600 italic">"{node.example}"</p>
                    <button onClick={() => speak(node.example)} className="mt-2 text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1">
                      <Volume2 className="w-3 h-3" /> Listen
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
