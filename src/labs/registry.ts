import type { Bi } from "@/i18n/shared";

export type LabMeta = {
  slug: string;
  title: Bi;
  subject: Bi;
  grades: Bi;
  minutes: number;
  summary: Bi;
  objectives: Bi[];
  sample: boolean;
};

const PHY = { ar: "فيزياء", en: "Physics" }, CHEM = { ar: "كيمياء", en: "Chemistry" }, BIO = { ar: "أحياء", en: "Biology" };

export const LABS: LabMeta[] = [
  {
    slug: "pendulum", title: { ar: "البندول البسيط", en: "The Simple Pendulum" }, subject: PHY,
    grades: { ar: "الصف التاسع – الحادي عشر", en: "Grades 9–11" }, minutes: 25,
    summary: { ar: "قِس زمن الدورة وغيّر الطول والجاذبية والزاوية، واكتشف متى يصح قانون البندول ومتى ينهار.", en: "Time the period, change length, gravity and amplitude, and find out exactly where the pendulum law holds — and where it breaks." },
    objectives: [
      { ar: "قياس زمن الدورة بدقة عبر عشر اهتزازات", en: "Measure the period precisely over ten oscillations" },
      { ar: "استنتاج العلاقة بين T² وطول الخيط", en: "Derive the relationship between T² and length" },
      { ar: "مقارنة الجاذبية على أجرام مختلفة", en: "Compare gravity across different worlds" },
    ],
    sample: true,
  },
  {
    slug: "ohms-law", title: { ar: "قانون أوم", en: "Ohm's Law" }, subject: PHY,
    grades: { ar: "الصف الثامن – العاشر", en: "Grades 8–10" }, minutes: 20,
    summary: { ar: "دائرة كهربائية حية بفولتميتر وأميتر. سجّل القراءات وارسم منحنى الجهد والتيار لتكشف مقاومة مجهولة.", en: "A live circuit with a voltmeter and ammeter. Record readings, plot V against I, and unmask an unknown resistor." },
    objectives: [
      { ar: "قراءة أجهزة القياس الكهربائية", en: "Read electrical measuring instruments" },
      { ar: "رسم منحنى V–I وتفسير ميله", en: "Plot a V–I graph and interpret its slope" },
      { ar: "حساب مقاومة مجهولة من البيانات", en: "Determine an unknown resistance from data" },
    ],
    sample: true,
  },
  {
    slug: "titration", title: { ar: "المعايرة الحمضية القاعدية", en: "Acid–Base Titration" }, subject: CHEM,
    grades: { ar: "الصف العاشر – الثاني عشر", en: "Grades 10–12" }, minutes: 30,
    summary: { ar: "سحاحة، دورق، ومقياس pH. أضف القاعدة قطرة قطرة وراقب القفزة عند نقطة التكافؤ لتحسب تركيز الحمض.", en: "Burette, flask and pH meter. Add base drop by drop, catch the jump at the equivalence point, and calculate the acid's concentration." },
    objectives: [
      { ar: "التحكم الدقيق بالإضافة قرب نقطة التكافؤ", en: "Control additions near the equivalence point" },
      { ar: "قراءة منحنى المعايرة", en: "Read and interpret a titration curve" },
      { ar: "حساب التركيز من العلاقة الكمية", en: "Calculate concentration stoichiometrically" },
    ],
    sample: true,
  },
  {
    slug: "projectile", title: { ar: "حركة المقذوفات", en: "Projectile Motion" }, subject: PHY,
    grades: { ar: "الصف العاشر – الحادي عشر", en: "Grades 10–11" }, minutes: 20,
    summary: { ar: "اضبط الزاوية والسرعة والارتفاع لإصابة هدف. كل محاولة تترك أثرها لتقارن وتصحح.", en: "Set angle, speed and height to hit a target. Every shot leaves its trace so students compare and correct." },
    objectives: [
      { ar: "تحليل الحركة إلى مركبتين", en: "Resolve motion into two components" },
      { ar: "التنبؤ بالمدى قبل التجربة", en: "Predict range before firing" },
      { ar: "فهم أثر الزاوية على المدى والارتفاع", en: "Understand how angle shapes range and height" },
    ],
    sample: false,
  },
  {
    slug: "enzyme", title: { ar: "نشاط الإنزيمات", en: "Enzyme Activity" }, subject: BIO,
    grades: { ar: "الصف العاشر – الثاني عشر", en: "Grades 10–12" }, minutes: 30,
    summary: { ar: "إنزيم الكاتاليز يحلل فوق أكسيد الهيدروجين. غيّر الحرارة والـ pH وقِس الأكسجين الناتج لتجد الظروف المثلى.", en: "Catalase breaks down hydrogen peroxide. Vary temperature and pH, collect the oxygen, and find the optimum conditions." },
    objectives: [
      { ar: "تصميم تجربة بمتغير مستقل واحد", en: "Design a fair test with one independent variable" },
      { ar: "قياس معدل التفاعل", en: "Measure rate of reaction" },
      { ar: "تفسير تمسخ الإنزيم بالحرارة", en: "Explain thermal denaturation" },
    ],
    sample: false,
  },
];

export const labBySlug = (slug: string) => LABS.find((l) => l.slug === slug);
