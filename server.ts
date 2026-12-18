import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Dedicated v1beta client for Gemini 3.8 TTS (speechMetadata & speechConfig require v1beta)
function getTtsClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: "v1beta",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

const sharedAi = getGeminiClient();
const sharedTtsAi = getTtsClient();

async function synthesizeSirJiSpeech(text: string): Promise<string | null> {
  const client = sharedTtsAi || getTtsClient();
  if (!client || !text.trim()) return null;

  const cleanText = text.trim().slice(0, 900);
  const response = await client.models.generateContent({
    model: "gemini-3.8-flash-lite-tts",
    contents: [
      {
        role: "user",
        parts: [
          {
            text: cleanText,
            speechMetadata: {
              style:
                "Warm, kind, encouraging Indian teacher speaking clear simple Hindi and Hinglish at a gentle, easy-to-follow pace.",
            },
          },
        ],
      },
    ],
    config: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: "Charon" },
        },
      },
    },
  });

  const base64Audio =
    response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  return base64Audio || null;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "12mb" }));

  // Serve ads.txt for Google AdSense verification
  app.get("/ads.txt", (_req, res) => {
    res
      .type("text/plain")
      .send("google.com, pub-3055212510117934, DIRECT, f08c47fec0942fa0\n");
  });

  // Existing Doubt Puchho endpoint
  app.post("/api/doubt", async (req, res) => {
    const rawQuestion = typeof req.body?.question === "string" ? req.body.question.trim() : "";
    if (!rawQuestion) {
      res.status(400).json({ error: "Beta, pehle apna maths ka sawaal likho!" });
      return;
    }
    if (rawQuestion.length > 500) {
      res.status(400).json({ error: "Sawaal thoda chhota likho beta (500 characters ke andar)." });
      return;
    }

    const ai = sharedAi || getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: "Sir Ji ka AI helper abhi connect nahi hai. Settings > Secrets me GEMINI_API_KEY check karein.",
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Bacche ka Maths sawaal: "${rawQuestion}"`,
        config: {
          systemInstruction:
            "Tum 'Sir Ji' ho — ek bahut pyaare, daadhi wale, kurta pehne Indian Maths teacher jo school ke bacchon ko bahut aasan Hindi/Hinglish (Roman Hindi) me Maths padhate hain. Baccha tumse koi bhi maths ka sawaal ya doubt poochega. Tumhe step-by-step bilkul simple, friendly Hindi/Hinglish me samjhana hai taaki class 1 se 8 ka baccha aasani se samajh sake. Har step me chhota title, simple samjhane wali line, aur ek clear math equation/calculation line do. Agar sawaal maths ka na ho, toh pyaar se bolo ki 'Beta, main Sir Ji hoon aur sirf Maths ke doubts solve karta hoon, koi Maths ka sawaal poochho!'",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              greeting: {
                type: Type.STRING,
                description: "Warm greeting from Sir Ji in easy Hinglish.",
              },
              topic: {
                type: Type.STRING,
                description: "Short topic name like Jod, Ghatao, Guna, Bhag, Fraction, Table, Geometry, ya Word Problem.",
              },
              steps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    detail: { type: Type.STRING },
                    mathLine: { type: Type.STRING },
                  },
                  required: ["title", "detail", "mathLine"],
                },
              },
              finalAnswer: { type: Type.STRING },
              tip: { type: Type.STRING },
            },
            required: ["greeting", "topic", "steps", "finalAnswer", "tip"],
          },
        },
      });

      const text = response.text?.trim();
      if (!text) {
        res.status(502).json({ error: "Sir Ji ka jawab abhi nahi aa paya. Dobara SEND dabao!" });
        return;
      }

      res.json(JSON.parse(text));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown error";
      console.error("Doubt API error:", message);
      res.status(502).json({
        error: "Jawab laane me thodi dikkat aayi. Ek baar phir se SEND dabao beta!",
      });
    }
  });

  // 9 se 12 Study Helper endpoint (Photo + Voice + All Subjects + Emotional Support)
  app.post("/api/study-helper", async (req, res) => {
    const ai = sharedAi || getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: "AI Study Helper abhi connect nahi hai. Settings > Secrets me GEMINI_API_KEY check karein.",
      });
      return;
    }

    try {
      const {
        message = "",
        subject = "Koi Bhi Subject",
        moodMode = "study",
        imageBase64,
        imageMimeType = "image/jpeg",
        audioBase64,
        audioMimeType = "audio/webm",
        wantVoiceReply = false,
        history = [],
      } = req.body || {};

      let studentText = typeof message === "string" ? message.trim() : "";
      let transcribedQuestion = "";

      // Step 1: If student sent voice audio, transcribe it using gemini-3.5-transcribe
      if (typeof audioBase64 === "string" && audioBase64.length > 0) {
        const transcribeResp = await ai.models.generateContent({
          model: "gemini-3.5-transcribe",
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: typeof audioMimeType === "string" ? audioMimeType : "audio/webm",
                  data: audioBase64,
                },
              },
              {
                text: "Transcribe what the student said accurately. They may speak Hindi, Hinglish, or English about Class 9-12 studies or personal feelings.",
              },
            ],
          },
        });

        transcribedQuestion = (transcribeResp.text || "").trim();
        if (transcribedQuestion) {
          studentText = studentText
            ? `${studentText}\n(${transcribedQuestion})`
            : transcribedQuestion;
        }
      }

      const hasImage = typeof imageBase64 === "string" && imageBase64.length > 0;
      if (!studentText && !hasImage) {
        res.status(400).json({
          error: "Beta, ya toh sawal likho, ya book ki photo kheench ke bhejo, ya bol ke poochho!",
        });
        return;
      }

      // Build conversation history summary for context
      const recentHistory = Array.isArray(history)
        ? history
            .slice(-6)
            .map((h: { role?: string; text?: string }) =>
              `${h.role === "user" ? "Student" : "Sir Ji"}: ${String(h.text || "").slice(0, 300)}`
            )
            .join("\n")
        : "";

      const promptParts: Array<
        { text: string } | { inlineData: { mimeType: string; data: string } }
      > = [];

      if (hasImage) {
        promptParts.push({
          inlineData: {
            mimeType: typeof imageMimeType === "string" ? imageMimeType : "image/jpeg",
            data: imageBase64,
          },
        });
      }

      const contextText = [
        recentHistory ? `Pichhli baat-cheet:\n${recentHistory}\n` : "",
        `Chuna hua subject / mode: ${subject} (${moodMode === "talk" ? "Bas Baat-Cheet / Emotional Mode" : "Padhai Mode"})`,
        hasImage
          ? "Bacche ne book/notebook ke sawal ki photo bheji hai. Photo ko dhyan se padho aur sawal ko step-by-step simple Hindi me samjhao."
          : "",
        studentText
          ? `Bacche ne kaha/likha: "${studentText}"`
          : "Photo me jo sawal dikh raha hai usko step-by-step simple Hindi me solve karke samjhao.",
      ]
        .filter(Boolean)
        .join("\n");

      promptParts.push({ text: contextText });

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: { parts: promptParts },
        config: {
          systemInstruction:
            "Tum 'Sir Ji' ho — Class 9, 10, 11 aur 12 ke bacchon ke sabse pyaare, friendly, aur emotionally caring mentor/teacher. Tum Maths, Physics, Chemistry, Biology, English aur SST (History, Geography, Civics, Economics) sabhi subjects padhate ho.\n\n" +
            "Rules:\n" +
            "1. Bhasha: Ekdum simple, roz-marra ki Hindi/Hinglish (Roman Hindi) me samjhao jo Class 9 se 12 ke bacche ko bina kisi mushkil ke turant samajh aa jaye. English ke zaroori technical terms (jaise Velocity, Photosynthesis, Mole, Theorem, Tense, Constitution, GDP) saath me easy Hindi explanation ke saath rakho.\n" +
            "2. Photo ke sawal: Agar photo me book ya notebook ke sawal/topic ki photo hai, toh pehle batao photo me kya likha hai, phir bilkul clear step-by-step solution ya explanation do.\n" +
            "3. Subject Focus: Agar baccha kisi specific subject chat (Maths, Physics, Chemistry, Biology, English, SST) me hai, toh usi subject ke hisaab se simple step-by-step samjhao.\n" +
            "4. Emotional Support & Chill Mode: Agar baccha bole ki aaj padhai ka mann nahi hai, stress ho raha hai, dar lag raha hai, thak gaya hai, ya bas baat karna chahta hai — toh BILKUL force mat karo ki 'padho'. Pyaar se bolo ki 'Koi baat nahi beta, agar aaj padhai ka mann nahi hai toh bilkul mat karo! Thoda rest karo, paani piyo, ya mujhse apne dil ki baat karo.' Aisi emotional baat-cheet me 'steps' ko empty array [] rakho aur 'mode' ko 'emotional_chat' rakho.\n" +
            "5. Spoken Script: 'spokenScript' field me 2 se 4 chhote, natural, dil ko chhoone wale Hindi/Hinglish sentences likho jo Sir Ji bol ke suna sakein (bina markdown symbols ya weird brackets ke).",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              mode: {
                type: Type.STRING,
                description: "'study' if answering an academic question, or 'emotional_chat' if the student is chatting, tired, stressed, or doesn't feel like studying.",
              },
              detectedSubject: {
                type: Type.STRING,
                description: "Subject such as Maths, Physics, Chemistry, Biology, English, SST, or Dil Ki Baat.",
              },
              questionSummary: {
                type: Type.STRING,
                description: "Short summary of what the student asked or what was read from the photo.",
              },
              replyGreeting: {
                type: Type.STRING,
                description: "Warm, empathetic opening line from Sir Ji in simple Hinglish.",
              },
              steps: {
                type: Type.ARRAY,
                description: "Step-by-step explanation for study questions. Empty array [] for pure emotional chat.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    detail: { type: Type.STRING },
                    highlightLine: {
                      type: Type.STRING,
                      description: "Formula, equation, grammar rule, or key takeaway line.",
                    },
                  },
                  required: ["title", "detail", "highlightLine"],
                },
              },
              finalAnswer: {
                type: Type.STRING,
                description: "Clear final answer or warm supportive takeaway.",
              },
              emotionalNote: {
                type: Type.STRING,
                description: "Caring reminder or encouraging line from Sir Ji.",
              },
              spokenScript: {
                type: Type.STRING,
                description: "Natural 2-4 sentence spoken Hindi/Hinglish reply for audio playback (plain words only, no symbols like * or #).",
              },
            },
            required: [
              "mode",
              "detectedSubject",
              "questionSummary",
              "replyGreeting",
              "steps",
              "finalAnswer",
              "emotionalNote",
              "spokenScript",
            ],
          },
        },
      });

      const rawJson = response.text?.trim();
      if (!rawJson) {
        res.status(502).json({ error: "Sir Ji ka jawab abhi nahi aaya. Dobara try karo beta!" });
        return;
      }

      const parsed = JSON.parse(rawJson);

      let audioReplyBase64: string | null = null;
      if (wantVoiceReply && parsed.spokenScript) {
        try {
          audioReplyBase64 = await synthesizeSirJiSpeech(parsed.spokenScript);
        } catch (ttsErr) {
          console.error("Inline TTS error:", ttsErr);
          // Non-fatal: still return the written response
        }
      }

      res.json({
        ...parsed,
        transcribedQuestion: transcribedQuestion || undefined,
        audioReplyBase64: audioReplyBase64 || undefined,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown error";
      console.error("Study Helper API error:", message);
      res.status(502).json({
        error: "Jawab taiyaar karne me thodi dikkat aayi. Ek baar phir koshish karo beta!",
      });
    }
  });

  // On-demand TTS endpoint for reading any Sir Ji response aloud
  app.post("/api/tts", async (req, res) => {
    const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
    if (!text) {
      res.status(400).json({ error: "Bolne ke liye text zaroori hai." });
      return;
    }

    try {
      const audioBase64 = await synthesizeSirJiSpeech(text);
      if (!audioBase64) {
        res.status(503).json({
          error: "Awaaz abhi taiyaar nahi ho paayi. Neeche likha jawab padh sakte ho.",
        });
        return;
      }
      res.json({ audioBase64, mimeType: "audio/wav" });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown error";
      console.error("TTS API error:", message);
      res.status(502).json({ error: "Awaaz play karne me dikkat aayi." });
    }
  });

  const distPath = path.resolve(__dirname, "dist");
  const isProduction =
    process.env.NODE_ENV === "production" ||
    (process.env.npm_lifecycle_event === "start" && fs.existsSync(path.join(distPath, "index.html")));

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Only Study server running on http://localhost:${PORT}`);
  });
}

startServer();
