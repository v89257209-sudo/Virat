import { useState } from "react";
import { BookOpen, RotateCcw, Lightbulb } from "lucide-react";
import { MATH_CHAPTERS, ChapterId } from "../data/mathChapters";
import { SirJiAvatar } from "./SirJiAvatar";

function FractionPizzaSvg({ numerator, denominator }: { numerator: number; denominator: number }) {
  const cx = 90;
  const cy = 90;
  const r = 74;

  const slices = Array.from({ length: denominator }, (_, idx) => {
    const startAngle = (idx * 2 * Math.PI) / denominator - Math.PI / 2;
    const endAngle = ((idx + 1) * 2 * Math.PI) / denominator - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = 2 * Math.PI / denominator > Math.PI ? 1 : 0;
    const d =
      denominator === 1
        ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
        : `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    const isFilled = idx < numerator;
    return { d, isFilled, idx };
  });

  return (
    <svg
      viewBox="0 0 180 180"
      className="w-40 h-40 sm:w-44 sm:h-44 mx-auto drop-shadow-md"
      role="img"
      aria-label={`Roti ke ${denominator} tukdon me se ${numerator} hisse`}
    >
      <circle cx={cx} cy={cy} r={r + 4} fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
      {slices.map((s) => (
        <path
          key={s.idx}
          d={s.d}
          fill={s.isFilled ? "#F97316" : "#FEF3C7"}
          stroke="#78350F"
          strokeWidth="2.5"
          className="transition-colors duration-200"
        />
      ))}
      <circle cx={cx} cy={cy} r="4" fill="#78350F" />
    </svg>
  );
}

export function PadhaiKaroSection() {
  const [activeChapterId, setActiveChapterId] = useState<ChapterId>("jod");

  // Interactive Sandbox States per chapter
  const [jodA, setJodA] = useState(5);
  const [jodB, setJodB] = useState(4);

  const [ghataoA, setGhataoA] = useState(9);
  const [ghataoB, setGhataoB] = useState(4);

  const [gunaA, setGunaA] = useState(4);
  const [gunaB, setGunaB] = useState(3);

  const [bhagTotal, setBhagTotal] = useState(12);
  const [bhagFriends, setBhagFriends] = useState(3);

  const [selectedTable, setSelectedTable] = useState(2);

  const [fracNum, setFracNum] = useState(3);
  const [fracDen, setFracDen] = useState(4);

  const chapter = MATH_CHAPTERS.find((c) => c.id === activeChapterId) || MATH_CHAPTERS[0];

  const handleResetSandbox = () => {
    setJodA(5);
    setJodB(4);
    setGhataoA(9);
    setGhataoB(4);
    setGunaA(4);
    setGunaB(3);
    setBhagTotal(12);
    setBhagFriends(3);
    setSelectedTable(2);
    setFracNum(3);
    setFracDen(4);
  };

  return (
    <section aria-labelledby="padhai-heading" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
            Padhai Karo · 6 Chapters
          </p>
          <h2
            id="padhai-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1"
          >
            Apna Chapter Chuno Aur Board Pe Seekho
          </h2>
        </div>
        <span className="text-sm text-slate-600 font-medium">
          Har chapter me Sir Ji ka aasan example
        </span>
      </div>

      {/* 6 Chapter Buttons */}
      <div
        role="tablist"
        aria-label="Maths Chapters"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
      >
        {MATH_CHAPTERS.map((ch) => {
          const isActive = ch.id === activeChapterId;
          return (
            <button
              key={ch.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveChapterId(ch.id)}
              className={`min-h-[56px] px-3 py-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center gap-3 ${
                isActive
                  ? `${ch.accentBg} text-white border-transparent shadow-md -translate-y-0.5`
                  : "bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-lg shrink-0 ${
                  isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-800"
                }`}
              >
                {ch.symbol}
              </span>
              <span className="min-w-0">
                <span className="block font-display font-bold text-base leading-tight truncate">
                  {ch.title}
                </span>
                <span
                  className={`block text-xs truncate ${
                    isActive ? "text-white/90" : "text-slate-500"
                  }`}
                >
                  {ch.englishName}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Sir Ji Intro Dialogue for Selected Chapter */}
      <SirJiAvatar mood="teaching" dialogue={chapter.sirJiIntro} size="compact" />

      {/* Sir Ji's Classroom Chalkboard + Interactive Try-It Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left/Main Chalkboard (7 cols) */}
        <div className="lg:col-span-7 chalkboard-surface rounded-3xl border-[10px] border-[#8B5A2B] shadow-xl p-5 sm:p-7 text-white flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-emerald-700/60">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-amber-300 shrink-0" />
                <h3 className="font-display text-xl sm:text-2xl font-bold text-amber-200">
                  Chapter {chapter.number}: {chapter.title} ({chapter.englishName})
                </h3>
              </div>
              <span className="font-mono text-sm text-emerald-200">
                Symbol: {chapter.symbol}
              </span>
            </div>

            {/* Golden Rule */}
            <div className="mt-4 bg-emerald-950/50 border border-emerald-700/60 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-sm mb-1">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>Sir Ji ka Golden Rule</span>
              </div>
              <p className="text-emerald-50 text-sm sm:text-base leading-relaxed">
                {chapter.goldenRule}
              </p>
            </div>

            {/* Worked Examples on Board */}
            <div className="mt-5 space-y-4">
              {chapter.examples.map((ex, index) => (
                <div
                  key={ex.title}
                  className="bg-emerald-900/40 border border-emerald-700/50 rounded-2xl p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wide text-amber-300">
                      Example {index + 1} · {ex.title}
                    </span>
                    <span className="font-mono text-base sm:text-lg font-bold text-white bg-emerald-800/80 px-3 py-1 rounded-lg">
                      {ex.question}
                    </span>
                  </div>
                  <ol className="space-y-1.5 text-sm sm:text-base text-emerald-50">
                    {ex.steps.map((step, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2">
                        <span className="font-mono text-amber-300 font-bold shrink-0">
                          {sIdx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-3 pt-2 border-t border-emerald-700/40 flex items-center justify-between">
                    <span className="text-xs text-emerald-200">Final Jawab:</span>
                    <span className="font-mono font-bold text-amber-300 text-base sm:text-lg">
                      {ex.answer}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-5 pt-3 border-t border-emerald-700/50 text-xs sm:text-sm text-emerald-200">
            Tip: Ab bagal wale “Khud Karke Dekho” board me numbers badal kar dekho!
          </p>
        </div>

        {/* Right Interactive Sandbox (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Interactive Board
                </p>
                <h4 className="font-display text-xl font-bold text-slate-900">
                  Khud Karke Dekho!
                </h4>
              </div>
              <button
                type="button"
                onClick={handleResetSandbox}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* JOD SIMULATOR */}
            {activeChapterId === "jod" && (
              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-bold text-slate-600 block mb-1">
                      Pehla Number: <span className="font-mono text-sky-700">{jodA}</span>
                    </span>
                    <input
                      type="range"
                      min={1}
                      max={12}
                      value={jodA}
                      onChange={(e) => setJodA(Number(e.target.value))}
                      className="w-full accent-sky-600 h-8 cursor-pointer"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-bold text-slate-600 block mb-1">
                      Doosra Number: <span className="font-mono text-amber-600">{jodB}</span>
                    </span>
                    <input
                      type="range"
                      min={1}
                      max={12}
                      value={jodB}
                      onChange={(e) => setJodB(Number(e.target.value))}
                      className="w-full accent-amber-500 h-8 cursor-pointer"
                    />
                  </label>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-center">
                  <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                    <span className="text-sky-600">{jodA}</span> +{" "}
                    <span className="text-amber-600">{jodB}</span> ={" "}
                    <span className="text-emerald-600">{jodA + jodB}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Neeche sabhi gole gino — kul {jodA + jodB} hain!
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {Array.from({ length: jodA }).map((_, i) => (
                      <span
                        key={`a-${i}`}
                        className="w-6 h-6 rounded-full bg-sky-500 text-white text-xs font-mono font-bold flex items-center justify-center"
                      >
                        {i + 1}
                      </span>
                    ))}
                    {Array.from({ length: jodB }).map((_, i) => (
                      <span
                        key={`b-${i}`}
                        className="w-6 h-6 rounded-full bg-amber-500 text-white text-xs font-mono font-bold flex items-center justify-center"
                      >
                        {jodA + i + 1}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* GHATAO SIMULATOR */}
            {activeChapterId === "ghatao" && (
              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-bold text-slate-600 block mb-1">
                      Kul Cheezein: <span className="font-mono text-rose-700">{ghataoA}</span>
                    </span>
                    <input
                      type="range"
                      min={2}
                      max={18}
                      value={ghataoA}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setGhataoA(val);
                        if (ghataoB > val) setGhataoB(val);
                      }}
                      className="w-full accent-rose-600 h-8 cursor-pointer"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-bold text-slate-600 block mb-1">
                      Kitne Nikale: <span className="font-mono text-slate-700">{ghataoB}</span>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={ghataoA}
                      value={ghataoB}
                      onChange={(e) => setGhataoB(Number(e.target.value))}
                      className="w-full accent-slate-600 h-8 cursor-pointer"
                    />
                  </label>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-center">
                  <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                    {ghataoA} − {ghataoB} ={" "}
                    <span className="text-rose-600">{ghataoA - ghataoB}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Laal gole bache hain, kate hue gole nikal gaye!
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {Array.from({ length: ghataoA }).map((_, i) => {
                      const removed = i >= ghataoA - ghataoB;
                      return (
                        <span
                          key={i}
                          className={`w-7 h-7 rounded-full font-mono text-xs font-bold flex items-center justify-center transition-all ${
                            removed
                              ? "bg-slate-200 text-slate-400 line-through"
                              : "bg-rose-500 text-white shadow-sm"
                          }`}
                        >
                          {i + 1}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* GUNA SIMULATOR */}
            {activeChapterId === "guna" && (
              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-bold text-slate-600 block mb-1">
                      Kitni Line (Rows): <span className="font-mono text-amber-700">{gunaA}</span>
                    </span>
                    <input
                      type="range"
                      min={1}
                      max={8}
                      value={gunaA}
                      onChange={(e) => setGunaA(Number(e.target.value))}
                      className="w-full accent-amber-600 h-8 cursor-pointer"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-bold text-slate-600 block mb-1">
                      Har Line Me: <span className="font-mono text-amber-700">{gunaB}</span>
                    </span>
                    <input
                      type="range"
                      min={1}
                      max={8}
                      value={gunaB}
                      onChange={(e) => setGunaB(Number(e.target.value))}
                      className="w-full accent-amber-600 h-8 cursor-pointer"
                    />
                  </label>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-center">
                  <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                    {gunaA} × {gunaB} = <span className="text-amber-600">{gunaA * gunaB}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    {gunaB} ko {gunaA} baar jodo: {Array.from({ length: gunaA }).map(() => gunaB).join(" + ")} = {gunaA * gunaB}
                  </p>
                  <div className="mt-4 inline-flex flex-col gap-1.5">
                    {Array.from({ length: gunaA }).map((_, rIdx) => (
                      <div key={rIdx} className="flex gap-1.5 justify-center">
                        {Array.from({ length: gunaB }).map((_, cIdx) => (
                          <span
                            key={cIdx}
                            className="w-5 h-5 rounded-md bg-amber-500 border border-amber-600"
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* BHAG SIMULATOR */}
            {activeChapterId === "bhag" && (
              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-bold text-slate-600 block mb-1">
                      Kul Laddoo: <span className="font-mono text-violet-700">{bhagTotal}</span>
                    </span>
                    <input
                      type="range"
                      min={2}
                      max={24}
                      value={bhagTotal}
                      onChange={(e) => setBhagTotal(Number(e.target.value))}
                      className="w-full accent-violet-600 h-8 cursor-pointer"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-bold text-slate-600 block mb-1">
                      Kitne Dost: <span className="font-mono text-violet-700">{bhagFriends}</span>
                    </span>
                    <input
                      type="range"
                      min={2}
                      max={6}
                      value={bhagFriends}
                      onChange={(e) => setBhagFriends(Number(e.target.value))}
                      className="w-full accent-violet-600 h-8 cursor-pointer"
                    />
                  </label>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-center">
                  <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                    {bhagTotal} ÷ {bhagFriends} ={" "}
                    <span className="text-violet-700">{Math.floor(bhagTotal / bhagFriends)}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Har dost ko {Math.floor(bhagTotal / bhagFriends)} laddoo
                    {bhagTotal % bhagFriends > 0
                      ? `, aur ${bhagTotal % bhagFriends} laddoo bach gaye (Shesh)!`
                      : " barabar mile!"}
                  </p>
                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {Array.from({ length: bhagFriends }).map((_, fIdx) => {
                      const share = Math.floor(bhagTotal / bhagFriends);
                      return (
                        <div
                          key={fIdx}
                          className="bg-white border border-violet-200 rounded-xl p-2 text-center"
                        >
                          <div className="text-[11px] font-bold text-violet-700 mb-1">
                            Dost {fIdx + 1}
                          </div>
                          <div className="flex flex-wrap justify-center gap-1">
                            {Array.from({ length: share }).map((_, lIdx) => (
                              <span
                                key={lIdx}
                                className="w-3.5 h-3.5 rounded-full bg-amber-400 border border-amber-600"
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TABLE SIMULATOR */}
            {activeChapterId === "table" && (
              <div className="mt-4 space-y-4">
                <div>
                  <span className="text-xs font-bold text-slate-600 block mb-2">
                    Kaunsa Pahada (Table) Padhna Hai? (2 se 20)
                  </span>
                  <div className="grid grid-cols-5 sm:grid-cols-7 gap-1.5">
                    {Array.from({ length: 19 }, (_, i) => i + 2).map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setSelectedTable(num)}
                        className={`min-h-[38px] rounded-xl font-mono text-sm font-bold transition-colors cursor-pointer ${
                          selectedTable === num
                            ? "bg-emerald-600 text-white shadow-sm"
                            : "bg-slate-100 text-slate-700 hover:bg-emerald-50"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
                  <div className="font-display font-bold text-emerald-900 text-base mb-2">
                    {selectedTable} ka Pahada (Table of {selectedTable})
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 font-mono text-sm sm:text-base font-bold text-slate-800 tabular-nums">
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((mult) => (
                      <div key={mult} className="flex items-center justify-between bg-white/80 rounded-lg px-2.5 py-1">
                        <span>
                          {selectedTable} × {mult}
                        </span>
                        <span className="text-emerald-700">= {selectedTable * mult}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* FRACTION SIMULATOR */}
            {activeChapterId === "fraction" && (
              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-bold text-slate-600 block mb-1">
                      Upar (Ansh): <span className="font-mono text-orange-600">{fracNum}</span>
                    </span>
                    <input
                      type="range"
                      min={1}
                      max={fracDen}
                      value={fracNum}
                      onChange={(e) => setFracNum(Number(e.target.value))}
                      className="w-full accent-orange-600 h-8 cursor-pointer"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-bold text-slate-600 block mb-1">
                      Neeche (Kul Tukde): <span className="font-mono text-slate-800">{fracDen}</span>
                    </span>
                    <input
                      type="range"
                      min={2}
                      max={8}
                      value={fracDen}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setFracDen(val);
                        if (fracNum > val) setFracNum(val);
                      }}
                      className="w-full accent-slate-700 h-8 cursor-pointer"
                    />
                  </label>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-center">
                  <FractionPizzaSvg numerator={fracNum} denominator={fracDen} />
                  <div className="mt-3 font-mono text-2xl font-bold text-orange-600 tabular-nums">
                    {fracNum} / {fracDen}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1">
                    Poori roti ke <strong>{fracDen}</strong> barabar tukde me se{" "}
                    <strong>{fracNum}</strong> hisse rang wale hain!
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
