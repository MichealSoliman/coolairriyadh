/**
 * مولّد صفحات أنواع المكيفات (سبليت / مخفي كونسيلد / مركزي)
 * التشغيل: node src/build-type-pages.js
 * يعيد استخدام الهيدر والفوتر والأدوات من build-area-pages.js
 */
const K = require('./build-area-pages.js');
const { SITE, PHONE, PHONE_DISPLAY, TODAY, esc, strip, waLink, CHEVRON, PHONE_SVG, WA_SVG, CHECK, FAQ_ICON } = K;

const TYPES = [
  {
    slug: 'split-ac-maintenance-riyadh',
    name: 'مكيفات سبليت',
    title: 'صيانة وتصليح مكيفات سبليت بالرياض | كول اير',
    description: 'صيانة مكيفات سبليت بالرياض: إصلاح ضعف التبريد وتنقيط المياه والكمبروسر والكابستور، غسيل وشحن فريون وفك وتركيب لجميع الماركات. اتصل أو راسلنا واتساب.',
    h1: 'صيانة وتصليح مكيفات سبليت بالرياض',
    image: 'ac-cleaning-wash.webp',
    og: 'og-ac-cleaning-wash.jpg',
    imageAlt: 'فني يصين مكيف سبليت جداري في منزل بالرياض',
    intro: 'المكيف <strong>السبليت</strong> هو الأكثر انتشارًا في منازل الرياض: وحدة داخلية على الجدار ووحدة خارجية فيها الكمبروسر والمكثف، يربط بينهما ماسورتا نحاس وكابل كهرباء. في <strong>كول إير</strong> نصين السبليت الجداري والدولابي بكل ماركاته، ونشخّص العطل قبل استبدال أي قطعة، ونوضح التكلفة قبل البدء.',
    aboutTitle: 'كيف يعمل المكيف السبليت ولماذا يتعب في صيف الرياض؟',
    about: [
      'الوحدة الداخلية تسحب هواء الغرفة وتمرره على المبخر البارد، بينما تطرد الوحدة الخارجية الحرارة عبر المكثف. عندما تتجاوز الحرارة الخارجية 45 درجة يعمل الكمبروسر لساعات دون توقف، وأي اتساخ في المكثف أو نقص في الفريون يرفع ضغط التشغيل ويقصّر عمر الجهاز.',
      'معظم أعطال السبليت في الرياض تبدأ صغيرة: فلتر مسدود، أو مجرى تصريف متسخ، أو كابستور ضعيف. اكتشافها مبكرًا بالصيانة الدورية أرخص بكثير من إصلاح كمبروسر محترق في منتصف الصيف.',
    ],
    parts: ['المبخر والفلاتر والمروحة (البلور) في الوحدة الداخلية', 'الكمبروسر والمكثف ومروحة الوحدة الخارجية', 'الكابستور واللوحة الإلكترونية والحساسات', 'مواسير النحاس والعزل ومجرى تصريف المياه'],
    tasks: [
      ['فحص وتشخيص الأعطال', 'قياس التيار وضغط الفريون وحرارة الهواء الخارج لتحديد سبب العطل قبل أي إصلاح.', '/air-conditioner-maintenance-riyadh/'],
      ['غسيل السبليت في مكانه', 'غسيل الفلاتر والمبخر والبلور بغطاء حماية يجمع المياه، وتنظيف المكثف الخارجي.', '/ac-cleaning-riyadh/'],
      ['كشف التسريب وشحن الفريون', 'تحديد مكان التسريب وإصلاحه، ثم الشحن بالكمية المناسبة لنوع الغاز وقدرة الجهاز.', '/ac-freon-recharging-riyadh/'],
      ['تغيير الكابستور والمراوح', 'استبدال كابستور الكمبروسر أو المروحة ومحركات المراوح بقطع مطابقة للمواصفات.', '/air-conditioner-maintenance-riyadh/'],
      ['فك وتركيب ونقل السبليت', 'فك مع تجميع الفريون، نقل، تركيب على قواعد مستوية، فاكيوم واختبار تشغيل.', '/ac-installation-riyadh/'],
      ['تعقيم وإزالة الروائح', 'تعقيم المبخر وحوض التصريف عند وجود رائحة رطوبة أو عفن.', '/ac-sanitization-riyadh/'],
    ],
    faults: [
      ['المكيف يشتغل والهواء غير بارد', 'نقص فريون، مكثف متسخ، أو كابستور الكمبروسر تالف', 'قياس الضغط والتيار ثم تنظيف أو إصلاح التسريب أو تغيير الكابستور'],
      ['تنقيط مياه من الوحدة الداخلية', 'انسداد مجرى التصريف أو ميلان الوحدة أو تجمد المبخر', 'تسليك التصريف وضبط الميلان وفحص سبب التجمد'],
      ['ثلج على الماسورة الرفيعة', 'نقص في الفريون أو انسداد شديد في الفلاتر', 'تنظيف الفلاتر وفحص التسريب قبل الشحن'],
      ['الوحدة الخارجية لا تعمل', 'كابستور، كونتاكتور أو مشكلة في التوصيل الكهربائي', 'فحص كهربائي وتغيير القطعة التالفة'],
      ['صوت عالٍ أو اهتزاز', 'مروحة غير متزنة، قواعد مرتخية، أو تعب في الكمبروسر', 'شد القواعد وفحص المراوح وتقييم حالة الكمبروسر'],
      ['رائحة كريهة عند التشغيل', 'عفن وبكتيريا في المبخر وحوض التصريف', 'غسيل ثم تعقيم المبخر وحوض التصريف'],
    ],
    schedule: [
      ['كل أسبوعين إلى شهر في الصيف', 'تنظيف الفلاتر الأمامية (يمكنك عملها بنفسك).'],
      ['قبل الصيف', 'غسيل كامل للوحدتين وفحص الفريون والكابستور.'],
      ['بعد الصيف', 'غسيل ثانٍ وفحص التصريف، خاصة بعد موسم الغبار.'],
      ['عند أي عرض غير طبيعي', 'فحص مبكر قبل أن يتحول العطل الصغير إلى عطل في الكمبروسر.'],
    ],
    faq: [
      ['كم تكلفة صيانة المكيف السبليت في الرياض؟', 'تعتمد التكلفة على نوع العطل: الغسيل والتنظيف تكلفته ثابتة تقريبًا لكل وحدة، بينما الإصلاح يعتمد على القطعة المطلوبة مثل الكابستور أو المروحة أو إصلاح التسريب. الأسعار تبدأ من 150 ريال، والمعاينة مجانية، ونخبرك بالتكلفة النهائية بعد تحديد سبب العطل وقبل البدء.'],
      ['هل تصينون جميع ماركات السبليت؟', 'نعم، نصين الماركات المنتشرة في السعودية مثل جري وإل جي وسامسونج ودايكن وميديا وكاريير والزامل وتي سي إل وهايسنس وغيرها، بقطع غيار مطابقة لمواصفات الجهاز.'],
      ['هل يمكن غسيل السبليت دون فكه من الجدار؟', 'نعم، نغسل الوحدة الداخلية في مكانها باستخدام غطاء حماية يجمع مياه الغسيل، دون الحاجة لفكها.'],
      ['متى يكون استبدال المكيف أفضل من إصلاحه؟', 'إذا تعطل الكمبروسر في جهاز قديم، أو كانت تكلفة الإصلاح قريبة من سعر جهاز جديد، أو تكررت أعطال الجهاز كل موسم. نوضح لك الخيارين بصراحة بعد الفحص.'],
      ['هل تقدمون ضمانًا على صيانة السبليت؟', 'نعم، نقدم ضمانًا على الأعمال المنفذة يختلف حسب نوع العمل والقطعة المستبدلة، ويصل إلى 5 شهور على أعمال الصيانة، ونوضح مدته قبل التنفيذ.'],
    ],
  },
  {
    slug: 'concealed-ac-maintenance-riyadh',
    name: 'المكيفات المخفية (الكونسيلد)',
    title: 'صيانة مكيفات مخفية كونسيلد بالرياض | تنظيف الدكت | كول اير',
    description: 'صيانة وتنظيف مكيفات مخفي كونسيلد بالرياض: تنظيف الفلاتر والمبخر والدكت، حل تنقيط المياه من الجبس وضعف توزيع الهواء، وشحن فريون للفلل. اتصل أو واتساب.',
    h1: 'صيانة وتنظيف المكيفات المخفية (الكونسيلد) بالرياض',
    image: 'hero-ac-technician.webp',
    og: 'og-hero-ac-technician.jpg',
    imageAlt: 'فني يصين وحدة مكيف مخفي كونسيلد داخل سقف فيلا بالرياض',
    intro: 'المكيف <strong>المخفي (الكونسيلد)</strong> وحدة داخلية مثبتة فوق السقف المستعار، توزع الهواء عبر مجاري (دكت) وفتحات في الأسقف. هذا النوع منتشر في فلل الرياض الحديثة لأنه لا يظهر في الغرفة، لكنه يحتاج فنيًا يعرف التعامل مع فتحات الصيانة والدكت ومضخات التصريف. يقدم <strong>كول إير</strong> صيانة وتنظيف وإصلاح الكونسيلد بكل قدراته.',
    aboutTitle: 'ما الذي يميز صيانة المكيف المخفي عن السبليت؟',
    about: [
      'الوحدة الداخلية في الكونسيلد مخفية داخل السقف، فلا يلاحظ صاحب المنزل اتساخ الفلاتر أو تجمع المياه حتى تظهر المشكلة: ضعف في التبريد، أو غرفة لا تبرد، أو بقعة مياه في الجبس. لذلك الصيانة الدورية أهم في هذا النوع من غيره.',
      'كما أن الهواء يمر في مجاري الدكت قبل الوصول للغرف، فأي تسريب في الدكت أو انسداد في فتحات السحب يقلل كفاءة التبريد حتى لو كان الجهاز نفسه سليمًا. التشخيص الصحيح يشمل الجهاز ومسار الهواء معًا.',
    ],
    parts: ['الوحدة الداخلية فوق السقف المستعار وفتحة الصيانة', 'فلتر السحب وفتحات التوزيع (الجريلات)', 'مجاري الهواء (الدكت) وعزلها', 'حوض التصريف ومضخة رفع المياه إن وجدت'],
    tasks: [
      ['تنظيف الفلاتر وفتحات السحب', 'فك فلاتر السحب المخفية وغسيلها وتنظيف الجريلات وفتحات التوزيع.', '/ac-cleaning-riyadh/'],
      ['غسيل المبخر والبلور', 'الوصول للوحدة من فتحة الصيانة وغسيل المبخر ومروحة الدفع عند إمكانية الوصول.', '/ac-cleaning-riyadh/'],
      ['تسليك التصريف والمضخة', 'تسليك حوض ومواسير التصريف وفحص مضخة رفع المياه لمنع تسرب المياه للجبس.', '/air-conditioner-maintenance-riyadh/'],
      ['فحص الدكت وتوزيع الهواء', 'فحص تسريب الهواء وعزل الدكت وتوازن التوزيع بين الغرف.', '/air-conditioner-maintenance-riyadh/'],
      ['شحن الفريون وكشف التسريب', 'قياس الضغط وكشف التسريب في الوصلات والمبخر ثم الشحن حسب المواصفات.', '/ac-freon-recharging-riyadh/'],
      ['تأسيس نحاس وتركيب', 'تمديد النحاس والتصريف في مرحلة البناء وتركيب الوحدات وتوصيل الدكت.', '/ac-copper-piping-riyadh/'],
    ],
    faults: [
      ['بقعة مياه أو تنقيط من السقف', 'انسداد حوض التصريف أو تعطل المضخة أو تكثف على دكت غير معزول', 'تسليك التصريف وفحص المضخة وعزل الدكت'],
      ['غرفة واحدة لا تبرد', 'انسداد أو تسريب في فرع الدكت أو فتحة توزيع مغلقة', 'فحص مسار الهواء للغرفة وإصلاح التسريب'],
      ['ضعف اندفاع الهواء في كل الغرف', 'فلتر سحب مسدود أو مبخر متسخ أو ضعف في البلور', 'تنظيف الفلاتر والمبخر وفحص المروحة'],
      ['الهواء يخرج غير بارد', 'نقص فريون أو اتساخ المكثف الخارجي أو عطل بالكمبروسر', 'قياس الضغط وفحص الوحدة الخارجية'],
      ['صوت صفير أو اهتزاز في السقف', 'قواعد تعليق مرتخية أو فتحات ضيقة تسبب صفير الهواء', 'شد التعليق وفحص الفتحات وضغط الهواء'],
      ['رائحة رطوبة من الفتحات', 'مياه راكدة في حوض التصريف وعفن في المبخر أو الدكت', 'تنظيف وتعقيم الحوض والمبخر'],
    ],
    schedule: [
      ['كل شهر في الصيف', 'تنظيف فلتر السحب، وهو أهم خطوة في الكونسيلد.'],
      ['كل 6 أشهر', 'فحص حوض التصريف والمضخة وتنظيف المبخر.'],
      ['سنويًا', 'فحص الدكت والعزل وقياس الفريون والتيار.'],
      ['فورًا', 'عند ظهور أي بقعة مياه في الجبس لتجنب تلف السقف.'],
    ],
    faq: [
      ['هل يلزم فتح الجبس لصيانة المكيف المخفي؟', 'غالبًا لا، إذا كانت هناك فتحة صيانة مناسبة أسفل الوحدة. نصل للوحدة من فتحة الصيانة وفتحات السحب. إذا لم توجد فتحة صيانة نوضح لك الخيارات قبل أي عمل.'],
      ['لماذا ينقط المكيف المخفي ماء من السقف؟', 'السبب الأشهر هو انسداد حوض أو مواسير التصريف، يليه تعطل مضخة رفع المياه، أو تكثف الماء على دكت غير معزول جيدًا. الحل يبدأ بتحديد السبب ثم التسليك أو الإصلاح أو العزل.'],
      ['كم مرة أنظف فلتر المكيف المخفي؟', 'في صيف الرياض ننصح بتنظيف فلتر السحب كل شهر تقريبًا، وكل أسبوعين في المنازل القريبة من مواقع البناء أو المعرضة للغبار.'],
      ['هل تصينون مكيفات الكونسيلد بكل الماركات والقدرات؟', 'نعم، نصين وحدات الكونسيلد المنتشرة في السعودية بمختلف القدرات للفلل والشقق والمكاتب.'],
      ['هل تنظفون الدكت نفسه؟', 'ننظف فتحات التوزيع وفتحات السحب ونفحص مسار الدكت والعزل ونعالج التسريب. أما التنظيف الداخلي الكامل لشبكة دكت طويلة فيُحدد بعد المعاينة حسب طول الشبكة وإمكانية الوصول.'],
    ],
  },
  {
    slug: 'central-ac-maintenance-riyadh',
    name: 'المكيفات المركزية',
    title: 'صيانة مكيفات مركزية بالرياض | تصليح تكييف مركزي | كول اير',
    description: 'صيانة مكيفات مركزي بالرياض للفلل والشركات والمطاعم والمساجد: وحدات باكج وسبليت مركزي، فحص الكمبروسر والمكثف وشحن الفريون وعقود صيانة دورية. اتصل أو واتساب.',
    h1: 'صيانة وتصليح المكيفات المركزية بالرياض',
    image: 'ac-freon-maintenance.webp',
    og: 'og-ac-freon-maintenance.jpg',
    imageAlt: 'فني يفحص ضغط الفريون في وحدة تكييف مركزي باكج على سطح مبنى بالرياض',
    intro: 'المكيفات <strong>المركزية</strong> تبرد مبنى كاملًا أو جزءًا كبيرًا منه من وحدة واحدة أو عدة وحدات، مثل وحدات الباكج على الأسطح والسبليت المركزي في الفلل والمكاتب والمطاعم والمساجد. توقفها يعني توقف التبريد في المبنى كله، ولذلك يقدم <strong>كول إير</strong> صيانة دورية وإصلاحًا للأعطال وعقود صيانة للمنشآت في الرياض.',
    aboutTitle: 'لماذا تحتاج المكيفات المركزية صيانة دورية منتظمة؟',
    about: [
      'المكيف المركزي يحمل حملًا حراريًا كبيرًا ويعمل لساعات طويلة، خاصة في المنشآت التجارية. وحدات الباكج على أسطح الرياض تتعرض للشمس المباشرة والغبار طوال الصيف، فيتراكم الغبار على المكثف بسرعة ويرتفع ضغط الكمبروسر واستهلاك الكهرباء.',
      'إصلاح كمبروسر مركزي أو استبداله مكلف جدًا مقارنة بالصيانة الوقائية. الفحص الدوري للضغط والتيار والكونتاكتورات والسيور والمراوح يكشف المشكلات قبل أن تتحول إلى توقف كامل في وقت الذروة.',
    ],
    parts: ['وحدات الباكج والوحدات الخارجية على السطح', 'الكمبروسرات والمكثفات ومراوح الطرد', 'لوحات التحكم والكونتاكتورات والحمايات', 'مراوح الدفع والسيور والفلاتر والدكت'],
    tasks: [
      ['فحص دوري شامل', 'قياس الضغوط والتيار والجهد وحرارة الهواء وفحص الحمايات ولوحة التحكم.', '/air-conditioner-maintenance-riyadh/'],
      ['غسيل المكثفات والمبخرات', 'غسيل مكثفات الباكج على الأسطح وتنظيف المبخرات والفلاتر وأحواض التصريف.', '/ac-cleaning-riyadh/'],
      ['إصلاح الكمبروسر والكهرباء', 'تشخيص أعطال الكمبروسر والكونتاكتورات والكابستورات والحساسات وإصلاحها.', '/air-conditioner-maintenance-riyadh/'],
      ['كشف التسريب وشحن الفريون', 'كشف تسريب الدائرة وإصلاحه وشحن الفريون حسب مواصفات الوحدة.', '/ac-freon-recharging-riyadh/'],
      ['المراوح والسيور', 'فحص وتغيير سيور مراوح الدفع وتشحيم المحامل وضبط الشد.', '/air-conditioner-maintenance-riyadh/'],
      ['عقود صيانة دورية', 'زيارات مجدولة للمنشآت حسب عدد الوحدات وساعات التشغيل، مع تقرير بحالة كل وحدة.', '/contact-us/'],
    ],
    faults: [
      ['الوحدة تفصل في وقت الظهيرة', 'ارتفاع ضغط بسبب اتساخ المكثف أو ضعف مروحة الطرد', 'غسيل المكثف وفحص المراوح والحمايات'],
      ['تبريد ضعيف في المبنى كله', 'نقص فريون، فلاتر مسدودة، أو تعب في الكمبروسر', 'قياس الضغوط والتيار وتنظيف الفلاتر وكشف التسريب'],
      ['الكمبروسر لا يقلع', 'كونتاكتور أو كابستور تالف أو حماية فاصلة', 'فحص الدائرة الكهربائية وتغيير القطعة التالفة'],
      ['صوت احتكاك أو صرير', 'سير مراوح متآكل أو محامل جافة', 'تغيير السير وتشحيم أو تغيير المحامل'],
      ['تسريب مياه من الوحدة', 'انسداد حوض التصريف أو مواسير الصرف', 'تسليك وتنظيف التصريف'],
      ['ارتفاع فاتورة الكهرباء', 'عمل الكمبروسر لفترات أطول بسبب الاتساخ أو نقص الفريون', 'صيانة شاملة وقياس الأداء'],
    ],
    schedule: [
      ['شهريًا للمنشآت التجارية', 'تنظيف الفلاتر وفحص سريع للتشغيل.'],
      ['كل 3 أشهر', 'غسيل المكثفات وفحص الضغوط والتيار والسيور.'],
      ['قبل الصيف', 'صيانة شاملة لكل الوحدات وفحص الكمبروسرات والحمايات.'],
      ['بعد موجات الغبار', 'غسيل إضافي للمكثفات على الأسطح.'],
    ],
    faq: [
      ['هل تقدمون عقود صيانة للمكيفات المركزية في الرياض؟', 'نعم، نقدم عقود صيانة دورية للفلل والشركات والمطاعم والمساجد والمجمعات، ونحدد عدد الزيارات ونطاقها حسب عدد الوحدات وقدراتها وساعات تشغيلها.'],
      ['ما الفرق بين الباكج والسبليت المركزي؟', 'وحدة الباكج تجمع كل المكونات في وحدة واحدة توضع غالبًا على السطح وتتصل بالدكت، أما السبليت المركزي (الكونسيلد الكبير) فيتكون من وحدة داخلية مخفية ووحدة خارجية منفصلة. كلاهما يوزع الهواء عبر الدكت.'],
      ['لماذا يفصل المكيف المركزي في الظهر فقط؟', 'غالبًا بسبب ارتفاع الضغط في الوحدة الخارجية مع حرارة الظهيرة، نتيجة اتساخ المكثف أو ضعف مروحة الطرد أو زيادة الفريون. غسيل المكثف وفحص المراوح يحل أغلب هذه الحالات.'],
      ['هل تصينون مكيفات المساجد والمطاعم؟', 'نعم، نصين المكيفات المركزية والباكج والدولابية في المساجد والمطاعم والمحلات والمكاتب، وننسق موعد العمل بما يناسب أوقات التشغيل.'],
      ['هل تعطون تقريرًا بحالة الوحدات بعد الصيانة؟', 'نعم، نوضح للعميل حالة كل وحدة والقراءات المهمة وأي قطع تحتاج متابعة أو استبدالًا قريبًا، حتى يخطط للصيانة بدل المفاجآت.'],
    ],
  },
  {
    slug: 'window-ac-maintenance-riyadh',
    name: 'مكيفات الشباك',
    title: 'صيانة وغسيل مكيفات شباك بالرياض | تصليح مكيف شباك | كول اير',
    description: 'صيانة وغسيل مكيفات الشباك بالرياض: تنظيف الفلتر والمبخر والمكثف، إصلاح تسريب الماء وضعف التبريد، تغيير الكابستور والمروحة والثرموستات. اتصل أو واتساب.',
    h1: 'صيانة وغسيل مكيفات الشباك بالرياض',
    image: 'ac-freon-maintenance.webp',
    og: 'og-ac-freon-maintenance.jpg',
    imageAlt: 'فني يصين مكيف شباك في منزل بالرياض',
    intro: 'مكيف <strong>الشباك</strong> وحدة واحدة تجمع الكمبروسر والمبخر والمكثف والمراوح، يُركب في فتحة بالجدار أو النافذة. ما زال منتشرًا في الرياض في الملاحق وغرف السطح والمنازل الأقدم والمحلات لأنه بسيط وقوي. يقدم <strong>كول إير</strong> غسيل وصيانة وتصليح مكيفات الشباك بكل ماركاتها، مع توضيح التكلفة قبل البدء.',
    aboutTitle: 'ما الذي يميز صيانة مكيف الشباك؟',
    about: [
      'لأن كل مكونات مكيف الشباك داخل صندوق واحد، فإن غسيله الصحيح يكون غالبًا بإخراجه من فتحته، ثم غسيل المبخر من جهة الغرفة والمكثف من الجهة الخارجية، وتنظيف قاعدة الجهاز التي يتجمع فيها الماء والطين.',
      'الجهة الخلفية للمكيف معرضة مباشرة للشمس والغبار، والقاعدة المعدنية يتجمع فيها ماء التكثيف، فيظهر الصدأ مع السنين. إهمال ذلك يسبب تسريب ماء للداخل وضعف تبريد وصوتًا عاليًا من المروحة.',
    ],
    parts: ['الفلتر الأمامي والمبخر', 'المكثف الخلفي ومروحته', 'الكمبروسر والكابستور', 'الثرموستات والمفتاح وقاعدة التصريف'],
    tasks: [
      ['غسيل مكيف الشباك', 'إخراج المكيف عند الحاجة وغسيل الفلتر والمبخر والمكثف وتنظيف القاعدة.', '/ac-cleaning-riyadh/'],
      ['إصلاح تسريب الماء للداخل', 'ضبط ميلان المكيف للخارج وتسليك فتحة التصريف ومعالجة الصدأ.', '/air-conditioner-maintenance-riyadh/'],
      ['تغيير الكابستور والمروحة', 'فحص وتغيير كابستور الكمبروسر أو موتور المروحة بقطع مطابقة.', '/air-conditioner-maintenance-riyadh/'],
      ['تغيير الثرموستات والمفتاح', 'استبدال الثرموستات أو مفتاح التشغيل عند توقف الفصل أو تعطل السرعات.', '/air-conditioner-maintenance-riyadh/'],
      ['فحص وشحن الفريون', 'كشف التسريب وإصلاحه ثم الشحن حسب مواصفات الجهاز.', '/ac-freon-recharging-riyadh/'],
      ['فك وتركيب مكيف الشباك', 'فك ونقل وتثبيت المكيف بإطار محكم وميلان صحيح للتصريف.', '/ac-installation-riyadh/'],
    ],
    faults: [
      ['ماء يدخل للغرفة من المكيف', 'ميلان المكيف للداخل أو انسداد فتحة التصريف في القاعدة', 'ضبط الميلان للخارج وتسليك التصريف'],
      ['المكيف يشتغل والهواء غير بارد', 'كابستور تالف أو نقص فريون أو مكثف متسخ', 'فحص الكابستور والضغط وتنظيف المكثف'],
      ['صوت طقطقة أو احتكاك', 'ريشة مروحة تحتك بالجسم أو محامل جافة', 'ضبط الريشة أو تغيير الموتور'],
      ['المكيف لا يفصل أبدًا', 'ثرموستات تالف', 'تغيير الثرموستات'],
      ['المكيف لا يشتغل نهائيًا', 'مفتاح تالف أو مشكلة في الفيش والتوصيل', 'فحص كهربائي وتغيير القطعة'],
      ['رائحة رطوبة عند التشغيل', 'طين وماء راكد في القاعدة وعفن في المبخر', 'غسيل شامل وتنظيف القاعدة'],
    ],
    schedule: [
      ['كل أسبوعين في الصيف', 'غسل الفلتر الأمامي (تقدر تعمله بنفسك).'],
      ['قبل الصيف', 'غسيل كامل للمكيف وفحص الكابستور والمروحة.'],
      ['بعد موجات الغبار', 'تنظيف المكثف الخلفي المعرض للخارج.'],
      ['كل سنة', 'فحص القاعدة ومعالجة الصدأ قبل أن يسبب تسريبًا.'],
    ],
    faq: [
      ['هل يلزم إخراج مكيف الشباك من مكانه لغسيله؟', 'للغسيل الشامل نعم غالبًا، حتى نصل للمكثف والقاعدة وننظفها جيدًا. أما تنظيف الفلتر فقط فيتم دون إخراجه.'],
      ['لماذا ينزل ماء من مكيف الشباك داخل الغرفة؟', 'لأن المكيف مائل للداخل بدل الخارج، أو لأن فتحة التصريف في القاعدة مسدودة بالطين. الحل ضبط الميلان وتسليك التصريف.'],
      ['هل يستحق إصلاح مكيف الشباك القديم؟', 'أعطال مثل الكابستور والمروحة والثرموستات تستحق الإصلاح غالبًا لأنها رخيصة نسبيًا. أما تلف الكمبروسر في جهاز قديم فقد يجعل الاستبدال أوفر، ونوضح لك ذلك بعد الفحص.'],
      ['هل تصلحون كل ماركات مكيفات الشباك؟', 'نعم، نصلح الماركات المنتشرة في السعودية مثل الزامل وجري وإل جي وسامسونج وغيرها.'],
    ],
  },
  {
    slug: 'cassette-ac-maintenance-riyadh',
    name: 'مكيفات الكاسيت',
    title: 'صيانة مكيفات كاسيت بالرياض | تنظيف وإصلاح التنقيط | كول اير',
    description: 'صيانة وتنظيف مكيفات كاسيت سقفية بالرياض للمكاتب والمحلات والمطاعم: إصلاح مضخة التصريف والتنقيط وضعف التبريد. معاينة مجانية والأسعار من 150 ريال.',
    h1: 'صيانة وتنظيف مكيفات كاسيت بالرياض',
    image: 'hero-ac-technician.webp',
    og: 'og-hero-ac-technician.jpg',
    imageAlt: 'فني تكييف يفحص مكيفًا في الرياض',
    intro: 'مكيف <strong>الكاسيت</strong> وحدة تُركب داخل السقف المستعار ولا يظهر منها إلا لوحة مربعة توزع الهواء من جوانبها. ينتشر في مكاتب الرياض ومحلاتها ومقاهيها وقاعات الاجتماعات. يقدم <strong>كول إير</strong> صيانة مكيفات الكاسيت وتنظيفها وإصلاح أعطالها، وأشهرها تنقيط الماء من السقف بسبب مضخة التصريف.',
    aboutTitle: 'لماذا تختلف صيانة الكاسيت عن السبليت؟',
    about: [
      'في السبليت ينزل ماء التكثيف بالميلان إلى الخارج. أما الكاسيت فموجود داخل السقف، لذلك يعتمد غالبًا على <strong>مضخة صغيرة ترفع الماء</strong> إلى خط التصريف، ومعها عوامة توقف المكيف إذا ارتفع منسوب الماء. أي اتساخ في الحوض أو تعطل في المضخة يظهر كتنقيط من اللوحة أو بقعة في السقف المستعار.',
      'الفني يحتاج سلمًا ومساحة عمل تحت الوحدة، وفك اللوحة والحوض للوصول إلى المبخر والمروحة. لهذا ننسق موعد صيانة المكاتب والمحلات في وقت لا يعطل العمل، مع حماية المكاتب والأجهزة الموجودة تحت الوحدة.',
    ],
    parts: ['اللوحة الأمامية والفلتر وريش التوزيع', 'المبخر الدائري والمروحة الداخلية', 'حوض التصريف والمضخة والعوامة', 'الوحدة الخارجية: الكمبروسر والمكثف والمروحة'],
    tasks: [
      ['تنظيف وغسيل الكاسيت', 'فك اللوحة والفلتر وغسيل المبخر والمروحة والحوض مع حماية ما تحت الوحدة.', '/ac-cleaning-riyadh/'],
      ['إصلاح تنقيط الماء من السقف', 'تنظيف الحوض وتسليك الخط وفحص المضخة والعوامة وتغيير التالف منها.', '/air-conditioner-maintenance-riyadh/'],
      ['إصلاح ضعف التبريد', 'فحص المكثف والكابستور والضغوط لتحديد السبب قبل أي إصلاح.', '/air-conditioner-maintenance-riyadh/'],
      ['كشف التسريب وشحن الفريون', 'تحديد مكان التسريب وإصلاحه ثم الشحن حسب مواصفات الجهاز.', '/ac-freon-recharging-riyadh/'],
      ['فك وتركيب مكيفات الكاسيت', 'تعليق الوحدة بمستوى صحيح وتوصيل النحاس والتصريف والاختبار قبل إغلاق السقف.', '/ac-installation-riyadh/'],
      ['تعقيم وإزالة الروائح', 'معالجة رائحة الرطوبة في المكاتب والأماكن المغلقة بعد غسيل المبخر والحوض.', '/ac-sanitization-riyadh/'],
    ],
    faults: [
      ['ماء ينزل من لوحة الكاسيت', 'مضخة تصريف تالفة أو حوض متسخ أو خط مسدود', 'تنظيف الحوض وتسليك الخط وفحص المضخة أو تغييرها'],
      ['المكيف يفصل وحده ويظهر رمز خطأ', 'العوامة رصدت ارتفاع الماء، أو عطل في حساس', 'قراءة رمز الخطأ وفحص المضخة والعوامة والحساسات'],
      ['تبريد ضعيف في جهة واحدة', 'ريشة توزيع متوقفة أو فلتر مسدود', 'تنظيف الفلتر وفحص موتور الريش'],
      ['الهواء غير بارد من كل الجهات', 'مكثف متسخ أو كابستور ضعيف أو نقص فريون', 'قياس الضغط والتيار ثم إصلاح السبب'],
      ['طنين أو اهتزاز في السقف', 'براغي تعليق مرتخية أو مروحة متسخة غير متزنة', 'شد التعليق وتنظيف المروحة أو إصلاحها'],
      ['رائحة رطوبة في المكتب', 'ماء راكد في الحوض وعفن على المبخر', 'غسيل الحوض والمبخر ثم التعقيم'],
    ],
    schedule: [
      ['كل شهر في المحلات والمطاعم', 'تنظيف الفلتر، لأن ساعات التشغيل طويلة والغبار والدهون أكثر.'],
      ['كل شهرين إلى 3 شهور في المكاتب', 'تنظيف الفلتر وفحص اللوحة والريش.'],
      ['مرتين في السنة', 'غسيل المبخر والحوض واختبار المضخة، مع تنظيف الوحدة الخارجية.'],
      ['عند أول نقطة ماء', 'فحص فوري قبل تلف بلاطات السقف أو وصول الماء إلى الإضاءة والأجهزة.'],
    ],
    faq: [
      ['لماذا ينقط مكيف الكاسيت ماء من السقف؟', 'السبب الأشهر هو تعطل مضخة التصريف أو انسداد الحوض أو الخط بالأتربة. ننظف المسار ونختبر المضخة، ونغيرها إذا كانت لا ترفع الماء.'],
      ['هل تنظيف الكاسيت يحتاج فك الوحدة من السقف؟', 'غالبًا لا. نفك اللوحة والفلتر والحوض ونغسل المبخر والوحدة معلقة في مكانها، مع تغطية المكان تحتها.'],
      ['كم سعر صيانة مكيف كاسيت بالرياض؟', 'أسعارنا تبدأ من 150 ريال والمعاينة مجانية. السعر النهائي يعتمد على العطل وقدرة الجهاز وارتفاع السقف وعدد الوحدات، ونوضحه قبل البدء.'],
      ['هل تصينون مكيفات الكاسيت خارج أوقات الدوام؟', 'خدمتنا متاحة 24 ساعة، فيمكن تنسيق الموعد مساءً أو قبل افتتاح المحل حتى لا يتعطل العمل.'],
      ['ما الفرق بين الكاسيت والمكيف المخفي؟', 'الكاسيت يوزع الهواء مباشرة من لوحته الظاهرة في السقف، أما المخفي (الكونسيلد) فيوزعه عبر دكت وفتحات متعددة. لذلك يختلف مكان الأعطال وطريقة الوصول إليها.'],
    ],
  },
];

const url = (t) => `${SITE}/${t.slug}/`;

function schema(t) {
  const u = url(t);
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${u}#webpage`, url: u, name: t.title, description: t.description, inLanguage: 'ar',
        isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${u}#service` },
        primaryImageOfPage: `${SITE}/assets/images/${t.og}`, breadcrumb: { '@id': `${u}#breadcrumb` }, dateModified: TODAY,
      },
      {
        '@type': 'BreadcrumbList', '@id': `${u}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'خدماتنا', item: `${SITE}/our-services/` },
          { '@type': 'ListItem', position: 3, name: `صيانة ${t.name}`, item: u },
        ],
      },
      {
        '@type': 'Service', '@id': `${u}#service`, name: t.h1, serviceType: `صيانة ${t.name}`, url: u,
        provider: { '@id': `${SITE}/#business` },
        areaServed: { '@type': 'City', name: 'الرياض', addressCountry: 'SA' },
        hasOfferCatalog: {
          '@type': 'OfferCatalog', name: `خدمات ${t.name}`,
          itemListElement: t.tasks.map(([n, d]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, description: d } })),
        },
      },
      {
        '@type': 'FAQPage', '@id': `${u}#faq`,
        mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })),
      },
    ],
  }, null, 2);
}

// أدلة مرتبطة بكل نوع (روابط داخلية)
const GUIDES = {
  'split-ac-maintenance-riyadh': [['/blog/causes-of-ac-not-cooling-riyadh/', 'المكيف السبليت لا يبرد'], ['/blog/ac-water-leaking-inside-causes/', 'المكيف ينقط ماء'], ['/blog/ac-loud-noise-causes/', 'المكيف يصدر صوت عالي'], ['/ac-btu-calculator-riyadh/', 'حاسبة قدرة المكيف BTU']],
  'concealed-ac-maintenance-riyadh': [['/blog/split-vs-concealed-ac-comparison/', 'الفرق بين السبليت والمخفي'], ['/blog/ac-bad-smell-causes-and-solutions/', 'رائحة كريهة من المكيف'], ['/ac-btu-calculator-riyadh/', 'حاسبة قدرة المكيف BTU']],
  'central-ac-maintenance-riyadh': [['/ac-maintenance-prices-riyadh/', 'أسعار صيانة المكيفات بالرياض'], ['/blog/choose-best-ac-company-riyadh/', 'كيف تختار شركة صيانة مكيفات'], ['/blog/ac-loud-noise-causes/', 'المكيف يصدر صوت عالي']],
  'window-ac-maintenance-riyadh': [['/blog/ac-loud-noise-causes/', 'المكيف يصدر صوت عالي'], ['/blog/how-often-to-clean-ac-riyadh/', 'كم مرة ينظف المكيف سنويًا؟'], ['/ac-btu-calculator-riyadh/', 'حاسبة قدرة المكيف BTU']],
  'cassette-ac-maintenance-riyadh': [['/blog/ac-bad-smell-causes-and-solutions/', 'رائحة كريهة من المكيف'], ['/blog/choose-best-ac-company-riyadh/', 'كيف تختار شركة صيانة مكيفات'], ['/areas/ac-services-al-aqiq-riyadh/', 'صيانة مكيفات حي العقيق']],
};

function main(t) {
  const wa = waLink(`السلام عليكم، أود الاستفسار عن صيانة ${t.name} في الرياض.`);
  const others = TYPES.filter((o) => o.slug !== t.slug);
  const sectionHead = (kicker, h2, p = '') => `
                <div class="max-w-3xl mx-auto text-center mb-12">
                    <span class="text-accent text-sm font-bold uppercase tracking-wider block mb-2">${kicker}</span>
                    <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4">${h2}</h2>${p ? `
                    <p class="text-muted text-base sm:text-lg leading-relaxed">${p}</p>` : ''}
                </div>`;

  return `    <main id="main-content">

        <nav aria-label="مسار التنقل" class="bg-surface border-b border-border py-3">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <ol class="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted">
                    <li><a href="/" class="hover:text-accent transition-colors">الرئيسية</a></li>
                    <li aria-hidden="true" class="text-border">${CHEVRON}</li>
                    <li><a href="/our-services/" class="hover:text-accent transition-colors">خدماتنا</a></li>
                    <li aria-hidden="true" class="text-border">${CHEVRON}</li>
                    <li aria-current="page" class="text-primary font-bold">صيانة ${t.name}</li>
                </ol>
            </div>
        </nav>

        <section id="hero" class="relative overflow-hidden bg-gradient-to-b from-surface via-white to-white py-14 sm:py-20 lg:py-24 border-b border-border/60">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                    <div class="lg:col-span-7 flex flex-col items-start text-right">
                        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-light border border-accent/20 text-accent-dark text-xs sm:text-sm font-semibold mb-6">
                            <span class="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                            صيانة ${t.name} بالرياض
                        </div>
                        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-[1.3] tracking-tight mb-6 max-w-2xl">${t.h1}</h1>
                        <div class="p-5 rounded-card bg-cyan-light/30 border border-accent/20 mb-8 max-w-2xl">
                            <p class="text-base sm:text-lg text-text leading-relaxed">${t.intro}</p>
                        </div>
                        <div class="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
                            <a href="tel:${PHONE}" data-contact-phone data-track-event="type_hero_call"
                                class="w-full sm:w-auto inline-flex items-center justify-center gap-3 h-12 sm:h-13 px-8 rounded-xl bg-accent hover:bg-accent-dark text-white font-bold text-base transition-all duration-200 shadow-card hover:shadow-card-hover active:scale-95">
                                ${PHONE_SVG}<span>اتصل الآن: <span dir="ltr">${PHONE_DISPLAY}</span></span>
                            </a>
                            <a href="${wa}" data-contact-whatsapp data-track-event="type_hero_whatsapp"
                                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 sm:h-13 px-7 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-base transition-all duration-200 shadow-card hover:shadow-card-hover">
                                ${WA_SVG}<span>واتساب مباشر</span>
                            </a>
                        </div>
                        <div class="pt-6 border-t border-border/80 w-full flex flex-wrap gap-y-3 gap-x-6 sm:gap-x-8 text-xs sm:text-sm font-medium text-text">
                            <div class="flex items-center gap-2">${CHECK}<span>تشخيص قبل أي إصلاح</span></div>
                            <div class="flex items-center gap-2">${CHECK}<span>معاينة مجانية والأسعار من 150 ريال</span></div>
                            <div class="flex items-center gap-2">${CHECK}<span>خدمة 24 ساعة</span></div>
                            <div class="flex items-center gap-2">${CHECK}<span>ضمان حتى 5 شهور على الصيانة</span></div>
                        </div>
                    </div>
                    <div class="lg:col-span-5 relative flex justify-center">
                        <div class="relative w-full max-w-lg rounded-card-lg overflow-hidden border border-border shadow-card bg-surface">
                            <img src="/assets/images/${t.image}" alt="${esc(t.imageAlt)}" width="600" height="450" fetchpriority="high" class="w-full h-auto object-cover block aspect-4/3">
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="about-type" class="py-16 sm:py-20 bg-white">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    <div class="lg:col-span-7">
                        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-6">${t.aboutTitle}</h2>
                        <div class="space-y-4 text-text text-base leading-relaxed">
${t.about.map((p) => `                            <p>${p}</p>`).join('\n')}
                        </div>
                    </div>
                    <div class="lg:col-span-5">
                        <div class="bg-surface p-6 sm:p-8 rounded-card-lg border border-border shadow-soft">
                            <h3 class="text-lg font-bold text-primary mb-4">الأجزاء التي نفحصها في الصيانة</h3>
                            <ul class="space-y-3 text-sm text-text">
${t.parts.map((x) => `                                <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"></span><span>${x}</span></li>`).join('\n')}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="services" class="py-16 sm:py-20 bg-surface border-y border-border">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">${sectionHead('ما نقدمه', `خدمات صيانة ${t.name} في الرياض`)}
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
${t.tasks.map(([n, d, href]) => `                    <div class="p-6 rounded-card border border-border bg-white text-right flex flex-col justify-between">
                        <div>
                            <h3 class="text-base font-bold text-primary mb-2">${n}</h3>
                            <p class="text-xs text-muted leading-relaxed mb-4">${d}</p>
                        </div>
                        <a href="${href}" class="text-xs font-bold text-accent hover:underline">التفاصيل ←</a>
                    </div>`).join('\n')}
                </div>
            </div>
        </section>

        <section id="faults" class="py-16 sm:py-20 bg-white">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">${sectionHead('دليل الأعطال', `أعطال ${t.name} الشائعة وأسبابها`, 'جدول سريع يساعدك على فهم المشكلة قبل التواصل معنا:')}
                <div class="overflow-x-auto rounded-card-lg border border-border shadow-card mb-8 max-w-5xl mx-auto">
                    <table class="w-full text-right text-sm sm:text-base border-collapse bg-white">
                        <thead>
                            <tr class="bg-primary text-white border-b border-white/10">
                                <th class="p-4 sm:p-5 font-bold">العَرَض</th>
                                <th class="p-4 sm:p-5 font-bold">السبب المحتمل</th>
                                <th class="p-4 sm:p-5 font-bold">ما نقوم به</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-border">
${t.faults.map(([a, b, c]) => `                            <tr class="hover:bg-surface transition-colors">
                                <td class="p-4 sm:p-5 font-bold text-primary">${a}</td>
                                <td class="p-4 sm:p-5 text-muted">${b}</td>
                                <td class="p-4 sm:p-5 text-muted">${c}</td>
                            </tr>`).join('\n')}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <section id="schedule" class="py-16 sm:py-20 bg-surface border-y border-border">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">${sectionHead('الصيانة الوقائية', `جدول الصيانة المقترح لـ${t.name} في الرياض`)}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
${t.schedule.map(([w, d]) => `                    <div class="bg-white p-6 rounded-card border border-border shadow-xs">
                        <h3 class="text-lg font-bold text-primary mb-2">${w}</h3>
                        <p class="text-sm text-muted leading-relaxed">${d}</p>
                    </div>`).join('\n')}
                </div>
            </div>
        </section>

        <section id="faq" class="py-16 sm:py-20 bg-white">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">${sectionHead('إجابات واضحة', `أسئلة شائعة عن صيانة ${t.name}`)}
                <div class="max-w-3xl mx-auto space-y-3">
${t.faq.map(([q, a]) => `                    <div class="faq-item border border-border rounded-xl bg-white overflow-hidden transition-colors">
                        <button type="button" class="faq-trigger w-full flex items-center justify-between p-5 text-right font-bold text-primary hover:text-accent focus:outline-hidden transition-colors" aria-expanded="false">
                            <span class="text-base sm:text-lg">${q}</span>
                            ${FAQ_ICON}
                        </button>
                        <div class="faq-panel hidden max-h-0 overflow-hidden transition-all duration-200">
                            <div class="p-5 pt-0 text-muted text-sm leading-relaxed border-t border-border/40">${a}</div>
                        </div>
                    </div>`).join('\n')}
                </div>
            </div>
        </section>

        <section class="py-14 sm:py-18 bg-surface border-y border-border">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-8">
                    <h2 class="text-2xl sm:text-3xl font-bold text-primary mb-3">أنواع مكيفات أخرى نصينها</h2>
                </div>
                <div class="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto mb-10">
${others.map((o) => `                    <a href="/${o.slug}/" class="px-5 py-3 rounded-xl border border-border bg-white text-sm font-bold text-primary hover:text-accent transition-colors">صيانة ${o.name}</a>`).join('\n')}
                </div>
                <div class="max-w-3xl mx-auto text-center mb-6">
                    <h2 class="text-xl sm:text-2xl font-bold text-primary">أدلة مفيدة عن ${t.name}</h2>
                </div>
                <div class="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto mb-12">
${(GUIDES[t.slug] || []).map(([h, l]) => `                    <a href="${h}" class="px-5 py-3 rounded-xl border border-border bg-white text-sm font-bold text-primary hover:text-accent transition-colors">${l}</a>`).join('\n')}
                </div>
                <div class="max-w-3xl mx-auto text-center mb-6">
                    <h2 class="text-xl sm:text-2xl font-bold text-primary">نخدم جميع مناطق الرياض</h2>
                </div>
                <div class="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
${K.AREAS.map((a) => `                    <a href="/${a.slug}/" class="px-4 py-2 rounded-lg border border-border bg-white text-sm font-bold text-primary hover:text-accent transition-colors">${a.name}</a>`).join('\n')}
                </div>
            </div>
        </section>

        <section class="py-18 sm:py-24 bg-primary text-white text-center relative overflow-hidden">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="max-w-2xl mx-auto">
                    <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold mb-5 text-white">تحتاج صيانة ${t.name} في الرياض؟</h2>
                    <p class="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">صف لنا المشكلة ونوع الجهاز والحي، وسنوضح لك نطاق العمل والتكلفة ونحدد موعد الزيارة.</p>
                    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="tel:${PHONE}" data-contact-phone data-track-event="type_final_call"
                            class="w-full sm:w-auto inline-flex items-center justify-center gap-3 h-13 px-8 rounded-xl bg-accent hover:bg-accent-dark text-white font-bold text-base transition-all shadow-card hover:shadow-card-hover active:scale-95">
                            ${PHONE_SVG}<span>اتصل الآن: <span dir="ltr">${PHONE_DISPLAY}</span></span>
                        </a>
                        <a href="${wa}" data-contact-whatsapp data-track-event="type_final_whatsapp"
                            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-13 px-8 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-base transition-all shadow-card hover:shadow-card-hover">
                            ${WA_SVG}<span>محادثة واتساب: <span dir="ltr">${PHONE_DISPLAY}</span></span>
                        </a>
                    </div>
                </div>
            </div>
        </section>

    </main>`;
}

if (require.main === module) {
  const { header, footer } = K.loadChrome();
  for (const t of TYPES) K.writePage(t.slug, K.head(t, schema(t)) + header + main(t) + footer);
}

module.exports = { TYPES };
