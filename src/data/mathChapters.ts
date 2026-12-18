export type ChapterId = "jod" | "ghatao" | "guna" | "bhag" | "table" | "fraction";

export interface WorkedExample {
  title: string;
  question: string;
  steps: string[];
  answer: string;
}

export interface MathChapter {
  id: ChapterId;
  number: string;
  title: string;
  englishName: string;
  symbol: string;
  tagline: string;
  sirJiIntro: string;
  goldenRule: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  examples: WorkedExample[];
}

export const MATH_CHAPTERS: MathChapter[] = [
  {
    id: "jod",
    number: "01",
    title: "Jod",
    englishName: "Addition",
    symbol: "+",
    tagline: "Do ya zyada numbers ko milana",
    sirJiIntro:
      "Beta, Jod ka matlab hota hai cheezon ko ek saath milana! Jaise tumhare paas 4 toffee hain aur didi ne 3 aur de di, toh kul milakar 7 toffee ho gayi.",
    goldenRule: "Hamesha peeche se (Ekai / Ones side se) jodna shuru karo. Agar 10 ya zyada aaye, toh agle number ko 1 Hasil (Carry) de do!",
    accentBg: "bg-sky-600",
    accentText: "text-sky-700",
    accentBorder: "border-sky-200",
    examples: [
      {
        title: "Chhota Jod (Bina Hasil)",
        question: "14 + 23 = ?",
        steps: [
          "Pehle peeche wale numbers (Ekai) jodo: 4 + 3 = 7",
          "Ab aage wale numbers (Dahai) jodo: 1 + 2 = 3",
          "Dono ko saath likh do: 3 aur 7 = 37",
        ],
        answer: "37",
      },
      {
        title: "Hasil Wala Jod (Carry)",
        question: "28 + 15 = ?",
        steps: [
          "Peeche se jodo: 8 + 5 = 13",
          "13 me se 3 neeche likho aur 1 ko aage Hasil (Carry) bhejo",
          "Ab aage jodo: 2 + 1 + 1 (Hasil) = 4",
          "Toh jawab ban gaya: 43",
        ],
        answer: "43",
      },
    ],
  },
  {
    id: "ghatao",
    number: "02",
    title: "Ghatao",
    englishName: "Subtraction",
    symbol: "−",
    tagline: "Bade number me se chhota nikalna",
    sirJiIntro:
      "Ghatao ka matlab hai kam karna ya nikal lena! Jaise plate me 9 laddoo rakhe the aur tumne 4 kha liye, toh ab 5 laddoo bache.",
    goldenRule: "Hamesha bade number me se chhota number ghatao. Agar upar wala number chhota ho, toh padosi se 10 Udhar (Borrow) le lo!",
    accentBg: "bg-rose-600",
    accentText: "text-rose-700",
    accentBorder: "border-rose-200",
    examples: [
      {
        title: "Aasan Ghatao",
        question: "48 − 15 = ?",
        steps: [
          "Peeche se ghatao (Ekai): 8 − 5 = 3",
          "Aage se ghatao (Dahai): 4 − 1 = 3",
          "Dono ko mila kar likho: 33",
        ],
        answer: "33",
      },
      {
        title: "Udhar Wala Ghatao (Borrow)",
        question: "52 − 17 = ?",
        steps: [
          "Peeche dekho: 2 me se 7 nahi ghat sakta!",
          "5 se 1 Udhar (10) lo: 2 ban gaya 12, aur 5 ban gaya 4",
          "Ab ghatao: 12 − 7 = 5",
          "Aage ghatao: 4 − 1 = 3 → Jawab = 35",
        ],
        answer: "35",
      },
    ],
  },
  {
    id: "guna",
    number: "03",
    title: "Guna",
    englishName: "Multiplication",
    symbol: "×",
    tagline: "Ek hi number ko baar-baar jodna",
    sirJiIntro:
      "Beta, Guna matlab tez raftaar wala Jod! Agar ek dabbe me 4 pencil hain aur aise 3 dabbe hain, toh 4 + 4 + 4 = 12 ya seedhe 4 × 3 = 12!",
    goldenRule: "Kisi bhi number ko 0 se guna karne par jawab hamesha 0 aata hai, aur 1 se guna karne par wahi number aata hai!",
    accentBg: "bg-amber-600",
    accentText: "text-amber-700",
    accentBorder: "border-amber-200",
    examples: [
      {
        title: "Ek Number ka Guna",
        question: "6 × 4 = ?",
        steps: [
          "Iska matlab hai 6 ko 4 baar jodna: 6 + 6 + 6 + 6",
          "6 ka pahada 4 baar padho: 6, 12, 18, 24",
          "Seedha jawab mil gaya: 24",
        ],
        answer: "24",
      },
      {
        title: "Do Ankon ka Guna",
        question: "13 × 4 = ?",
        steps: [
          "Pehle peeche wale 3 ko 4 se guna karo: 3 × 4 = 12 (2 likho, 1 Hasil)",
          "Ab aage wale 1 ko 4 se guna karo: 1 × 4 = 4",
          "Hasil 1 jodo: 4 + 1 = 5 → Jawab = 52",
        ],
        answer: "52",
      },
    ],
  },
  {
    id: "bhag",
    number: "04",
    title: "Bhag",
    englishName: "Division",
    symbol: "÷",
    tagline: "Sabko barabar hisso me baantna",
    sirJiIntro:
      "Bhag ka matlab hai barabar-barabar baantna! Jaise 12 laddoo 3 doston me barabar baantne hon, toh har dost ko 4-4 laddoo milenge.",
    goldenRule: "Bhag karna matlab ulta pahada padhna! 20 ÷ 5 puchha ho, toh socho 5 ke pahade me 20 kab aata hai (5 × 4 = 20).",
    accentBg: "bg-violet-600",
    accentText: "text-violet-700",
    accentBorder: "border-violet-200",
    examples: [
      {
        title: "Barabar Baantna",
        question: "20 ÷ 4 = ?",
        steps: [
          "Socho: 20 toffee ko 4 bacchon me barabar baantna hai",
          "4 ka pahada padho jab tak 20 na aaye: 4×1=4, 4×2=8, 4×3=12, 4×4=16, 4×5=20",
          "5 baar me 20 aaya, matlab har bacche ko 5 toffee milengi!",
        ],
        answer: "5",
      },
      {
        title: "Bada Bhag",
        question: "48 ÷ 2 = ?",
        steps: [
          "Pehle 4 ko 2 se bhag do: 2 × 2 = 4 (toh 2 aaya)",
          "Phir 8 ko 2 se bhag do: 2 × 4 = 8 (toh 4 aaya)",
          "Dono saath likho: 24",
        ],
        answer: "24",
      },
    ],
  },
  {
    id: "table",
    number: "05",
    title: "Table",
    englishName: "Pahada (2–20)",
    symbol: "12×",
    tagline: "Pahada yaad toh Maths ekdum tez",
    sirJiIntro:
      "Beta, agar tumhe 2 se 20 tak Pahade (Tables) yaad ho gaye, toh Guna aur Bhag chutki bajate hi solve ho jayenge! Chalo board par bol-bol kar seekhte hain.",
    goldenRule: "Har table me wahi number baar-baar judta hai! Jaise 5 ke table me har baar +5 hota hai: 5, 10, 15, 20...",
    accentBg: "bg-emerald-600",
    accentText: "text-emerald-700",
    accentBorder: "border-emerald-200",
    examples: [
      {
        title: "9 ke Table ki Jaadui Trick",
        question: "9 × 1 se 9 × 10",
        steps: [
          "Aage 0 se 9 tak seedhi ginti likho (0, 1, 2, 3, 4, 5, 6, 7, 8, 9)",
          "Peeche 9 se 0 tak ulti ginti likho (9, 8, 7, 6, 5, 4, 3, 2, 1, 0)",
          "Ban gaya poora 9 ka table: 09, 18, 27, 36, 45, 54, 63, 72, 81, 90!",
        ],
        answer: "9 ka table taiyaar!",
      },
      {
        title: "11 ke Table ki Aasan Trick",
        question: "11 × 1 se 11 × 9",
        steps: [
          "Kisi bhi 1-digit number ko bas do baar likh do!",
          "11 × 3 = 33, 11 × 7 = 77, 11 × 9 = 99",
          "Aur 11 × 10 = 110 — ekdum simple!",
        ],
        answer: "Super Easy!",
      },
    ],
  },
  {
    id: "fraction",
    number: "06",
    title: "Fraction",
    englishName: "Bhinn (Hissa)",
    symbol: "¾",
    tagline: "Poori cheez ke chhote barabar tukde",
    sirJiIntro:
      "Fraction ya Bhinn ka matlab hai kisi poori cheez (jaise Ek Roti ya Pizza) ka ek hissa! Upar wale number ko Ansh (kitne tukde liye) aur neeche wale ko Har (kul kitne tukde kiye) kehte hain.",
    goldenRule: "Neeche wala number (Har) batata hai roti ke kul kitne barabar tukde hue. Upar wala (Ansh) batata hai tumne kitne tukde khaye!",
    accentBg: "bg-orange-600",
    accentText: "text-orange-700",
    accentBorder: "border-orange-200",
    examples: [
      {
        title: "Aadha aur Chauthai Samjho",
        question: "1/2 aur 1/4 me kaun bada hai?",
        steps: [
          "1/2 matlab ek roti ke 2 barabar tukde karke 1 tukda lena (Aadha)",
          "1/4 matlab ek roti ke 4 barabar tukde karke 1 tukda lena (Chauthai)",
          "2 tukdon wala hissa 4 tukdon wale hisse se bada hota hai! Isliye 1/2 > 1/4",
        ],
        answer: "1/2 bada hai",
      },
      {
        title: "Barabar Har Wale Fraction ka Jod",
        question: "1/4 + 2/4 = ?",
        steps: [
          "Neeche dono me 4 hai, toh neeche 4 hi likho",
          "Upar wale numbers ko seedhe jodo: 1 + 2 = 3",
          "Jawab ban gaya: 3/4 (4 me se 3 hisse!)",
        ],
        answer: "3/4",
      },
    ],
  },
];
