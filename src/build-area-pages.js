/**
 * مولّد صفحات مناطق الرياض (Local SEO Landing Pages)
 * التشغيل: node src/build-area-pages.js
 * يأخذ الهيدر والفوتر من about-us/index.html ويولّد صفحة لكل منطقة في AREAS.
 * لإضافة منطقة/حي جديد: أضف عنصرًا جديدًا في مصفوفة AREAS بمحتوى فريد (لا تنسخ النصوص بين المناطق).
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://coolairriyadh.com';
const PHONE = '+966558577619';
const PHONE_DISPLAY = '0558577619';
const WA = '966558577619';
const TODAY = new Date().toISOString().slice(0, 10);

// ---------------------------------------------------------------
// المحتوى: كل منطقة بنصوص مختلفة فعليًا (وليس تبديل اسم المنطقة فقط)
// ---------------------------------------------------------------
const AREAS = [
  {
    slug: 'ac-services-north-riyadh',
    name: 'شمال الرياض',
    title: 'صيانة وتنظيف مكيفات شمال الرياض | النرجس والملقا | كول إير',
    description: 'صيانة وتنظيف مكيفات شمال الرياض: النرجس، الملقا، الياسمين، العارض، حطين والقيروان. تأسيس نحاس وتركيب وشحن فريون للسبليت والمخفي. اتصل أو راسلنا واتساب.',
    h1: 'صيانة وتنظيف مكيفات في شمال الرياض',
    image: 'ac-copper-installation.webp',
    og: 'og-ac-copper-installation.jpg',
    imageAlt: 'فني يمدد مواسير نحاس مكيف في فيلا جديدة بشمال الرياض',
    intro: 'يخدم فريق <strong>كول إير</strong> أحياء شمال الرياض في صيانة وتنظيف المكيفات، وتأسيس وتمديد النحاس للفلل الجديدة، وتركيب مكيفات السبليت والمخفي (الكونسيلد)، وفحص وشحن الفريون. معظم مباني الشمال حديثة، ولذلك تتكرر فيها طلبات التأسيس والتركيب وتنظيف وحدات الدكت، إضافة إلى الصيانة الدورية قبل الصيف.',
    districts: ['النرجس', 'الملقا', 'الياسمين', 'العارض', 'الصحافة', 'حطين', 'العقيق', 'الوادي', 'النفل', 'الفلاح', 'القيروان', 'بنبان', 'الربيع', 'الندى', 'المروج', 'الغدير'],
    buildingsTitle: 'طبيعة المباني والمكيفات في شمال الرياض',
    buildings: [
      'أغلب أحياء الشمال مثل النرجس والياسمين والعارض والقيروان أحياء حديثة تكثر فيها الفلل والدوبلكسات والشقق الجديدة، وكثير منها ما زال قيد البناء أو التشطيب. هذا يعني أن جزءًا كبيرًا من العمل هنا هو <a href="/ac-copper-piping-riyadh/" class="text-accent font-bold hover:underline">تأسيس وتمديد نحاس المكيفات</a> قبل اللياسة والتشطيب، ثم التركيب بعد تسليم المبنى.',
      'تنتشر في فلل الشمال المكيفات المخفية (الكونسيلد) ووحدات الدكت لأنها تناسب التصاميم الحديثة، إلى جانب السبليت الجداري في الغرف والملاحق. وحدات الكونسيلد تحتاج تنظيفًا للفلاتر المخفية وفتحات السحب وفحصًا لمجاري الهواء، وليس غسيل الوحدة الداخلية فقط.',
      'وجود أراضٍ فضاء ومشاريع إنشاء كثيرة حول الأحياء يرفع كمية الغبار الواصل إلى الوحدات الخارجية على الأسطح، فتنسد زعانف المكثف أسرع من المعتاد ويرتفع ضغط التشغيل في أيام الصيف.',
    ],
    acTypes: ['مكيفات مخفية (كونسيلد) ودكت', 'سبليت جداري', 'سبليت دولابي للمجالس', 'تأسيس نحاس للمباني الجديدة'],
    problems: [
      ['غبار مواقع البناء', 'تراكم الغبار الناعم على المكثف الخارجي والفلاتر في الأحياء التي تحيط بها مشاريع إنشاء، مما يضعف التبريد ويرفع استهلاك الكهرباء.'],
      ['ضعف توزيع الهواء في المخفي', 'غرف لا تبرد بالتساوي في فلل الكونسيلد بسبب اتساخ الفلاتر المخفية أو مشكلات في فتحات التوزيع ومجاري الهواء.'],
      ['أخطاء التأسيس السابقة', 'تسريب أو ضعف تبريد في مكيفات حديثة التركيب سببه لحام غير محكم أو عزل ناقص في مواسير النحاس داخل الجدران.'],
      ['تنقيط المياه في الأسقف', 'انسداد مجرى تصريف الوحدات المخفية يظهر كبقع مياه في الجبس، ويحتاج تسليكًا وفحصًا لحوض التصريف.'],
    ],
    faq: [
      ['هل تنفذون تأسيس نحاس المكيفات للفلل الجديدة في شمال الرياض قبل التشطيب؟', 'نعم، ننفذ تأسيس وتمديد مواسير النحاس مع العزل الحراري ومواسير التصريف في مرحلة العظم أو قبل اللياسة، ثم نختبر الضغط قبل إغلاق الجدران. نراجع معك مخطط توزيع الوحدات ومقاساتها قبل البدء حتى يكون التمديد مناسبًا لقدرة كل مكيف.'],
      ['هل تنظفون المكيفات المخفية (الكونسيلد) في فلل النرجس والملقا والياسمين؟', 'نعم، ننظف الوحدات المخفية بفتح فتحات الصيانة وتنظيف الفلاتر والمبخر وحوض التصريف وفحص فتحات السحب والتوزيع. يعتمد نطاق العمل على إمكانية الوصول للوحدة داخل السقف، ونوضح ذلك قبل البدء.'],
      ['كم مرة أحتاج تنظيف المكيف في أحياء الشمال القريبة من مواقع البناء؟', 'في الأحياء التي تكثر حولها مشاريع الإنشاء ننصح بتنظيف الفلاتر كل أسبوعين إلى شهر في الصيف، وغسيل الوحدات الداخلية والخارجية مرتين في السنة على الأقل: قبل الصيف وبعد نهايته.'],
      ['هل تخدمون أحياء أقصى الشمال مثل القيروان وبنبان والعارض؟', 'نعم، هذه الأحياء ضمن نطاق خدمتنا في شمال الرياض. تواصل معنا بالهاتف أو واتساب واذكر الحي ونوع المكيف وعدد الوحدات لنحدد موعد الزيارة.'],
    ],
  },
  {
    slug: 'ac-services-east-riyadh',
    name: 'شرق الرياض',
    title: 'صيانة وتنظيف مكيفات شرق الرياض | قرطبة واليرموك | كول إير',
    description: 'صيانة وتنظيف مكيفات شرق الرياض: قرطبة، اليرموك، الحمراء، الروضة، المونسية والرمال. فحص تسريب وشحن فريون وإصلاح أعطال السبليت والشباك. اتصل أو واتساب.',
    h1: 'صيانة وتنظيف مكيفات في شرق الرياض',
    image: 'ac-freon-maintenance.webp',
    og: 'og-ac-freon-maintenance.jpg',
    imageAlt: 'فني يفحص ضغط الفريون في مكيف سبليت بأحد أحياء شرق الرياض',
    intro: 'يقدم فريق <strong>كول إير</strong> خدمات صيانة وتنظيف المكيفات في أحياء شرق الرياض، من الأحياء السكنية القائمة منذ سنوات مثل الروضة والحمراء والنهضة، إلى الأحياء الأحدث مثل الرمال والمونسية. تختلف أعمار المباني والمكيفات كثيرًا في الشرق، ولذلك نبدأ دائمًا بالفحص والتشخيص قبل تحديد الإصلاح المناسب.',
    districts: ['قرطبة', 'اليرموك', 'الحمراء', 'الروضة', 'القدس', 'إشبيلية', 'المونسية', 'الرمال', 'الخليج', 'النهضة', 'غرناطة', 'الريان', 'النسيم', 'السلي', 'الجزيرة', 'الشهداء'],
    buildingsTitle: 'طبيعة المباني والمكيفات في شرق الرياض',
    buildings: [
      'تجمع أحياء الشرق بين مبانٍ سكنية عمرها خمسة عشر عامًا أو أكثر في الروضة والحمراء والنهضة والريان، وأحياء توسعت حديثًا مثل الرمال والمونسية وقرطبة. في المباني الأقدم نجد مكيفات تعمل منذ سنوات طويلة، وتمديدات نحاس قديمة تظهر فيها نقاط تسريب مع الوقت.',
      'لهذا تتكرر في الشرق طلبات <a href="/ac-freon-recharging-riyadh/" class="text-accent font-bold hover:underline">فحص التسريب وشحن الفريون</a> و<a href="/air-conditioner-maintenance-riyadh/" class="text-accent font-bold hover:underline">إصلاح أعطال الكمبروسر والكابستور</a>، وهنا نوضح للعميل بصراحة متى يكون الإصلاح مجديًا ومتى تكون تكلفته قريبة من استبدال الوحدة.',
      'كما تنتشر الشقق في العمائر السكنية، حيث تكون الوحدات الخارجية متجاورة على الأسطح أو الواجهات، وأحيانًا يصعب الوصول إليها، وهو ما نأخذه في الاعتبار عند تحديد طريقة التنظيف والتكلفة.',
    ],
    acTypes: ['سبليت جداري', 'مكيفات شباك', 'سبليت دولابي', 'وحدات قديمة تحتاج تقييم إصلاح أو استبدال'],
    problems: [
      ['تسريب الفريون في التمديدات القديمة', 'ضعف تبريد تدريجي سببه نقاط تسريب في وصلات النحاس القديمة، والحل الصحيح هو تحديد مكان التسريب وإصلاحه قبل إعادة الشحن.'],
      ['تعب الكمبروسر في الأجهزة القديمة', 'فصل متكرر أو صوت مرتفع عند الإقلاع، وغالبًا يرتبط بالكابستور أو ضعف التهوية حول الوحدة الخارجية.'],
      ['مكيفات الشباك المتآكلة', 'صدأ في القاعدة وتسريب مياه للداخل وضعف في المروحة، وتحتاج تنظيفًا وصيانة أو تقييمًا لجدوى الإصلاح.'],
      ['صعوبة الوصول للوحدات الخارجية', 'وحدات مثبتة على واجهات العمائر أو أماكن مرتفعة تحتاج تجهيزًا خاصًا للتنظيف أو الفك بأمان.'],
    ],
    faq: [
      ['مكيفي قديم ويضعف تبريده كل صيف، هل أشحن فريون أم أصلح التسريب؟', 'إذا كان المكيف يحتاج فريون كل موسم فهذا يعني وجود تسريب. الشحن وحده حل مؤقت، والصحيح هو فحص الوصلات والمبخر والمكثف لتحديد مكان التسريب وإصلاحه ثم الشحن بالكمية المناسبة لمواصفات الجهاز.'],
      ['كيف أعرف هل إصلاح مكيفي القديم يستحق أم الأفضل تغييره؟', 'بعد الفحص نوضح لك سبب العطل وتكلفة الإصلاح المتوقعة. إذا كان العطل في الكمبروسر بجهاز قديم جدًا أو كانت تكلفة الإصلاح قريبة من سعر جهاز جديد، نخبرك بذلك بوضوح لتقرر.'],
      ['هل تنظفون مكيفات الشباك في أحياء شرق الرياض؟', 'نعم، ننظف مكيفات الشباك بإخراجها من مكانها عند الحاجة وغسيل الفلتر والمبخر والمكثف وفحص المروحة ومجرى تصريف المياه.'],
      ['هل تخدمون الشقق في العمائر السكنية بشرق الرياض؟', 'نعم، نخدم الفلل والشقق. نحتاج فقط معرفة مكان الوحدة الخارجية وطريقة الوصول إليها لتحديد الأدوات المناسبة ووقت العمل.'],
    ],
  },
  {
    slug: 'ac-services-central-riyadh',
    name: 'وسط الرياض',
    title: 'صيانة وتنظيف مكيفات وسط الرياض | العليا والملز | كول إير',
    description: 'صيانة وتنظيف مكيفات وسط الرياض للمكاتب والمحلات والمنازل: العليا، السليمانية، الملز، المربع والورود. مكيفات كاسيت ومركزي وسبليت. اتصل أو راسلنا واتساب.',
    h1: 'صيانة وتنظيف مكيفات في وسط الرياض',
    image: 'hero-ac-technician.webp',
    og: 'og-hero-ac-technician.jpg',
    imageAlt: 'فني مكيفات يصين وحدة تكييف في مكتب بوسط الرياض',
    intro: 'يخدم <strong>كول إير</strong> أحياء وسط الرياض في صيانة وتنظيف مكيفات المكاتب والمحلات التجارية والعيادات والمنازل. يجمع الوسط بين الأبراج والمباني التجارية في العليا والسليمانية، والأحياء السكنية القديمة في الملز والمربع، ولكل منهما نوع مختلف من المكيفات والاحتياجات.',
    districts: ['العليا', 'السليمانية', 'الملز', 'المربع', 'الوزارات', 'الورود', 'صلاح الدين', 'المعذر', 'الملك فهد', 'الضباط', 'جرير', 'الفوطة', 'المرسلات', 'الواحة'],
    buildingsTitle: 'طبيعة المباني والمكيفات في وسط الرياض',
    buildings: [
      'في العليا والسليمانية والورود تنتشر المكاتب والمعارض والعيادات والمطاعم، وفيها مكيفات الكاسيت السقفية والوحدات المركزية والباكج إلى جانب السبليت. هذه المنشآت تعمل لساعات طويلة يوميًا، فتحتاج صيانة دورية منتظمة بدل الانتظار حتى يتعطل الجهاز في وقت العمل.',
      'أما الأحياء السكنية الأقدم مثل الملز والمربع والفوطة وجرير ففيها منازل وعمائر قديمة يكثر بها مكيف الشباك والسبليت القديم، وتمديدات كهربائية قد لا تناسب أحمال المكيفات الحديثة، وهو ما نفحصه قبل <a href="/ac-installation-riyadh/" class="text-accent font-bold hover:underline">تركيب أي مكيف جديد</a>.',
      'للمنشآت التجارية ننسق موعد العمل بما يناسب ساعات الدوام قدر الإمكان، ونوضح نطاق العمل والتكلفة لكل وحدة قبل البدء.',
    ],
    acTypes: ['مكيفات كاسيت سقفية', 'مركزي وباكج', 'سبليت جداري ودولابي', 'مكيفات شباك في المباني القديمة'],
    problems: [
      ['انسداد مضخة تصريف الكاسيت', 'تنقيط مياه من السقف في المكاتب والمحلات بسبب انسداد مضخة رفع مياه التكثيف أو حوض التصريف في مكيفات الكاسيت.'],
      ['ضغط التشغيل الطويل', 'مكيفات تعمل أكثر من اثنتي عشرة ساعة يوميًا في المنشآت التجارية فتتسخ أسرع وتحتاج جدول صيانة دوري.'],
      ['روائح في المكاتب المغلقة', 'روائح رطوبة وعفن في المكيفات التي تعمل في أماكن مغلقة، وتعالج بالتنظيف ثم التعقيم المناسب للمبخر وحوض التصريف.'],
      ['أحمال كهربائية في المباني القديمة', 'فصل القاطع عند تشغيل أكثر من مكيف في المنازل القديمة، ويحتاج فحصًا للتوصيلات والقواطع قبل الحكم على المكيف.'],
    ],
    faq: [
      ['هل تقدمون صيانة دورية لمكيفات المكاتب والمحلات في العليا والسليمانية؟', 'نعم، نقدم زيارات صيانة وتنظيف دورية للمنشآت التجارية تشمل الفلاتر والمبخر والتصريف وفحص الضغط والتيار. نحدد عدد الزيارات المناسب حسب عدد الوحدات وساعات تشغيلها.'],
      ['مكيف الكاسيت في المكتب ينقط ماء من السقف، ما السبب؟', 'السبب الأكثر شيوعًا هو انسداد حوض التصريف أو تعطل مضخة رفع المياه داخل وحدة الكاسيت. الحل يكون بالتسليك والتنظيف وفحص المضخة، وأحيانًا استبدالها إذا كانت لا تعمل.'],
      ['هل يمكن تنفيذ الصيانة خارج أوقات الدوام؟', 'نحاول تنسيق موعد يناسب ساعات عمل المنشأة قدر الإمكان. اذكر لنا ذلك عند التواصل وسنحدد أقرب موعد مناسب.'],
      ['هل تخدمون المنازل القديمة في الملز والمربع؟', 'نعم، نخدم المنازل والعمائر في أحياء الوسط القديمة، ونصين مكيفات الشباك والسبليت، ونفحص التوصيلات الكهربائية عند الحاجة قبل تركيب أجهزة جديدة.'],
    ],
  },
  {
    slug: 'ac-services-west-riyadh',
    name: 'غرب الرياض',
    title: 'صيانة وتنظيف مكيفات غرب الرياض | ظهرة لبن والسويدي | كول إير',
    description: 'صيانة وتنظيف مكيفات غرب الرياض: ظهرة لبن، السويدي، العريجاء، طويق، عرقة والبديعة. غسيل مكيفات وشحن فريون وتركيب للمنازل والاستراحات. اتصل أو واتساب.',
    h1: 'صيانة وتنظيف مكيفات في غرب الرياض',
    image: 'ac-cleaning-wash.webp',
    og: 'og-ac-cleaning-wash.jpg',
    imageAlt: 'غسيل مكيف سبليت مع غطاء حماية في منزل بغرب الرياض',
    intro: 'يخدم فريق <strong>كول إير</strong> أحياء غرب الرياض في تنظيف وغسيل المكيفات وصيانتها وشحن الفريون وفك وتركيب المكيفات. أحياء الغرب مثل ظهرة لبن والسويدي وطويق والعريجاء أحياء سكنية كبيرة بها منازل عائلية واسعة، وتقترب من الأطراف المفتوحة والاستراحات، وهو ما يؤثر على كمية الغبار ونوع المكيفات المستخدمة.',
    districts: ['ظهرة لبن', 'السويدي', 'العريجاء', 'طويق', 'البديعة', 'الدرعية', 'عرقة', 'شبرا', 'ظهرة البديعة', 'السويدي الغربي', 'العريجاء الغربية', 'لبن'],
    buildingsTitle: 'طبيعة المباني والمكيفات في غرب الرياض',
    buildings: [
      'تتميز أحياء الغرب بالمنازل والفلل العائلية الكبيرة التي تحتوي على عدد كبير من المكيفات في الغرف والمجالس والملاحق، وكثير منها يعمل على مدار اليوم في الصيف. لذلك يطلب أغلب العملاء هنا <a href="/ac-cleaning-riyadh/" class="text-accent font-bold hover:underline">تنظيف عدة مكيفات في زيارة واحدة</a> قبل بداية الصيف.',
      'قرب الأحياء الغربية من الأراضي المفتوحة وطرق الأطراف يجعل الغبار أكثر كثافة خلال موجات الرياح، فتتراكم الأتربة على المكثفات الموضوعة على الأسطح تحت الشمس المباشرة، وتنخفض كفاءة التبريد في ذروة الحر.',
      'كما تنتشر الاستراحات في أطراف الغرب، وفيها مكيفات دولابية وسبليت تعمل في مواسم محددة ثم تتوقف لفترات طويلة، فتحتاج فحصًا وتنظيفًا قبل إعادة تشغيلها.',
    ],
    acTypes: ['سبليت جداري ودولابي للمجالس', 'مكيفات شباك', 'مكيفات الاستراحات الموسمية', 'وحدات خارجية على الأسطح المكشوفة'],
    problems: [
      ['غبار كثيف بعد موجات الرياح', 'انسداد زعانف المكثف الخارجي والفلاتر بسرعة، مما يرفع حرارة الضاغط ويضعف التبريد في أشد أيام الصيف.'],
      ['تعدد المكيفات في المنزل الواحد', 'منازل بها عدد كبير من الوحدات تحتاج تنظيمًا للتنظيف والصيانة في زيارة واحدة بدل الأعطال المتفرقة.'],
      ['مكيفات متوقفة لفترات طويلة', 'مكيفات الاستراحات والملاحق التي لم تعمل منذ شهور قد تتعطل عند التشغيل بسبب الغبار أو الكابستور أو نقص الفريون.'],
      ['حرارة الأسطح المكشوفة', 'وحدات خارجية تحت الشمس المباشرة دون تهوية كافية فيتكرر فصلها في الظهيرة.'],
    ],
    faq: [
      ['عندي أكثر من مكيف في البيت، هل يمكن تنظيفها كلها في زيارة واحدة؟', 'نعم، ننظف عدة مكيفات في زيارة واحدة، ونحدد عدد الفنيين ومدة العمل حسب عدد الوحدات ونوعها. اذكر لنا عددها وأنواعها عند التواصل لنوضح التكلفة والمدة المتوقعة.'],
      ['هل تخدمون الاستراحات في أطراف غرب الرياض؟', 'نعم، نصين ونظف مكيفات الاستراحات، وننصح بفحصها قبل الموسم إذا كانت متوقفة لفترة طويلة لتجنب الأعطال وقت الحاجة إليها.'],
      ['لماذا يضعف تبريد المكيف بعد العواصف الترابية؟', 'لأن الغبار يسد زعانف المكثف الخارجي والفلاتر فيقل التبادل الحراري. غالبًا يعود التبريد بعد تنظيف المكثف والفلاتر، وإذا لم يتحسن نفحص الفريون والكمبروسر.'],
      ['هل تخدمون الدرعية وعرقة؟', 'نعم، الدرعية وعرقة ضمن نطاق خدمتنا في غرب الرياض. تواصل معنا واذكر الحي لتحديد الموعد.'],
    ],
  },
  {
    slug: 'ac-services-south-riyadh',
    name: 'جنوب الرياض',
    title: 'صيانة وتنظيف مكيفات جنوب الرياض | الشفا والعزيزية | كول إير',
    description: 'صيانة وتنظيف مكيفات جنوب الرياض: الشفا، العزيزية، الدار البيضاء، بدر، المروة والحزم. إصلاح أعطال وشحن فريون للمنازل والورش والمستودعات. اتصل أو واتساب.',
    h1: 'صيانة وتنظيف مكيفات في جنوب الرياض',
    image: 'ac-freon-maintenance.webp',
    og: 'og-ac-freon-maintenance.jpg',
    imageAlt: 'فني يصلح مكيفًا ويفحص الفريون في منزل بجنوب الرياض',
    intro: 'يقدم <strong>كول إير</strong> خدمات صيانة وإصلاح وتنظيف المكيفات في أحياء جنوب الرياض، للمنازل والعمائر السكنية وكذلك الورش والمستودعات القريبة من المناطق الصناعية. نركز في الجنوب على التشخيص الدقيق وتوضيح التكلفة قبل العمل، لأن كثيرًا من الأجهزة تعمل منذ سنوات وتحتاج قرارًا واضحًا بين الإصلاح والاستبدال.',
    districts: ['الشفا', 'العزيزية', 'الدار البيضاء', 'بدر', 'المروة', 'الحزم', 'المنصورية', 'الدريهمية', 'الشميسي', 'عكاظ', 'الفيصلية', 'المصانع', 'طيبة', 'المناخ'],
    buildingsTitle: 'طبيعة المباني والمكيفات في جنوب الرياض',
    buildings: [
      'في أحياء الجنوب مثل الشفا والعزيزية وبدر والمروة كثير من المنازل الشعبية والعمائر السكنية، ويكثر فيها مكيف الشباك إلى جانب السبليت. هذه الأجهزة تعمل في ظروف قاسية، لذلك نهتم بتشخيص سبب العطل الحقيقي قبل استبدال أي قطعة.',
      'قرب بعض الأحياء من المناطق الصناعية والطرق الرئيسية يعني غبارًا ودخانًا أكثر يتراكم على المكثفات والفلاتر، فتتكرر مشكلات ضعف التبريد وارتفاع حرارة الضاغط، وتحتاج الأجهزة <a href="/ac-cleaning-riyadh/" class="text-accent font-bold hover:underline">تنظيفًا دوريًا أكثر تقاربًا</a>.',
      'كما نخدم الورش والمستودعات والمحلات التي تستخدم مكيفات دولابية أو سبليت بقدرات كبيرة، حيث تكون الصيانة الوقائية أقل تكلفة بكثير من توقف العمل بسبب عطل مفاجئ.',
    ],
    acTypes: ['مكيفات شباك', 'سبليت جداري', 'دولابي للمحلات والورش', 'أجهزة قديمة تحتاج تقييمًا قبل الإصلاح'],
    problems: [
      ['غبار ودخان المناطق الصناعية', 'طبقات أوساخ دهنية وغبار على المكثف والفلاتر تحتاج غسيلًا أعمق من التنظيف العادي.'],
      ['تلف الكابستور والمراوح', 'توقف الضاغط عن الإقلاع أو المروحة عن الدوران بسبب الحرارة والجهد الكهربائي، وهو عطل شائع وسريع الإصلاح غالبًا.'],
      ['تسريب مياه مكيفات الشباك', 'ميلان غير صحيح أو انسداد فتحة التصريف يسبب دخول الماء للداخل.'],
      ['قرار الإصلاح أو الاستبدال', 'أجهزة قديمة تتكرر أعطالها، ونوضح للعميل تكلفة الإصلاح مقابل الاستبدال بصراحة.'],
    ],
    faq: [
      ['المكيف يشتغل والمروحة تدور لكن الهواء حار، ما السبب؟', 'أكثر الأسباب شيوعًا هي تلف كابستور الضاغط أو نقص الفريون أو انسداد المكثف بالأوساخ. نحدد السبب بالفحص قبل استبدال أي قطعة، ونوضح التكلفة قبل الإصلاح.'],
      ['هل تخدمون الورش والمستودعات في جنوب الرياض؟', 'نعم، نصين وننظف مكيفات الورش والمستودعات والمحلات، ويمكن الاتفاق على زيارات دورية حسب عدد الوحدات وظروف التشغيل.'],
      ['هل تصلحون مكيفات الشباك القديمة؟', 'نعم، نصلح مكيفات الشباك وننظفها، وإذا كان العطل كبيرًا في جهاز قديم نوضح لك هل الإصلاح يستحق أم الأفضل الاستبدال.'],
      ['هل تغطون أحياء المنصورية والدريهمية والشميسي؟', 'نعم، هذه الأحياء ضمن نطاق خدمتنا في جنوب الرياض. تواصل معنا بالهاتف أو واتساب لتحديد الموعد.'],
    ],
  },
];

// الخدمات المرتبطة (روابط داخلية لصفحات الخدمات)
const SERVICES = [
  ['/air-conditioner-maintenance-riyadh/', 'صيانة مكيفات', 'تشخيص وإصلاح أعطال الكمبروسر والكابستور والمراوح وضعف التبريد'],
  ['/ac-cleaning-riyadh/', 'تنظيف وغسيل مكيفات', 'غسيل الفلاتر والمبخر والمكثف وتسليك التصريف مع حماية الأثاث'],
  ['/ac-freon-recharging-riyadh/', 'شحن فريون مكيفات', 'كشف التسريب وإصلاحه ثم الشحن حسب مواصفات الجهاز'],
  ['/ac-installation-riyadh/', 'فك وتركيب مكيفات', 'فك ونقل وتركيب السبليت مع الفاكيوم واختبار التشغيل'],
  ['/ac-copper-piping-riyadh/', 'تمديد نحاس مكيفات', 'تأسيس مواسير النحاس مع العزل واختبار الضغط'],
  ['/ac-sanitization-riyadh/', 'تعقيم مكيفات', 'إزالة الروائح والعفن من المبخر وحوض التصريف'],
];

// ---------------------------------------------------------------
// أدوات مساعدة
// ---------------------------------------------------------------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = (s) => s.replace(/<[^>]+>/g, '');
const waLink = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
const url = (a) => `${SITE}/${a.slug}/`;

const CHEVRON = '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>';
const PHONE_SVG = '<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>';
const WA_SVG = '<svg class="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-5.46-4.45-9.92-9.91-9.92zm5.78 14.01c-.24.68-1.4 1.26-1.92 1.33-.51.07-1.16.1-3.37-.81-2.83-1.17-4.66-4.06-4.8-4.25-.14-.19-1.15-1.53-1.15-2.92s.72-2.07.98-2.35c.26-.28.57-.35.76-.35.19 0 .38 0 .54.01.18.01.42-.07.65.48.24.58.82 2 .89 2.15.07.15.12.33.02.53-.1.2-.15.33-.3.51-.15.17-.32.39-.46.52-.15.15-.31.31-.13.62.18.31.8 1.32 1.72 2.14 1.18 1.05 2.17 1.38 2.48 1.53.31.15.49.13.67-.08.18-.21.78-.91.99-1.22.21-.31.42-.26.7-.15.28.11 1.78.84 2.09.99.31.15.51.23.59.36.08.13.08.76-.16 1.44z" /></svg>';
const CHECK = '<span class="w-5 h-5 rounded-full bg-cyan-light text-accent flex items-center justify-center"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg></span>';
const FAQ_ICON = '<svg class="faq-icon w-5 h-5 text-accent transition-transform duration-200 shrink-0 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>';

// ---------------------------------------------------------------
// قالب الهيدر والفوتر من صفحة من نحن (مع إزالة حالة "الصفحة النشطة")
// ---------------------------------------------------------------
function loadChrome() {
  const src = fs.readFileSync(path.join(ROOT, 'about-us', 'index.html'), 'utf8');
  const bodyStart = src.indexOf('<body');
  const mainStart = src.indexOf('<main id="main-content">');
  const mainEnd = src.indexOf('</main>') + '</main>'.length;
  let header = src.slice(bodyStart, mainStart);
  let footer = src.slice(mainEnd);
  header = header
    .replace('<a href="/about-us/" class="text-sm font-bold text-accent transition-colors py-2">', '<a href="/about-us/" class="text-sm font-semibold text-text hover:text-accent transition-colors py-2">')
    .replace('<a href="/about-us/" class="text-base font-bold text-accent transition-colors px-3 py-2 rounded-lg bg-surface">', '<a href="/about-us/" class="text-base font-semibold text-text hover:text-accent transition-colors px-3 py-2 rounded-lg hover:bg-surface">');
  footer = footer.replace('<a href="/about-us/" class="text-accent font-semibold transition-colors">', '<a href="/about-us/" class="hover:text-accent transition-colors">');
  if (header.includes('font-bold text-accent transition-colors') || footer.includes('text-accent font-semibold transition-colors">من نحن')) {
    throw new Error('لم تتم إزالة حالة الصفحة النشطة من القالب');
  }
  return { header, footer };
}

// ---------------------------------------------------------------
// البيانات المنظمة
// ---------------------------------------------------------------
function schema(a) {
  const u = url(a);
  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${u}#webpage`,
      url: u,
      name: a.title,
      description: a.description,
      inLanguage: 'ar',
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#business` },
      primaryImageOfPage: `${SITE}/assets/images/${a.og}`,
      breadcrumb: { '@id': `${u}#breadcrumb` },
      dateModified: TODAY,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${u}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE}/` },
        a.parent
          ? { '@type': 'ListItem', position: 2, name: a.parent.name, item: `${SITE}/${a.parent.slug}/` }
          : { '@type': 'ListItem', position: 2, name: 'أحياء الرياض', item: `${SITE}/#service-areas` },
        { '@type': 'ListItem', position: 3, name: `خدمات المكيفات في ${a.name}`, item: u },
      ],
    },
    {
      '@type': 'Service',
      '@id': `${u}#service`,
      name: `صيانة وتنظيف المكيفات في ${a.name}`,
      serviceType: 'صيانة وتنظيف وتركيب المكيفات',
      url: u,
      provider: { '@id': `${SITE}/#business` },
      areaServed: [
        { '@type': 'Place', name: a.name, containedInPlace: { '@type': 'City', name: 'الرياض' } },
        ...a.districts.map((d) => ({ '@type': 'Place', name: `حي ${d}، الرياض` })),
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `خدمات المكيفات في ${a.name}`,
        itemListElement: SERVICES.map(([href, name]) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: `${name} في ${a.name}`, url: `${SITE}${href}` },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${u}#faq`,
      mainEntity: a.faq.map(([q, ans]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: strip(ans) },
      })),
    },
  ];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

// ---------------------------------------------------------------
// الصفحة
// ---------------------------------------------------------------
function head(a, schemaJson = schema(a)) {
  const u = url(a);
  const img = `${SITE}/assets/images/${a.og}`;
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl" class="scroll-smooth">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>${esc(a.title)}</title>
    <meta name="description" content="${esc(a.description)}">
    <meta name="author" content="كول إير | Cool Air">
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
    <link rel="canonical" href="${u}">

    <meta property="og:type" content="website">
    <meta property="og:url" content="${u}">
    <meta property="og:title" content="${esc(a.title)}">
    <meta property="og:description" content="${esc(a.description)}">
    <meta property="og:image" content="${img}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:locale" content="ar_SA">
    <meta property="og:site_name" content="كول إير | Cool Air">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(a.title)}">
    <meta name="twitter:description" content="${esc(a.description)}">
    <meta name="twitter:image" content="${img}">

    <link rel="preload" href="/assets/fonts/cairo-700.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/fonts/cairo-400.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" type="image/webp" href="/assets/images/logo.webp">
    <link rel="stylesheet" href="/css/style.css">

    <!-- SCHEMA:START -->
<script type="application/ld+json">
${schemaJson}
</script>
<!-- SCHEMA:END -->
    <script src="https://panel.deraalharam.com/t.js" data-site="ce6f81811d8cc038" async></script>
</head>

`;
}

function main(a) {
  const wa = waLink(`السلام عليكم، أود الاستفسار عن خدمات المكيفات في ${a.name}.`);
  // روابط الأحياء التي لها صفحات خاصة (src/districts-data.js)
  const { DISTRICT_LINKS } = require('./districts-data.js');
  const others = a.siblings || AREAS.filter((o) => o.slug !== a.slug).map((o) => ({ slug: o.slug, label: `صيانة مكيفات ${o.name}` }));
  const chip = (d) => {
    const slug = DISTRICT_LINKS[d];
    return slug && slug !== a.slug
      ? `<li><a href="/${slug}/" class="block px-2.5 py-1 rounded-md bg-cyan-light border border-accent/20 text-accent-dark hover:text-accent transition-colors">حي ${d}</a></li>`
      : `<li class="px-2.5 py-1 rounded-md bg-surface border border-border">حي ${d}</li>`;
  };
  const parentCrumb = a.parent
    ? `<li><a href="/${a.parent.slug}/" class="hover:text-accent transition-colors">${a.parent.name}</a></li>`
    : '<li><a href="/#service-areas" class="hover:text-accent transition-colors">أحياء الرياض</a></li>';

  const breadcrumb = `
        <nav aria-label="مسار التنقل" class="bg-surface border-b border-border py-3">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <ol class="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted">
                    <li><a href="/" class="hover:text-accent transition-colors">الرئيسية</a></li>
                    <li aria-hidden="true" class="text-border">${CHEVRON}</li>
                    ${parentCrumb}
                    <li aria-hidden="true" class="text-border">${CHEVRON}</li>
                    <li aria-current="page" class="text-primary font-bold">${a.name}</li>
                </ol>
            </div>
        </nav>`;

  const hero = `
        <section id="hero" class="relative overflow-hidden bg-gradient-to-b from-surface via-white to-white py-14 sm:py-20 lg:py-24 border-b border-border/60">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                    <div class="lg:col-span-7 flex flex-col items-start text-right">
                        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-light border border-accent/20 text-accent-dark text-xs sm:text-sm font-semibold mb-6">
                            <span class="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                            خدمات المكيفات في ${a.name}
                        </div>
                        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-[1.3] tracking-tight mb-6 max-w-2xl">${a.h1}</h1>
                        <div class="p-5 rounded-card bg-cyan-light/30 border border-accent/20 mb-8 max-w-2xl">
                            <p class="text-base sm:text-lg text-text leading-relaxed">${a.intro}</p>
                        </div>
                        <div class="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
                            <a href="tel:${PHONE}" data-contact-phone data-track-event="area_hero_call"
                                class="w-full sm:w-auto inline-flex items-center justify-center gap-3 h-12 sm:h-13 px-8 rounded-xl bg-accent hover:bg-accent-dark text-white font-bold text-base transition-all duration-200 shadow-card hover:shadow-card-hover active:scale-95">
                                ${PHONE_SVG}<span>اتصل الآن: <span dir="ltr">${PHONE_DISPLAY}</span></span>
                            </a>
                            <a href="${wa}" data-contact-whatsapp data-track-event="area_hero_whatsapp"
                                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 sm:h-13 px-7 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-base transition-all duration-200 shadow-card hover:shadow-card-hover">
                                ${WA_SVG}<span>واتساب مباشر</span>
                            </a>
                        </div>
                        <div class="pt-6 border-t border-border/80 w-full flex flex-wrap gap-y-3 gap-x-6 sm:gap-x-8 text-xs sm:text-sm font-medium text-text">
                            <div class="flex items-center gap-2">${CHECK}<span>معاينة مجانية والأسعار من 150 ريال</span></div>
                            <div class="flex items-center gap-2">${CHECK}<span>خدمة 24 ساعة</span></div>
                            <div class="flex items-center gap-2">${CHECK}<span>ضمان حتى 5 شهور على الصيانة</span></div>
                            <div class="flex items-center gap-2">${CHECK}<span>سبليت ومخفي وشباك ومركزي</span></div>
                        </div>
                    </div>
                    <div class="lg:col-span-5 relative flex justify-center">
                        <div class="relative w-full max-w-lg rounded-card-lg overflow-hidden border border-border shadow-card bg-surface">
                            <img src="/assets/images/${a.image}" alt="${esc(a.imageAlt)}" width="600" height="450" fetchpriority="high"
                                class="w-full h-auto object-cover block aspect-4/3">
                        </div>
                    </div>
                </div>
            </div>
        </section>`;

  const districts = `
        <section id="districts" class="py-16 sm:py-20 bg-surface border-y border-border">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-10">
                    <span class="text-accent text-sm font-bold uppercase tracking-wider block mb-2">نطاق الخدمة</span>
                    <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4">${a.districtsHeading || `أحياء ${a.name} التي نخدمها`}</h2>
                    <p class="text-muted text-base sm:text-lg leading-relaxed">${a.districtsIntro || 'نقدم خدمات صيانة وتنظيف وتركيب المكيفات في الأحياء التالية، وإذا لم تجد حيّك في القائمة تواصل معنا وسنؤكد لك الموعد.'}</p>
                </div>
                <div class="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-card border border-border shadow-soft">
                    <ul class="flex flex-wrap justify-center gap-2 text-sm font-semibold text-text">
${a.districts.map((d) => `                        ${chip(d)}`).join('\n')}
                    </ul>
                </div>
            </div>
        </section>`;

  const buildings = `
        <section id="area-profile" class="py-16 sm:py-20 bg-white">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    <div class="lg:col-span-7">
                        <span class="text-accent text-sm font-bold uppercase tracking-wider block mb-2">لماذا تختلف الخدمة حسب المنطقة؟</span>
                        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-6">${a.buildingsTitle}</h2>
                        <div class="space-y-4 text-text text-base leading-relaxed">
${a.buildings.map((p) => `                            <p>${p}</p>`).join('\n')}
                        </div>
                    </div>
                    <div class="lg:col-span-5">
                        <div class="bg-surface p-6 sm:p-8 rounded-card-lg border border-border shadow-soft">
                            <h3 class="text-lg font-bold text-primary mb-4">أنواع المكيفات الأكثر انتشارًا في ${a.name}</h3>
                            <ul class="space-y-3 text-sm text-text">
${a.acTypes.map((t) => `                                <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"></span><span>${t}</span></li>`).join('\n')}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>`;

  const problems = `
        <section id="common-problems" class="py-16 sm:py-20 bg-surface border-y border-border">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-12">
                    <span class="text-accent text-sm font-bold uppercase tracking-wider block mb-2">من واقع العمل</span>
                    <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4">أعطال المكيفات الشائعة في ${a.name}</h2>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
${a.problems.map(([t, d]) => `                    <div class="bg-white p-6 rounded-card border border-border shadow-xs">
                        <h3 class="text-lg font-bold text-primary mb-2">${t}</h3>
                        <p class="text-sm text-muted leading-relaxed">${d}</p>
                    </div>`).join('\n')}
                </div>
            </div>
        </section>`;

  const services = `
        <section id="services" class="py-16 sm:py-20 bg-white">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-12">
                    <span class="text-accent text-sm font-bold uppercase tracking-wider block mb-2">خدماتنا</span>
                    <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4">خدمات المكيفات المتاحة في ${a.name}</h2>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
${SERVICES.map(([href, name, d]) => `                    <div class="p-6 rounded-card border border-border bg-surface text-right flex flex-col justify-between">
                        <div>
                            <h3 class="text-base font-bold text-primary mb-2">${name} في ${a.name}</h3>
                            <p class="text-xs text-muted leading-relaxed mb-4">${d}.</p>
                        </div>
                        <a href="${href}" class="text-xs font-bold text-accent hover:underline">تفاصيل خدمة ${name} ←</a>
                    </div>`).join('\n')}
                </div>
            </div>
        </section>`;

  const faq = `
        <section id="faq" class="py-16 sm:py-20 bg-surface border-y border-border">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-12">
                    <span class="text-accent text-sm font-bold uppercase tracking-wider block mb-2">إجابات واضحة</span>
                    <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4">أسئلة شائعة عن خدمات المكيفات في ${a.name}</h2>
                </div>
                <div class="max-w-3xl mx-auto space-y-3">
${a.faq.map(([q, ans]) => `                    <div class="faq-item border border-border rounded-xl bg-white overflow-hidden transition-colors">
                        <button type="button" class="faq-trigger w-full flex items-center justify-between p-5 text-right font-bold text-primary hover:text-accent focus:outline-hidden transition-colors" aria-expanded="false">
                            <span class="text-base sm:text-lg">${q}</span>
                            ${FAQ_ICON}
                        </button>
                        <div class="faq-panel hidden max-h-0 overflow-hidden transition-all duration-200">
                            <div class="p-5 pt-0 text-muted text-sm leading-relaxed border-t border-border/40">${ans}</div>
                        </div>
                    </div>`).join('\n')}
                </div>
            </div>
        </section>`;

  const otherAreas = `
        <section class="py-14 sm:py-18 bg-white">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-10">
                    <h2 class="text-2xl sm:text-3xl font-bold text-primary mb-3">${a.otherHeading || 'خدمات المكيفات في مناطق الرياض الأخرى'}</h2>
                </div>
                <div class="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
${others.map((o) => `                    <a href="/${o.slug}/" class="px-5 py-3 rounded-xl border border-border bg-surface text-sm font-bold text-primary hover:text-accent transition-colors">${o.label}</a>`).join('\n')}
                </div>
            </div>
        </section>`;

  const cta = `
        <section class="py-18 sm:py-24 bg-primary text-white text-center relative overflow-hidden">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="max-w-2xl mx-auto">
                    <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold mb-5 text-white">تحتاج فني مكيفات في ${a.name}؟</h2>
                    <p class="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">اذكر لنا الحي ونوع المكيف والمشكلة، وسنوضح لك نطاق العمل والتكلفة ونحدد موعد الزيارة.</p>
                    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="tel:${PHONE}" data-contact-phone data-track-event="area_final_call"
                            class="w-full sm:w-auto inline-flex items-center justify-center gap-3 h-13 px-8 rounded-xl bg-accent hover:bg-accent-dark text-white font-bold text-base transition-all shadow-card hover:shadow-card-hover active:scale-95">
                            ${PHONE_SVG}<span>اتصل الآن: <span dir="ltr">${PHONE_DISPLAY}</span></span>
                        </a>
                        <a href="${wa}" data-contact-whatsapp data-track-event="area_final_whatsapp"
                            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-13 px-8 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-base transition-all shadow-card hover:shadow-card-hover">
                            ${WA_SVG}<span>محادثة واتساب: <span dir="ltr">${PHONE_DISPLAY}</span></span>
                        </a>
                    </div>
                </div>
            </div>
        </section>`;

  return `    <main id="main-content">
${breadcrumb}
${hero}
${districts}
${buildings}
${problems}
${services}
${faq}
${otherAreas}
${cta}

    </main>`;
}

// ---------------------------------------------------------------
function writePage(slug, html) {
  const dir = path.join(ROOT, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
  console.log('✔', slug, `(${(html.length / 1024).toFixed(0)}KB)`);
}

if (require.main === module) {
  const { header, footer } = loadChrome();
  for (const a of AREAS) writePage(a.slug, head(a) + header + main(a) + footer);
}

module.exports = {
  AREAS, SERVICES, SITE, PHONE, PHONE_DISPLAY, TODAY,
  esc, strip, waLink, loadChrome, head, main, writePage,
  CHEVRON, PHONE_SVG, WA_SVG, CHECK, FAQ_ICON,
};
