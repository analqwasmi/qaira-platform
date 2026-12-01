import type { Bi } from "@/i18n/shared";

export type FaqGroup = { title: Bi; items: { q: Bi; a: Bi }[] };

export const FAQ: FaqGroup[] = [
  {
    title: { ar: "عن المنصة", en: "The platform" },
    items: [
      {
        q: { ar: "ما هي QAIRA؟", en: "What is QAIRA?" },
        a: { ar: "QAIRA شركة تعليمية تبني مختبرات علمية افتراضية ومحتوى تعليمياً للمدارس الخاصة. يجري الطالب التجربة بنفسه في المتصفح، ويتابع المعلم النتائج، وترى إدارة المدرسة صورة شاملة عن الإنجاز.", en: "QAIRA is an education company building virtual science labs and learning content for private schools. Students run experiments themselves in the browser, teachers follow the results, and school leaders see the full picture." },
      },
      {
        q: { ar: "هل المختبرات مجرد فيديوهات أو رسوم متحركة؟", en: "Are the labs just videos or animations?" },
        a: { ar: "لا. كل مختبر نموذج رياضي حقيقي يعمل لحظياً: البندول يُحسب بمعادلته التفاضلية، والمعايرة تحسب الـ pH من التراكيز. حين يغيّر الطالب متغيراً تتغير النتيجة كما في المختبر الحقيقي.", en: "No. Every lab is a real mathematical model running live: the pendulum is integrated from its differential equation, the titration computes pH from concentrations. Change a variable and the outcome changes exactly as it would at the bench." },
      },
      {
        q: { ar: "ما المواد والصفوف المتوفرة؟", en: "Which subjects and grades are covered?" },
        a: { ar: "نبدأ بالفيزياء والكيمياء والأحياء للمرحلتين المتوسطة والثانوية، ونضيف مختبرات باستمرار. ويمكننا تطوير مختبرات خاصة تتوافق مع منهاج مدرستك.", en: "We start with physics, chemistry and biology for middle and high school, and add labs continuously. We can also develop bespoke labs aligned to your school's curriculum." },
      },
      {
        q: { ar: "هل تعمل المنصة على الأجهزة اللوحية والهواتف؟", en: "Does it work on tablets and phones?" },
        a: { ar: "نعم، تعمل في أي متصفح حديث على الحاسوب والجهاز اللوحي والهاتف، دون تثبيت أي برنامج.", en: "Yes. It runs in any modern browser on desktop, tablet and phone, with nothing to install." },
      },
      {
        q: { ar: "هل المنصة متاحة بالعربية والإنجليزية؟", en: "Is the platform available in Arabic and English?" },
        a: { ar: "نعم، الموقع والمختبرات والبوابات متاحة باللغتين، ويختار كل مستخدم لغته.", en: "Yes. The site, the labs and every portal work in both languages, and each user chooses their own." },
      },
    ],
  },
  {
    title: { ar: "الاشتراك والوصول", en: "Subscription & access" },
    items: [
      {
        q: { ar: "هل يمكن للطالب التسجيل بنفسه؟", en: "Can a student sign up on their own?" },
        a: { ar: "لا. QAIRA متاحة للمدارس المشتركة فقط. ننشئ نحن حسابات الطلاب والمعلمين والإدارة، وتصل بيانات الدخول عبر المدرسة.", en: "No. QAIRA is available only to subscribed schools. We create accounts for students, teachers and administrators, and credentials are distributed through the school." },
      },
      {
        q: { ar: "كيف تشترك المدرسة؟", en: "How does a school subscribe?" },
        a: { ar: "اطلب عرضاً من صفحة التواصل. نرتب جلسة مع فريقكم الأكاديمي، نتفق على المواد والصفوف وعدد المقاعد، ثم نجهز المنصة والحسابات خلال أيام.", en: "Request a demo from the contact page. We meet your academic team, agree on subjects, grades and seats, then set up the platform and accounts within days." },
      },
      {
        q: { ar: "كيف تُحسب تكلفة الاشتراك؟", en: "How is pricing calculated?" },
        a: { ar: "سنوياً حسب عدد الطلاب والمواد المطلوبة. نرسل عرض سعر واضحاً بعد جلسة التعارف.", en: "Annually, based on the number of students and subjects. We send a clear quote after the introductory session." },
      },
      {
        q: { ar: "ماذا يحدث عند انتهاء الاشتراك؟", en: "What happens when a subscription ends?" },
        a: { ar: "يتوقف دخول حسابات المدرسة، وتبقى بياناتها محفوظة لفترة متفق عليها، ويمكن تصديرها أو حذفها بطلب من المدرسة.", en: "The school's accounts can no longer sign in. Data is kept for an agreed period and can be exported or deleted at the school's request." },
      },
    ],
  },
  {
    title: { ar: "للمعلمين والإدارة", en: "For teachers & leaders" },
    items: [
      {
        q: { ar: "ماذا يرى المعلم؟", en: "What does a teacher see?" },
        a: { ar: "يرى صفوفه، ويكلّف طلابه بمختبرات بمواعيد تسليم، ويتابع نتيجة كل طالب ومحاولاته في جدول واحد.", en: "Their classes. They assign labs with due dates and follow every student's score and attempts in one table." },
      },
      {
        q: { ar: "هل يمكن للطالب نسخ إجابة زميله؟", en: "Can students copy each other's answers?" },
        a: { ar: "صعب جداً. قيم التحدي في كل مختبر عشوائية لكل طالب، فالإجابة تُستنتج من بياناته هو.", en: "Very hard. Each lab's challenge uses randomised values per student, so the answer must come from their own data." },
      },
      {
        q: { ar: "هل تساعدون في إعداد المحتوى؟", en: "Do you help with content?" },
        a: { ar: "نعم. ننتج مع معلميكم أوراق العمل والدروس والأسئلة، ونرتبها وفق خطتكم الدراسية.", en: "Yes. We produce worksheets, lessons and questions with your teachers, sequenced to your scheme of work." },
      },
    ],
  },
  {
    title: { ar: "الخصوصية والأمان", en: "Privacy & security" },
    items: [
      {
        q: { ar: "ما البيانات التي تجمعونها عن الطلاب؟", en: "What student data do you collect?" },
        a: { ar: "الحد الأدنى: الاسم، الصف، اسم المستخدم، ونتائج المختبرات. لا نطلب بريداً شخصياً للطالب ولا نعرض أي إعلانات.", en: "The minimum: name, grade, username and lab results. We don't require a student's personal email and we never show ads." },
      },
      {
        q: { ar: "من يمكنه رؤية نتائج الطالب؟", en: "Who can see a student's results?" },
        a: { ar: "الطالب نفسه، ومعلموه، وإدارة مدرسته فقط. الصلاحيات مفروضة على مستوى قاعدة البيانات لكل صف من البيانات.", en: "Only the student, their teachers and their school's leadership. Permissions are enforced in the database, row by row." },
      },
    ],
  },
];
