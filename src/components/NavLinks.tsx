"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks({ items }: { items: { href: string; label: string }[] }) {
  const path = usePathname();
  return (
    <>
      {items.map((n) => {
        const on = n.href === "/" ? path === "/" : path.startsWith(n.href);
        return (
          <Link key={n.href} href={n.href} aria-current={on ? "page" : undefined}
            className={`relative py-2 transition ${on ? "text-ink" : "text-ink/65 hover:text-ink"}`}>
            {n.label}
            <span className={`absolute inset-x-0 -bottom-[22px] mx-auto h-[3px] rounded-full bg-orange transition-all ${on ? "w-full" : "w-0"}`} />
          </Link>
        );
      })}
    </>
  );
}
