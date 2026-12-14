import type { Locale } from './site';

interface Example {
  input: string;
  outputs: [string, string, string];
}

interface Simulation {
  name: string;
  prompt: string;
  steps: [string, string, string];
  examples: [Example, Example];
}

interface LabCopy {
  title: string;
  description: string;
  modeLabel: string;
  controls: [string, string, string, string];
  simulations: Record<'rag' | 'agent' | 'workflow', Simulation>;
}

export const labCopy: Record<Locale, LabCopy> = {
  en: {
    title: 'Interactive lab',
    description: 'Explore three simulations with sample data. Everything runs in your browser without calling AI models or external services.',
    modeLabel: 'Choose a simulation',
    controls: ['Start simulation', 'Next step', 'Show result', 'Reset'],
    simulations: {
      rag: {
        name: 'RAG pipeline',
        prompt: 'Ask the store handbook',
        steps: ['Search the documents', 'Retrieve the passage', 'Answer with a source'],
        examples: [
          {
            input: 'How long do I have to return an item?',
            outputs: [
              '“How long” and “return” narrow the search to the returns policy.',
              'Returns, §2 — “Unused items may be returned within 14 days of delivery.”',
              'You have 14 days from delivery if the item is unused. See Returns, §2.',
            ],
          },
          {
            input: 'When is shipping free?',
            outputs: [
              'The search matches “free” and “shipping” to the delivery rates.',
              'Shipping, §3 — “Standard delivery is free for orders of $50 or more.”',
              'Choose standard delivery on an order of at least $50. See Shipping, §3.',
            ],
          },
        ],
      },
      agent: {
        name: 'AI agent',
        prompt: 'Give the agent a task',
        steps: ['Choose a tool', 'Run the lookup', 'Verify the result'],
        examples: [
          {
            input: 'Track order 104',
            outputs: [
              'The request includes an order number, so the agent chooses shipment tracking.',
              'The tracker finds order 104 and lists it as out for delivery.',
              'The order number matches and the status is current. Order 104 is on its way.',
            ],
          },
          {
            input: 'Check stock for the blue backpack',
            outputs: [
              'The agent selects the inventory tool and requests the blue variant.',
              'The inventory lists five black backpacks and two blue ones.',
              'Only the blue variant matches. Two backpacks are available.',
            ],
          },
        ],
      },
      workflow: {
        name: 'Automation',
        prompt: 'Trigger an n8n workflow',
        steps: ['Receive a form', 'Route the request', 'Notify the team'],
        examples: [
          {
            input: 'A prospect requests a quote',
            outputs: [
              'The form sends the requested service and budget to n8n.',
              'The quote branch creates a lead in the CRM and assigns it to sales.',
              'The sales channel receives the service, budget and a link to the lead.',
            ],
          },
          {
            input: 'A customer reports a billing issue',
            outputs: [
              'The form sends an invoice number and issue description to n8n.',
              'The billing branch creates a support ticket linked to that invoice.',
              'The billing team receives the ticket link and an email confirms receipt to the customer.',
            ],
          },
        ],
      },
    },
  },
  ar: {
    title: 'المختبر التفاعلي',
    description: 'جرّب ثلاث محاكاة ببيانات توضيحية. تعمل التجارب في متصفحك دون الاتصال بنماذج الذكاء الاصطناعي أو بخدمات خارجية.',
    modeLabel: 'اختر محاكاة',
    controls: ['ابدأ المحاكاة', 'الخطوة التالية', 'اعرض النتيجة', 'إعادة الضبط'],
    simulations: {
      rag: {
        name: 'مسار RAG',
        prompt: 'اسأل دليل المتجر',
        steps: ['البحث في المستندات', 'استرجاع المقطع', 'الإجابة مع المصدر'],
        examples: [
          {
            input: 'كم تستغرق مهلة إرجاع المنتج؟',
            outputs: [
              'تقود كلمتا «مهلة» و«إرجاع» البحث إلى سياسة الإرجاع.',
              'سياسة الإرجاع، البند ٢ — «يجوز إرجاع المنتج غير المستخدم خلال ١٤ يومًا من التسليم».',
              'لديك ١٤ يومًا من التسليم بشرط عدم استخدام المنتج. راجع البند ٢ من سياسة الإرجاع.',
            ],
          },
          {
            input: 'متى يكون الشحن مجانيًا؟',
            outputs: [
              'يتطابق السؤال عن الشحن المجاني مع قسم رسوم التوصيل.',
              'سياسة الشحن، البند ٣ — «التوصيل العادي مجاني للطلبات بقيمة ٥٠ دولارًا أو أكثر».',
              'اختر التوصيل العادي لطلب بقيمة ٥٠ دولارًا على الأقل. راجع البند ٣ من سياسة الشحن.',
            ],
          },
        ],
      },
      agent: {
        name: 'الوكيل الذكي',
        prompt: 'كلّف الوكيل بمهمة',
        steps: ['اختيار الأداة', 'تنفيذ الاستعلام', 'التحقّق من النتيجة'],
        examples: [
          {
            input: 'تتبّع الطلب ١٠٤',
            outputs: [
              'تتضمن المهمة رقم طلب، فيختار الوكيل أداة تتبّع الشحنات.',
              'تعثر الأداة على الطلب ١٠٤ وتظهر حالته «خرج للتوصيل».',
              'يتطابق رقم الطلب وحالته محدّثة. الطلب ١٠٤ في طريقه إليك.',
            ],
          },
          {
            input: 'تحقّق من توفّر حقيبة الظهر الزرقاء',
            outputs: [
              'يختار الوكيل أداة المخزون ويبحث عن الحقيبة باللون الأزرق.',
              'يحتوي المخزون على خمس حقائب سوداء وحقيبتين زرقاوين.',
              'يتحقّق الوكيل من اللون ويستبعد الحقائب السوداء. تتوفّر حقيبتان زرقاوان.',
            ],
          },
        ],
      },
      workflow: {
        name: 'الأتمتة',
        prompt: 'اختر ما يبدأ سير العمل في n8n',
        steps: ['استقبال بيانات النموذج', 'توجيه الطلب', 'إشعار الفريق'],
        examples: [
          {
            input: 'عميل محتمل يطلب عرض سعر',
            outputs: [
              'يرسل النموذج نوع الخدمة والميزانية المتاحة إلى n8n.',
              'ينشئ مسار عروض الأسعار سجلًا في نظام إدارة العملاء ويسنده إلى فريق المبيعات.',
              'يصل إلى قناة المبيعات إشعار يتضمن الخدمة والميزانية ورابط السجل.',
            ],
          },
          {
            input: 'عميل يبلغ عن مشكلة في الفاتورة',
            outputs: [
              'يرسل النموذج رقم الفاتورة ووصف المشكلة إلى n8n.',
              'يفتح مسار الفوترة تذكرة دعم مرتبطة بالفاتورة المعنيّة.',
              'يصل رابط التذكرة إلى فريق الفوترة ويتلقّى العميل رسالة تؤكّد استلام البلاغ.',
            ],
          },
        ],
      },
    },
  },
};
