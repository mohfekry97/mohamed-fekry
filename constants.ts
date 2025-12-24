
import { CosoComponent, RiskItem, ControlMeasure } from './types';

export const DEPARTMENTS = [
  'المالية',
  'تقنية المعلومات',
  'الموارد البشرية',
  'المشتريات',
  'المبيعات',
  'المستودعات'
];

export const COMPREHENSIVE_RISK_LIBRARY: Record<string, Partial<RiskItem>[]> = {
  'المالية': [
    { title: 'أخطاء جوهرية في إعداد القوائم المالية', category: 'مالي', impact: 5, likelihood: 2 },
    { title: 'تجاوز المصروفات الفعلية للميزانية المعتمدة', category: 'تشغيلي', impact: 3, likelihood: 4 },
    { title: 'عدم الالتزام بضوابط ضريبة القيمة المضافة', category: 'قانوني', impact: 4, likelihood: 3 },
    { title: 'ضعف الرقابة على العهد المالية للموظفين', category: 'تشغيلي', impact: 3, likelihood: 3 },
    { title: 'تأخر تسوية الحسابات البنكية الشهرية', category: 'مالي', impact: 2, likelihood: 4 },
    { title: 'الاختلاس المالي المباشر من الصندوق', category: 'مالي', impact: 5, likelihood: 1 },
    { title: 'احتساب خاطئ لمخصصات الديون المشكوك فيها', category: 'مالي', impact: 4, likelihood: 3 },
    { title: 'صرف مبالغ مالية دون مستندات مؤيدة كافية', category: 'مالي', impact: 4, likelihood: 2 },
    { title: 'فشل نظام الرقابة على جرد الأصول الثابتة', category: 'تشغيلي', impact: 3, likelihood: 3 },
    { title: 'تسرب معلومات مالية حساسة للمنافسين', category: 'استراتيجي', impact: 5, likelihood: 2 }
  ],
  'تقنية المعلومات': [
    { title: 'هجمات الفدية وتشفير البيانات الحساسة', category: 'تقنية', impact: 5, likelihood: 3 },
    { title: 'تسريب قاعدة بيانات العملاء للإنترنت', category: 'تقنية', impact: 5, likelihood: 2 },
    { title: 'انقطاع خدمات الأنظمة الأساسية (Downtime)', category: 'تقنية', impact: 4, likelihood: 4 },
    { title: 'فشل استعادة البيانات من النسخ الاحتياطية', category: 'تقنية', impact: 5, likelihood: 2 },
    { title: 'ضعف إجراءات منح الصلاحيات للموظفين', category: 'تقنية', impact: 3, likelihood: 4 },
    { title: 'عدم وجود خطة فعالة للتعافي من الكوارث', category: 'استراتيجي', impact: 5, likelihood: 2 },
    { title: 'استخدام برمجيات غير مرخصة أو منتهية', category: 'قانوني', impact: 3, likelihood: 3 },
    { title: 'ثغرات في حماية الشبكة الداخلية والـ Wi-Fi', category: 'تقنية', impact: 4, likelihood: 3 },
    { title: 'تأخر تحديث أنظمة التشغيل (Security Patches)', category: 'تقنية', impact: 4, likelihood: 4 },
    { title: 'الدخول غير المصرح به لغرفة الخوادم', category: 'تشغيلي', impact: 3, likelihood: 2 }
  ],
  'الموارد البشرية': [
    { title: 'ارتفاع معدل دوران الموظفين في الوظائف الحرجة', category: 'بشري', impact: 4, likelihood: 4 },
    { title: 'نقص الكفاءات المطلوبة للأهداف الاستراتيجية', category: 'استراتيجي', impact: 5, likelihood: 3 },
    { title: 'قضايا قانونية ناتجة عن إنهاء خدمات غير عادل', category: 'قانوني', impact: 4, likelihood: 3 },
    { title: 'عدم وجود خطة واضحة للتعاقب الوظيفي', category: 'استراتيجي', impact: 4, likelihood: 4 },
    { title: 'ضعف نظام تقييم الأداء والمحاباة في الترقيات', category: 'بشري', impact: 3, likelihood: 4 },
    { title: 'تسريب رواتب الموظفين مما يسبب استياء عام', category: 'بشري', impact: 4, likelihood: 2 },
    { title: 'عدم الالتزام بنسب التوطين المطلوبة (سعودة)', category: 'قانوني', impact: 4, likelihood: 3 },
    { title: 'تأخر إصدار أو تجديد إقامات الموظفين الوافدين', category: 'قانوني', impact: 3, likelihood: 3 },
    { title: 'مخالفة لائحة تنظيم العمل المعتمدة رسمياً', category: 'قانوني', impact: 4, likelihood: 2 },
    { title: 'التلاعب في سجلات الحضور والانصراف', category: 'تشغيلي', impact: 2, likelihood: 4 }
  ],
  'المشتريات': [
    { title: 'تواطؤ موظفي المشتريات مع الموردين (رشوة)', category: 'قانوني', impact: 5, likelihood: 2 },
    { title: 'شراء مواد بجودة رديئة لا تطابق المواصفات', category: 'تشغيلي', impact: 4, likelihood: 4 },
    { title: 'الاعتماد الكلي على مورد واحد (Single Source)', category: 'استراتيجي', impact: 5, likelihood: 3 },
    { title: 'تأخر وصول المواد الخام مما يعطل الإنتاج', category: 'تشغيلي', impact: 4, likelihood: 4 },
    { title: 'تضخم الأسعار نتيجة ضعف التفاوض مع الموردين', category: 'مالي', impact: 3, likelihood: 4 },
    { title: 'مخالفة سياسة المشتريات والترسية المعتمدة', category: 'قانوني', impact: 4, likelihood: 3 },
    { title: 'عدم وجود عملية تقييم سنوية لأداء الموردين', category: 'تشغيلي', impact: 3, likelihood: 3 },
    { title: 'شراء كميات تفوق الحاجة (تكدس مخزون)', category: 'مالي', impact: 3, likelihood: 4 },
    { title: 'ضياع فرص الخصومات على الكميات الكبيرة', category: 'مالي', impact: 2, likelihood: 4 },
    { title: 'التلاعب في سجل الموردين المعتمدين', category: 'قانوني', impact: 4, likelihood: 2 }
  ],
  'المبيعات': [
    { title: 'فشل في تحقيق الأهداف البيعية السنوية', category: 'مالي', impact: 5, likelihood: 4 },
    { title: 'تقديم خصومات غير مصرح بها للعملاء', category: 'مالي', impact: 3, likelihood: 3 },
    { title: 'ضعف الرقابة على عينات المبيعات والهدايا', category: 'تشغيلي', impact: 2, likelihood: 4 },
    { title: 'تسرب قائمة العملاء والأسعار للمنافسين', category: 'استراتيجي', impact: 5, likelihood: 2 },
    { title: 'عدم متابعة تحصيل المديونيات من العملاء', category: 'مالي', impact: 4, likelihood: 4 },
    { title: 'الوعود البيعية المضللة للعملاء (قضايا قانونية)', category: 'قانوني', impact: 4, likelihood: 3 },
    { title: 'تضارب المصالح بين مناديب المبيعات والعملاء', category: 'قانوني', impact: 4, likelihood: 2 },
    { title: 'تأخر معالجة طلبات العملاء مما يسبب فقدانهم', category: 'تشغيلي', impact: 3, likelihood: 4 },
    { title: 'عدم كفاية تدريب فريق المبيعات على المنتجات', category: 'بشري', impact: 3, likelihood: 3 },
    { title: 'التلاعب في عمولات البيع المستحقة للموظفين', category: 'مالي', impact: 3, likelihood: 2 }
  ],
  'المستودعات': [
    { title: 'فقدان أو سرقة المخزون نتيجة ضعف الرقابة', category: 'تشغيلي', impact: 5, likelihood: 2 },
    { title: 'تلف المخزون بسبب سوء التخزين أو التبريد', category: 'تشغيلي', impact: 4, likelihood: 3 },
    { title: 'وجود فروقات جوهرية بين الجرد الفعلي والدفتري', category: 'مالي', impact: 4, likelihood: 4 },
    { title: 'تكدس المخزون الراكد وبطيء الحركة (Dead Stock)', category: 'مالي', impact: 3, likelihood: 4 },
    { title: 'عدم الالتزام بقواعد السلامة والصحة المهنية', category: 'بشري', impact: 5, likelihood: 2 },
    { title: 'تأخر تسجيل حركات الاستلام والصرف في النظام', category: 'تقنية', impact: 2, likelihood: 4 },
    { title: 'صرف مواد من المستودع دون طلب رسمي معتمد', category: 'تشغيلي', impact: 4, likelihood: 2 },
    { title: 'مخاطر الحريق نتيجة عدم كفاية أنظمة الإطفاء', category: 'تشغيلي', impact: 5, likelihood: 1 },
    { title: 'ضعف الرقابة على دخول الأشخاص غير المخولين', category: 'تشغيلي', impact: 3, likelihood: 3 },
    { title: 'عدم تطابق الكميات المستلمة مع أوامر الشراء', category: 'تشغيلي', impact: 3, likelihood: 3 }
  ]
};

export const COSO_DETAILS = [
  {
    type: CosoComponent.ControlEnvironment,
    description: "مجموعة المعايير والعمليات والهياكل التي توفر الأساس لتنفيذ الرقابة الداخلية عبر المنظمة.",
    details: "تعد البيئة الرقابية حجر الزاوية لنظام الرقابة الداخلية. وتتمثل في القيم الأخلاقية، والهيكل التنظيمي، ومدى التزام الإدارة بالنزاهة والكفاءة. بدون بيئة رقابية قوية، لن تنجح باقي المكونات.",
    principles: [
      "الالتزام بالنزاهة والقيم الأخلاقية.",
      "ممارسة مجلس الإدارة لمسؤولية الإشراف.",
      "إنشاء الهيكل التنظيمي وخطوط السلطة والمسؤولية.",
      "الالتزام باستقطاب الكفاءات وتطويرها.",
      "تحديد المساءلة عن المسؤوليات الرقابية."
    ],
    icon: "🏢"
  },
  {
    type: CosoComponent.RiskAssessment,
    description: "عملية ديناميكية وتكرارية لتحديد وتحليل المخاطر التي تعترض تحقيق الأهداف.",
    details: "تتطلب عملية تقييم المخاطر تحديد الأهداف بوضوح، ومن ثم التعرف على المخاطر التي قد تمنع تحقيقها. يشمل ذلك تقييم احتمال حدوث الخطر وأثره المادي أو التشغيلي.",
    principles: [
      "تحديد الأهداف بوضوح كافٍ لتحديد وتقييم المخاطر.",
      "تحديد وتحليل المخاطر عبر المنظمة.",
      "تقييم مخاطر الاحتيال (Fraud Risk).",
      "تحديد وتقييم التغييرات الجوهرية التي قد تؤثر على الرقابة."
    ],
    icon: "⚖️"
  },
  {
    type: CosoComponent.ControlActivities,
    description: "السياسات والإجراءات التي تساعد في ضمان تنفيذ توجيهات الإدارة للتخفيف من المخاطر.",
    details: "هي الإجراءات العملية المتخذة لتقليل المخاطر. مثل سياسات الاعتماد، فصل المهام، الرقابة البدنية على الأصول، ومراجعة الأداء.",
    principles: [
      "اختيار وتطوير أنشطة رقابية تساهم في تخفيف المخاطر لمستويات مقبولة.",
      "اختيار وتطوير ضوابط رقابية عامة على التقنية.",
      "تطبيق الأنشطة الرقابية من خلال سياسات وإجراءات واضحة."
    ],
    icon: "🛡️"
  },
  {
    type: CosoComponent.InformationCommunication,
    description: "المعلومات اللازمة للمنظمة للقيام بمسؤوليات الرقابة الداخلية لدعم تحقيق أهدافها.",
    details: "يجب تدفق المعلومات في كافة الاتجاهات داخل المنظمة. المعلومات الصحيحة في الوقت الصحيح تسمح للإدارة والموظفين بأداء مسؤولياتهم بفاعلية.",
    principles: [
      "استخدام معلومات ذات جودة عالية لدعم وظائف الرقابة.",
      "التواصل الداخلي الفعال للمعلومات اللازمة للرقابة.",
      "التواصل الخارجي الفعال مع الجهات المعنية."
    ],
    icon: "📢"
  },
  {
    type: CosoComponent.MonitoringActivities,
    description: "تقييمات مستمرة أو منفصلة للتحقق من وجود وأداء كل مكون من مكونات الرقابة الداخلية.",
    details: "تتم هذه العملية من خلال التقييمات المستمرة (أثناء العمل) أو التقييمات المنفصلة (مثل المراجعة الداخلية) للتأكد من أن نظام الرقابة يعمل كما هو مخطط له.",
    principles: [
      "إجراء تقييمات مستمرة و/أو منفصلة.",
      "تقييم وإبلاغ جوانب القصور في الرقابة الداخلية في الوقت المناسب."
    ],
    icon: "🔍"
  }
];

export const MOCK_RISKS: RiskItem[] = [
  { id: '1', title: 'مخاطر الأمن السيبراني وتسريب البيانات', department: 'تقنية المعلومات', category: 'تقنية', impact: 5, likelihood: 3, status: 'Open' },
  { id: '2', title: 'تأخر صرف الرواتب والتعويضات', department: 'المالية', category: 'مالي', impact: 4, likelihood: 2, status: 'Mitigated' },
];

export const MOCK_CONTROLS: ControlMeasure[] = [
  { id: 'c1', component: CosoComponent.ControlEnvironment, title: 'ميثاق الأخلاقيات والسلوك المهني', description: 'تحديث ميثاق السلوك المهني وتوزيعه على الموظفين.', complianceLevel: 85 },
  { id: 'c2', component: CosoComponent.RiskAssessment, title: 'تحديث سجل المخاطر السنوي', description: 'مراجعة وتحديث سجل المخاطر لعام 2024.', complianceLevel: 60 },
  { id: 'c3', component: CosoComponent.ControlActivities, title: 'سياسة فصل المهام المالية', description: 'ضمان عدم تداخل الصلاحيات المالية في قسم المشتريات.', complianceLevel: 95 },
];
