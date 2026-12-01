import type { Bi } from "@/i18n/shared";

export type FaqGroup = { title: Bi; items: { q: Bi; a: Bi }[] };

export const FAQ: FaqGroup[] = [
  {
    title: { ar: "عن المنصة", en: "The platform" },
    items: [
      {
        q: { ar: "ما هي QAIRA؟", en: "What is QAIRA?" },
        a: { ar: "QAIRA شركة تعليمية تطوّر محتوى تفاعلياً للمدارس الخاصة في كل المواد: مختبرات افتراضية للعلوم، قصص تفاعلية للتاريخ والأدب، ومدرّبات حفظ للمواد الحفظية. يتعلم الطالب بنفسه في المتصفح، ويتابع المعلم النتائج، وترى إدارة المدرسة صورة شاملة عن الإنجاز.", en: "QAIRA is an education company developing interactive content for private schools in every subject: virtual labs for the sciences, interactive stories for history and literature, and memory trainers for memorisation-heavy subjects. Students learn hands-on in the browser, teachers follow the results, and school leaders see the full picture." },
      },
      {
        q: { ar: "هل المحتوى مجرد فيديوهات أو رسوم متحركة؟", en: "Is the content just videos or animations?" },
        a: { ar: "لا. كل مختبر نموذج رياضي حقيقي يعمل لحظياً، فالبندول يُحسب بمعادلته والمعايرة تحسب الـ pH من التراكيز. والقصص التفاعلية يتخذ فيها الطالب قرارات ويتلقى تغذية راجعة، ومدرّبات الحفظ تخفي النص تدريجياً حتى يسترجعه وحده.", en: "No. Every lab is a real mathematical model running live: the pendulum follows its equation and the titration computes pH from concentrations. In interactive stories students make decisions and get feedback, and memory trainers gradually hide a text until the student can recall it alone." },
      },
      {
        q: { ar: "هل المنصة للمواد العلمية فقط؟", en: "Is it only for science subjects?" },
        a: { ar: "لا. لكل نوع من المواد شكل يناسبه: مختبرات للعلوم، قصص تفاعلية للتاريخ والأدب واللغة، ومدرّبات حفظ وخطوط زمنية للشعر والنصوص والتربية الإسلامية والتواريخ والمفردات.", en: "No. Each kind of subject gets the form that suits it: labs for the sciences, interactive stories for history, literature and languages, and memory trainers and timelines for poetry, set texts, Islamic studies, dates and vocabulary." },
      },
      {
        q: { ar: "ما المواد والصفوف المتوفرة؟", en: "Which subjects and grades are covered?" },
        a: { ar: "كل المواد ومن الصف الأول حتى الثاني عشر: العلوم والرياضيات، اللغة العربية والإنجليزية، التاريخ والجغرافيا، التربية الإسلامية وغيرها. نضيف محتوى باستمرار، ونطوّر محتوى خاصاً يتوافق مع منهاج مدرستك.", en: "Every subject from grade 1 to 12: sciences and maths, Arabic and English, history and geography, Islamic studies and more. We add content continuously and develop bespoke material aligned to your school's curriculum." },
      },
      {
        q: { ar: "هل تعمل المنصة على الأجهزة اللوحية والهواتف؟", en: "Does it work on tablets and phones?" },
        a: { ar: "نعم، تعمل في أي متصفح حديث على الحاسوب والجهاز اللوحي والهاتف، دون تثبيت أي برنامج.", en: "Yes. It runs in any modern browser on desktop, tablet and phone, with nothing to install." },
      },
      {
        q: { ar: "هل المنصة متاحة بالعربية والإنجليزية؟", en: "Is the platform available in Arabic and English?" },
        a: { ar: "نعم، الموقع والمحتوى والبوابات متاحة باللغتين، ويختار كل مستخدم لغته.", en: "Yes. The site, the content and every portal work in both languages, and each user chooses their own." },
      },
      {
        q: { ar: "هل تظهر المنصة لطلابنا بشعار مدرستنا؟", en: "Will the platform carry our school’s branding?" },
        a: { ar: "نعم. حين تشترك، تظهر البوابة لطلابك ومعلميك بشعار مدرستك وألوانها واسمها. QAIRA تعمل في الخلفية، ومدرستك في الواجهة.", en: "Yes. When you subscribe, the portal appears to your students and teachers with your school’s logo, colours and name. QAIRA works behind the scenes; your school stays in front." },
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
        a: { ar: "يرى صفوفه، ويكلّف طلابه بأي محتوى بمواعيد تسليم، ويتابع نتيجة كل طالب ومحاولاته في جدول واحد.", en: "Their classes. They assign any content with due dates and follow every student's score and attempts in one table." },
      },
      {
        q: { ar: "هل يمكن للطالب نسخ إجابة زميله؟", en: "Can students copy each other's answers?" },
        a: { ar: "صعب جداً. قيم التحدي في المختبرات عشوائية لكل طالب، فالإجابة تُستنتج من بياناته هو، والمعلم يرى عدد المحاولات لكل طالب.", en: "Very hard. Lab challenges use randomised values per student, so the answer must come from their own data, and teachers see every student's number of attempts." },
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
        a: { ar: "الحد الأدنى: الاسم، الصف، اسم المستخدم، ونتائج المحتوى. لا نطلب بريداً شخصياً للطالب ولا نعرض أي إعلانات.", en: "The minimum: name, grade, username and content results. We don't require a student's personal email and we never show ads." },
      },
      {
        q: { ar: "من يمكنه رؤية نتائج الطالب؟", en: "Who can see a student's results?" },
        a: { ar: "الطالب نفسه، ومعلموه، وإدارة مدرسته فقط. الصلاحيات مفروضة على مستوى قاعدة البيانات لكل صف من البيانات.", en: "Only the student, their teachers and their school's leadership. Permissions are enforced in the database, row by row." },
      },
    ],
  },
];
