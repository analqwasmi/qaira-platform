import Link from "next/link";
import { Lockup } from "./Logo";

const nav = [
  { href: "/#approach", label: "المنهجية" },
  { href: "/labs", label: "المختبرات" },
  { href: "/#platform", label: "المنصة" },
  { href: "/#schools", label: "للمدارس" },
];

export function SiteHeader({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <header className={`relative z-20 ${dark ? "text-mist" : "text-ink"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <Link href="/" aria-label="QAIRA الرئيسية">
          <Lockup gold={dark ? "#D9BC85" : "#B08D57"} />
        </Link>
        <nav className="hidden items-center gap-9 text-[0.92rem] md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="opacity-75 transition hover:opacity-100">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-5 text-[0.9rem]">
          <Link href="/login" className="opacity-75 transition hover:opacity-100">دخول المدارس</Link>
          <Link href="/contact" className={`btn ${dark ? "btn-gold" : "btn-ink"} hidden sm:inline-flex`}>
            اطلب عرضاً لمدرستك
          </Link>
        </div>
      </div>
    </header>
  );
}
