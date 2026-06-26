// قاعدة البيانات الداخلية لجميع المسارات والمستويات والمخرجات التقنية بعد التحديث
const coursesData = [
    {
        id: "prog_lang_track",
        title: "مسار لغات البرمجة المتكامل",
        details: "تأسيس برمي صلب يبدأ من لغة سي السيادية وحتى التقنيات الكائنية المتقدمة في جافا وبايثون وعلم الخوارزميات.",
        duration: "3 شهور",
        price: "4500 جنيه",
        category: "برمجة وتطوير",
        icon: "fa-code",
        levels: [
            { name: "المستوى الأول", topic: "مبادئ البرمجة وتفكير المطورين باستخدام لغة العمالقة C" },
            { name: "المستوى الثاني", topic: "البرمجة كائنية التوجه والمفاهيم الهيكلية العميقة عبر العريقة C++" },
            { name: "المستوى الثالث", topic: "تطوير التطبيقات وإتقان البرمجة الكائنية المتقدمة بلغة Java" },
            { name: "المستوى الرابع", topic: "بناء السكربتات والأتمتة والتعامل البرمي السريع بلغة Python للمبتدئين" }
        ],
        outcomes: ["كتابة كود نظيف وخالي من الأخطاء العميقة", "إتقان مبادئ الـ OOP بكفاءة معمارية", "فهم كيفية إدارة الذاكرة والمؤشرات بذكاء", "حل المشكلات المعقدة وهيكلة البيانات المتقدمة"]
    },
    {
        id: "embedded_systems_track",
        title: "مسار الأنظمة المدمجة (Embedded Systems)",
        details: "دليلك الهندسي المتكامل للتحكم بالعتاد الصلب والميكروكنترولر وبرمجة الأنظمة الذكية والسيارات ذاتية القيادة وانترنت الأشياء.",
        duration: "3 شهور",
        price: "7000 جنيه",
        category: "هندسة وإلكترونيات",
        icon: "fa-microchip",
        levels: [
            { name: "المستوى الأول", topic: "إتقان لغة الـ Embedded C والتعامل مع الذاكرة والمؤشرات والمخرجات الرقمية" },
            { name: "المستوى الثاني", topic: "معمارية الـ Microcontroller والتحكم بالـ Peripherals والمؤقتات الداخية (Timers/Interrupts)" },
            { name: "المستوى الثالث", topic: "بروتوكولات الاتصال التسلسلي المتطورة (UART, SPI, I2C) والربط مع الحساسات وشاشات العرض" },
            { name: "المستوى الرابع", topic: "مقدمة في أنظمة التشغيل في الوقت الفعلي (RTOS) وتطوير مشروع مدمج متكامل يحاكي الصناعة" }
        ],
        outcomes: ["كتابة وتطوير برمجيات العتاد الصلب بـ Embedded C كالمحترفين", "فهم بنيات ومواصفات الميكروكنترولر الشهيرة مثل AVR و ARM", "تحليل وتصميم الدوائر الإلكترونية والتحكم بالحساسات والمحركات", "بناء وتطوير أنظمة تحكم ذكية وأنظمة IoT متكاملة بإنتاجية عالية"]
    },
    {
        id: "flutter_dev_track",
        title: "مسار تطوير تطبيقات الهاتف باستخدام Flutter",
        details: "بناء تطبيقات احترافية أصلية (Native) لنظامي Android و iOS باستخدام كود برمجة موحد وإطار عمل جوجل المتقدم.",
        duration: "4 شهور",
        price: "6500 جنيه",
        category: "تطوير موبايل",
        icon: "fa-mobile-screen-button",
        levels: [
            { name: "المستوى الأول", topic: "أساسيات وقواعد لغة Dart البرمجية وهياكل التحكم والبيانات" },
            { name: "المستوى الثاني", topic: "بناء واجهات المستخدم السلسة وتصميم الـ Widgets التفاعلية المتجاوبة" },
            { name: "المستوى الثالث", topic: "إدارة الحالات المتقدمة (State Management - Provider/Bloc) وربط الـ APIs" },
            { name: "المستوى الرابع", topic: "تجهيز التطبيقات ونشرها على المتاجر الرسمية Google Play & App Store" }
        ],
        outcomes: ["بناء تطبيقات موبايل متكاملة من الصفر", "إدارة الحالات والبيانات المعقدة بكفاءة عالية", "ربط التطبيق بقواعد البيانات السحابية والمحلية", "تصميم واجهات مستخدم مذهلة ومتحركة وبأداء عالٍ"]
    },
    {
        id: "web_dev_track",
        title: "مسار تطوير وتصميم المواقع الحديثة",
        details: "إتقان مهارات فرونت آند بالكامل وبناء واجهات الويب التفاعلية الأكثر طلباً في سوق العمل العالمي التقني.",
        duration: "3 شهور",
        price: "4500 جنيه",
        category: "فرونت آند",
        icon: "fa-laptop-code",
        levels: [
            { name: "المستوى الأول", topic: "تخطيط وبناء الهياكل الأساسية للمواقع الإلكترونية عبر HTML5 & CSS3" },
            { name: "المستوى الثاني", topic: "برمجة السلوك التفاعلي الديناميكي والمنطق المعقد بلغة JavaScript" },
            { name: "المستوى الثالث", topic: "بناء المكونات القابلة لإعادة الاستخدام والواجهات الضخمة عبر مكتبة React" },
            { name: "المستوى الرابع", topic: "مشاريع التخرج وربط الواجهات بأدوات التحكم وتجهيز الاستضافة الفورية" }
        ],
        outcomes: ["تصميم واجهات ويب متجاوبة مع كافة الشاشات", "فهم وإتقان معمارية الـ Single Page Applications", "التعامل البرمي مع الـ DOM والأحداث بدقة", "بناء حافظة مشاريع حقيقية على GitHub تأهلك للوظائف"]
    },
    {
        id: "ai_machine_learning",
        title: "مسار الذكاء الاصطناعي وتعلم الآلة (AI & ML)",
        details: "الانطلاق في عالم الغد وعلم النمذجة والتنبؤ الرياضي والشبكات العصبية وبناء وكلاء الذكاء الاصطناعي الذكية.",
        duration: "3 شهور",
        price: "6000 جنيه",
        category: "الذكاء الاصطناعي",
        icon: "fa-brain",
        levels: [
            { name: "المستوى الأول", topic: "مراجعة الرياضيات المتقدمة، الجبر الخطي، الإحصاء ولغة بايثون للبيانات" },
            { name: "المستوى الثاني", topic: "خوارزميات تعلم الآلة الخاضعة وغير الخاضعة للإشراف ومكتبة Scikit-Learn" },
            { name: "المستوى الثالث", topic: "مقدمة في التعلم العميق والشبكات العصبية الاصطناعية باستخدام TensorFlow" },
            { name: "المستوى الرابع", topic: "بناء وتدريب نماذج معالجة اللغات الطبيعية (NLP) والرؤية الحاسوبية (CV)" }
        ],
        outcomes: ["تطوير النماذج التنبؤية وحل المشكلات الإحصائية المعقدة", "تنظيف وتجهيز البيانات الضخمة لعمليات التدريب", "بناء وتدريب الشبكات العصبية العميقة", "تطبيق تقنيات الذكاء الاصطناعي في الأنظمة الحالية"]
    },
    {
        id: "cyber_security_track",
        title: "مسار الأمن السيبراني واختبار الاختراق",
        details: "حماية الأنظمة الأمنية والهياكل الرقمية للمؤسسات والتعرف على ثغرات الأنظمة وتكتيكات القرصنة الأخلاقية.",
        duration: "4 شهور",
        price: "7500 جنيه",
        category: "أمن سيبراني",
        icon: "fa-shield-halved",
        levels: [
            { name: "المستوى الأول", topic: "أساسيات أمن المعلومات، موجه الأوامر Linux، وبنيات الشبكات الدفاعية" },
            { name: "المستوى الثاني", topic: "تكتيكات اختبار الاختراق اللاسلكي والشبكي وتقييم نقاط الضعف" },
            { name: "المستوى الثالث", topic: "أمن تطبيقات الويب وفحص ثغرات المواقع الشهيرة (OWASP Top 10)" },
            { name: "المستوى الرابع", topic: "الهندسة العكسية، الاستجابة للحوادث الأمنية والتحقيق الرقمي الجنائي" }
        ],
        outcomes: ["تحديد نقاط الضعف والثغرات الأمنية بالأنظمة وتأمينها", "تطبيق استراتيجيات الدفاع والأمان السيبراني الشامل للشبكات", "فحص واختبار تطبيقات الويب ضد الاختراق", "الاستعداد الكامل لشهادات الأمان التقنية المعتمدة عالمياً"]
    },
    {
        id: "data_analysis_track",
        title: "مسار تحليل البيانات وتحويلها لرؤى",
        details: "استخراج الأنماط الخفية من الأرقام الضخمة وتحويل البيانات الخام إلى لوحات تحكم وقرارات إدارية ذكية قوية.",
        duration: "2.5 شهر",
        price: "4500 جنيه",
        category: "علوم بيانات",
        icon: "fa-chart-pie",
        levels: [
            { name: "المستوى الأول", topic: "تحليل البيانات المتقدم باستخدام جداول Microsoft Excel وقواعدها" },
            { name: "المستوى الثاني", topic: "إتقان لغة الاستعلامات الهيكلية SQL واستخراج البيانات من القواعد العملاقة" },
            { name: "المستوى الثالث", topic: "برمجة تحليل البيانات بلغة Python والمكتبات الشهيرة Pandas & NumPy" },
            { name: "المستوى الرابع", topic: "بناء لوحات التحكم التفاعلية المذهلة وعرض البيانات عبر أداة Power BI" }
        ],
        outcomes: ["بناء لوحات بيانات تفاعلية ديناميكية للإدارات", "كتابة استعلامات SQL معقدة لاستخلاص البيانات وتصفيتها", "تنظيف وتجهيز البيانات الضخمة وفحص دقتها برمجياً", "صياغة التقارير الإحصائية والتحليلية لدعم اتخاذ القرارات"]
    },
    {
        id: "digital_marketing_track",
        title: "مسار التسويق الرقمي وإدارة الحملات",
        details: "احتراف آليات النمو وصناعة العلامات التجارية والوصول للجمهور المستهدف بدقة عبر المنصات الإعلانية المختلفة.",
        duration: "1 شهر",
        price: "2000 جنيه",
        category: "تسويق وإدارة",
        icon: "fa-bullhorn",
        levels: [
            { name: "المستوى الأول", topic: "أساسيات التسويق التقليدي والرقمي وسلوك المستهلك في البيئة الرقمية" },
            { name: "المستوى الثاني", topic: "تهيئة المواقع لمحركات البحث (SEO) واستراتيجيات صناعة المحتوى الجاذب" },
            { name: "المستوى الثالث", topic: "إعلانات وسائل التواصل الاجتماعي المدفوعة (Meta, TikTok, LinkedIn Ads)" },
            { name: "المستوى الرابع", topic: "إعلانات جوجل الممتازة (Google Ads) وتحليل أداء الحملات عبر Analytics" }
        ],
        outcomes: ["إدارة الميزانيات الإعلانية وتحقيق أعلى عائد على الاستثمار", "تحسين ترتيب المواقع الإلكترونية في محرك بحث جوجل", "تحليل مقاييس الأداء الرقمي وتحسين الحملات بشكل فوري", "وضع خطط استراتيجية متكاملة للتسويق وصناعة الهوية"]
    },
    {
        id: "ccna_track",
        title: "مسار إدارة الشبكات الأساسية (CCNA)",
        details: "بناء وتصميم الشبكات، إدارة بروتوكولات التوجيه والمحاكاة التقنية الشاملة لبيئات العمل العميقة.",
        duration: "2.5 شهر",
        price: "3000 جنيه",
        category: "شبكات",
        icon: "fa-network-wired",
        levels: [
            { name: "المستوى الأول", topic: "أساسيات الشبكات ونموذج OSI ومبادئ بروتوكول IP والعنونة" },
            { name: "المستوى الثاني", topic: "إعداد وبرمجة الموجهات والمبدلات (Routing & Switching Essentials)" },
            { name: "المستوى الثالث", topic: "خدمات الشبكات والأمان الأساسي وإدارة التوجيه الداخلي" },
            { name: "المستوى الرابع", topic: "أساسيات أتمتة الشبكات والبرمجيات الموجهة للبنى التحتية" }
        ],
        outcomes: ["تكوين وإعداد شبكات المؤسسات الصغيرة والمتوسطة", "استكشاف وإصلاح مشكلات التوجيه والعنونة الشائعة", "تأمين أجهزة الشبكة باستخدام أفضل الممارسات التقنية", "تأهيل كامل لاجتياز اختبار شهادة Cisco CCNA الدولية"]
    },
    {
        id: "ccnp_track",
        title: "مسار الشبكات المتقدمة المحترف (CCNP)",
        details: "توجيه وحلول شبكات المؤسسات الكبرى المتقدمة واستكشاف الأخطاء الهيكلية وإصلاحها بكفاءة.",
        duration: "3 شهور",
        price: "3500 جنيه",
        category: "شبكات",
        icon: "fa-server",
        levels: [
            { name: "المستوى الأول", topic: "تقنيات التوجيه المتقدمة للمؤسسات الكبرى (Advanced Enterprise Routing)" },
            { name: "المستوى الثاني", topic: "معمارية الشبكات الواسعة والتأمين الشبكي المتقدم VPN & SD-WAN" },
            { name: "المستوى الثالث", topic: "تصميم وتنفيذ الشبكات اللاسلكية المتقدمة بالمؤسسات" },
            { name: "المستوى الرابع", topic: "مراقبة الأنظمة وحل المشكلات المعقدة واستكشاف الأخطاء الهيكلية الحساسة" }
        ],
        outcomes: ["إدارة وتوجيه البيانات في الشبكات الضخمة ومتعددة المواقع", "تنفيذ وتأمين حلول الوصول عن بُعد والشبكات الافتراضية", "تشخيص ومعالجة المشكلات التقنية الحساسة في أوقات قياسية", "امتلاك المهارات المطلوبة لمهندسي الشبكات المحترفين بالشركات العالمية"]
    },
    {
        id: "computer_skills_track",
        title: "مسار مهارات الحاسب الآلي المكتبية",
        details: "إتقان حزمة برامج مايكروسوفت الأساسية لإدارة الأعمال والأوراق وتطوير الإنتاجية الوظيفية اليومية.",
        duration: "1 شهر",
        price: "1800 جنيه",
        category: "إنتاجية",
        icon: "fa-file-excel",
        levels: [
            { name: "المستوى الأول", topic: "برنامج Microsoft Word لتنسيق التقارير والخطابات والوثائق الرسمية بمهارة" },
            { name: "المستوى الثاني", topic: "برنامج Microsoft Excel لإنشاء الجداول الحسابية، الدوال والرسوم البيانية" },
            { name: "المستوى الثالث", topic: "برنامج Microsoft PowerPoint لتصميم العروض التقديمية الاحترافية الجذابة" }
        ],
        outcomes: ["تنسيق وإنتاج الوثائق والتقارير الإدارية بأسلوب احترافي", "إجراء العمليات الحسابية وتحليل البيانات الأساسية في العمل", "إنشاء عروض بصرية متميزة للمشاريع والخطط الإدارية", "زيادة الكفاءة والإنتاجية في إنجاز المهام المكتبية اليومية"]
    }
];

const WHATSAPP_CONFIG = {
    phone: "201050813942",
    defaultMessage: "مرحباً ReTech Academy، أود الاستفسار عن المسارات التعليمية المتاحة والمستويات."
};

// Orchestrator initialization
document.addEventListener('DOMContentLoaded', () => {
    initThemeEngine();
    renderCoursesGrid();
    setupWhatsAppLinks();
    setupModalEvents();
});

// Dark / Light Theme Controller Wrapper
function initThemeEngine() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-toggle-icon');
    
    if (localStorage.getItem('theme') === 'light') {
        document.documentElement.classList.remove('dark');
        themeIcon.className = 'fa-solid fa-sun';
    } else {
        document.documentElement.classList.add('dark');
        themeIcon.className = 'fa-solid fa-moon';
        localStorage.setItem('theme', 'dark');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            themeIcon.className = 'fa-solid fa-sun';
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            themeIcon.className = 'fa-solid fa-moon';
            localStorage.setItem('theme', 'dark');
        }
    });
}

// Render dynamic architecture course grids
function renderCoursesGrid() {
    const gridContainer = document.getElementById('courses-grid');
    if (!gridContainer) return;
    gridContainer.innerHTML = '';

    coursesData.forEach(course => {
        const cardHTML = `
            <div onclick="openCourseModal('${course.id}')" class="course-card-glow bg-brand-lightCard dark:bg-brand-darkCard rounded-2xl p-5 border border-slate-200 dark:border-slate-700/60 shadow-lg hover:-translate-y-1.5 flex flex-col justify-between transition-all duration-300">
                <div>
                    <div class="flex items-center justify-between mb-3">
                        <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-brand-neonBlue/10 text-brand-neonBlue dark:text-brand-electric dark:bg-brand-electric/10">
                            ${course.category}
                        </span>
                        <div class="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-brand-neonBlue dark:text-brand-electric text-base">
                            <i class="fa-solid ${course.icon}"></i>
                        </div>
                    </div>

                    <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-1.5 line-clamp-1">${course.title}</h3>
                    <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">${course.details}</p>
                </div>

                <div class="mb-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div class="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                        <span>هيكل مستويات التخصص الدراسي:</span>
                        <span class="font-bold text-brand-neonBlue dark:text-brand-electric">${course.levels.length} مستويات</span>
                    </div>
                    <div class="flex items-center gap-1">
                        ${course.levels.map(() => `<div class="h-1.5 flex-1 rounded-full bg-brand-neonBlue dark:bg-brand-electric opacity-60"></div>`).join('')}
                    </div>
                </div>

                <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div class="flex flex-col">
                        <span class="text-[10px] text-slate-400 uppercase">الاستثمار</span>
                        <span class="text-base font-extrabold text-brand-neonBlue dark:text-brand-electric">${course.price}</span>
                    </div>
                    <div class="flex flex-col items-end">
                        <span class="text-[10px] text-slate-400 uppercase">المدة المقررة</span>
                        <span class="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1 mt-0.5">
                            <i class="fa-regular fa-clock text-xs text-brand-neonBlue dark:text-brand-electric"></i>
                            ${course.duration}
                        </span>
                    </div>
                </div>

                <button class="w-full mt-4 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 hover:bg-brand-neonBlue/10 dark:bg-slate-800 dark:hover:bg-brand-darkBg text-brand-neonBlue dark:text-brand-electric font-bold text-xs transition-all border border-slate-200 dark:border-slate-700">
                    <i class="fa-solid fa-magnifying-glass-plus"></i>
                    عرض تفاصيل ومستويات المسار
                </button>
            </div>
        `;
        gridContainer.innerHTML += cardHTML;
    });
}

// Modal View Engine Engine Operations Controllers
window.openCourseModal = function(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    document.getElementById('modal-title').innerText = course.title;
    document.getElementById('modal-category').innerText = course.category;
    document.getElementById('modal-details').innerText = course.details;
    document.getElementById('modal-duration').innerText = course.duration;
    document.getElementById('modal-price').innerText = course.price;
    
    document.getElementById('modal-icon').className = `fa-solid ${course.icon}`;

    const levelsContainer = document.getElementById('modal-levels');
    levelsContainer.innerHTML = course.levels.map((lvl, index) => `
        <div class="flex items-start gap-3 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-700/40">
            <span class="flex items-center justify-center w-6 h-6 rounded-lg bg-brand-neonBlue text-white font-bold text-xs mt-0.5">${index + 1}</span>
            <div>
                <h5 class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">${lvl.name}</h5>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${lvl.topic}</p>
            </div>
        </div>
    `).join('');

    const outcomesContainer = document.getElementById('modal-learning-outcomes');
    outcomesContainer.innerHTML = course.outcomes.map(out => `
        <li class="flex items-center gap-2 bg-slate-50 dark:bg-brand-darkBg/30 p-2 rounded-lg border border-slate-100 dark:border-slate-800/40">
            <i class="fa-solid fa-circle-check text-emerald-500 text-sm flex-shrink-0"></i>
            <span>${out}</span>
        </li>
    `).join('');

    const actionBtn = document.getElementById('modal-action-whatsapp');
    actionBtn.onclick = () => {
        const message = `مرحباً ReTech Academy، لقد اطلعت على تفاصيل ومستويات [ ${course.title} ] والمدة المقررة له (${course.duration})، وأود تأكيد اشتراكي وبدء الدراسة الفورية عبر المنصة.`;
        window.open(`https://wa.me/${WHATSAPP_CONFIG.phone}?text=${encodeURIComponent(message)}`, '_blank');
    };

    const modal = document.getElementById('course-modal');
    modal.classList.remove('hidden');
    document.body.classList.add('modal-open');
};

function setupModalEvents() {
    const closeModal = () => {
        document.getElementById('course-modal').classList.add('hidden');
        document.body.classList.remove('modal-open');
    };

    document.getElementById('close-modal-btn').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', closeModal);
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function setupWhatsAppLinks() {
    const floatingBtn = document.getElementById('whatsapp-floating-btn');
    const footerBtn = document.getElementById('whatsapp-footer-btn');
    const standardUrl = `https://wa.me/${WHATSAPP_CONFIG.phone}?text=${encodeURIComponent(WHATSAPP_CONFIG.defaultMessage)}`;
    
    if (floatingBtn) floatingBtn.href = standardUrl;
    if (footerBtn) footerBtn.href = standardUrl;
}