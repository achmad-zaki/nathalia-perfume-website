export type ScentCategory = "Floral" | "Woody & Amber" | "Fresh";

export interface Product {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  concentration: string;
  volume: string;
  price: number;
  category: ScentCategory;
  image: string;
  gallery: string[];
  description: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  ingredientStory: string;
  bottleDetails: string;
  specs: string[];
}

export const PRODUCTS: Product[] = [
  {
    slug: "lumiere-crystal",
    number: "No. 01",
    name: "Lumière Crystal",
    tagline: "Bening. Bercahaya. Anggun.",
    concentration: "EAU DE PARFUM",
    volume: "100 ml / 3.4 fl.oz",
    price: 2650000,
    category: "Fresh",
    image: "/images/Nathalia Lumière Crystal Perfume Bottle.png",
    gallery: [
      "/images/Nathalia Lumière Crystal Perfume Bottle.png",
      "/images/lumiere-crystal/Nathalia Lumière Perfume Bottle (1).png",
      "/images/lumiere-crystal/Nathalia Lumière Perfume Box.png",
    ],
    description:
      "Cahaya pagi yang tertangkap dalam kristal. Lumière Crystal membuka kesegaran bergamot Calabria yang jernih, berpadu dengan kelembutan iris dan akhir white musk yang bersih dan abadi.",
    notes: {
      top: ["Bergamot Calabria", "Pir Putih"],
      heart: ["Iris", "Kelopak Mawar"],
      base: ["White Musk", "Kayu Kasmir"],
    },
    ingredientStory:
      "Akar iris pilihan yang dimatangkan selama tiga tahun menghadirkan tekstur powdery yang halus bagai sutra, diseimbangkan oleh kesegaran sitrus dingin.",
    bottleDetails:
      "Siluet botol berlian dengan tutup kristal faset transparan dan aksen kerah emas sampanye yang memantulkan cahaya alami, dikemas dalam kotak ivory berilustrasi botani dan monogram emas.",
    specs: [
      "Konsentrasi Eau de Parfum (20% minyak esensial)",
      "Ketahanan aroma 7–9 jam dengan jejak aroma lembut",
      "Botol isi ulang dengan atomizer semprot halus",
      "Sertifikasi bebas uji coba pada hewan",
    ],
  },
  {
    slug: "lumiere-fluted",
    number: "No. 02",
    name: "Lumière Fluted",
    tagline: "Klasik. Terstruktur. Abadi.",
    concentration: "EAU DE PARFUM",
    volume: "100 ml / 3.4 fl.oz",
    price: 2550000,
    category: "Floral",
    image: "/images/Nathalia Lumière Fluted Perfume Bottle.png",
    gallery: [
      "/images/Nathalia Lumière Fluted Perfume Bottle.png",
      "/images/lumiere-fluted/Nathalia Lumière Perfume Bottle (2).png",
      "/images/lumiere-fluted/Nathalia Lumière Perfume Bottle (3).png",
      "/images/lumiere-fluted/Nathalia Lumière Perfume Packaging.png",
    ],
    description:
      "Terinspirasi arsitektur pilar klasik. Lumière Fluted menyatukan kesegaran neroli Mediterania dan melati malam yang lembut di atas fondasi kayu cedar yang tenang dan berwibawa.",
    notes: {
      top: ["Neroli", "Daun Petitgrain"],
      heart: ["Melati Sambac", "Bunga Limau"],
      base: ["Kayu Cedar", "Vetiver Halus"],
    },
    ingredientStory:
      "Minyak neroli diekstraksi dengan distilasi uap pada suhu rendah dari kelopak jeruk pahit yang dipetik saat fajar untuk mempertahankan kesegaran alaminya.",
    bottleDetails:
      "Kaca beralur vertikal (fluted glass) yang membiaskan cahaya keemasan cairan parfum, dipadukan tutup silinder hitam pekat, leher emas, serta kotak kemasan ivory bertekstur emboss dengan garis emas dan monogram N.",
    specs: [
      "Konsentrasi Eau de Parfum (21% minyak esensial)",
      "Ketahanan aroma 8–10 jam",
      "Ideal untuk siang hingga acara malam formal",
      "Disertai kartu filosofi aroma bernomor seri",
    ],
  },
  {
    slug: "lumiere-sphere",
    number: "No. 03",
    name: "Lumière Sphere",
    tagline: "Murni. Seimbang. Intim.",
    concentration: "EAU DE PARFUM",
    volume: "100 ml / 3.4 fl.oz",
    price: 2490000,
    category: "Fresh",
    image: "/images/Nathalia Lumière Perfume Bottle.png",
    gallery: [
      "/images/Nathalia Lumière Perfume Bottle.png",
      "/images/lumiere-sphere/ChatGPT Image Dec 9, 2026, 02_43_38 PM.png",
      "/images/lumiere-sphere/ChatGPT Image Dec 9, 2026, 02_44_48 PM.png",
      "/images/lumiere-sphere/Nathalia Lumière Luxury Perfume Box.png",
    ],
    description:
      "Keseimbangan murni dalam kesederhanaan. Lumière Sphere menghadirkan aroma embun bunga peony, biji ambrette, dan teh putih yang menyatu alami dengan kehangatan kulit pemakainya.",
    notes: {
      top: ["Teh Putih", "Kardamom Hijau"],
      heart: ["Peony", "Violet"],
      base: ["Ambrette", "Sandalwood"],
    },
    ingredientStory:
      "Menggunakan ekstrak biji ambrette botani sebagai pengganti musk hewani, menghasilkan aroma kulit kedua yang lembut, bersih, dan menenangkan.",
    bottleDetails:
      "Botol silinder kaca jernih bermahkotakan tutup bola kristal bening dengan kerah emas yang dirancang ergonomis di genggaman.",
    specs: [
      "Konsentrasi Eau de Parfum (19% minyak esensial)",
      "Ketahanan aroma 6–8 jam, karakter intim (skin scent)",
      "Cocok untuk penggunaan harian maupun layering",
      "Dikemas dengan material ramah lingkungan",
    ],
  },
  {
    slug: "amber-edition",
    number: "No. 04",
    name: "Amber Édition",
    tagline: "Dalam. Sensual. Hangat.",
    concentration: "EAU DE PARFUM",
    volume: "100 ml / 3.4 fl.oz",
    price: 2790000,
    category: "Woody & Amber",
    image: "/images/Nathalia Amber Perfume Bottle.png",
    gallery: [
      "/images/Nathalia Amber Perfume Bottle.png",
      "/images/amber-edition/ChatGPT Image Dec 9, 2026, 03_22_32 PM.png",
      "/images/amber-edition/ChatGPT Image Dec 9, 2026, 03_22_44 PM.png",
      "/images/amber-edition/Nathalia Ivory Perfume Box.png",
    ],
    description:
      "Kehadiran yang tak terlupakan tanpa harus bersuara keras. Amber Édition merangkai resin labdanum, rempah hangat, dan kayu gaharu lembut dalam balutan amber keemasan yang kaya.",
    notes: {
      top: ["Saffron", "Lada Merah Muda"],
      heart: ["Resin Labdanum", "Mawar Damask"],
      base: ["Amber Hangat", "Benzoin · Kayu Kering"],
    },
    ingredientStory:
      "Resin labdanum dari Andalusia dan benzoin Siam dipadukan dalam proses maserasi selama delapan minggu untuk melahirkan kedalaman amber yang halus dan membulat.",
    bottleDetails:
      "Botol kaca frosted bernuansa amber senja dengan tipografi hitam langsung di atas kaca, tutup silinder emas mewah, serta kotak presentasi ivory berbingkai foil emas.",
    specs: [
      "Konsentrasi Eau de Parfum (24% minyak esensial)",
      "Ketahanan aroma 10–12 jam",
      "Karakter hangat, ideal untuk malam hari atau cuaca sejuk",
      "Edisi khas Nathalia Parfums Atelier",
    ],
  },
];

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
