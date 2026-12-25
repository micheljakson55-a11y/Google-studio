import type { AgentStep, Attachment, Deliverable, Locale } from '../types';

export interface SimulatedReply {
  steps: AgentStep[];
  content: string;
  deliverables?: Deliverable[];
}

/**
 * Isolated frontend streaming adapter.
 *
 * When wiring to the main repository, replace this generator with the
 * existing Workers / streaming API client while preserving the step and
 * deliverable rendering contract consumed by ChatView.
 */
export function buildSimulatedReply(
  prompt: string,
  locale: Locale,
  attachments: Attachment[],
): SimulatedReply {
  const lower = prompt.toLowerCase();
  const isCode =
    /code|typescript|function|script|كود|دالة|شفرة|برمج|react|api/.test(lower);
  const isTable =
    /table|compare|pricing|plan|جدول|قارن|تسعير|باقات|مقارنة/.test(lower);
  const attachNoteAr =
    attachments.length > 0
      ? `\n\n> تم أخذ المرفقات (${attachments.map((a) => a.name).join('، ')}) بعين الاعتبار في هذا الملخص.`
      : '';
  const attachNoteEn =
    attachments.length > 0
      ? `\n\n> Attachments referenced: ${attachments.map((a) => a.name).join(', ')}.`
      : '';

  if (isCode) {
    const code = `export interface ActionItem {\n  id: string;\n  title: string;\n  completed: boolean;\n}\n\nexport function summarizeProgress(items: ActionItem[]) {\n  const total = items.length;\n  const done = items.filter((item) => item.completed).length;\n  const percent = total === 0 ? 0 : Math.round((done / total) * 100);\n  return { done, total, percent };\n}`;
    if (locale === 'ar') {
      return {
        steps: [
          {
            id: 'step-1',
            label: 'فهم المتطلب البرمجي',
            detail: 'تحديد المدخلات والمخرجات المطلوبة ببساطة.',
            status: 'done',
            durationLabel: '0.8s',
          },
          {
            id: 'step-2',
            label: 'كتابة الدالة والتحقق من الحالات الحدية',
            detail: 'معالجة القوائم الفارغة وحساب النسبة بأمان.',
            status: 'done',
            durationLabel: '1.4s',
          },
        ],
        content: `إليك صياغة نظيفة ومختصرة بـ TypeScript جاهزة للاستخدام المباشر:\n\n\`\`\`ts\n${code}\n\`\`\`\n\nيمكن توسيع الدالة لاحقًا لتصنيف العناصر حسب المشروع أو الموعد النهائي.${attachNoteAr}`,
        deliverables: [
          {
            id: `del-${Date.now()}`,
            title: 'summarizeProgress.ts',
            kind: 'code',
            language: 'typescript',
            summary: 'ملف TypeScript نظيف وجاهز للنسخ أو التنزيل.',
            filename: 'summarizeProgress.ts',
            updatedAt: new Date().toISOString(),
            content: code,
          },
        ],
      };
    }

    return {
      steps: [
        {
          id: 'step-1',
          label: 'Reviewing requirement',
          detail: 'Defined inputs, return structure, and edge cases.',
          status: 'done',
          durationLabel: '0.8s',
        },
        {
          id: 'step-2',
          label: 'Drafting typed helper',
          detail: 'Handled empty lists safely with clean rounding.',
          status: 'done',
          durationLabel: '1.4s',
        },
      ],
      content: `Here is a concise, strongly typed TypeScript implementation ready to use:\n\n\`\`\`ts\n${code}\n\`\`\`\n\nYou can extend the summary object with due-date filters or grouping if needed.${attachNoteEn}`,
      deliverables: [
        {
          id: `del-${Date.now()}`,
          title: 'summarizeProgress.ts',
          kind: 'code',
          language: 'typescript',
          summary: 'Standalone TypeScript helper ready to copy or download.',
          filename: 'summarizeProgress.ts',
          updatedAt: new Date().toISOString(),
          content: code,
        },
      ],
    };
  }

  if (isTable) {
    if (locale === 'ar') {
      return {
        steps: [
          {
            id: 'step-1',
            label: 'استخراج معايير المقارنة',
            detail: 'تنظيم الخيارات بناءً على التكلفة والقدرة وسهولة الإعداد.',
            status: 'done',
            durationLabel: '1.0s',
          },
          {
            id: 'step-2',
            label: 'تنسيق الجدول والملخص',
            detail: 'إعداد مقارنة مباشرة مع توصية عملية.',
            status: 'done',
            durationLabel: '1.1s',
          },
        ],
        content: `إليك مقارنة واضحة تساعدك على اتخاذ القرار بسرعة:\n\n| الخيار | التكلفة الشهرية | السعة | الملاءمة |\n| --- | --- | --- | --- |\n| أساسي | 0$ | 3 مشاريع | التجربة والاستخدام الفردي |\n| احترافي | 19$ | غير محدود | العمل اليومي المستمر |\n| مؤسسي | 49$ | فرق متعددة | المتابعة والمشاركة |\n\nالتوصية: اعتمد الخيار المتوسط كنقطة انطلاق، وراقب الاستخدام خلال أول 30 يومًا قبل التوسّع.${attachNoteAr}`,
      };
    }

    return {
      steps: [
        {
          id: 'step-1',
          label: 'Defining comparison criteria',
          detail: 'Grouped options by monthly cost, capacity, and fit.',
          status: 'done',
          durationLabel: '1.0s',
        },
        {
          id: 'step-2',
          label: 'Formatting comparison table',
          detail: 'Structured side-by-side summary with recommendation.',
          status: 'done',
          durationLabel: '1.1s',
        },
      ],
      content: `Here is a concise side-by-side comparison to support your decision:\n\n| Option | Monthly cost | Capacity | Best fit |\n| --- | --- | --- | --- |\n| Starter | $0 | 3 projects | Initial evaluation |\n| Pro | $19 | Unlimited | Focused daily workflows |\n| Team | $49 | Multi-seat | Shared collaboration |\n\nRecommendation: start with the Pro tier for day-to-day clarity, then re-evaluate after 30 days of actual usage.${attachNoteEn}`,
    };
  }

  if (locale === 'ar') {
    const deliverableBody = `# مسودة عمل — Fteen\n\n## الطلب الأساسي\n${prompt}\n\n## خطوات مقترحة\n1. تحديد المخرج النهائي المطلوب ومعيار النجاح.\n2. تقسيم التنفيذ إلى خطوات قصيرة قابلة للمراجعة.\n3. اعتماد النسخة النهائية ومشاركتها ضمن المشروع.\n\n## ملاحظات\nيمكن تعديل أي قسم مباشرة قبل المتابعة.`;
    return {
      steps: [
        {
          id: 'step-1',
          label: 'قراءة السياق وتحديد الهدف',
          detail: 'تحليل طلبك وتحديد النقاط الرئيسية المطلوبة.',
          status: 'done',
          durationLabel: '0.9s',
        },
        {
          id: 'step-2',
          label: 'تنظيم الإجابة وإعداد المسودة',
          detail: 'ترتيب المراحل وإرفاق ملخص قابل للتنزيل.',
          status: 'done',
          durationLabel: '1.5s',
        },
      ],
      content: `إليك إطار عمل واضح للتعامل مع طلبك:\n\n### النقاط الأساسية\n- **تحديد النطاق:** ثبّت المخرج المطلوب ومعيار القبول قبل البدء.\n- **تقسيم التنفيذ:** وزّع العمل على خطوات قصيرة سهلة المراجعة.\n- **التوثيق المختصر:** احتفظ بالقرارات النهائية في مشروع مستقل ليسهل الرجوع إليها.\n\nأعددت لك مسودة أولية في قسم المخرجات يمكنك معاينتها أو تنزيلها مباشرة.${attachNoteAr}`,
      deliverables: [
        {
          id: `del-${Date.now()}`,
          title: 'مسودة خطة العمل',
          kind: 'brief',
          summary: 'ملخص مرتّب وجاهز للتعديل أو المشاركة.',
          filename: 'fteen-action-brief.md',
          updatedAt: new Date().toISOString(),
          content: deliverableBody,
        },
      ],
    };
  }

  const deliverableBody = `# Working Brief — Fteen\n\n## Request\n${prompt}\n\n## Recommended Sequence\n1. Lock the target outcome and definition of done.\n2. Split execution into short, reviewable checkpoints.\n3. Capture decisions inside a dedicated project.\n\n## Notes\nAdjust any section below before sharing.`;
  return {
    steps: [
      {
        id: 'step-1',
        label: 'Reading context and goal',
        detail: 'Identified the core objective and key constraints.',
        status: 'done',
        durationLabel: '0.9s',
      },
      {
        id: 'step-2',
        label: 'Structuring response and brief',
        detail: 'Organized actionable points and attached a clean draft.',
        status: 'done',
        durationLabel: '1.5s',
      },
    ],
    content: `Here is a structured way to move this forward:\n\n### Key Focus Areas\n- **Clarify scope:** define the finished output and acceptance criteria first.\n- **Work in checkpoints:** keep each step short enough to review calmly.\n- **Keep context together:** store related threads inside a dedicated project.\n\nI prepared a concise draft brief below so you can inspect, copy, or download it right away.${attachNoteEn}`,
    deliverables: [
      {
        id: `del-${Date.now()}`,
        title: 'Working Action Brief',
        kind: 'brief',
        summary: 'Clean outline ready to review, copy, or download.',
        filename: 'fteen-action-brief.md',
        updatedAt: new Date().toISOString(),
        content: deliverableBody,
      },
    ],
  };
}
