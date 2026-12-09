import {
  RiFlaskLine,
  RiGiftLine,
  RiLockLine,
  RiTruckLine,
} from "@remixicon/react";
import { Link } from "react-router";

const SERVICE_ITEMS = [
  {
    title: "PENGIRIMAN GRATIS",
    subtitle: "Untuk pesanan di atas Rp 1.500.000",
    icon: <RiTruckLine className="size-5 text-umber-ink" aria-hidden="true" />,
  },
  {
    title: "SAMPEL SETIAP PESANAN",
    subtitle: "Temukan aroma baru",
    icon: <RiFlaskLine className="size-5 text-umber-ink" aria-hidden="true" />,
  },
  {
    title: "KEMASAN EKSKLUSIF",
    subtitle: "Dirancang penuh perhatian",
    icon: <RiGiftLine className="size-5 text-umber-ink" aria-hidden="true" />,
  },
  {
    title: "PEMBAYARAN AMAN",
    subtitle: "Terenkripsi dan terpercaya",
    icon: <RiLockLine className="size-5 text-umber-ink" aria-hidden="true" />,
  },
];

type FooterItem = {
  label: string;
  to?: string;
  href?: string;
  external?: boolean;
};

const FOOTER_COLUMNS: { title: string; items: FooterItem[] }[] = [
  {
    title: "BELANJA",
    items: [
      { label: "Semua Wewangian", to: "/collection" },
      { label: "Discovery Set", to: "/collection" },
      { label: "Home Scenting", to: "/collection" },
      { label: "Gift Set", to: "/collection" },
    ],
  },
  {
    title: "JELAJAHI",
    items: [
      { label: "Tentang Maison", href: "/#tentang" },
      { label: "Bahan Pilihan", href: "/#keahlian" },
      { label: "Proses Peracikan", href: "/#keahlian" },
      { label: "Jurnal", to: "/journal" },
    ],
  },
  {
    title: "KONTAK",
    items: [
      { label: "Jl. Kemang Raya No. 24, Jakarta" },
      { label: "atelier@nathaliaparfums.id", href: "mailto:atelier@nathaliaparfums.id" },
      { label: "+62 21 5550 1234", href: "tel:+622155501234" },
      { label: "Layanan Konsultasi", href: "/#tentang" },
    ],
  },
  {
    title: "IKUTI KAMI",
    items: [
      { label: "Instagram", href: "https://instagram.com", external: true },
      { label: "Pinterest", href: "https://pinterest.com", external: true },
      { label: "TikTok", href: "https://tiktok.com", external: true },
      { label: "Jurnal", to: "/journal" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-parchment border-t border-hairline">
      {/* 4-column Service Strip matching reference */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICE_ITEMS.map((item) => (
            <div key={item.title} className="flex items-start gap-3.5">
              <div className="mt-0.5 shrink-0">{item.icon}</div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-obsidian">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-taupe-muted">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Brand Footer */}
      <div className="border-t border-hairline">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-12 lg:px-10 lg:pt-20 lg:pb-14">
          {/* Centered Wordmark + Tagline */}
          <div className="text-center">
            <img
              src="/images/Nathalia Lumière Desert Bottle.png"
              alt="Nathalia Parfums"
              className="mx-auto h-14 w-auto object-contain mix-blend-multiply md:h-16"
            />
            <p className="mx-auto mt-5 max-w-md text-xs leading-relaxed text-umber-ink md:text-sm">
              Wewangian abadi yang diracik dengan intensi. Dirancang untuk
              dirasakan secara intim, bukan sekadar diumumkan.
            </p>
          </div>

          {/* 4-column Links */}
          <div className="mt-14 grid grid-cols-2 gap-10 md:grid-cols-4">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-umber-ink">
                  {col.title}
                </p>
                <ul className="mt-5 space-y-3 text-sm text-obsidian/80">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      {"to" in item && item.to ? (
                        <Link
                          to={item.to}
                          className="transition-colors hover:text-obsidian"
                        >
                          {item.label}
                        </Link>
                      ) : "href" in item && item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noreferrer" : undefined}
                          className="transition-colors hover:text-obsidian"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Desert Bottle Image */}
        <div className="w-full overflow-hidden">
          <img
            src={"/images/Nathalia Lumie\u0300re Desert Bottle.png"}
            alt="Nathalia Lumière Desert Bottle"
            className="block h-[280px] w-full object-cover object-center sm:h-[420px] lg:h-auto"
          />
        </div>
      </div>
    </footer>
  );
}
