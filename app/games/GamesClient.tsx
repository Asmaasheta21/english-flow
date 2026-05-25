"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useProgress } from "../hooks/useProgress";
import { scrambleQuestions, contextQuestions, shadowQuestions } from "../data/games";
import { GameQuestion } from "../types";
import {
  Gamepad2, CheckCircle, XCircle, ArrowRight, Trophy,
  RotateCcw, Puzzle, Brain, Mic, Volume2, Sparkles,
  Zap, Timer
} from "lucide-react";
import Link from "next/link";

type GameType = "scramble" | "context" | "shadow";

export default function GamesPage() {
  const searchParams = useSearchParams();
  const focusParam = searchParams.get("focus");
  const [gameType, setGameType] = useState<GameType>("scramble");
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [scrambleWords, setScrambleWords] = useState<string[]>([]);
  const [scrambleAnswer, setScrambleAnswer] = useState<string[]>([]);
  const [shadowRecorded, setShadowRecorded] = useState(false);
  const [answers, setAnswers] = useState<{q: string; correct: boolean}[]>([]);
  const [timer, setTimer] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  const { progress, saveGameScore, updateStreak } = useProgress();

  const getQuestions = (): GameQuestion[] => {
    switch (gameType) {
      case "scramble": return scrambleQuestions;
      case "context": return contextQuestions;
      case "shadow": return shadowQuestions;
    }
  };

  const questions = getQuestions();
  const question = questions[currentQ];

  useEffect(() => {
    if (gameType === "scramble" && question?.words) {
      setScrambleWords([...question.words].sort(() => Math.random() - 0.5));
      setScrambleAnswer([]);
    }
    setCurrentQ(0); setScore(0); setGameOver(false);
    setSelectedAnswer(null); setShowResult(false);
    setAnswers([]); setTimer(0); setTimerActive(true);
  }, [gameType]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerActive && !gameOver) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, gameOver]);

  const handleScrambleWord = (word: string, index: number) => {
    setScrambleWords(prev => prev.filter((_, i) => i !== index));
    setScrambleAnswer(prev => [...prev, word]);
  };

  const handleScrambleRemove = (index: number) => {
    const word = scrambleAnswer[index];
    setScrambleAnswer(prev => prev.filter((_, i) => i !== index));
    setScrambleWords(prev => [...prev, word]);
  };

  const checkScramble = () => {
    const answer = scrambleAnswer.join(" ");
    const isCorrect = answer.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();
    handleAnswer(isCorrect, answer);
  };

  const handleAnswer = (isCorrect: boolean, answer: string) => {
    setShowResult(true);
    if (isCorrect) setScore(s => s + 1);
    setAnswers(prev => [...prev, { q: question.question, correct: isCorrect }]);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(c => c + 1);
      setSelectedAnswer(null); setShowResult(false);
      setShadowRecorded(false);
      if (gameType === "scramble" && questions[currentQ + 1]?.words) {
        setScrambleWords([...questions[currentQ + 1].words!].sort(() => Math.random() - 0.5));
        setScrambleAnswer([]);
      }
    } else {
      setGameOver(true);
      setTimerActive(false);
      const accuracy = Math.round((score + (selectedAnswer === question?.correctAnswer ? 1 : 0)) / questions.length * 100);
      saveGameScore(gameType, accuracy);
      updateStreak();
    }
  };

  const handleRestart = () => {
    setCurrentQ(0); setScore(0); setGameOver(false);
    setSelectedAnswer(null); setShowResult(false);
    setShadowRecorded(false); setAnswers([]);
    setTimer(0); setTimerActive(true);
    if (gameType === "scramble" && questions[0]?.words) {
      setScrambleWords([...questions[0].words].sort(() => Math.random() - 0.5));
      setScrambleAnswer([]);
    }
  };

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = 0.9;
      window.speechSynthesis.speak(u);
    }
  };

  const formatTime = (s: number) => `${Math.floor(s/60)}:${(s%60).toString().padStart(2,"0")}`;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="section-container py-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center">
              <Gamepad2 className="w-7 h-7 text-amber-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Games</h1>
              <p className="text-gray-600 mt-1">Practice through play — 3 ways to level up</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        {/* Game Selector */}
        {!gameOver && (
          <div className="flex items-center gap-2 mb-8">
            {([
              { id: "scramble" as GameType, label: "Sentence Scramble", icon: Puzzle, desc: "Build sentences from scattered words" },
              { id: "context" as GameType, label: "Context Match", icon: Brain, desc: "Pick the best expression for each situation" },
              { id: "shadow" as GameType, label: "Shadow Speaking", icon: Mic, desc: "Listen and repeat like a native" },
            ]).map((g) => {
              const Icon = g.icon;
              return (
                <button key={g.id} onClick={() => setGameType(g.id)}
                  className={`flex-1 p-4 rounded-xl border-2 text-left transition-all ${
                    gameType === g.id ? "border-amber-300 bg-amber-50 shadow-md" : "border-gray-100 bg-white hover:border-gray-200"
                  }`}>
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className={`w-5 h-5 ${gameType === g.id ? "text-amber-600" : "text-gray-400"}`} />
                    <span className={`font-bold text-sm ${gameType === g.id ? "text-amber-700" : "text-gray-700"}`}>{g.label}</span>
                  </div>
                  <p className="text-xs text-gray-500">{g.desc}</p>
                </button>
              );
            })}
          </div>
        )}

        {/* Game Over Screen */}
        {gameOver ? (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-3xl border border-gray-100 p-8 md:p-12 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-10 h-10 text-amber-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Game Complete!</h2>
              <p className="text-gray-600 mb-6">
                You answered {score} out of {questions.length} correctly in {formatTime(timer)}.
              </p>
              <div className="flex items-center justify-center gap-8 mb-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-600">{Math.round(score/questions.length*100)}%</div>
                  <p className="text-sm text-gray-500">Accuracy</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-teal-600">{formatTime(timer)}</div>
                  <p className="text-sm text-gray-500">Time</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-coral-600">{score}</div>
                  <p className="text-sm text-gray-500">Correct</p>
                </div>
              </div>
              <div className="text-left space-y-3 mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Review</h3>
                {answers.map((a, i) => (
                  <div key={i} className={`p-4 rounded-xl ${a.correct ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}>
                    <div className="flex items-start gap-3">
                      {a.correct ? <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" /> : <XCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />}
                      <p className="text-gray-800 text-sm">{a.q}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button onClick={handleRestart} className="btn-primary flex items-center gap-2">
                  <RotateCcw className="w-5 h-5" /> Play Again
                </button>
                <Link href="/situations">
                  <button className="btn-secondary flex items-center gap-2">Back to Situations <ArrowRight className="w-4 h-4" /></button>
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Active Game */
          <div className="max-w-3xl mx-auto">
            {/* Progress */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                <span>Question {currentQ + 1} of {questions.length}</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1"><Zap className="w-4 h-4 text-amber-500" /> Score: {score}</span>
                  <span className="flex items-center gap-1"><Timer className="w-4 h-4 text-gray-400" /> {formatTime(timer)}</span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-amber-500 h-full rounded-full transition-all" style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} />
              </div>
            </div>

            {question && (
              <div className="bg-white rounded-3xl border border-gray-100 p-8 md:p-10">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">{question.question}</h2>

                {/* SCRAMBLE GAME */}
                {gameType === "scramble" && question.words && (
                  <div className="space-y-6">
                    <div className="min-h-[60px] p-4 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 flex flex-wrap gap-2 items-center">
                      {scrambleAnswer.length === 0 ? (
                        <span className="text-gray-400 text-sm">Click words below to build the sentence...</span>
                      ) : (
                        scrambleAnswer.map((word, i) => (
                          <button key={i} onClick={() => handleScrambleRemove(i)}
                            className="px-3 py-2 bg-coral-100 text-coral-800 rounded-lg font-medium hover:bg-coral-200 transition-colors">
                            {word}
                          </button>
                        ))
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {scrambleWords.map((word, i) => (
                        <button key={i} onClick={() => handleScrambleWord(word, i)}
                          className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                          {word}
                        </button>
                      ))}
                    </div>
                    <button onClick={checkScramble}
                      disabled={scrambleAnswer.length === 0}
                      className="btn-primary w-full">
                      Check Answer
                    </button>
                  </div>
                )}

                {/* CONTEXT GAME */}
                {gameType === "context" && question.options && (
                  <div className="space-y-3">
                    {question.options.map((opt) => {
                      const isSelected = selectedAnswer === opt;
                      const isCorrect = opt === question.correctAnswer;
                      const showCorrect = showResult && isCorrect;
                      const showWrong = showResult && isSelected && !isCorrect;
                      return (
                        <button key={opt} onClick={() => !showResult && handleAnswer(opt === question.correctAnswer, opt)}
                          disabled={showResult}
                          className={`w-full text-left p-4 rounded-xl border-2 font-medium transition-all ${
                            showCorrect ? "border-green-500 bg-green-50 text-green-800" :
                            showWrong ? "border-red-500 bg-red-50 text-red-800" :
                            isSelected ? "border-amber-500 bg-amber-50 text-amber-800" :
                            "border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700"
                          }`}>
                          <div className="flex items-center justify-between">
                            <span>{opt}</span>
                            {showCorrect && <CheckCircle className="w-5 h-5 text-green-500" />}
                            {showWrong && <XCircle className="w-5 h-5 text-red-500" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* SHADOW GAME */}
                {gameType === "shadow" && (
                  <div className="space-y-6 text-center">
                    <button onClick={() => speak(question.correctAnswer)}
                      className="w-full p-6 bg-teal-50 rounded-xl border-2 border-teal-200 hover:border-teal-300 transition-all group">
                      <Volume2 className="w-8 h-8 text-teal-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                      <p className="text-teal-800 font-medium">Click to listen</p>
                      <p className="text-teal-600 text-sm mt-1">Listen carefully to the intonation</p>
                    </button>

                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-sm text-gray-600 mb-2">Now say it out loud, then click:</p>
                      <button onClick={() => setShadowRecorded(true)}
                        className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                          shadowRecorded ? "bg-green-100 text-green-700" : "bg-teal-100 text-teal-700 hover:bg-teal-200"
                        }`}>
                        {shadowRecorded ? <span className="flex items-center gap-2"><CheckCircle className="w-5 h-5" /> I said it!</span> : <span className="flex items-center gap-2"><Mic className="w-5 h-5" /> I practiced saying it</span>}
                      </button>
                    </div>

                    {shadowRecorded && (
                      <button onClick={() => handleAnswer(true, question.correctAnswer)}
                        className="btn-teal w-full">
                        Mark as Complete
                      </button>
                    )}
                  </div>
                )}

                {/* Explanation */}
                {showResult && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200 animate-in fade-in">
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
                      <p className="text-blue-800 text-sm leading-relaxed">{question.explanation}</p>
                    </div>
                  </div>
                )}

                {/* Next Button */}
                {showResult && (
                  <div className="mt-6 flex justify-end">
                    <button onClick={handleNext} className="btn-primary flex items-center gap-2">
                      {currentQ < questions.length - 1 ? <>Next <ArrowRight className="w-5 h-5" /></> : <>Finish <Trophy className="w-5 h-5" /></>}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
