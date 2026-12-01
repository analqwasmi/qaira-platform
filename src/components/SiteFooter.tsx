import Link from "next/link";
import { Monogram, Wordmark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-night text-mist">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div>
          <div className="flex items-center gap-3" dir="ltr" style={{ justifyContent: "flex-end" }}>
            <Monogram className="h-10 w-10" gold="#D9BC85" />
            <Wordmark className="h-4 w-auto" />
          </div>
          <p className="mt-6 max-w-sm text-sm leading-7 text-mist/60">
            مختبرات علمية افتراضية ومحتوى تعليمي مصمم للمدارس الخاصة. المنصة متاحة حصرياً للمدارس المشتركة.
          </p>
        </div>
        <div className="text-sm">
          <p className="eyebrow !text-gold-soft">الموقع</p>
          <ul className="mt-5 space-y-3 text-mist/70">
            <li><Link href="/labs" className="hover:text-mist">المختبرات التجريبية</Link></li>
            <li><Link href="/#platform" className="hover:text-mist">المنصة</Link></li>
            <li><Link href="/contact" className="hover:text-mist">تواصل معنا</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="eyebrow !text-gold-soft">المدارس المشتركة</p>
          <ul className="mt-5 space-y-3 text-mist/70">
            <li><Link href="/login" className="hover:text-mist">دخول الطلاب والمعلمين</Link></li>
            <li><Link href="/login" className="hover:text-mist">دخول إدارة المدرسة</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl justify-between px-5 py-6 text-xs text-mist/40 md:px-10">
          <span>© {new Date().getFullYear()} QAIRA</span>
          <span className="num">qaira</span>
        </div>
      </div>
    </footer>
  );
}
