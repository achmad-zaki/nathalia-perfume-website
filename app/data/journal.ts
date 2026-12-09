export type JournalCategory =
  | "Semua"
  | "Inspirasi"
  | "Keahlian"
  | "Wawancara"
  | "Gaya Hidup";

export interface JournalArticle {
  slug: string;
  category: Exclude<JournalCategory, "Semua">;
  date: string;
  title: string;
  excerpt: string;
  readLabel: string;
  image: string;
  layout: "tall-left" | "split-horizontal" | "tall-right" | "dark-banner";
}

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  "Semua",
  "Inspirasi",
  "Keahlian",
  "Wawancara",
  "Gaya Hidup",
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "diracik-dengan-intensi",
    category: "Keahlian",
    date: "28 April 2025",
    title: "Diracik dengan Intensi",
    excerpt:
      "Menyelami dedikasi kami pada kemurnian bahan, ketepatan komposisi, dan kesabaran proses maserasi.",
    readLabel: "Baca selengkapnya",
    image: "/images/Golden Serum Dropper and Amber Bottle.png",
    layout: "split-horizontal",
  },
  {
    slug: "jiwa-fleur-vanille",
    category: "Inspirasi",
    date: "2 April 2025",
    title: "Vanila & Kayu: Jiwa di Balik No. 01",
    excerpt:
      "Menelusuri kehangatan vanila Madagaskar dan ketenangan kayu cendana dalam komposisi perdana kami.",
    readLabel: "Baca kisah",
    image: "/images/Rustic Wood and Dried Flowers on Stone.png",
    layout: "split-horizontal",
  },
  {
    slug: "percakapan-dengan-pendiri",
    category: "Wawancara",
    date: "10 April 2025",
    title: "Percakapan Bersama Pendiri Kami",
    excerpt:
      "Tentang ingatan masa kecil, emosi yang tak terucap, dan momen-momen sunyi yang menginspirasi setiap botol.",
    readLabel: "Baca wawancara",
    image: "/images/Contemplative Apothecary Glow.png",
    layout: "tall-right",
  },
  {
    slug: "keindahan-bahan-alami",
    category: "Keahlian",
    date: "18 Maret 2025",
    title: "Keindahan Bahan Alami",
    excerpt: "Mengapa kami selalu memilih ekstraksi botani murni dan beretika.",
    readLabel: "Baca selengkapnya",
    image: "/images/Nathalia Lumière Perfume Bottle.png",
    layout: "dark-banner",
  },
  {
    slug: "merancang-emosi-melalui-aroma",
    category: "Gaya Hidup",
    date: "29 Maret 2025",
    title: "Merancang Emosi Melalui Aroma",
    excerpt: "Detail tak kasatmata yang meninggalkan kesan mendalam di ruang ingatan.",
    readLabel: "Baca selengkapnya",
    image: "/images/Nathalia Fleur Vanille Perfume Elegance.png",
    layout: "dark-banner",
  },
];
