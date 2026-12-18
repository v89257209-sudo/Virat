import { useState, useEffect, FormEvent } from "react";
import { Star, CheckCircle2, HelpCircle, ArrowRight, RotateCcw, Award } from "lucide-react";
import {
  generateDailyHomework,
  getTodayDateKey,
  normalizeMathAnswer,
  HomeworkQuestion,
} from "../data/homeworkGenerator";
import { SirJiAvatar } from "./SirJiAvatar";

interface HomeworkKaroSectionProps {
  totalStars: number;
  onAddStar: () => void;
}

interface QuestionResult {
  questionId: string;
  isCorrect: boolean;
  userAnswer: string;
}

const STORAGE_PREFIX = "only_study_hw_";

export function HomeworkKaroSection({ totalStars, onAddStar }: HomeworkKaroSectionProps) {
  const dateKey = getTodayDateKey();
  const [setOffset, setSetOffset] = useState(0);
  const [questions, setQuestions] = useState<HomeworkQuestion[]>(() =>
    generateDailyHomework(dateKey, 0)
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState<"idle" | "correct" | "wrong">("idle");
  const [showHint, setShowHint] = useState(false);
  const [results, setResults] = useState<Record<string, QuestionResult>>({});
  const [isFinished, setIsFinished] = useState(false);

  // Restore today's progress from localStorage on initial set 0
  useEffect(() => {
    if (setOffset !== 0) return;
    try {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}${dateKey}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.results) setResults(parsed.results);
        if (typeof parsed.currentIdx === "number") {
          setCurrentIdx(Math.min(parsed.currentIdx, 9));
        }
        if (typeof parsed.isFinished === "boolean") {
          setIsFinished(parsed.isFinished);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [dateKey, setOffset]);

  // Save today's progress when setOffset === 0
  useEffect(() => {
    if (setOffset !== 0) return;
    try {
      localStorage.setItem(
        `${STORAGE_PREFIX}${dateKey}`,
        JSON.stringify({ results, currentIdx, isFinished })
      );
    } catch {
      // ignore storage errors
    }
  }, [results, currentIdx, isFinished, dateKey, setOffset]);

  const currentQuestion = questions[currentIdx];
  const todayCorrectCount = Object.values(results).filter((r) => r.isCorrect).length;

  const handleCheckAnswer = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = normalizeMathAnswer(userAnswer);
    if (!cleaned) return;

    const isMatch = currentQuestion.acceptedAnswers.some(
      (ans) => normalizeMathAnswer(ans) === cleaned
    );

    const alreadySolvedCorrectly = results[currentQuestion.id]?.isCorrect === true;

    if (isMatch) {
      setFeedback("correct");
      if (!alreadySolvedCorrectly) {
        onAddStar();
      }
      setResults((prev) => ({
        ...prev,
        [currentQuestion.id]: {
          questionId: currentQuestion.id,
          isCorrect: true,
          userAnswer: userAnswer.trim(),
        },
      }));
    } else {
      setFeedback("wrong");
      if (!alreadySolvedCorrectly) {
        setResults((prev) => ({
          ...prev,
          [currentQuestion.id]: {
            questionId: currentQuestion.id,
            isCorrect: false,
            userAnswer: userAnswer.trim(),
          },
        }));
      }
    }
  };

  const handleNext = () => {
    setUserAnswer("");
    setFeedback("idle");
    setShowHint(false);
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRetrySame = () => {
    setUserAnswer("");
    setFeedback("idle");
  };

  const handleStartBonusSet = () => {
    const nextOffset = setOffset + 1;
    setSetOffset(nextOffset);
    setQuestions(generateDailyHomework(dateKey, nextOffset));
    setCurrentIdx(0);
    setUserAnswer("");
    setFeedback("idle");
    setShowHint(false);
    setResults({});
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <section aria-labelledby="homework-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Homework Karo · Poora Hua!
            </p>
            <h2
              id="homework-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1"
            >
              Aaj Ka Homework Report Card
            </h2>
          </div>
        </div>

        <SirJiAvatar
          mood="shabaash"
          dialogue={`Shabaash Beta! Tumne aaj ke 10 me se ${todayCorrectCount} sawaal sahi kiye!`}
          size="compact"
        />

        <div className="bg-white border-2 border-emerald-300 rounded-3xl p-6 sm:p-8 text-center shadow-sm space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
            <Award className="w-9 h-9" />
          </div>
          <div>
            <div className="font-mono text-4xl sm:text-5xl font-bold text-emerald-700 tabular-nums">
              {todayCorrectCount} / 10 Stars
            </div>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Kul Jama Stars: <strong className="text-amber-600">{totalStars} ⭐</strong>
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {questions.map((q) => {
              const r = results[q.id];
              return (
                <div
                  key={q.id}
                  className={`w-10 h-10 rounded-xl font-mono font-bold text-sm flex items-center justify-center border ${
                    r?.isCorrect
                      ? "bg-amber-100 border-amber-300 text-amber-800"
                      : "bg-slate-100 border-slate-200 text-slate-500"
                  }`}
                >
                  {r?.isCorrect ? "★" : q.index}
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleStartBonusSet}
              className="min-h-[50px] px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-lg inline-flex items-center gap-2 shadow-md cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" />
              <span>10 Naye Practice Sawaal Karo</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="homework-heading" className="space-y-6">
      {/* Header & Daily Star Progress */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Homework Karo · Roz 10 Sawaal
          </p>
          <h2
            id="homework-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1"
          >
            Aaj Ka 10 Sawaal Challenge
          </h2>
        </div>
        <div className="flex items-center gap-4 text-sm font-semibold text-slate-700 tabular-nums">
          <span>Sawaal {currentIdx + 1} / 10</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 text-amber-700">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span>Aaj ke Stars: {todayCorrectCount}</span>
          </span>
        </div>
      </div>

      {/* 10-Step Progress Dots (Interactive question jump) */}
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
        {questions.map((q, idx) => {
          const r = results[q.id];
          const isCurrent = idx === currentIdx;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                setCurrentIdx(idx);
                setUserAnswer("");
                setFeedback("idle");
                setShowHint(false);
              }}
              className={`min-h-[42px] rounded-xl font-mono text-sm font-bold border-2 transition-all cursor-pointer flex items-center justify-center gap-1 ${
                isCurrent
                  ? "bg-emerald-600 text-white border-emerald-700 shadow-sm"
                  : r?.isCorrect
                  ? "bg-amber-50 text-amber-800 border-amber-300"
                  : r && !r.isCorrect
                  ? "bg-rose-50 text-rose-700 border-rose-200"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              <span>{q.index}</span>
              {r?.isCorrect && <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />}
            </button>
          );
        })}
      </div>

      {/* Question Card */}
      <div className="bg-white border-2 border-emerald-200 rounded-3xl p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Sawaal {currentQuestion.index} · {currentQuestion.topic}
          </span>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <HelpCircle className="w-4 h-4 text-emerald-600" />
            <span>{showHint ? "Hint Chhupao" : "Hint Dekho"}</span>
          </button>
        </div>

        <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
          {currentQuestion.prompt}
        </div>

        {showHint && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 text-sm text-amber-900 font-medium">
            Hint: {currentQuestion.hint}
          </div>
        )}

        {/* Answer Form */}
        <form onSubmit={handleCheckAnswer} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            inputMode="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Yahan apna jawab likho..."
            disabled={feedback === "correct"}
            className="flex-1 min-h-[54px] px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none font-mono text-xl font-bold text-slate-900 placeholder:font-sans placeholder:font-normal placeholder:text-base placeholder:text-slate-400 bg-slate-50 focus:bg-white"
          />
          {feedback !== "correct" ? (
            <button
              type="submit"
              className="min-h-[54px] px-7 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-lg shadow-md transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
            >
              JAWAB CHECK KARO
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[54px] px-7 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-display font-bold text-lg shadow-md inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{currentIdx === 9 ? "Report Card Dekho" : "Agla Sawaal"}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </form>

        {/* Feedback: CORRECT ("Shabaash Beta!" + Star) */}
        {feedback === "correct" && (
          <div className="space-y-4 pt-2">
            <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-sm">
                  <Star className="w-7 h-7 fill-slate-950" />
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-emerald-900 flex items-center gap-2">
                    <span>Shabaash Beta!</span>
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  </div>
                  <p className="text-sm text-emerald-800 font-medium">
                    Bilkul sahi jawab ({currentQuestion.displayAnswer})! Tumhe ek Golden Star mila!
                  </p>
                </div>
              </div>
            </div>
            <SirJiAvatar
              mood="shabaash"
              dialogue="Shabaash Beta! Ekdum sahi jawab diya tumne. Chalo agle sawaal par chalte hain!"
              size="compact"
            />
          </div>
        )}

        {/* Feedback: WRONG (Sir Ji dobara samjhaye) */}
        {feedback === "wrong" && (
          <div className="space-y-4 pt-2">
            <SirJiAvatar
              mood="teaching"
              dialogue="Koi baat nahi beta! Galti se hi seekhte hain. Dekho main board par dobara samjhata hoon:"
              size="compact"
            />
            <div className="chalkboard-surface rounded-2xl border-[6px] border-[#8B5A2B] p-4 sm:p-5 text-white space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Sir Ji Dobara Samjha Rahe Hain
              </div>
              <ol className="space-y-1.5 text-sm sm:text-base text-emerald-50">
                {currentQuestion.explanationSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono font-bold text-amber-300 shrink-0">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <div className="pt-3 border-t border-emerald-700/50 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-base font-bold text-amber-300">
                  Sahi Jawab: {currentQuestion.displayAnswer}
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleRetrySame}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Dobara Jawab Likho
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-semibold text-sm cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {currentIdx === 9 ? "Finish Karo" : "Agla Sawaal →"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
