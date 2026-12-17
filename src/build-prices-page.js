/**
 * صفحة أسعار صيانة المكيفات بالرياض — /ac-maintenance-prices-riyadh/
 * تشغيل: node src/build-prices-page.js
 *
 * المعلومات المؤكدة من صاحب النشاط (2026-12-11) ولا يُضاف غيرها بدون تأكيده:
 *   الأسعار تبدأ من 150 ريال، المعاينة مجانية، السعر النهائي بعد المعاينة،
 *   الخدمة 24 ساعة، الضمان حسب العمل ويصل إلى 5 شهور على الصيانة.
 */
const K = require('./build-area-pages.js');
const { SITE, PHONE, PHONE_DISPLAY, strip, waLink, CHEVRON, PHONE_SVG, WA_SVG, CHECK, FAQ_ICON } = K;

const A = (href, t) => `<a href="${href}" class="text-accent font-bold hover:underline">${t}</a>`;

const PAGE = {
  slug: 'ac-maintenance-prices-riyadh',
  name: 'أسعار صيانة المكيفات',
  title: 'أسعار صيانة المكيفات بالرياض | تبدأ من 150 ريال | كول اير',
  description: 'أسعار صيانة المكيفات بالرياض تبدأ من 150 ريال والمعاينة مجانية. اعرف ما الذي يحدد سعر التنظيف والتصليح والتركيب والفريون قبل أن تطلب الخدمة.',
  h1: 'أسعار صيانة المكيفات بالرياض',
  og: 'og-hero-ac-technician.jpg',
  // الخدمة، الرابط، ما يحدد السعر، ما يفيدنا لتقديره
  rows: [
    ['صيانة وتصليح الأعطال', '/air-conditioner-maintenance-riyadh/', 'نوع العطل وقطعة الغيار المطلوبة', 'وصف المشكلة ومقطع قصير للمكيف'],
    ['تنظيف وغسيل المكيف', '/ac-cleaning-riyadh/', 'نوع المكيف وعدد الوحدات ودرجة الاتساخ', 'العدد والنوع وآخر مرة تنظيف'],
    ['شحن الفريون', '/ac-freon-recharging-riyadh/', 'نوع الغاز والكمية ووجود تسريب', 'صورة ملصق الوحدة الخارجية'],
    ['فك وتركيب ونقل', '/ac-installation-riyadh/', 'المسافة والارتفاع وطول النحاس', 'الحي والدور ومكان الوحدة الخارجية'],
    ['تمديد وتأسيس النحاس', '/ac-copper-piping-riyadh/', 'طول المسار ومقاس المواسير وعدد الوحدات', 'مخطط أو صور المكان'],
    ['صيانة المركزي والكاسيت والمخفي', '/central-ac-maintenance-riyadh/', 'قدرة الجهاز وسهولة الوصول إليه', 'نوع المبنى وعدد الوحدات'],
  ],
  factors: [
    ['قطع الغيار', 'تغيير كابستور يختلف كثيرًا عن تغيير موتور أو كمبروسر. نوضح سعر القطعة وأجرة العمل قبل التركيب.'],
    ['نوع المكيف وقدرته', 'السبليت الجداري أسهل في الوصول من المخفي فوق الجبس أو الكاسيت أو وحدات المركزي على السطح.'],
    ['عدد الوحدات', 'اذكر كل المكيفات التي تريد خدمتها، لأن نطاق الزيارة يتغير مع العدد.'],
    ['مكان الوحدة الخارجية', 'وحدة على واجهة مرتفعة أو في منور ضيق تحتاج وقتًا وتجهيزًا أكثر من وحدة على سطح مفتوح.'],
    ['وجود تسريب فريون', 'إصلاح التسريب عمل مستقل عن الشحن، ويختلف حسب مكانه في المواسير أو الوحدة.'],
    ['حالة المكيف', 'الإهمال الطويل قد يضيف تنظيفًا عميقًا أو معالجة صدأ أو استبدال عزل.'],
  ],
  steps: [
    ['أرسل التفاصيل', 'اذكر الحي ونوع المكيف وعدد الوحدات والمشكلة عبر الهاتف أو واتساب.'],
    ['معاينة مجانية', 'يفحص الفني المكيف ويحدد سبب العطل.'],
    ['سعر واضح', 'نخبرك بالسعر النهائي وما يشمله قبل بدء أي عمل.'],
    ['التنفيذ والضمان', 'بعد موافقتك ننفذ العمل ونوضح مدة الضمان حسب نوعه.'],
  ],
  faq: [
    ['كم سعر صيانة المكيف في الرياض؟', 'أسعار كول إير تبدأ من 150 ريال. السعر النهائي يعتمد على نوع العطل والمكيف وقطع الغيار، ونحدده بعد معاينة مجانية وقبل بدء العمل.'],
    ['هل المعاينة مجانية فعلًا؟', 'نعم، المعاينة مجانية. يفحص الفني المكيف ويوضح لك العطل والسعر، ويبدأ العمل بعد موافقتك.'],
    ['كم سعر شحن فريون المكيف في الرياض؟', 'يعتمد على نوع الغاز والكمية ووجود تسريب، والأسعار تبدأ من 150 ريال. نفحص التسريب أولًا لأن الشحن فوقه لا يدوم.'],
    ['لماذا لا تعطونني السعر النهائي بالهاتف؟', 'لأن نفس العرض له أكثر من سبب. ضعف التبريد مثلًا قد يكون اتساخًا أو كابستور أو تسريبًا، ولكل منها تكلفة مختلفة.'],
    ['هل يوجد ضمان على الصيانة؟', 'نعم، يختلف الضمان حسب نوع العمل ويصل إلى 5 شهور على أعمال الصيانة، ونوضح مدته قبل التنفيذ.'],
    ['هل يتغير السعر بعد الموافقة عليه؟', 'نتفق على السعر قبل البدء. وإذا ظهر عطل آخر أثناء العمل نتوقف ونشرحه لك، ولا ننفذ أي إضافة قبل موافقتك.'],
  ],
};
const url = `${SITE}/${PAGE.slug}/`;

function schema() {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: PAGE.title, description: PAGE.description,
        inLanguage: 'ar-SA', isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#business` },
        dateModified: K.TODAY, breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'خدماتنا', item: `${SITE}/our-services/` },
          { '@type': 'ListItem', position: 3, name: PAGE.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage', '@id': `${url}#faq`,
        mainEntity: PAGE.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })),
      },
    ],
  }, null, 2);
}

function main() {
  const wa = waLink('السلام عليكم، أود معرفة سعر صيانة المكيف في الرياض. الحي: ... نوع المكيف: ... المشكلة: ...');
  const buttons = (ev) => `
                        <a href="tel:${PHONE}" data-contact-phone data-track-event="${ev}_call"
                            class="w-full sm:w-auto inline-flex items-center justify-center gap-3 h-13 px-8 rounded-xl bg-accent hover:bg-accent-dark text-white font-bold text-base transition-all shadow-card hover:shadow-card-hover active:scale-95">
                            ${PHONE_SVG}<span>اتصل الآن: <span dir="ltr">${PHONE_DISPLAY}</span></span>
                        </a>
                        <a href="${wa}" data-contact-whatsapp data-track-event="${ev}_whatsapp"
                            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-13 px-8 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-base transition-all shadow-card hover:shadow-card-hover">
                            ${WA_SVG}<span>اسأل عن السعر بالواتساب</span>
                        </a>`;
  return `    <main id="main-content">

        <nav aria-label="مسار التنقل" class="bg-surface border-b border-border py-3">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <ol class="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted">
                    <li><a href="/" class="hover:text-accent transition-colors">الرئيسية</a></li>
                    <li aria-hidden="true" class="text-border">${CHEVRON}</li>
                    <li><a href="/our-services/" class="hover:text-accent transition-colors">خدماتنا</a></li>
                    <li aria-hidden="true" class="text-border">${CHEVRON}</li>
                    <li aria-current="page" class="text-primary font-bold">${PAGE.name}</li>
                </ol>
            </div>
        </nav>

        <section id="hero" class="py-14 sm:py-20 bg-gradient-to-b from-surface via-white to-white border-b border-border/60">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center">
                    <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-[1.3] tracking-tight mb-6">${PAGE.h1}</h1>
                    <p class="text-text text-base sm:text-lg leading-relaxed mb-8">تبدأ أسعار خدمات <strong>كول إير</strong> من <strong>150 ريال</strong>، و<strong>المعاينة مجانية</strong>. السعر النهائي يختلف حسب العطل ونوع المكيف وقطع الغيار، ونخبرك به بعد المعاينة وقبل بدء أي عمل.</p>
                    <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">${buttons('prices_hero')}
                    </div>
                    <div class="flex flex-wrap justify-center gap-y-3 gap-x-6 text-xs sm:text-sm font-medium text-text">
                        <div class="flex items-center gap-2">${CHECK}<span>معاينة مجانية</span></div>
                        <div class="flex items-center gap-2">${CHECK}<span>السعر قبل بدء العمل</span></div>
                        <div class="flex items-center gap-2">${CHECK}<span>خدمة 24 ساعة</span></div>
                        <div class="flex items-center gap-2">${CHECK}<span>ضمان حتى 5 شهور على الصيانة</span></div>
                    </div>
                </div>
            </div>
        </section>

        <section id="services-prices" class="py-16 sm:py-20 bg-white">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-10">
                    <h2 class="text-2xl sm:text-3xl font-bold text-primary mb-4">ما الذي يحدد سعر كل خدمة؟</h2>
                    <p class="text-muted text-base leading-relaxed">أرسل لنا المعلومات الموجودة في العمود الأخير، وسنعطيك فكرة أدق قبل الزيارة.</p>
                </div>
                <div class="max-w-5xl mx-auto overflow-x-auto bg-white rounded-card border border-border shadow-soft">
                    <table class="w-full text-sm text-right">
                        <thead class="bg-cyan-light/30 text-primary">
                            <tr><th class="p-4 font-bold">الخدمة</th><th class="p-4 font-bold">يتحدد السعر حسب</th><th class="p-4 font-bold">أرسل لنا</th></tr>
                        </thead>
                        <tbody class="text-text">
${PAGE.rows.map(([n, href, by, need]) => `                            <tr class="border-t border-border"><td class="p-4">${A(href, n)}</td><td class="p-4">${by}</td><td class="p-4 text-muted">${need}</td></tr>`).join('\n')}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <section id="factors" class="py-16 sm:py-20 bg-surface border-y border-border">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-10">
                    <h2 class="text-2xl sm:text-3xl font-bold text-primary mb-4">6 عوامل تغيّر سعر صيانة المكيف</h2>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
${PAGE.factors.map(([h, p]) => `                    <div class="p-6 rounded-card border border-border bg-white shadow-soft">
                        <h3 class="text-lg font-bold text-primary mb-2">${h}</h3>
                        <p class="text-sm text-muted leading-relaxed">${p}</p>
                    </div>`).join('\n')}
                </div>
            </div>
        </section>

        <section id="save" class="py-16 sm:py-20 bg-white">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto">
                    <h2 class="text-2xl sm:text-3xl font-bold text-primary mb-4">كيف تدفع أقل على صيانة مكيفك؟</h2>
                    <ul class="list-disc text-muted text-base leading-relaxed mb-6" style="padding-inline-start:1.25rem">
                        <li>اغسل الفلتر بنفسك كل أسبوعين في الصيف. الفلتر المسدود يرهق الكمبروسر ويرفع فاتورة الكهرباء.</li>
                        <li>اطلب الفحص قبل الصيف، قبل أن يتحول عطل صغير إلى توقف كامل.</li>
                        <li>لا تشحن الفريون قبل فحص التسريب، حتى لا تدفع مرتين. التفاصيل في ${A('/ac-freon-recharging-riyadh/', 'شحن وتعبئة الفريون بالرياض')}.</li>
                        <li>إذا كان المكيف قديمًا وعطله في الكمبروسر، قارن سعر الإصلاح بسعر مكيف جديد قبل أن تقرر.</li>
                    </ul>
                    <p class="text-muted text-base leading-relaxed">وقبل أن تختار أرخص عرض، اقرأ ${A('/blog/choose-best-ac-company-riyadh/', 'كيف تختار أفضل شركة صيانة مكيفات بالرياض')}.</p>
                </div>
            </div>
        </section>

        <section id="steps" class="py-16 sm:py-20 bg-surface border-y border-border">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-10">
                    <h2 class="text-2xl sm:text-3xl font-bold text-primary mb-4">كيف تعرف السعر النهائي؟</h2>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
${PAGE.steps.map(([h, p], i) => `                    <div class="p-6 rounded-card border border-border bg-white shadow-soft">
                        <span class="text-accent text-xl font-bold block mb-2">${i + 1}</span>
                        <h3 class="text-lg font-bold text-primary mb-2">${h}</h3>
                        <p class="text-sm text-muted leading-relaxed">${p}</p>
                    </div>`).join('\n')}
                </div>
            </div>
        </section>

        <section id="faq" class="py-16 sm:py-20 bg-white">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-12">
                    <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4">أسئلة شائعة عن أسعار صيانة المكيفات</h2>
                </div>
                <div class="max-w-3xl mx-auto space-y-3">
${PAGE.faq.map(([q, ans]) => `                    <div class="faq-item border border-border rounded-xl bg-white overflow-hidden transition-colors">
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
        </section>

        <section class="py-18 sm:py-24 bg-primary text-white text-center relative overflow-hidden">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="max-w-2xl mx-auto">
                    <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold mb-5 text-white">اعرف سعر صيانة مكيفك</h2>
                    <p class="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">اذكر الحي ونوع المكيف والمشكلة، ونحدد معك موعد المعاينة المجانية.</p>
                    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">${buttons('prices_final')}
                    </div>
                </div>
            </div>
        </section>

    </main>`;
}

if (require.main === module) {
  const { header, footer } = K.loadChrome();
  K.writePage(PAGE.slug, K.head(PAGE, schema()) + header + main() + footer);
}

module.exports = { PAGE };
