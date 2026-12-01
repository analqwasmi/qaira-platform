export function Arrow({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`inline-block transition group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5 ${className}`}>→</span>;
}
export function BackArrow() {
  return <span aria-hidden className="inline-block rtl:-scale-x-100">←</span>;
}
export function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32 ${className}`}>{children}</section>;
}
export function Eyebrow({ n, children, dark }: { n?: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-sm ${dark ? "text-gold-soft" : "text-gold"}`}>
      {n && <span className="num text-xs opacity-80">{n}</span>}
      <span className={`h-px w-8 ${dark ? "bg-gold-soft/50" : "bg-gold/50"}`} />
      {children}
    </p>
  );
}
export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: React.ReactNode; lead?: string }) {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="display mt-6 max-w-4xl text-5xl md:text-7xl">{title}</h1>
      {lead && <p className="mt-8 max-w-2xl text-[1.06rem] leading-8 text-slate">{lead}</p>}
    </div>
  );
}
