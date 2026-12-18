export interface HomeworkQuestion {
  id: string;
  index: number;
  topic: "Jod" | "Ghatao" | "Guna" | "Bhag" | "Table" | "Fraction";
  prompt: string;
  hint: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  explanationSteps: string[];
}

function createSeededRng(seedStr: string) {
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return function next() {
    hash += 0x6d2b79f5;
    let t = Math.imul(hash ^ (hash >>> 15), 1 | hash);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function generateDailyHomework(dateKey: string, setOffset = 0): HomeworkQuestion[] {
  const rng = createSeededRng(`${dateKey}-set-${setOffset}`);
  const questions: HomeworkQuestion[] = [];

  // Q1: Easy Jod
  {
    const a = randInt(rng, 12, 48);
    const b = randInt(rng, 11, 39);
    const ans = a + b;
    questions.push({
      id: `${dateKey}-${setOffset}-1`,
      index: 1,
      topic: "Jod",
      prompt: `${a} + ${b} = ?`,
      hint: "Pehle peeche ke numbers (ekai) jodo, phir aage ke (dahai).",
      acceptedAnswers: [String(ans)],
      displayAnswer: String(ans),
      explanationSteps: [
        `Pehle peeche wale digits jodo: ${a % 10} + ${b % 10} = ${(a % 10) + (b % 10)}`,
        `Ab aage wale digits (aur agar hasil ho toh) jodo`,
        `${a} + ${b} = ${ans}`,
      ],
    });
  }

  // Q2: Word Problem Jod
  {
    const a = randInt(rng, 15, 35);
    const b = randInt(rng, 6, 18);
    const ans = a + b;
    questions.push({
      id: `${dateKey}-${setOffset}-2`,
      index: 2,
      topic: "Jod",
      prompt: `Raju ke paas ${a} aam the, Maa ne ${b} aam aur diye. Kul kitne aam hue?`,
      hint: "Dono ko milaana hai, matlab Jod (+) karna hai.",
      acceptedAnswers: [String(ans)],
      displayAnswer: String(ans),
      explanationSteps: [
        `Pehle the: ${a} aam`,
        `Maa ne diye: ${b} aam`,
        `Kul aam = ${a} + ${b} = ${ans}`,
      ],
    });
  }

  // Q3: Ghatao
  {
    const a = randInt(rng, 45, 95);
    const b = randInt(rng, 12, 38);
    const ans = a - b;
    questions.push({
      id: `${dateKey}-${setOffset}-3`,
      index: 3,
      topic: "Ghatao",
      prompt: `${a} − ${b} = ?`,
      hint: "Bade number me se chhota ghatao. Zaroorat pade toh padosi se 10 udhar lo.",
      acceptedAnswers: [String(ans)],
      displayAnswer: String(ans),
      explanationSteps: [
        `Peeche wala digit dekho: ${a % 10} me se ${b % 10} ghatana hai`,
        (a % 10) < (b % 10)
          ? `Kyunki ${a % 10} chhota hai, padosi se 10 udhar lekar ${10 + (a % 10)} − ${b % 10} = ${10 + (a % 10) - (b % 10)} bana`
          : `Seedhe ghatao: ${a % 10} − ${b % 10} = ${(a % 10) - (b % 10)}`,
        `Poora jawab: ${a} − ${b} = ${ans}`,
      ],
    });
  }

  // Q4: Word Problem Ghatao
  {
    const total = randInt(rng, 25, 50);
    const used = randInt(rng, 7, 19);
    const ans = total - used;
    questions.push({
      id: `${dateKey}-${setOffset}-4`,
      index: 4,
      topic: "Ghatao",
      prompt: `Ek tokri me ${total} laddoo the. ${used} laddoo baant diye. Kitne bache?`,
      hint: "Cheez kam hui hai, isliye Ghatao (−) karo.",
      acceptedAnswers: [String(ans)],
      displayAnswer: String(ans),
      explanationSteps: [
        `Shuru me kul laddoo: ${total}`,
        `Baant diye: ${used}`,
        `Bache hue = ${total} − ${used} = ${ans}`,
      ],
    });
  }

  // Q5: Table question
  {
    const tableNum = randInt(rng, 3, 12);
    const mult = randInt(rng, 3, 9);
    const ans = tableNum * mult;
    questions.push({
      id: `${dateKey}-${setOffset}-5`,
      index: 5,
      topic: "Table",
      prompt: `${tableNum} ka pahada ${mult} baar padho: ${tableNum} × ${mult} = ?`,
      hint: `${tableNum} ko ${mult} baar jodo ya ${tableNum} ka table bolo.`,
      acceptedAnswers: [String(ans)],
      displayAnswer: String(ans),
      explanationSteps: [
        `${tableNum} × 1 = ${tableNum}, ${tableNum} × 2 = ${tableNum * 2}...`,
        `Aise hi ${mult} baar padhne par aata hai: ${tableNum} × ${mult} = ${ans}`,
      ],
    });
  }

  // Q6: Guna
  {
    const a = randInt(rng, 11, 19);
    const b = randInt(rng, 2, 6);
    const ans = a * b;
    questions.push({
      id: `${dateKey}-${setOffset}-6`,
      index: 6,
      topic: "Guna",
      prompt: `${a} × ${b} = ?`,
      hint: `Pehle peeche wale digit ko ${b} se guna karo, phir aage wale ko.`,
      acceptedAnswers: [String(ans)],
      displayAnswer: String(ans),
      explanationSteps: [
        `${a} ko tod lo: 10 aur ${a - 10}`,
        `10 × ${b} = ${10 * b} aur ${a - 10} × ${b} = ${(a - 10) * b}`,
        `Dono ko jodo: ${10 * b} + ${(a - 10) * b} = ${ans}`,
      ],
    });
  }

  // Q7: Bhag
  {
    const divisor = randInt(rng, 2, 9);
    const quotient = randInt(rng, 3, 9);
    const dividend = divisor * quotient;
    questions.push({
      id: `${dateKey}-${setOffset}-7`,
      index: 7,
      topic: "Bhag",
      prompt: `${dividend} ÷ ${divisor} = ?`,
      hint: `Socho ${divisor} ke pahade me ${dividend} kitni baar me aata hai.`,
      acceptedAnswers: [String(quotient)],
      displayAnswer: String(quotient),
      explanationSteps: [
        `${divisor} ka pahada padho jab tak ${dividend} na aaye`,
        `${divisor} × ${quotient} = ${dividend}`,
        `Isliye ${dividend} ÷ ${divisor} = ${quotient}`,
      ],
    });
  }

  // Q8: Word Problem Bhag
  {
    const friends = randInt(rng, 3, 6);
    const perFriend = randInt(rng, 4, 8);
    const total = friends * perFriend;
    questions.push({
      id: `${dateKey}-${setOffset}-8`,
      index: 8,
      topic: "Bhag",
      prompt: `${total} toffee ${friends} doston me barabar baantni hain. Har dost ko kitni milegi?`,
      hint: "Barabar baantne ke liye Bhag (÷) karte hain.",
      acceptedAnswers: [String(perFriend)],
      displayAnswer: String(perFriend),
      explanationSteps: [
        `Kul toffee = ${total}, Dost = ${friends}`,
        `${total} ÷ ${friends} nikaalne ke liye ${friends} ka pahada padho`,
        `${friends} × ${perFriend} = ${total} → Har dost ko ${perFriend} toffee milengi!`,
      ],
    });
  }

  // Q9: Fraction Addition (same denominator)
  {
    const den = [4, 5, 6, 8][randInt(rng, 0, 3)];
    const n1 = randInt(rng, 1, den - 2);
    const n2 = randInt(rng, 1, den - n1);
    const sumNum = n1 + n2;
    const accepted = [`${sumNum}/${den}`];
    if (sumNum === den) {
      accepted.push("1");
    }
    if (den === 4 && sumNum === 2) accepted.push("1/2");
    if (den === 6 && sumNum === 3) accepted.push("1/2");
    if (den === 6 && sumNum === 2) accepted.push("1/3");
    if (den === 6 && sumNum === 4) accepted.push("2/3");
    if (den === 8 && sumNum === 4) accepted.push("1/2");
    if (den === 8 && sumNum === 2) accepted.push("1/4");
    if (den === 8 && sumNum === 6) accepted.push("3/4");

    questions.push({
      id: `${dateKey}-${setOffset}-9`,
      index: 9,
      topic: "Fraction",
      prompt: `${n1}/${den} + ${n2}/${den} = ?  (jaise 3/4 likho)`,
      hint: "Neeche wala Har barabar hai, toh bas upar wale numbers ko jodo!",
      acceptedAnswers: accepted,
      displayAnswer: `${sumNum}/${den}`,
      explanationSteps: [
        `Neeche dono jagah ${den} hai, isliye Har ${den} hi rahega`,
        `Upar wale Ansh jodo: ${n1} + ${n2} = ${sumNum}`,
        `Jawab = ${sumNum}/${den}${sumNum === den ? " (ya 1 poora)" : ""}`,
      ],
    });
  }

  // Q10: Mix Challenge (Jod + Guna or Double Table)
  {
    const a = randInt(rng, 4, 9);
    const b = randInt(rng, 2, 5);
    const c = randInt(rng, 3, 9);
    const ans = a * b + c;
    questions.push({
      id: `${dateKey}-${setOffset}-10`,
      index: 10,
      topic: "Guna",
      prompt: `Pehle guna karo phir jodo: (${a} × ${b}) + ${c} = ?`,
      hint: `Pehle ${a} × ${b} nikaalo, phir usme ${c} jodo.`,
      acceptedAnswers: [String(ans)],
      displayAnswer: String(ans),
      explanationSteps: [
        `Step 1: Pehle bracket solve karo → ${a} × ${b} = ${a * b}`,
        `Step 2: Ab usme ${c} jodo → ${a * b} + ${c} = ${ans}`,
        `Final Jawab = ${ans}`,
      ],
    });
  }

  return questions;
}

export function normalizeMathAnswer(input: string): string {
  return input.trim().replace(/\s+/g, "").toLowerCase();
}
