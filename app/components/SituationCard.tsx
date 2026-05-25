"use client";

import Link from "next/link";
import { CheckCircle, Circle, MessageCircle, ArrowRight } from "lucide-react";
import { SituationCard as SituationType } from "../types";

interface Props {
  situation: SituationType;
  isCompleted: boolean;
}

export default function SituationCard({ situation, isCompleted }: Props) {
  return (
    <Link href={`/situations/${situation.id}`}>
      <div className={`card-hover bg-white rounded-2xl p-6 border-2 transition-all cursor-pointer ${
        isCompleted ? "border-green-200 bg-green-50/30" : "border-gray-100 hover:border-coral-200"
      }`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
              isCompleted ? "bg-green-100" : "bg-coral-100"
            }`}>
              {situation.emoji}
            </div>
            <div>
              <span className="text-xs font-semibold text-coral-600 bg-coral-50 px-2 py-1 rounded-full">
                {situation.category}
              </span>
              <h3 className="font-bold text-gray-900 mt-1">{situation.situation}</h3>
            </div>
          </div>
          {isCompleted ? (
            <CheckCircle className="w-6 h-6 text-green-500" />
          ) : (
            <Circle className="w-6 h-6 text-gray-300" />
          )}
        </div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{situation.context}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>{situation.alternatives.length} expressions</span>
            <span>{situation.relatedWords.length} words</span>
          </div>
          <div className={`flex items-center gap-1 text-sm font-medium ${isCompleted ? "text-green-600" : "text-coral-600"}`}>
            {isCompleted ? "Completed" : "Practice"} <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
