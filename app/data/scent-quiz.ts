export interface QuizOption {
  label: string;
  scores: string[];
}

export interface QuizQuestion {
  id: string;
  title: string;
  options: QuizOption[];
}

export const SCENT_QUIZ: QuizQuestion[] = [
  {
    id: "mood",
    title: "Suasana seperti apa yang Anda cari?",
    options: [
      { label: "Pagi yang jernih", scores: ["lumiere-crystal"] },
      { label: "Taman yang mekar", scores: ["lumiere-fluted"] },
      { label: "Ketenangan yang lembut", scores: ["lumiere-sphere"] },
      { label: "Malam yang hangat", scores: ["amber-edition"] },
    ],
  },
  {
    id: "occasion",
    title: "Kapan Anda paling sering memakainya?",
    options: [
      {
        label: "Sehari-hari & kantor",
        scores: ["lumiere-crystal", "lumiere-sphere"],
      },
      { label: "Acara siang", scores: ["lumiere-fluted"] },
      { label: "Makan malam & acara spesial", scores: ["amber-edition"] },
    ],
  },
  {
    id: "character",
    title: "Karakter aroma favorit Anda?",
    options: [
      { label: "Sitrus segar", scores: ["lumiere-crystal"] },
      { label: "Bunga putih", scores: ["lumiere-fluted"] },
      { label: "Teh & musk lembut", scores: ["lumiere-sphere"] },
      { label: "Rempah & resin", scores: ["amber-edition"] },
    ],
  },
];
