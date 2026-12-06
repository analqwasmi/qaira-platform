"use client";
import dynamic from "next/dynamic";
import type { LabProps } from "./types";

const map: Record<string, React.ComponentType<LabProps>> = {
  "lesson-demo": dynamic(() => import("@/lessons/DemoLesson"), { ssr: false }),
  "g1-arabic-alif": dynamic(() => import("@/lessons/samples/G1ArabicAlif"), { ssr: false }),
  "g1-arabic-u1": dynamic(() => import("@/lessons/samples/G1ArabicUnit1"), { ssr: false }),
  "g1-arabic-t2": dynamic(() => import("@/lessons/samples/G1ArabicT2"), { ssr: false }),
  "g1-math-t1": dynamic(() => import("@/lessons/samples/G1MathT1"), { ssr: false }),
  "g1-math-t2": dynamic(() => import("@/lessons/samples/G1MathT2"), { ssr: false }),
  "g1-islamic-t1": dynamic(() => import("@/lessons/samples/G1IslamicT1"), { ssr: false }),
  "g1-islamic-t2": dynamic(() => import("@/lessons/samples/G1IslamicT2"), { ssr: false }),
  "g1-science-t1": dynamic(() => import("@/lessons/samples/G1ScienceT1"), { ssr: false }),
  "g1-science-t2": dynamic(() => import("@/lessons/samples/G1ScienceT2"), { ssr: false }),
  "g1-social-t1": dynamic(() => import("@/lessons/samples/G1SocialT1"), { ssr: false }),
  "g1-social-t2": dynamic(() => import("@/lessons/samples/G1SocialT2"), { ssr: false }),
  "g1-english-t1": dynamic(() => import("@/lessons/samples/G1EnglishT1"), { ssr: false }),
  "g1-english-t2": dynamic(() => import("@/lessons/samples/G1EnglishT2"), { ssr: false }),
  "g3-math-t1": dynamic(() => import("@/lessons/samples/G3MathT1"), { ssr: false }),
  "g3-math-t2": dynamic(() => import("@/lessons/samples/G3MathT2"), { ssr: false }),
  "g4-english-t2": dynamic(() => import("@/lessons/samples/G4EnglishT2"), { ssr: false }),
  "g4-social-t2": dynamic(() => import("@/lessons/samples/G4SocialT2"), { ssr: false }),
  "g4-science-t2": dynamic(() => import("@/lessons/samples/G4ScienceT2"), { ssr: false }),
  "g4-islamic-t2": dynamic(() => import("@/lessons/samples/G4IslamicT2"), { ssr: false }),
  "g4-math-t2": dynamic(() => import("@/lessons/samples/G4MathT2"), { ssr: false }),
  "g4-arabic-t2": dynamic(() => import("@/lessons/samples/G4ArabicT2"), { ssr: false }),
  "g3-arabic-t1": dynamic(() => import("@/lessons/samples/G3ArabicT1"), { ssr: false }),
  "g3-arabic-t2": dynamic(() => import("@/lessons/samples/G3ArabicT2"), { ssr: false }),
  "g3-islamic-t1": dynamic(() => import("@/lessons/samples/G3IslamicT1"), { ssr: false }),
  "g3-islamic-t2": dynamic(() => import("@/lessons/samples/G3IslamicT2"), { ssr: false }),
  "g3-science-t1": dynamic(() => import("@/lessons/samples/G3ScienceT1"), { ssr: false }),
  "g3-science-t2": dynamic(() => import("@/lessons/samples/G3ScienceT2"), { ssr: false }),
  "g3-social-t1": dynamic(() => import("@/lessons/samples/G3SocialT1"), { ssr: false }),
  "g3-social-t2": dynamic(() => import("@/lessons/samples/G3SocialT2"), { ssr: false }),
  "g3-english-t1": dynamic(() => import("@/lessons/samples/G3EnglishT1"), { ssr: false }),
  "g3-english-t2": dynamic(() => import("@/lessons/samples/G3EnglishT2"), { ssr: false }),
  "g2-arabic-t1": dynamic(() => import("@/lessons/samples/G2ArabicT1"), { ssr: false }),
  "g2-arabic-t2": dynamic(() => import("@/lessons/samples/G2ArabicT2"), { ssr: false }),
  "g2-math-t1": dynamic(() => import("@/lessons/samples/G2MathT1"), { ssr: false }),
  "g2-math-t2": dynamic(() => import("@/lessons/samples/G2MathT2"), { ssr: false }),
  "g2-islamic-t1": dynamic(() => import("@/lessons/samples/G2IslamicT1"), { ssr: false }),
  "g2-islamic-t2": dynamic(() => import("@/lessons/samples/G2IslamicT2"), { ssr: false }),
  "g2-science-t1": dynamic(() => import("@/lessons/samples/G2ScienceT1"), { ssr: false }),
  "g2-science-t2": dynamic(() => import("@/lessons/samples/G2ScienceT2"), { ssr: false }),
  "g2-english-t1": dynamic(() => import("@/lessons/samples/G2EnglishT1"), { ssr: false }),
  "g2-english-t2": dynamic(() => import("@/lessons/samples/G2EnglishT2"), { ssr: false }),
  "g2-social-t1": dynamic(() => import("@/lessons/samples/G2SocialT1"), { ssr: false }),
  "g2-social-t2": dynamic(() => import("@/lessons/samples/G2SocialT2"), { ssr: false }),
  pendulum: dynamic(() => import("./Pendulum"), { ssr: false }),
  "ohms-law": dynamic(() => import("./OhmsLaw"), { ssr: false }),
  titration: dynamic(() => import("./Titration"), { ssr: false }),
  projectile: dynamic(() => import("./Projectile"), { ssr: false }),
  enzyme: dynamic(() => import("./Enzyme"), { ssr: false }),
  "house-of-wisdom": dynamic(() => import("./Story"), { ssr: false }),
  "poetry-memory": dynamic(() => import("./Memorize"), { ssr: false }),
  "history-timeline": dynamic(() => import("./Timeline"), { ssr: false }),
};

export default function LabRunner({ slug, onComplete }: { slug: string } & LabProps) {
  const C = map[slug];
  if (!C) return <p className="text-slate">Lab unavailable · المختبر غير متوفر</p>;
  return <C onComplete={onComplete} />;
}
