import type { ImageMetadata } from 'astro';
import retailmind from '../assets/projects/retailmind-ai.png';
import qiso from '../assets/projects/qiso-ai.png';
import smartsupport from '../assets/projects/smartsupport-ai.jpg';
import opportunities from '../assets/projects/path-to-opportunities.png';

export interface ProjectCopy {
  category: string;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  imageAlt?: string;
  demoNote?: string;
}

export interface Project {
  slug: string;
  name: string;
  stack: string[];
  demo?: string;
  repo?: string;
  image?: ImageMetadata;
  en: ProjectCopy;
  ar: ProjectCopy;
}

export const projects: Project[] = [
  {
    slug: 'retailmind-ai',
    name: 'RetailMind AI',
    stack: ['Python', 'Gemini', 'MCP', 'pandas', 'Streamlit', 'SQLite'],
    demo: 'https://retailmind-ai-skwq.onrender.com/?view=agent',
    repo: 'https://github.com/f5551/RetailMind-AI',
    image: retailmind,
    en: {
      category: 'Retail analytics',
      summary: 'Ask in Arabic or English how sales changed this week and compare performance by product and category.',
      problem: 'A drop in weekly revenue is easy to spot. Finding which products lost ground can mean rebuilding the same spreadsheet filters every week.',
      solution: 'A store manager uploads a sales CSV and asks the agent to compare two periods. The agent selects an analysis tool that calculates the figures directly from the rows in the file.',
      features: [
        'Compare sales across periods and rank products by revenue.',
        'Inspect unusual sales patterns alongside the dashboard charts.',
        'Review and approve a report request before the agent creates the file.',
      ],
      imageAlt: 'RetailMind dashboard showing revenue trends, sales by category and top products for a sample store.',
      demoNote: 'Use sample data only. The demo resets when the server restarts.',
    },
    ar: {
      category: 'تحليل مبيعات المتاجر',
      summary: 'اسأل بالعربية أو الإنجليزية عن تغيّر مبيعات متجرك هذا الأسبوع، وقارن الأداء حسب المنتج والفئة.',
      problem: 'يظهر انخفاض الإيرادات في تقرير الأسبوع، لكن تحديد المنتجات التي تراجعت مبيعاتها قد يتطلّب فرز الجداول نفسها في كل مرة.',
      solution: 'يرفع مدير المتجر ملف المبيعات بصيغة CSV ويطلب من الوكيل مقارنة فترتين. يختار الوكيل أداة التحليل المناسبة لتحسب الأرقام مباشرة من سجلات الملف.',
      features: [
        'مقارنة المبيعات بين فترتين وترتيب المنتجات حسب الإيرادات.',
        'رصد الأنماط غير المعتادة في المبيعات ومراجعة الرسوم البيانية.',
        'مراجعة طلب إعداد التقرير والموافقة عليه قبل إنشاء الملف.',
      ],
      imageAlt: 'لوحة RetailMind تعرض تغيّر الإيرادات والمبيعات حسب الفئة وأبرز المنتجات في متجر تجريبي.',
      demoNote: 'استخدم بيانات تجريبية فقط. تُمسح بيانات الجلسة عند إعادة تشغيل الخادم.',
    },
  },
  {
    slug: 'qiso-ai',
    name: 'QISO AI',
    stack: ['Python', 'ChromaDB', 'BM25', 'Cohere', 'Streamlit'],
    demo: 'https://qiso-ai.streamlit.app/',
    repo: 'https://github.com/f5551/your-rag-capstone',
    image: qiso,
    en: {
      category: 'Document search · RAG',
      summary: 'Look up an ISO requirement and trace the answer back to the passage and page that support it.',
      problem: 'An auditor preparing a checklist needs the exact wording of a requirement. A keyword search can miss a relevant clause when the question uses different terminology.',
      solution: 'QISO combines keyword and semantic search across quality management and auditing documents. It ranks the matching passages and uses them to answer questions with page references.',
      features: [
        'Ask in Arabic or English about ISO 9001 and ISO 19011.',
        'Check each answer against excerpts, document names and page numbers.',
        'Get a clear warning when the retrieved text cannot support an answer.',
      ],
      imageAlt: 'Arabic QISO assistant with a question field and suggested prompts about internal audits and ISO clauses.',
      demoNote: 'The demo requires sign-in.',
    },
    ar: {
      category: 'البحث في الوثائق · RAG',
      summary: 'ابحث عن متطلبات معايير ISO وراجع النص الذي تستند إليه الإجابة في صفحته الأصلية.',
      problem: 'يحتاج المدقق عند إعداد قائمة التحقق إلى نص المتطلب بدقة. وقد يفوته بند مهم إذا اختلفت كلمات البحث عن المصطلحات الواردة في المعيار.',
      solution: 'يجمع المساعد بين البحث بالكلمات والبحث بالمعنى في وثائق إدارة الجودة والتدقيق. يرتّب المقاطع بحسب صلتها بالسؤال ويستند إليها في الإجابة مع ذكر الصفحات.',
      features: [
        'طرح الأسئلة بالعربية والإنجليزية حول المعيارين ISO 9001 وISO 19011.',
        'مراجعة المقتطفات الداعمة للإجابة مع أسماء الوثائق وأرقام الصفحات.',
        'تنبيه واضح عندما لا تكفي النصوص المسترجعة للإجابة.',
      ],
      imageAlt: 'واجهة مساعد QISO بالعربية وفيها حقل للسؤال وأمثلة عن التدقيق الداخلي وبنود معايير الجودة.',
      demoNote: 'تتطلب التجربة تسجيل الدخول.',
    },
  },
  {
    slug: 'smartsupport-ai',
    name: 'SmartSupport AI',
    stack: ['Python', 'OpenAI Responses API', 'MCP', 'SQLite', 'Streamlit'],
    demo: 'https://smartsupport-ai.fly.dev/',
    repo: 'https://github.com/f5551/smartsupport-ai',
    image: smartsupport,
    en: {
      category: 'Customer support agent',
      demoNote: 'The demo simulates the model. Use sample data only.',
      summary: 'An Arabic support agent that checks store policies, looks up orders and asks for approval before opening a ticket.',
      problem: 'A simple question about a late delivery can involve a shipping policy, a specific order and an earlier support ticket. Each lookup needs to stay within the customer’s account.',
      solution: 'The agent uses MCP tools to look up store information and customer records in one conversation. The demo runs the same tools against synthetic data with a simulated model.',
      features: [
        'Look up answers in the store’s shipping and returns policies.',
        'Check orders and tickets for the current customer only.',
        'Confirm the details before creating a ticket or saving a summary.',
      ],
      imageAlt: 'SmartSupport chat in Arabic with shortcuts for order status, returns and support tickets.',
    },
    ar: {
      category: 'وكيل دعم العملاء',
      demoNote: 'يحاكي العرض النموذج اللغوي. استخدم بيانات تجريبية فقط.',
      summary: 'وكيل يتحدث العربية، يراجع سياسات المتجر ويتحقق من الطلبات ويطلب الموافقة قبل فتح تذكرة دعم.',
      problem: 'قد يتطلب سؤال عن تأخر شحنة مراجعة سياسة التوصيل وسجل الطلب وتذكرة سابقة. وفي كل خطوة يجب أن تبقى بيانات العملاء الآخرين خاصة.',
      solution: 'يستخدم الوكيل أدوات MCP للوصول إلى معلومات المتجر وسجلات العميل ضمن محادثة واحدة. وتعمل النسخة التجريبية بالأدوات نفسها مع بيانات اصطناعية ومحاكاة للنموذج اللغوي.',
      features: [
        'البحث في سياسات الشحن والاسترجاع المعتمدة في المتجر.',
        'حصر نتائج الطلبات والتذاكر في سجلات العميل الحالي.',
        'تأكيد التفاصيل قبل إنشاء تذكرة أو حفظ ملخص للمحادثة.',
      ],
      imageAlt: 'محادثة SmartSupport بالعربية مع اختصارات للاستعلام عن الطلبات والاسترجاع وتذاكر الدعم.',
    },
  },
  {
    slug: 'path-to-opportunities',
    name: 'Path to Opportunities',
    stack: ['JavaScript', 'Vite', 'Tailwind CSS', 'i18next'],
    demo: 'https://f5551.github.io/path-to-opportunities/',
    repo: 'https://github.com/f5551/path-to-opportunities',
    image: opportunities,
    en: {
      category: 'Education platform',
      summary: 'Discover scholarships, free courses and vocational training, then save a shortlist and follow the application steps.',
      problem: 'Students often open dozens of pages to check whether a programme matches their field, study level and budget. It is easy to lose track of a promising option.',
      solution: 'A bilingual directory brings opportunities into one searchable list. Students can narrow the results, save their choices in the browser and use a guide to prepare an application.',
      features: [
        'Search in Arabic or English and combine country, field, study level and funding filters.',
        'Keep a shortlist on the same device without creating an account.',
        'Review the application steps and follow links to the original providers.',
      ],
      imageAlt: 'Arabic Path to Opportunities homepage with a search field and shortcuts to scholarships, courses and training.',
    },
    ar: {
      category: 'منصة تعليمية',
      summary: 'اكتشف المنح والدورات المجانية وفرص التدريب المهني، واحفظ ما يناسبك وتابع خطوات التقديم.',
      problem: 'يتنقل الطالب بين صفحات كثيرة ليتحقق من ملاءمة كل برنامج لتخصصه ومرحلته الدراسية وميزانيته. ومع كثرة الروابط، يصعب الرجوع إلى أفضل الخيارات.',
      solution: 'تجمع منصة «طريق الفرص» البرامج في دليل واحد بالعربية والإنجليزية. يستطيع الطالب تضييق نطاق البحث وحفظ اختياراته في المتصفح ثم الاستعانة بدليل التقديم.',
      features: [
        'البحث باللغتين وتصفية النتائج حسب الدولة والتخصص والمرحلة الدراسية والتمويل.',
        'حفظ الفرص المفضلة على الجهاز نفسه دون إنشاء حساب.',
        'مراجعة خطوات التقديم والانتقال إلى المواقع الأصلية للجهات المقدمة.',
      ],
      imageAlt: 'صفحة «طريق الفرص» بالعربية مع حقل بحث واختصارات للمنح والدورات والتدريب المهني.',
    },
  },
];
