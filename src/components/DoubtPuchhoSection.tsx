import { useState, FormEvent } from "react";
import { Send, Loader2, Volume2, RotateCcw, AlertCircle } from "lucide-react";
import { SirJiAvatar, speakHindi } from "./SirJiAvatar";

interface DoubtStep {
  title: string;
  detail: string;
  mathLine: string;
}

interface DoubtResponse {
  greeting: string;
  topic: string;
  steps: DoubtStep[];
  finalAnswer: string;
  tip: string;
}

interface DoubtRecord {
  id: string;
  question: string;
  answer: DoubtResponse;
}

const SAMPLE_QUESTIONS = [
  "28 + 37 kaise jode?",
  "12 ka table yaad karne ki trick batao",
  "3/4 + 1/4 kitna hota hai?",
  "Mere paas 45 toffee thi, 18 baant di, kitni bachi?",
];

export function DoubtPuchhoSection() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<DoubtRecord[]>([]);

  const askSirJi = async (qText: string) => {
    const trimmed = qText.trim();
    if (!trimmed) {
      setError("Beta, pehle box me apna maths ka sawaal likho!");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/doubt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Sir Ji se jawab laane me dikkat aayi. Dobara SEND dabao.");
        return;
      }

      const record: DoubtRecord = {
        id: `${Date.now()}`,
        question: trimmed,
        answer: data as DoubtResponse,
      };
      setHistory((prev) => [record, ...prev]);
      setQuestion("");
    } catch {
      setError("Internet ya server se connection toot gaya. Dobara koshish karo beta!");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    askSirJi(question);
  };

  const latestDoubt = history[0];

  return (
    <section aria-labelledby="doubt-heading" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-orange-700">
            Doubt Puchho · Sir Ji Live Helper
          </p>
          <h2
            id="doubt-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1"
          >
            Koi Bhi Maths Sawaal Likho, Sir Ji Samjhayenge
          </h2>
        </div>
        <span className="text-sm text-slate-600 font-medium">
          Step-by-step aasan Hindi jawab
        </span>
      </div>

      {/* Sir Ji prompt */}
      <SirJiAvatar
        mood="teaching"
        dialogue="Beta, jo bhi sawaal mushkil lage, neeche box me likho aur SEND dabao. Main step by step samjhaunga!"
        size="compact"
      />

      {/* Doubt Input Form Card */}
      <div className="bg-white border-2 border-orange-200 rounded-3xl p-5 sm:p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="doubt-input" className="block text-sm font-bold text-slate-800">
            Apna Maths Sawaal Yahan Likho:
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="doubt-input"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Jaise: 36 + 47 kitna hota hai? ya 3/5 + 1/5 batao"
              maxLength={500}
              disabled={loading}
              className="flex-1 min-h-[52px] px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-orange-500 focus:outline-none text-base text-slate-900 placeholder:text-slate-400 bg-slate-50 focus:bg-white transition-colors"
            />
            <button
              type="submit"
              disabled={loading}
              className="min-h-[52px] px-7 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white font-display font-bold text-lg tracking-wide flex items-center justify-center gap-2 shadow-md transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>SOCH RAHE HAIN...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>SEND</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Quick Sample Questions */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-500 mb-2">
            Ya inme se ek sawaal dabakar dekho:
          </p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_QUESTIONS.map((sample) => (
              <button
                key={sample}
                type="button"
                disabled={loading}
                onClick={() => {
                  setQuestion(sample);
                  askSirJi(sample);
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-900 text-xs sm:text-sm font-medium transition-colors cursor-pointer text-left"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>

        {/* Error Box */}
        {error && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-3 bg-rose-50 border border-rose-200 text-rose-900 rounded-2xl p-4"
          >
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="flex-1 text-sm font-medium">{error}</div>
          </div>
        )}
      </div>

      {/* Latest Step-by-Step Answer Board */}
      {latestDoubt && (
        <div className="chalkboard-surface rounded-3xl border-[10px] border-[#8B5A2B] shadow-xl p-5 sm:p-7 text-white space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-emerald-700/60">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Sir Ji ka Step-by-Step Jawab · {latestDoubt.answer.topic}
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                Sawaal: “{latestDoubt.question}”
              </h3>
            </div>
            <div className="flex items-center gap-2">
              {typeof window !== "undefined" && "speechSynthesis" in window && (
                <button
                  type="button"
                  onClick={() =>
                    speakHindi(
                      `${latestDoubt.answer.greeting} ${latestDoubt.answer.steps
                        .map((s) => `${s.title}. ${s.detail}`)
                        .join(" ")} Final jawab hai ${latestDoubt.answer.finalAnswer}.`
                    )
                  }
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Board Suno</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setHistory([])}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900 text-emerald-100 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Board Saaf Karo</span>
              </button>
            </div>
          </div>

          <p className="text-amber-200 font-medium text-base">
            “{latestDoubt.answer.greeting}”
          </p>

          <div className="space-y-3">
            {latestDoubt.answer.steps.map((step, idx) => (
              <div
                key={idx}
                className="bg-emerald-900/50 border border-emerald-700/60 rounded-2xl p-4"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  {step.title}
                </div>
                <p className="text-emerald-50 text-sm sm:text-base mt-1 leading-relaxed">
                  {step.detail}
                </p>
                {step.mathLine && (
                  <div className="mt-2 inline-block font-mono text-base sm:text-lg font-bold text-white bg-emerald-950/70 px-3 py-1.5 rounded-xl border border-emerald-700/50">
                    {step.mathLine}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Final Answer Box */}
          <div className="bg-amber-400 text-slate-950 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-950">
                Final Pakka Jawab
              </span>
              <div className="font-mono text-2xl sm:text-3xl font-bold mt-0.5">
                {latestDoubt.answer.finalAnswer}
              </div>
            </div>
            <p className="text-sm font-semibold text-amber-950 max-w-md">
              {latestDoubt.answer.tip}
            </p>
          </div>
        </div>
      )}

      {/* Previous Doubts in Session */}
      {history.length > 1 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
          <h4 className="font-display font-bold text-slate-800 text-base mb-3">
            Pichhle Poochhe Gaye Sawaal ({history.length - 1})
          </h4>
          <div className="divide-y divide-slate-100">
            {history.slice(1).map((item) => (
              <div key={item.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-medium text-slate-900 text-sm">{item.question}</p>
                  <p className="text-xs text-slate-500">{item.answer.topic}</p>
                </div>
                <span className="font-mono font-bold text-emerald-700 text-sm">
                  Jawab: {item.answer.finalAnswer}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
