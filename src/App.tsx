import { useState, useRef, useEffect } from "react";
import {
  BookOpen,
  MessageSquareText,
  ClipboardCheck,
  Star,
  ArrowUp,
  Sparkles,
  Camera,
  Mic,
} from "lucide-react";
import { SirJiAvatar } from "./components/SirJiAvatar";
import { PadhaiKaroSection } from "./components/PadhaiKaroSection";
import { DoubtPuchhoSection } from "./components/DoubtPuchhoSection";
import { HomeworkKaroSection } from "./components/HomeworkKaroSection";
import { StudyHelper9to12Section } from "./components/StudyHelper9to12Section";

type StudyMode = "padhai" | "doubt" | "homework" | "helper9to12";

const TOTAL_STARS_KEY = "only_study_total_stars";

export default function App() {
  const [activeMode, setActiveMode] = useState<StudyMode>("padhai");
  const [totalStars, setTotalStars] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(TOTAL_STARS_KEY);
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const workspaceRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(TOTAL_STARS_KEY, String(totalStars));
    } catch {
      // ignore storage error
    }
  }, [totalStars]);

  const openMode = (mode: StudyMode) => {
    setActiveMode(mode);
    setTimeout(() => {
      workspaceRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  };

  const scrollToTop = () => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={topRef} className="min-h-screen flex flex-col bg-[#FFFDF7] text-slate-900">
      {/* Compact Sticky Top Navigation (3-zone contract, <= 15% mobile height) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={scrollToTop}
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Only Study
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Main sections"
            className="hidden md:flex items-center gap-5 text-sm font-semibold text-slate-600"
          >
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => openMode("padhai")}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === "padhai" ? "text-sky-700 underline underline-offset-4" : "hover:text-slate-950"
              }`}
            >
              Padhai Karo
            </button>
            <button
              type="button"
              onClick={() => openMode("doubt")}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === "doubt" ? "text-orange-700 underline underline-offset-4" : "hover:text-slate-950"
              }`}
            >
              Doubt Puchho
            </button>
            <button
              type="button"
              onClick={() => openMode("homework")}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === "homework" ? "text-emerald-700 underline underline-offset-4" : "hover:text-slate-950"
              }`}
            >
              Homework Karo
            </button>
            <button
              type="button"
              onClick={() => openMode("helper9to12")}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === "helper9to12"
                  ? "text-indigo-700 underline underline-offset-4"
                  : "hover:text-slate-950"
              }`}
            >
              9–12 Helper
            </button>
          </nav>

          {/* Zone 3: Single primary action / star score jump */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openMode("homework")}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums shadow-xs"
            >
              <Star className="w-4 h-4 fill-slate-950" />
              <span>{totalStars} Stars</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 via-[#FFFDF7] to-[#FFFDF7] border-b border-amber-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 text-center">
            {/* Big Brand Title & Subtitle */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 text-balance">
              Virat Chaurasiya - Only Study
            </h1>
            <p className="mt-2 sm:mt-3 font-display text-xl sm:text-2xl md:text-3xl font-semibold text-orange-600 text-balance">
              Notes, Homework
            </p>

            {/* 3D Cartoon Maths Teacher — Sir Ji */}
            <div className="mt-7 sm:mt-9 flex justify-center">
              <SirJiAvatar
                mood="teaching"
                dialogue="Aao Beta, Maths Seekhte Hai!"
                size="hero"
              />
            </div>

            {/* 3 Big Colourful Action Buttons */}
            <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 max-w-4xl mx-auto">
              {/* 1. PADHAI KARO */}
              <button
                type="button"
                onClick={() => openMode("padhai")}
                className={`group min-h-[84px] rounded-3xl p-5 text-left transition-all cursor-pointer border-2 flex items-center gap-4 shadow-md hover:-translate-y-0.5 active:scale-[0.98] ${
                  activeMode === "padhai"
                    ? "bg-sky-600 text-white border-sky-700 ring-4 ring-sky-200"
                    : "bg-sky-500 hover:bg-sky-600 text-white border-sky-600"
                }`}
              >
                <div className="w-13 h-13 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-xl sm:text-2xl font-bold tracking-wide leading-tight">
                    1. PADHAI KARO
                  </div>
                  <div className="text-xs sm:text-sm text-sky-50 mt-0.5 font-medium">
                    Jod, Ghatao, Guna, Bhag, Table, Fraction
                  </div>
                </div>
              </button>

              {/* 2. DOUBT PUCHHO */}
              <button
                type="button"
                onClick={() => openMode("doubt")}
                className={`group min-h-[84px] rounded-3xl p-5 text-left transition-all cursor-pointer border-2 flex items-center gap-4 shadow-md hover:-translate-y-0.5 active:scale-[0.98] ${
                  activeMode === "doubt"
                    ? "bg-orange-600 text-white border-orange-700 ring-4 ring-orange-200"
                    : "bg-orange-500 hover:bg-orange-600 text-white border-orange-600"
                }`}
              >
                <div className="w-13 h-13 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                  <MessageSquareText className="w-7 h-7 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-xl sm:text-2xl font-bold tracking-wide leading-tight">
                    2. DOUBT PUCHHO
                  </div>
                  <div className="text-xs sm:text-sm text-orange-50 mt-0.5 font-medium">
                    Sawaal likho, step by step jawab pao
                  </div>
                </div>
              </button>

              {/* 3. HOMEWORK KARO */}
              <button
                type="button"
                onClick={() => openMode("homework")}
                className={`group min-h-[84px] rounded-3xl p-5 text-left transition-all cursor-pointer border-2 flex items-center gap-4 shadow-md hover:-translate-y-0.5 active:scale-[0.98] ${
                  activeMode === "homework"
                    ? "bg-emerald-600 text-white border-emerald-700 ring-4 ring-emerald-200"
                    : "bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-600"
                }`}
              >
                <div className="w-13 h-13 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                  <ClipboardCheck className="w-7 h-7 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-xl sm:text-2xl font-bold tracking-wide leading-tight">
                    3. HOMEWORK KARO
                  </div>
                  <div className="text-xs sm:text-sm text-emerald-50 mt-0.5 font-medium">
                    Roz 10 sawaal aur jeeto Golden Stars
                  </div>
                </div>
              </button>
            </div>

            {/* New Section Launch Button: 9 se 12 Study Helper */}
            <div className="mt-5 max-w-4xl mx-auto">
              <button
                type="button"
                onClick={() => openMode("helper9to12")}
                className={`w-full min-h-[82px] rounded-3xl p-5 text-left transition-all cursor-pointer border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md hover:-translate-y-0.5 active:scale-[0.99] ${
                  activeMode === "helper9to12"
                    ? "bg-indigo-700 text-white border-indigo-800 ring-4 ring-indigo-200"
                    : "bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-700"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-13 h-13 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                    <Sparkles className="w-7 h-7 text-amber-300" />
                  </div>
                  <div>
                    <div className="font-display text-xl sm:text-2xl font-bold tracking-wide leading-tight">
                      9 SE 12 STUDY HELPER
                    </div>
                    <div className="text-xs sm:text-sm text-indigo-100 mt-0.5 font-medium">
                      Maths, Physics, Chemistry, Biology, English, SST · Photo ya Mic se poochho
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-indigo-100 shrink-0 pl-17 sm:pl-0">
                  <span className="inline-flex items-center gap-1">
                    <Camera className="w-4 h-4 text-amber-300" />
                    <span>Photo</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Mic className="w-4 h-4 text-amber-300" />
                    <span>Voice</span>
                  </span>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* SINGLE-PAGE INTERACTIVE CLASSROOM WORKSPACE */}
        <div
          ref={workspaceRef}
          className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 scroll-mt-16"
        >
          {/* Quick Mode Switcher Toolbar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-2xl overflow-x-auto max-w-full">
              <button
                type="button"
                onClick={() => setActiveMode("padhai")}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeMode === "padhai"
                    ? "bg-sky-600 text-white shadow-xs"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                1. Padhai Karo
              </button>
              <button
                type="button"
                onClick={() => setActiveMode("doubt")}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeMode === "doubt"
                    ? "bg-orange-600 text-white shadow-xs"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                2. Doubt Puchho
              </button>
              <button
                type="button"
                onClick={() => setActiveMode("homework")}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeMode === "homework"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                3. Homework Karo
              </button>
              <button
                type="button"
                onClick={() => setActiveMode("helper9to12")}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeMode === "helper9to12"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                4. 9–12 Study Helper
              </button>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Upar Home Pe Jao</span>
            </button>
          </div>

          {/* Active Section */}
          {activeMode === "padhai" && <PadhaiKaroSection />}
          {activeMode === "doubt" && <DoubtPuchhoSection />}
          {activeMode === "homework" && (
            <HomeworkKaroSection
              totalStars={totalStars}
              onAddStar={() => setTotalStars((s) => s + 1)}
            />
          )}
          {activeMode === "helper9to12" && <StudyHelper9to12Section />}
        </div>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <span className="font-display font-bold text-slate-800">
            Only Study · Maths Seekho Aasan Bhasha Me
          </span>
          <span>Sir Ji ke saath Class 1 se 12 tak aasan padhai</span>
        </div>
      </footer>
    </div>
  );
}
