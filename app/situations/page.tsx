"use client";

import { useState } from "react";
import Link from "next/link";
import { useProgress } from "../hooks/useProgress";
import situations from "../data/situations";
import { MessageCircle, CheckCircle, Circle, Search, Filter, ArrowRight } from "lucide-react";

export default function SituationsPage() {
  const { progress } = useProgress();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const categories = Array.from(new Set(situations.map(s => s.category)));

  const filtered = situations.filter((s) => {
    const matchSearch = s.situation.toLowerCase().includes(search.toLowerCase()) ||
                        s.context.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === "all" || s.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-coral-100 rounded-xl flex items-center justify-center">
                <MessageCircle className="w-7 h-7 text-coral-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Situations</h1>
                <p className="text-gray-600 mt-1">Practice real-life English conversations from A1 to C1</p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search situations..."
                  className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:border-coral-300 focus:outline-none w-48"
                />
              </div>
              <Filter className="w-5 h-5 text-gray-400" />
              <button onClick={() => setCategoryFilter("all")}
                className={`px-3 py-1 rounded-lg text-xs font-medium ${categoryFilter === "all" ? "bg-coral-100 text-coral-700" : "bg-gray-100 text-gray-600"}`}>
                All
              </button>
              {categories.map((cat) => (
                <button key={cat} onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium ${categoryFilter === cat ? "bg-coral-100 text-coral-700" : "bg-gray-100 text-gray-600"}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((situation) => {
            const isDone = progress.completedSituations.includes(situation.id);
            return (
              <Link key={situation.id} href={`/situations/${situation.id}`}>
                <div className={`card-hover bg-white rounded-2xl p-5 border-2 transition-all cursor-pointer ${
                  isDone ? "border-green-200 bg-green-50/30" : "border-gray-100 hover:border-coral-200"
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${isDone ? "bg-green-100" : "bg-coral-100"}`}>
                        {situation.emoji}
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-coral-600 bg-coral-50 px-2 py-0.5 rounded-full">
                          {situation.category}
                        </span>
                        <h3 className="font-bold text-gray-900 text-sm mt-0.5">{situation.situation}</h3>
                      </div>
                    </div>
                    {isDone ? <CheckCircle className="w-5 h-5 text-green-500" /> : <Circle className="w-5 h-5 text-gray-300" />}
                  </div>
                  <p className="text-gray-600 text-xs mb-3 line-clamp-2">{situation.context}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span>{situation.alternatives.length} expressions</span>
                      <span>{situation.relatedWords.length} words</span>
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-medium ${isDone ? "text-green-600" : "text-coral-600"}`}>
                      {isDone ? "Completed" : "Practice"} <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No situations found. Try a different search or filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
