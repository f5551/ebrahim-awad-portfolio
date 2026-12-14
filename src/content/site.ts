export type Locale = 'en' | 'ar';

export const siteCopy = {
  en: {
    direction: 'ltr',
    name: 'Ebrahim Awad',
    role: 'AI Developer & Automation Specialist',
    title: ['Building Intelligence.', 'Creating Impact.'],
    intro: 'I build AI agents, knowledge systems and automations that turn complex workflows into simple, reliable tools.',
    language: 'Language', menu: 'Menu', contact: 'Let’s talk', explore: 'Explore work', scroll: 'Scroll to explore',
    nav: ['Work', 'Services', 'Lab', 'About', 'Process'],
    work: 'Selected work', concept: 'Project concept', problem: 'Challenge', solution: 'Approach',
    projects: [
      ['Knowledge assistant', 'Teams lose time searching scattered documents.', 'Retrieve relevant passages and show the sources alongside each answer.', 'RAG · Semantic search'],
      ['Request routing', 'Incoming requests need manual sorting before work can begin.', 'An agent identifies intent and routes each request, flagging uncertain cases for review.', 'AI agents · APIs'],
    ],
    services: [
      ['AI agents', 'Give your team a first pass on each request, with clear handoffs for decisions that need a person.'],
      ['Knowledge systems', 'Find answers in your own documents and check each answer against its source.'],
      ['Workflow automation', 'Connect your tools so information moves between them without repeated data entry.'],
      ['Software development', 'Turn a complex internal process into a focused web application your team can use every day.'],
    ],
    lab: 'Interactive lab', soon: 'Coming soon',
    labText: 'Follow a question through retrieval, watch an agent choose a tool, and trace an automated workflow step by step.',
    about: 'About me', bio: 'I’m Ebrahim Awad. I develop AI and automation solutions. I start with the people doing the work and the decisions they need to make.',
    stack: 'Tech stack', process: 'My process', stages: ['Understand the need', 'Design the solution', 'Build', 'Test', 'Deliver'],
    invitation: 'What would you like to automate?', profile: 'Find me on GitHub', top: 'Back to top',
  },
  ar: {
    direction: 'rtl',
    name: 'إبراهيم عوض',
    role: 'مطوّر ذكاء اصطناعي ومتخصص في الأتمتة',
    title: ['أبني حلولًا ذكية', 'تصنع أثرًا حقيقيًا.'],
    intro: 'أطوّر وكلاء أذكياء وأنظمة معرفة وحلول أتمتة تحوّل إجراءات العمل المعقّدة إلى أدوات بسيطة وموثوقة.',
    language: 'اللغة', menu: 'القائمة', contact: 'تواصل معي', explore: 'استكشف المشاريع', scroll: 'مرّر للاستكشاف',
    nav: ['المشاريع', 'الخدمات', 'المختبر', 'عني', 'منهجيتي'],
    work: 'مشاريع مختارة', concept: 'تصوّر مشروع', problem: 'التحدي', solution: 'الحل المقترح',
    projects: [
      ['مساعد المعرفة', 'تستهلك فرق العمل وقتًا في البحث بين مستندات متفرقة.', 'يسترجع المساعد الفقرات ذات الصلة ويعرض المصادر بجوار كل إجابة.', 'RAG · Semantic search'],
      ['توجيه الطلبات', 'يحتاج الفريق إلى فرز الطلبات الواردة يدويًا قبل بدء العمل.', 'يحدّد وكيل ذكي الغرض من الطلب ويوجّهه للفريق المناسب ويحيل الحالات غير الواضحة للمراجعة.', 'AI agents · APIs'],
    ],
    services: [
      ['الوكلاء الأذكياء', 'يحصل فريقك على قراءة أولية لكل طلب، مع إحالة القرارات التي تتطلب تدخّلًا بشريًا إلى المختص.'],
      ['أنظمة المعرفة', 'اعثر على إجابات من مستنداتك وتحقّق من مصدر كل إجابة.'],
      ['أتمتة سير العمل', 'اربط أدواتك لتنتقل البيانات بينها دون تكرار إدخالها يدويًا.'],
      ['تطوير البرمجيات', 'حوّل إجراءات العمل المعقّدة إلى تطبيق ويب يسهل على فريقك استخدامه يوميًا.'],
    ],
    lab: 'المختبر التفاعلي', soon: 'قريبًا',
    labText: 'تتبّع رحلة السؤال عبر نظام استرجاع المعرفة، وشاهد كيف يختار الوكيل أدواته وكيف تُنفّذ مهام الأتمتة خطوة بخطوة.',
    about: 'عني', bio: 'أنا إبراهيم عوض، أطوّر حلول الذكاء الاصطناعي والأتمتة. أبدأ بفهم من ينفّذ العمل والقرارات التي يحتاج إلى اتخاذها.',
    stack: 'التقنيات', process: 'منهجية العمل', stages: ['فهم الاحتياج', 'تصميم الحل', 'التطوير', 'الاختبار', 'التسليم'],
    invitation: 'ما الذي ترغب في أتمتته؟', profile: 'حسابي على GitHub', top: 'العودة للأعلى',
  },
} as const;
