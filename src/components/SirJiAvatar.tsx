import { useState } from "react";
import { Volume2, VolumeX, GraduationCap } from "lucide-react";

export const SIR_JI_TEACHER_IMG = "/src/assets/images/sir_ji_teacher_1797141669719.jpg";
export const SIR_JI_SHABAASH_IMG = "/src/assets/images/sir_ji_shabaash_1797141667961.jpg";

interface SirJiAvatarProps {
  mood?: "teaching" | "shabaash";
  dialogue: string;
  size?: "hero" | "compact";
  enableSpeech?: boolean;
}

export function speakHindi(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "hi-IN";
  utterance.rate = 0.94;
  utterance.pitch = 1.0;
  window.speechSynthesis.speak(utterance);
}

export function SirJiAvatar({
  mood = "teaching",
  dialogue,
  size = "hero",
  enableSpeech = true,
}: SirJiAvatarProps) {
  const [imgError, setImgError] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const imgSrc = mood === "shabaash" ? SIR_JI_SHABAASH_IMG : SIR_JI_TEACHER_IMG;

  const handleToggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(dialogue);
    utterance.lang = "hi-IN";
    utterance.rate = 0.94;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  if (size === "compact") {
    return (
      <div className="flex flex-col sm:flex-row items-center gap-4 bg-amber-50/90 border border-amber-200 rounded-2xl p-4">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 border-2 border-amber-300 bg-amber-100 shadow-sm">
          {!imgError ? (
            <img
              src={imgSrc}
              alt="Sir Ji — Daadhi wale kurta pehne Maths Teacher"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-amber-800 p-2 text-center">
              <GraduationCap className="w-8 h-8 mb-1" />
              <span className="text-xs font-bold">Sir Ji</span>
            </div>
          )}
        </div>
        <div className="flex-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-between gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
              Sir Ji · Maths Teacher
            </span>
            {enableSpeech && typeof window !== "undefined" && "speechSynthesis" in window && (
              <button
                type="button"
                onClick={handleToggleSpeech}
                aria-label={isSpeaking ? "Awaaz band karein" : "Sir Ji ki awaaz sunein"}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg bg-white border border-amber-200 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{isSpeaking ? "Roko" : "Suno"}</span>
              </button>
            )}
          </div>
          <p className="text-slate-800 font-medium text-sm sm:text-base leading-relaxed">
            “{dialogue}”
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center text-center">
      {/* 3D Character Stage */}
      <div className="relative group">
        <div
          className="relative w-56 h-56 sm:w-68 sm:h-68 md:w-72 md:h-72 rounded-3xl overflow-hidden border-4 border-amber-300 bg-gradient-to-b from-amber-100 to-orange-50 shadow-xl transition-transform duration-300 ease-out group-hover:-translate-y-1"
          style={{
            boxShadow: "0 20px 40px -12px rgba(217, 119, 6, 0.25)",
          }}
        >
          {!imgError ? (
            <img
              src={imgSrc}
              alt="3D Cartoon Maths Teacher Sir Ji — Daadhi wale, Kurta pehne"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-amber-900">
              <GraduationCap className="w-16 h-16 mb-2" />
              <p className="font-display text-xl font-bold">Sir Ji</p>
              <p className="text-sm text-amber-700">Maths Teacher</p>
            </div>
          )}
        </div>
      </div>

      {/* Speech Bubble */}
      <div className="relative mt-5 max-w-md w-full bg-white border-2 border-amber-300 rounded-2xl px-5 py-4 shadow-md">
        {/* Upward speech pointer */}
        <div
          aria-hidden="true"
          className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-white border-t-2 border-l-2 border-amber-300 rotate-45"
        />
        <div className="flex items-center justify-between gap-3 mb-1">
          <span className="text-xs font-bold tracking-wide uppercase text-amber-700">
            Sir Ji Kehte Hain
          </span>
          {enableSpeech && typeof window !== "undefined" && "speechSynthesis" in window && (
            <button
              type="button"
              onClick={handleToggleSpeech}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isSpeaking ? "Band Karo" : "Suno"}</span>
            </button>
          )}
        </div>
        <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
          “{dialogue}”
        </p>
      </div>
    </div>
  );
}
