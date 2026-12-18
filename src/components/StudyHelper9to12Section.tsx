import { useState, useRef, useEffect, FormEvent, ChangeEvent } from "react";
import {
  ArrowLeft,
  Camera,
  ImagePlus,
  Mic,
  Square,
  Send,
  Volume2,
  VolumeX,
  HeartHandshake,
  Loader2,
  X,
  RotateCcw,
  AlertCircle,
  Sparkles,
  Calculator,
  Atom,
  FlaskConical,
  Dna,
  BookA,
  Globe,
  MessageCircle,
} from "lucide-react";
import { SirJiAvatar, speakHindi } from "./SirJiAvatar";

export type SubjectId =
  | "Maths"
  | "Physics"
  | "Chemistry"
  | "Biology"
  | "English"
  | "SST"
  | "Bas Baat Karo";

interface SubjectConfig {
  id: SubjectId;
  title: string;
  hindiName: string;
  description: string;
  cardBg: string;
  cardBorder: string;
  headerBg: string;
  accentText: string;
  welcomeLine: string;
  samplePrompts: string[];
}

const SUBJECTS: SubjectConfig[] = [
  {
    id: "Maths",
    title: "Maths",
    hindiName: "Ganit (9th–12th)",
    description: "Algebra, Trigonometry, Geometry, Calculus aur Word Problems",
    cardBg: "bg-sky-50 hover:bg-sky-100/80",
    cardBorder: "border-sky-200 hover:border-sky-400",
    headerBg: "bg-sky-600",
    accentText: "text-sky-700",
    welcomeLine:
      "Maths Chat khul gaya beta! Apni Maths book ka sawal photo kheench ke bhejo ya mic dabakar bol ke poochho.",
    samplePrompts: [
      "Pythagoras theorem example ke saath samjhao",
      "Quadratic equation x² + 5x + 6 = 0 solve karo",
      "Trigonometry me sin, cos, tan yaad karne ki trick batao",
    ],
  },
  {
    id: "Physics",
    title: "Physics",
    hindiName: "Bhautik Vigyan",
    description: "Motion, Force, Electricity, Light, Optics aur Numericals",
    cardBg: "bg-indigo-50 hover:bg-indigo-100/80",
    cardBorder: "border-indigo-200 hover:border-indigo-400",
    headerBg: "bg-indigo-600",
    accentText: "text-indigo-700",
    welcomeLine:
      "Physics Chat me swagat hai beta! Numerical ho ya theory, photo bhejo ya bol ke poochho, main aasan Hindi me samjhaunga.",
    samplePrompts: [
      "Newton ke teeno laws simple Hindi me batao",
      "Ohm's Law (V = IR) example ke saath samjhao",
      "Concave aur Convex mirror me kya farq hai?",
    ],
  },
  {
    id: "Chemistry",
    title: "Chemistry",
    hindiName: "Rasayan Vigyan",
    description: "Reactions, Periodic Table, Acids-Bases, Carbon & Mole Concept",
    cardBg: "bg-amber-50 hover:bg-amber-100/80",
    cardBorder: "border-amber-200 hover:border-amber-400",
    headerBg: "bg-amber-600",
    accentText: "text-amber-700",
    welcomeLine:
      "Chemistry Chat taiyaar hai beta! Equation, formula ya chapter ki photo kheecho ya mic on karke poochho.",
    samplePrompts: [
      "Acid aur Base kaise pehchante hain (pH scale)?",
      "Mole concept aasan bhasha me samjhao",
      "Chemical equation balance kaise karte hain?",
    ],
  },
  {
    id: "Biology",
    title: "Biology",
    hindiName: "Jeev Vigyan",
    description: "Cell, Human Body, Genetics, Plants aur Diagrams",
    cardBg: "bg-emerald-50 hover:bg-emerald-100/80",
    cardBorder: "border-emerald-200 hover:border-emerald-400",
    headerBg: "bg-emerald-600",
    accentText: "text-emerald-700",
    welcomeLine:
      "Biology Chat khul gaya beta! Diagram ya book page ki photo bhejo ya bol ke poochho, har concept clear karunga.",
    samplePrompts: [
      "Photosynthesis kaise hota hai simple Hindi me batao",
      "Mitosis aur Meiosis me kya difference hai?",
      "Human heart blood kaise pump karta hai?",
    ],
  },
  {
    id: "English",
    title: "English",
    hindiName: "Grammar & Prose",
    description: "Tenses, Active-Passive, Letter Writing, Poems & Chapters",
    cardBg: "bg-violet-50 hover:bg-violet-100/80",
    cardBorder: "border-violet-200 hover:border-violet-400",
    headerBg: "bg-violet-600",
    accentText: "text-violet-700",
    welcomeLine:
      "English Chat khul gaya beta! Passage, grammar rule ya chapter ki photo bhejo ya mic se poochho.",
    samplePrompts: [
      "Active aur Passive voice example ke saath samjhao",
      "Tenses yaad rakhne ka sabse aasan tarika batao",
      "Formal letter likhne ka sahi format dikhao",
    ],
  },
  {
    id: "SST",
    title: "SST",
    hindiName: "Samajik Vigyan",
    description: "History, Geography, Civics (Polity) aur Economics",
    cardBg: "bg-orange-50 hover:bg-orange-100/80",
    cardBorder: "border-orange-200 hover:border-orange-400",
    headerBg: "bg-orange-600",
    accentText: "text-orange-700",
    welcomeLine:
      "SST Chat me swagat hai beta! History, Geography, Civics ya Economics ka koi bhi sawal photo ya voice se poochho.",
    samplePrompts: [
      "French Revolution kyun hua tha? Short points me batao",
      "Democracy aur Dictatorship me kya farq hai?",
      "GDP kya hota hai simple bhasha me samjhao",
    ],
  },
];

const CHILL_SUBJECT: SubjectConfig = {
  id: "Bas Baat Karo",
  title: "Bas Baat Karo",
  hindiName: "Dil Ki Baat · No Study Pressure",
  description: "Agar padhai ka mann nahi hai toh bas Sir Ji se pyaar se baat karo",
  cardBg: "bg-rose-50 hover:bg-rose-100/80",
  cardBorder: "border-rose-200 hover:border-rose-400",
  headerBg: "bg-rose-600",
  accentText: "text-rose-700",
  welcomeLine:
    "Koi baat nahi beta, agar aaj padhai karne ka mann nahi hai toh bilkul mat karo! Aao baitho, bas dil ki baat karte hain.",
  samplePrompts: [
    "Sir Ji aaj padhai karne ka bilkul mann nahi ho raha",
    "Exam ka bahut dar aur stress lag raha hai",
    "Aaj thak gaya hoon, bas thodi baat karni hai",
  ],
};

function SubjectIcon({ id, className }: { id: SubjectId; className?: string }) {
  switch (id) {
    case "Maths":
      return <Calculator className={className} />;
    case "Physics":
      return <Atom className={className} />;
    case "Chemistry":
      return <FlaskConical className={className} />;
    case "Biology":
      return <Dna className={className} />;
    case "English":
      return <BookA className={className} />;
    case "SST":
      return <Globe className={className} />;
    case "Bas Baat Karo":
      return <HeartHandshake className={className} />;
  }
}

interface HelperStep {
  title: string;
  detail: string;
  highlightLine: string;
}

interface HelperAnswer {
  mode: "study" | "emotional_chat";
  detectedSubject: string;
  questionSummary: string;
  replyGreeting: string;
  steps: HelperStep[];
  finalAnswer: string;
  emotionalNote: string;
  spokenScript: string;
  transcribedQuestion?: string;
  audioReplyBase64?: string;
}

interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  text: string;
  imagePreview?: string;
  isVoice?: boolean;
  answer?: HelperAnswer;
}

function compressImageFileToJpeg(file: Blob): Promise<{ base64: string; dataUrl: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Photo padhne me dikkat aayi."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Yeh photo format support nahi hai."));
      img.onload = () => {
        const maxDim = 1280;
        let width = img.width;
        let height = img.height;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas error"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        const base64 = dataUrl.split(",")[1] || "";
        resolve({ base64, dataUrl });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Audio read failed"));
    reader.onloadend = () => {
      const result = String(reader.result || "");
      resolve(result.split(",")[1] || "");
    };
    reader.readAsDataURL(blob);
  });
}

export function StudyHelper9to12Section() {
  // null => Subject Cards Directory Page; non-null => That Subject's Chat Page
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId | null>(null);
  const [chatsBySubject, setChatsBySubject] = useState<Record<string, ChatTurn[]>>({});
  const [messageInput, setMessageInput] = useState("");
  const [autoSpeakReply, setAutoSpeakReply] = useState(true);

  // Image attachment state
  const [attachedImageBase64, setAttachedImageBase64] = useState<string | null>(null);
  const [attachedImagePreview, setAttachedImagePreview] = useState<string | null>(null);

  // Live Camera state
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioStreamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);
  const cancelRecordRef = useRef(false);

  // Audio playback state
  const [playingTurnId, setPlayingTurnId] = useState<string | null>(null);
  const [loadingTtsId, setLoadingTtsId] = useState<string | null>(null);
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);

  // Request state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const activeSubject =
    activeSubjectId === "Bas Baat Karo"
      ? CHILL_SUBJECT
      : SUBJECTS.find((s) => s.id === activeSubjectId) || null;

  const currentTurns = activeSubjectId ? chatsBySubject[activeSubjectId] || [] : [];
  const isTalkMode = activeSubjectId === "Bas Baat Karo";

  useEffect(() => {
    return () => {
      stopCameraStream();
      stopMicTracks();
      stopAudioPlayback();
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (currentTurns.length > 0) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [currentTurns.length, loading]);

  const stopAudioPlayback = () => {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingTurnId(null);
  };

  const playWavBase64 = (turnId: string, base64: string, fallbackText?: string) => {
    stopAudioPlayback();
    try {
      const audio = new Audio(`data:audio/wav;base64,${base64}`);
      activeAudioRef.current = audio;
      setPlayingTurnId(turnId);
      audio.onended = () => {
        setPlayingTurnId(null);
        activeAudioRef.current = null;
      };
      audio.onerror = () => {
        setPlayingTurnId(null);
        activeAudioRef.current = null;
        if (fallbackText) speakHindi(fallbackText);
      };
      audio.play().catch(() => {
        setPlayingTurnId(null);
        if (fallbackText) speakHindi(fallbackText);
      });
    } catch {
      setPlayingTurnId(null);
      if (fallbackText) speakHindi(fallbackText);
    }
  };

  const handleTogglePlayTurn = async (subjectKey: SubjectId, turn: ChatTurn) => {
    if (!turn.answer) return;
    if (playingTurnId === turn.id) {
      stopAudioPlayback();
      return;
    }

    if (turn.answer.audioReplyBase64) {
      playWavBase64(turn.id, turn.answer.audioReplyBase64, turn.answer.spokenScript);
      return;
    }

    setLoadingTtsId(turn.id);
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: turn.answer.spokenScript }),
      });
      const data = await res.json();
      if (res.ok && data?.audioBase64) {
        setChatsBySubject((prev) => ({
          ...prev,
          [subjectKey]: (prev[subjectKey] || []).map((t) =>
            t.id === turn.id && t.answer
              ? { ...t, answer: { ...t.answer, audioReplyBase64: data.audioBase64 } }
              : t
          ),
        }));
        playWavBase64(turn.id, data.audioBase64, turn.answer.spokenScript);
      } else {
        speakHindi(turn.answer.spokenScript);
      }
    } catch {
      speakHindi(turn.answer.spokenScript);
    } finally {
      setLoadingTtsId(null);
    }
  };

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  const openCamera = async () => {
    setCameraError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(
        "Live camera nahi khul raha. Neeche 'Photo Upload' dabakar phone camera ya gallery se photo lein!"
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOpen(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 60);
    } catch {
      setCameraError(
        "Camera permission nahi mili ya camera uplabdh nahi hai. 'Photo Upload' button se photo bhejein!"
      );
    }
  };

  const captureFromCamera = () => {
    const video = videoRef.current;
    if (!video) return;
    const vw = video.videoWidth || 1280;
    const vh = video.videoHeight || 720;
    const maxDim = 1280;
    let w = vw;
    let h = vh;
    if (w > maxDim || h > maxDim) {
      if (w > h) {
        h = Math.round((h * maxDim) / w);
        w = maxDim;
      } else {
        w = Math.round((w * maxDim) / h);
        h = maxDim;
      }
    }
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, w, h);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    const base64 = dataUrl.split(",")[1] || "";
    setAttachedImageBase64(base64);
    setAttachedImagePreview(dataUrl);
    stopCameraStream();
    setCameraOpen(false);
  };

  const handleFileImageSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError(null);
    try {
      const { base64, dataUrl } = await compressImageFileToJpeg(file);
      setAttachedImageBase64(base64);
      setAttachedImagePreview(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Photo load karne me dikkat aayi.");
    }
  };

  const stopMicTracks = () => {
    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach((t) => t.stop());
      audioStreamRef.current = null;
    }
  };

  const startVoiceRecording = async () => {
    setError(null);
    stopAudioPlayback();

    if (
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setError("Is browser me mic recording support nahi hai. Box me likh kar ya photo bhej kar poochho!");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioStreamRef.current = stream;
      cancelRecordRef.current = false;
      audioChunksRef.current = [];

      const preferredTypes = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
      const mimeType = preferredTypes.find((t) => MediaRecorder.isTypeSupported(t)) || "";
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        stopMicTracks();
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setIsRecording(false);
        setRecordingSeconds(0);

        if (cancelRecordRef.current) {
          audioChunksRef.current = [];
          return;
        }

        const recordedType = recorder.mimeType || "audio/webm";
        const blob = new Blob(audioChunksRef.current, { type: recordedType });
        audioChunksRef.current = [];
        if (blob.size < 400) {
          setError("Awaaz bahut chhoti thi beta. Mic on karke thoda saaf bolkar bhejo!");
          return;
        }

        const audioBase64 = await blobToBase64(blob);
        await submitToSubjectChat({
          overrideAudioBase64: audioBase64,
          overrideAudioMimeType: recordedType.split(";")[0],
          forceVoiceReply: true,
        });
      };

      recorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);
      timerRef.current = window.setInterval(() => {
        setRecordingSeconds((s) => s + 1);
      }, 1000);
    } catch {
      setError("Mic permission nahi mili. Browser me mic allow karein ya type karke poochhein!");
    }
  };

  const stopAndSendVoice = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      cancelRecordRef.current = false;
      mediaRecorderRef.current.stop();
    }
  };

  const cancelVoiceRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      cancelRecordRef.current = true;
      mediaRecorderRef.current.stop();
    } else {
      stopMicTracks();
      setIsRecording(false);
    }
  };

  const submitToSubjectChat = async ({
    overrideText,
    overrideAudioBase64,
    overrideAudioMimeType,
    forceVoiceReply,
  }: {
    overrideText?: string;
    overrideAudioBase64?: string;
    overrideAudioMimeType?: string;
    forceVoiceReply?: boolean;
  } = {}) => {
    if (!activeSubjectId) return;
    const subjectKey = activeSubjectId;
    const textToSend = (overrideText ?? messageInput).trim();
    const imgBase64 = attachedImageBase64;
    const imgPreview = attachedImagePreview;
    const hasVoice = Boolean(overrideAudioBase64);

    if (!textToSend && !imgBase64 && !hasVoice) {
      setError("Beta, photo bhejo, mic on karke bolo, ya neeche sawal likho!");
      return;
    }

    setLoading(true);
    setError(null);
    stopAudioPlayback();

    const wantVoice = Boolean(forceVoiceReply || autoSpeakReply);
    const userTurnId = `u-${Date.now()}`;
    const optimisticUserTurn: ChatTurn = {
      id: userTurnId,
      role: "user",
      text:
        textToSend ||
        (hasVoice ? "Mic se bol kar sawal poochha..." : `${subjectKey} ki photo bheji`),
      imagePreview: imgPreview || undefined,
      isVoice: hasVoice,
    };

    const prevTurns = chatsBySubject[subjectKey] || [];
    const historyPayload = prevTurns.slice(-6).map((t) => ({
      role: t.role,
      text: t.answer ? `${t.answer.replyGreeting} ${t.answer.finalAnswer}` : t.text,
    }));

    setChatsBySubject((prev) => ({
      ...prev,
      [subjectKey]: [...(prev[subjectKey] || []), optimisticUserTurn],
    }));

    if (!overrideText) setMessageInput("");
    setAttachedImageBase64(null);
    setAttachedImagePreview(null);

    try {
      const res = await fetch("/api/study-helper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          subject: subjectKey,
          moodMode: subjectKey === "Bas Baat Karo" ? "talk" : "study",
          imageBase64: imgBase64 || undefined,
          imageMimeType: "image/jpeg",
          audioBase64: overrideAudioBase64 || undefined,
          audioMimeType: overrideAudioMimeType || undefined,
          wantVoiceReply: wantVoice,
          history: historyPayload,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Sir Ji se jawab laane me dikkat aayi.");
        setChatsBySubject((prev) => ({
          ...prev,
          [subjectKey]: (prev[subjectKey] || []).filter((t) => t.id !== userTurnId),
        }));
        return;
      }

      const answer = data as HelperAnswer;
      const assistantTurnId = `a-${Date.now()}`;

      setChatsBySubject((prev) => {
        const list = (prev[subjectKey] || []).map((t) =>
          t.id === userTurnId && answer.transcribedQuestion
            ? { ...t, text: `“${answer.transcribedQuestion}”` }
            : t
        );
        return {
          ...prev,
          [subjectKey]: [
            ...list,
            {
              id: assistantTurnId,
              role: "assistant",
              text: answer.replyGreeting,
              answer,
            },
          ],
        };
      });

      if (wantVoice) {
        if (answer.audioReplyBase64) {
          playWavBase64(assistantTurnId, answer.audioReplyBase64, answer.spokenScript);
        } else if (answer.spokenScript) {
          speakHindi(answer.spokenScript);
        }
      }
    } catch {
      setError("Network me dikkat aayi. Ek baar phir se koshish karo beta!");
      setChatsBySubject((prev) => ({
        ...prev,
        [subjectKey]: (prev[subjectKey] || []).filter((t) => t.id !== userTurnId),
      }));
    } finally {
      setLoading(false);
    }
  };

  const handleOpenSubject = (id: SubjectId) => {
    stopAudioPlayback();
    stopCameraStream();
    setCameraOpen(false);
    setCameraError(null);
    setError(null);
    setActiveSubjectId(id);
  };

  const handleBackToSubjects = () => {
    stopAudioPlayback();
    stopCameraStream();
    if (isRecording) cancelVoiceRecording();
    setCameraOpen(false);
    setCameraError(null);
    setError(null);
    setActiveSubjectId(null);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitToSubjectChat();
  };

  // ============================================================================
  // VIEW 1: SUBJECT SELECTION PAGE (Maths, Physics, Chemistry, Biology, English, SST)
  // ============================================================================
  if (!activeSubject) {
    return (
      <section aria-labelledby="study-helper-9-12-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              Class 9 se 12 · Har Subject Ka Apna Chat Page
            </p>
            <h2
              id="study-helper-9-12-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1"
            >
              9 se 12 Study Helper — Apna Subject Chuno
            </h2>
          </div>
          <span className="text-sm text-slate-600 font-medium">
            Photo kheecho ya mic se bol ke poochho
          </span>
        </div>

        <SirJiAvatar
          mood="teaching"
          dialogue="Beta, neeche jis subject ke baare me padhna hai uspe click karo! Us subject ka Chat khul jayega — wahan photo bhej ke ya mic on karke kuch bhi pooch sakte ho."
          size="compact"
        />

        {/* 6 Main Subjects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUBJECTS.map((subj) => {
            const count = (chatsBySubject[subj.id] || []).length;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => handleOpenSubject(subj.id)}
                className={`group rounded-3xl border-2 p-5 text-left transition-all cursor-pointer flex flex-col justify-between gap-4 shadow-xs hover:shadow-md hover:-translate-y-0.5 active:scale-[0.99] ${subj.cardBg} ${subj.cardBorder}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl ${subj.headerBg} text-white flex items-center justify-center shrink-0 shadow-xs`}
                  >
                    <SubjectIcon id={subj.id} className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold text-slate-600">
                    {count > 0 ? `${Math.ceil(count / 2)} Chat` : "Chat Kholo →"}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                    {subj.title}
                  </h3>
                  <p className={`text-xs font-bold mt-0.5 ${subj.accentText}`}>
                    {subj.hindiName}
                  </p>
                  <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                    {subj.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/70 flex items-center gap-3 text-xs font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-1">
                    <Camera className="w-3.5 h-3.5" />
                    <span>Photo</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Mic className="w-3.5 h-3.5" />
                    <span>Mic Voice</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Simple Hindi</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Optional Emotional / Chill Mode Card */}
        <button
          type="button"
          onClick={() => handleOpenSubject("Bas Baat Karo")}
          className="w-full rounded-3xl border-2 border-rose-200 hover:border-rose-400 bg-rose-50 hover:bg-rose-100/80 p-5 text-left transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Padhai Ka Mann Nahi Hai? Sir Ji Se Bas Baat Karo
              </h3>
              <p className="text-sm text-rose-900 mt-0.5">
                Stress ho ya thak gaye ho toh padhai chhodo, bas pyaar se dil ki baat share karo.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-700 shrink-0">
            <MessageCircle className="w-4 h-4" />
            <span>Baat Karo →</span>
          </span>
        </button>
      </section>
    );
  }

  // ============================================================================
  // VIEW 2: DEDICATED SUBJECT CHAT PAGE
  // ============================================================================
  return (
    <section aria-labelledby="subject-chat-heading" className="space-y-5">
      {/* Subject Chat Top Bar */}
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={handleBackToSubjects}
            className="min-h-[44px] px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Subjects</span>
          </button>

          <div
            className={`w-11 h-11 rounded-2xl ${activeSubject.headerBg} text-white flex items-center justify-center shrink-0`}
          >
            <SubjectIcon id={activeSubject.id} className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <h2
              id="subject-chat-heading"
              className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-tight truncate"
            >
              {activeSubject.title} Chat
            </h2>
            <p className="text-xs font-semibold text-slate-500 truncate">
              {activeSubject.hindiName} · Simple Hindi Step-by-Step
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (autoSpeakReply) stopAudioPlayback();
              setAutoSpeakReply((v) => !v);
            }}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              autoSpeakReply
                ? `${activeSubject.headerBg} text-white border-transparent`
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            {autoSpeakReply ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>{autoSpeakReply ? "Awaaz: ON" : "Awaaz: OFF"}</span>
          </button>

          {currentTurns.length > 0 && (
            <button
              type="button"
              onClick={() => {
                stopAudioPlayback();
                setChatsBySubject((prev) => ({
                  ...prev,
                  [activeSubject.id]: [],
                }));
              }}
              aria-label="Chat saaf karein"
              className="min-h-[42px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Naya Chat</span>
            </button>
          )}
        </div>
      </div>

      {/* Chat Thread Area */}
      <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 shadow-xs space-y-5 min-h-[260px]">
        {/* Sir Ji Welcome Bubble inside Subject Chat */}
        <SirJiAvatar mood="teaching" dialogue={activeSubject.welcomeLine} size="compact" />

        {/* Empty-state Starter Prompts */}
        {currentTurns.length === 0 && (
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {activeSubject.title} ke kuch example sawal (dabakar try karo):
            </p>
            <div className="flex flex-wrap gap-2">
              {activeSubject.samplePrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={loading || isRecording}
                  onClick={() => submitToSubjectChat({ overrideText: prompt })}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs sm:text-sm font-medium transition-colors cursor-pointer text-left"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages Feed */}
        {currentTurns.map((turn) => {
          if (turn.role === "user") {
            return (
              <div key={turn.id} className="flex justify-end">
                <div
                  className={`max-w-xl ${activeSubject.headerBg} text-white rounded-3xl rounded-br-md px-5 py-3.5 shadow-sm space-y-2.5`}
                >
                  {turn.imagePreview && (
                    <img
                      src={turn.imagePreview}
                      alt="Book ki bheji hui photo"
                      className="max-h-56 rounded-2xl border border-white/30 object-contain bg-black/20"
                    />
                  )}
                  <div className="flex items-center gap-2 text-sm sm:text-base font-medium">
                    {turn.isVoice && <Mic className="w-4 h-4 shrink-0 text-amber-300" />}
                    <span>{turn.text}</span>
                  </div>
                </div>
              </div>
            );
          }

          const ans = turn.answer;
          if (!ans) return null;
          const isEmotional = ans.mode === "emotional_chat" || ans.steps.length === 0;
          const isPlayingThis = playingTurnId === turn.id;
          const isLoadingAudio = loadingTtsId === turn.id;

          return (
            <div
              key={turn.id}
              className={
                isEmotional
                  ? "bg-gradient-to-br from-rose-50 via-amber-50 to-white border-2 border-rose-200 rounded-3xl p-5 sm:p-6 space-y-4"
                  : "chalkboard-surface rounded-3xl border-[8px] border-[#8B5A2B] p-5 sm:p-6 text-white space-y-4 shadow-lg"
              }
            >
              <div
                className={`flex flex-wrap items-center justify-between gap-3 pb-3 border-b ${
                  isEmotional ? "border-rose-200" : "border-emerald-700/60"
                }`}
              >
                <div>
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      isEmotional ? "text-rose-700" : "text-amber-300"
                    }`}
                  >
                    {ans.detectedSubject} · Sir Ji
                  </span>
                  <h3
                    className={`font-display text-lg sm:text-xl font-bold mt-0.5 ${
                      isEmotional ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {ans.questionSummary}
                  </h3>
                </div>

                <button
                  type="button"
                  disabled={isLoadingAudio}
                  onClick={() => handleTogglePlayTurn(activeSubject.id, turn)}
                  className={`min-h-[42px] px-4 py-2 rounded-xl font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                    isEmotional
                      ? "bg-rose-600 hover:bg-rose-700 text-white"
                      : "bg-amber-400 hover:bg-amber-300 text-slate-950"
                  }`}
                >
                  {isLoadingAudio ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Awaaz ban rahi hai...</span>
                    </>
                  ) : isPlayingThis ? (
                    <>
                      <VolumeX className="w-4 h-4" />
                      <span>Awaaz Roko</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" />
                      <span>Sir Ji Ko Suno</span>
                    </>
                  )}
                </button>
              </div>

              <p
                className={`text-base font-medium leading-relaxed ${
                  isEmotional ? "text-slate-800" : "text-amber-200"
                }`}
              >
                “{ans.replyGreeting}”
              </p>

              {ans.steps.length > 0 && (
                <div className="space-y-3">
                  {ans.steps.map((step, sIdx) => (
                    <div
                      key={sIdx}
                      className="bg-emerald-900/50 border border-emerald-700/60 rounded-2xl p-4"
                    >
                      <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                        {step.title}
                      </div>
                      <p className="text-emerald-50 text-sm sm:text-base mt-1 leading-relaxed">
                        {step.detail}
                      </p>
                      {step.highlightLine && (
                        <div className="mt-2 inline-block font-mono text-sm sm:text-base font-bold text-white bg-emerald-950/70 px-3 py-1.5 rounded-xl border border-emerald-700/50">
                          {step.highlightLine}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div
                className={`rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isEmotional
                    ? "bg-white border border-rose-200 text-slate-900"
                    : "bg-amber-400 text-slate-950"
                }`}
              >
                <div>
                  <span
                    className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                      isEmotional ? "text-rose-700" : "text-amber-950"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isEmotional ? "Sir Ji Ki Pyaari Baat" : "Pakka Jawab"}</span>
                  </span>
                  <div className="font-display text-lg sm:text-xl font-bold mt-1">
                    {ans.finalAnswer}
                  </div>
                </div>
                <p
                  className={`text-sm font-medium max-w-md ${
                    isEmotional ? "text-slate-600" : "text-amber-950"
                  }`}
                >
                  {ans.emotionalNote}
                </p>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-950 font-semibold text-sm">
            <Loader2 className="w-5 h-5 animate-spin text-amber-700 shrink-0" />
            <span>Sir Ji dhyan se dekh kar simple Hindi me jawab taiyaar kar rahe hain...</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Bottom Chat Composer: 1. Photo Kheech Ke Bhejo, 2. Mic On Karke Bol Ke Poochho */}
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-4">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
          {activeSubject.title} me 2 Aasan Tarike Se Poochho:
        </div>

        {/* 2 Primary Ask Methods + Gallery fallback */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* 1A. Live Camera Capture */}
          <button
            type="button"
            disabled={loading || isRecording}
            onClick={openCamera}
            className="min-h-[54px] px-4 py-3 rounded-2xl bg-indigo-50 hover:bg-indigo-100 border-2 border-indigo-200 text-indigo-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Camera className="w-5 h-5 text-indigo-600 shrink-0" />
            <span>1. Photo Kheencho (Camera)</span>
          </button>

          {/* 1B. Mobile Camera / Gallery Upload */}
          <label className="min-h-[54px] px-4 py-3 rounded-2xl bg-sky-50 hover:bg-sky-100 border-2 border-sky-200 text-sky-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer">
            <ImagePlus className="w-5 h-5 text-sky-600 shrink-0" />
            <span>Photo Upload / Gallery</span>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileImageSelect}
              disabled={loading || isRecording}
              className="sr-only"
            />
          </label>

          {/* 2. Mic On Karke Bol Ke Poochho */}
          {!isRecording ? (
            <button
              type="button"
              disabled={loading}
              onClick={startVoiceRecording}
              className="min-h-[54px] px-4 py-3 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 text-amber-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Mic className="w-5 h-5 text-amber-800 shrink-0" />
              <span>2. Mic On Karke Bolo</span>
            </button>
          ) : (
            <div className="min-h-[54px] px-3 py-2 rounded-2xl bg-rose-600 text-white font-bold text-sm flex items-center justify-between gap-2 shadow-md">
              <span className="font-mono text-xs sm:text-sm truncate pl-1">
                Mic ON ({recordingSeconds}s)...
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={stopAndSendVoice}
                  className="min-h-[38px] px-3 py-1 rounded-xl bg-white text-rose-700 font-bold text-xs inline-flex items-center gap-1 cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5 fill-rose-700" />
                  <span>Bhejo</span>
                </button>
                <button
                  type="button"
                  onClick={cancelVoiceRecording}
                  aria-label="Mic cancel karein"
                  className="min-h-[38px] w-9 rounded-xl bg-rose-700 hover:bg-rose-800 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Camera Error */}
        {cameraError && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-sm text-amber-900 flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="flex-1">{cameraError}</div>
            <button
              type="button"
              onClick={() => setCameraError(null)}
              className="text-amber-700 hover:text-amber-900 p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Live Camera Viewfinder */}
        {cameraOpen && (
          <div className="bg-slate-950 rounded-2xl overflow-hidden border-2 border-indigo-400 p-3 space-y-3">
            <video
              ref={videoRef}
              playsInline
              muted
              className="w-full max-h-72 object-contain rounded-xl bg-black mx-auto"
            />
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={captureFromCamera}
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer"
              >
                <Camera className="w-5 h-5" />
                <span>Photo Kheencho</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  stopCameraStream();
                  setCameraOpen(false);
                }}
                className="min-h-[46px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm cursor-pointer"
              >
                Band Karo
              </button>
            </div>
          </div>
        )}

        {/* Attached Photo Preview */}
        {attachedImagePreview && (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex items-center gap-4">
            <img
              src={attachedImagePreview}
              alt="Selected book page"
              className="w-20 h-20 object-cover rounded-xl border border-slate-300 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm text-slate-900">
                {activeSubject.title} ki photo taiyaar hai!
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Ab neeche SEND dabao — Sir Ji photo dekh ke simple Hindi me samjhayenge.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAttachedImageBase64(null);
                setAttachedImagePreview(null);
              }}
              aria-label="Photo hatayein"
              className="min-h-[40px] min-w-[40px] rounded-xl bg-white border border-slate-200 hover:bg-rose-50 text-slate-600 hover:text-rose-600 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Optional Text Input + SEND */}
        <form onSubmit={handleFormSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            disabled={loading || isRecording}
            placeholder={
              isTalkMode
                ? "Jo dil me hai likho beta... ya Mic dabakar bol ke kaho"
                : `${activeSubject.title} ka koi bhi sawal likho ya photo bhejo...`
            }
            className="flex-1 min-h-[52px] px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-indigo-500 focus:outline-none text-base text-slate-900 placeholder:text-slate-400 bg-slate-50 focus:bg-white"
          />
          <button
            type="submit"
            disabled={loading || isRecording}
            className={`min-h-[52px] px-7 py-3 rounded-2xl text-white font-display font-bold text-lg flex items-center justify-center gap-2 shadow-md transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 ${activeSubject.headerBg} disabled:opacity-60`}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>SOCH RAHE HAIN...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>{attachedImageBase64 ? "PHOTO BHEJO" : "SEND"}</span>
              </>
            )}
          </button>
        </form>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 bg-rose-50 border border-rose-200 text-rose-900 rounded-2xl p-4 text-sm font-medium"
          >
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
      </div>
    </section>
  );
}
