import type { Conversation, Locale, Project } from '../types';

export function getInitialProjects(locale: Locale): Project[] {
  if (locale === 'ar') {
    return [
      {
        id: 'proj-launch',
        name: 'إطلاق الربع الأول',
        description: 'خطة الإطلاق، الملخصات التنفيذية، ومراجعة الجاهزية قبل الطرح.',
        instructions: 'ركّز على الوضوح التنفيذي، والمواعيد المحددة، وتحديد المخاطر بإيجاز.',
        updatedAt: '2026-12-25T10:20:00Z',
      },
      {
        id: 'proj-ops',
        name: 'تحسين تجربة العميل',
        description: 'ملاحظات المستخدمين، جداول المقارنة، وتوصيات الأولوية.',
        instructions: 'اعرض البيانات في جداول مختصرة مع إبراز الخطوة التالية بوضوح.',
        updatedAt: '2026-12-24T15:40:00Z',
      },
    ];
  }

  return [
    {
      id: 'proj-launch',
      name: 'Q1 Product Launch',
      description: 'Launch briefs, timeline milestones, and pre-release checklists.',
      instructions: 'Keep answers executive-ready, specific on dates, and concise on risks.',
      updatedAt: '2026-12-25T10:20:00Z',
    },
    {
      id: 'proj-ops',
      name: 'Customer Experience',
      description: 'User feedback synthesis, tier comparisons, and priority notes.',
      instructions: 'Summarize patterns in compact tables and highlight clear next steps.',
      updatedAt: '2026-12-24T15:40:00Z',
    },
  ];
}

export function getInitialConversations(locale: Locale): Conversation[] {
  if (locale === 'ar') {
    return [
      {
        id: 'conv-brief',
        title: 'خطة إطلاق الإصدار الجديد',
        projectId: 'proj-launch',
        pinned: true,
        updatedAt: '2026-12-25T11:45:00Z',
        messages: [
          {
            id: 'msg-1',
            role: 'user',
            content: 'أعدّ لي ملخصًا تنفيذيًا لإطلاق الإصدار الجديد خلال 6 أسابيع مع جدول مراحل واضح.',
            createdAt: '2026-12-25T11:42:00Z',
            status: 'complete',
          },
          {
            id: 'msg-2',
            role: 'assistant',
            createdAt: '2026-12-25T11:44:00Z',
            status: 'complete',
            steps: [
              {
                id: 's1',
                label: 'تحليل نطاق الإصدار',
                detail: 'حصر المزايا الأساسية ومواعيد التسليم المستهدفة.',
                status: 'done',
                durationLabel: '1.2s',
              },
              {
                id: 's2',
                label: 'توزيع المراحل الزمنية',
                detail: 'تقسيم العمل إلى 3 مراحل متوازنة تغطي التطوير والمراجعة والطرح.',
                status: 'done',
                durationLabel: '2.1s',
              },
              {
                id: 's3',
                label: 'إعداد وثيقة الملخص',
                detail: 'تنسيق النسخة القابلة للمشاركة والتنزيل.',
                status: 'done',
                durationLabel: '0.9s',
              },
            ],
            content: `أعددت خطة عملية من ثلاث مراحل تغطي الأسابيع الستة حتى الإطلاق العام دون ضغط على فريق المراجعة.

### الجدول الزمني المقترح

| المرحلة | المدة | المخرج الرئيسي | المسؤول |
| --- | --- | --- | --- |
| التثبيت والمراجعة | الأسبوع 1 – 2 | إغلاق المزايا وتوحيد التصميم | المنتج والتطوير |
| الإطلاق التجريبي | الأسبوع 3 – 4 | تجربة محدودة لـ 50 مستخدمًا | الجودة والعمليات |
| الطرح العام | الأسبوع 5 – 6 | التوثيق النهائي ومتابعة الاستقرار | جميع الفرق |

أرفقت لك نسخة منظّمة من الملخص في قسم المخرجات أدناه لتسهيل مشاركتها أو تعديلها مباشرة.`,
            deliverables: [
              {
                id: 'del-launch-brief',
                title: 'ملخص إطلاق الإصدار — 6 أسابيع',
                kind: 'brief',
                summary: 'وثيقة جاهزة تتضمّن الأهداف والمراحل ومعايير الجاهزية.',
                filename: 'fteen-launch-brief.md',
                updatedAt: '2026-12-25T11:44:00Z',
                content: `# ملخص إطلاق الإصدار الجديد

## الهدف الرئيسي
تقديم تجربة واضحة ومستقرة للمستخدمين الجدد والحاليين خلال 6 أسابيع عمل.

## معايير الجاهزية قبل الطرح
- اجتياز جميع اختبارات الواجهة على سطح المكتب والجوال.
- التحقق من تناسق العربية (RTL) والإنجليزية (LTR).
- مراجعة الأداء في الوضعين الفاتح والداكن.

## الخطوات التالية
1. اعتماد الجدول الزمني في اجتماع بداية الأسبوع.
2. تحديد قائمة المستخدمين الأوائل للنسخة التجريبية.
3. إعداد ملاحظات الإصدار المختصرة.`,
              },
            ],
          },
        ],
      },
      {
        id: 'conv-code',
        title: 'ترتيب المهام حسب الأولوية',
        projectId: 'proj-ops',
        pinned: false,
        updatedAt: '2026-12-24T17:10:00Z',
        messages: [
          {
            id: 'msg-3',
            role: 'user',
            content: 'اكتب دالة TypeScript بسيطة لفرز المهام حسب الأولوية وتاريخ الاستحقاق.',
            createdAt: '2026-12-24T17:08:00Z',
            status: 'complete',
          },
          {
            id: 'msg-4',
            role: 'assistant',
            createdAt: '2026-12-24T17:10:00Z',
            status: 'complete',
            content: `إليك دالة واضحة لا تعدّل المصفوفة الأصلية، وتفرز المهام حسب الأولوية أولًا ثم الأقرب موعدًا.

\`\`\`ts
export type Priority = 'high' | 'medium' | 'low';

export interface TaskItem {
  id: string;
  title: string;
  priority: Priority;
  dueDate: string;
}

const WEIGHT: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export function sortTasks(tasks: TaskItem[]): TaskItem[] {
  return [...tasks].sort((a, b) => {
    const byPriority = WEIGHT[a.priority] - WEIGHT[b.priority];
    if (byPriority !== 0) return byPriority;
    return Date.parse(a.dueDate) - Date.parse(b.dueDate);
  });
}
\`\`\`

يمكنك استبدال الأوزان أو إضافة حالة فرز ثالثة حسب احتياجك.`,
            deliverables: [
              {
                id: 'del-sort-tasks',
                title: 'sortTasks.ts',
                kind: 'code',
                language: 'typescript',
                summary: 'وحدة TypeScript جاهزة للنسخ أو التنزيل.',
                filename: 'sortTasks.ts',
                updatedAt: '2026-12-24T17:10:00Z',
                content: `export type Priority = 'high' | 'medium' | 'low';

export interface TaskItem {
  id: string;
  title: string;
  priority: Priority;
  dueDate: string;
}

const WEIGHT: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export function sortTasks(tasks: TaskItem[]): TaskItem[] {
  return [...tasks].sort((a, b) => {
    const byPriority = WEIGHT[a.priority] - WEIGHT[b.priority];
    if (byPriority !== 0) return byPriority;
    return Date.parse(a.dueDate) - Date.parse(b.dueDate);
  });
}`,
              },
            ],
          },
        ],
      },
      {
        id: 'conv-pricing',
        title: 'مقارنة باقات الاشتراك',
        projectId: 'proj-ops',
        pinned: false,
        updatedAt: '2026-12-21T09:15:00Z',
        messages: [
          {
            id: 'msg-5',
            role: 'user',
            content: 'لخّص الفروقات بين ثلاث باقات اشتراك مقترحة بشكل مختصر.',
            createdAt: '2026-12-21T09:12:00Z',
            status: 'complete',
          },
          {
            id: 'msg-6',
            role: 'assistant',
            createdAt: '2026-12-21T09:15:00Z',
            status: 'complete',
            content: `| الباقة | السعر الشهري | عدد المشاريع | مناسب لـ |
| --- | --- | --- | --- |
| الأساسية | 0$ | 3 مشاريع | التجربة والاستخدام الفردي |
| الاحترافية | 19$ | غير محدود | العمل اليومي المكثف |
| الفرق | 49$ | غير محدود | التنسيق بين عدة أعضاء |

التوصية: ابدأ ببنية بسيطة من باقتين فقط في المرحلة الأولى، وأضف باقة الفرق عند ارتفاع طلب المشاركة.`,
          },
        ],
      },
    ];
  }

  return [
    {
      id: 'conv-brief',
      title: 'Six-week launch plan',
      projectId: 'proj-launch',
      pinned: true,
      updatedAt: '2026-12-25T11:45:00Z',
      messages: [
        {
          id: 'msg-1',
          role: 'user',
          content: 'Draft an executive brief for launching the new release in 6 weeks with a clear milestone table.',
          createdAt: '2026-12-25T11:42:00Z',
          status: 'complete',
        },
        {
          id: 'msg-2',
          role: 'assistant',
          createdAt: '2026-12-25T11:44:00Z',
          status: 'complete',
          steps: [
            {
              id: 's1',
              label: 'Scoping release goals',
              detail: 'Mapped core deliverables and target readiness milestones.',
              status: 'done',
              durationLabel: '1.2s',
            },
            {
              id: 's2',
              label: 'Sequencing timeline',
              detail: 'Balanced work across three two-week phases.',
              status: 'done',
              durationLabel: '2.1s',
            },
            {
              id: 's3',
              label: 'Formatting executive brief',
              detail: 'Prepared a clean downloadable Markdown document.',
              status: 'done',
              durationLabel: '0.9s',
            },
          ],
          content: `Here is a focused three-phase schedule covering the six weeks leading up to general availability without overloading review capacity.

### Proposed Timeline

| Phase | Window | Primary deliverable | Owner |
| --- | --- | --- | --- |
| Stabilize & review | Weeks 1 – 2 | Freeze scope and unify interface | Product & engineering |
| Controlled pilot | Weeks 3 – 4 | Early rollout to 50 users | QA & operations |
| General release | Weeks 5 – 6 | Final docs and stability watch | All teams |

I attached the structured brief below so you can preview, copy, or download it directly.`,
          deliverables: [
            {
              id: 'del-launch-brief',
              title: 'Release Launch Brief — 6 Weeks',
              kind: 'brief',
              summary: 'Ready-to-share document outlining goals, phases, and readiness checks.',
              filename: 'fteen-launch-brief.md',
              updatedAt: '2026-12-25T11:44:00Z',
              content: `# Release Launch Brief

## Objective
Deliver a calm, dependable release for new and returning users within six weeks.

## Readiness Criteria
- Verify desktop and mobile layouts with zero horizontal overflow.
- Confirm Arabic (RTL) and English (LTR) mirroring across navigation.
- Validate contrast in both light and dark modes.

## Next Actions
1. Confirm milestones during Monday planning.
2. Select the initial 50 pilot participants.
3. Publish concise release notes.`,
            },
          ],
        },
      ],
    },
    {
      id: 'conv-code',
      title: 'Priority task sorting helper',
      projectId: 'proj-ops',
      pinned: false,
      updatedAt: '2026-12-24T17:10:00Z',
      messages: [
        {
          id: 'msg-3',
          role: 'user',
          content: 'Write a clean TypeScript helper that sorts tasks by priority and due date.',
          createdAt: '2026-12-24T17:08:00Z',
          status: 'complete',
        },
        {
          id: 'msg-4',
          role: 'assistant',
          createdAt: '2026-12-24T17:10:00Z',
          status: 'complete',
          content: `Below is a pure function that preserves the input array, sorting by priority first and nearest due date second.

\`\`\`ts
export type Priority = 'high' | 'medium' | 'low';

export interface TaskItem {
  id: string;
  title: string;
  priority: Priority;
  dueDate: string;
}

const WEIGHT: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export function sortTasks(tasks: TaskItem[]): TaskItem[] {
  return [...tasks].sort((a, b) => {
    const byPriority = WEIGHT[a.priority] - WEIGHT[b.priority];
    if (byPriority !== 0) return byPriority;
    return Date.parse(a.dueDate) - Date.parse(b.dueDate);
  });
}
\`\`\`

Adjust the weights object if you later introduce additional urgency tiers.`,
          deliverables: [
            {
              id: 'del-sort-tasks',
              title: 'sortTasks.ts',
              kind: 'code',
              language: 'typescript',
              summary: 'Standalone TypeScript utility ready to copy or download.',
              filename: 'sortTasks.ts',
              updatedAt: '2026-12-24T17:10:00Z',
              content: `export type Priority = 'high' | 'medium' | 'low';

export interface TaskItem {
  id: string;
  title: string;
  priority: Priority;
  dueDate: string;
}

const WEIGHT: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export function sortTasks(tasks: TaskItem[]): TaskItem[] {
  return [...tasks].sort((a, b) => {
    const byPriority = WEIGHT[a.priority] - WEIGHT[b.priority];
    if (byPriority !== 0) return byPriority;
    return Date.parse(a.dueDate) - Date.parse(b.dueDate);
  });
}`,
            },
          ],
        },
      ],
    },
    {
      id: 'conv-pricing',
      title: 'Subscription tier comparison',
      projectId: 'proj-ops',
      pinned: false,
      updatedAt: '2026-12-21T09:15:00Z',
      messages: [
        {
          id: 'msg-5',
          role: 'user',
          content: 'Summarize the differences between three proposed subscription tiers concisely.',
          createdAt: '2026-12-21T09:12:00Z',
          status: 'complete',
        },
        {
          id: 'msg-6',
          role: 'assistant',
          createdAt: '2026-12-21T09:15:00Z',
          status: 'complete',
          content: `| Plan | Monthly price | Projects | Best for |
| --- | --- | --- | --- |
| Starter | $0 | 3 projects | Evaluation and solo use |
| Pro | $19 | Unlimited | Focused daily work |
| Team | $49 | Unlimited | Shared workflows |

Recommendation: launch with two clear tiers first, then introduce Team when shared workspaces show demand.`,
        },
      ],
    },
  ];
}
