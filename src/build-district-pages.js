/**
 * مولّد صفحات الأحياء — كلها داخل مجلد /areas/
 * التشغيل: node src/build-district-pages.js   (ثم node src/build-area-pages.js لتحديث روابط الأحياء في صفحات المناطق)
 * البيانات في src/districts-data.js
 * ينشئ أيضًا صفحة فهرس /areas/ تجمع المناطق والأحياء.
 */
const K = require('./build-area-pages.js');
const { DISTRICTS } = require('./districts-data.js');

const HUB = {
  slug: 'areas',
  name: 'أحياء الرياض',
  title: 'صيانة مكيفات في أحياء الرياض | كل المناطق والأحياء | كول اير',
  description: 'خدمات صيانة وتنظيف وتركيب المكيفات في أحياء الرياض: شمال وشرق ووسط وغرب وجنوب الرياض، مع صفحات خاصة لأحياء النرجس والملقا والياسمين وحطين والعقيق والعارض وقرطبة.',
  og: 'og-hero-ac-technician.jpg',
};
const hubUrl = `${K.SITE}/${HUB.slug}/`;

function hubSchema() {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage', '@id': `${hubUrl}#webpage`, url: hubUrl, name: HUB.title, description: HUB.description,
        inLanguage: 'ar-SA', isPartOf: { '@id': `${K.SITE}/#website` }, about: { '@id': `${K.SITE}/#business` },
        dateModified: K.TODAY, breadcrumb: { '@id': `${hubUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${hubUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${K.SITE}/` },
          { '@type': 'ListItem', position: 2, name: HUB.name, item: hubUrl },
        ],
      },
      {
        '@type': 'ItemList', '@id': `${hubUrl}#list`,
        itemListElement: [...K.AREAS, ...DISTRICTS].map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${K.SITE}/${p.slug}/`, name: p.name })),
      },
    ],
  }, null, 2);
}

function hubMain() {
  const card = (a) => {
    const own = DISTRICTS.filter((d) => d.parent.slug === a.slug);
    return `
                    <div class="p-6 rounded-card border border-border bg-white shadow-soft text-right">
                        <h2 class="text-xl font-bold text-primary mb-3"><a href="/${a.slug}/" class="hover:text-accent transition-colors">صيانة مكيفات ${a.name}</a></h2>
                        ${own.length ? `<ul class="flex flex-wrap gap-2 text-sm font-semibold mb-4">
${own.map((d) => `                            <li><a href="/${d.slug}/" class="block px-2.5 py-1 rounded-md bg-cyan-light border border-accent/20 text-accent-dark hover:text-accent transition-colors">مكيفات ${d.name}</a></li>`).join('\n')}
                        </ul>` : ''}
                        <p class="text-xs text-muted leading-relaxed mb-4">${a.districts.slice(0, 8).map((n) => `حي ${n}`).join('، ')}...</p>
                        <a href="/${a.slug}/" class="text-xs font-bold text-accent hover:underline">كل أحياء ${a.name} ←</a>
                    </div>`;
  };
  return `    <main id="main-content">

        <nav aria-label="مسار التنقل" class="bg-surface border-b border-border py-3">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <ol class="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted">
                    <li><a href="/" class="hover:text-accent transition-colors">الرئيسية</a></li>
                    <li aria-hidden="true" class="text-border">${K.CHEVRON}</li>
                    <li aria-current="page" class="text-primary font-bold">${HUB.name}</li>
                </ol>
            </div>
        </nav>

        <section class="py-14 sm:py-20 bg-surface border-b border-border">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-12">
                    <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-[1.3] tracking-tight mb-6">صيانة مكيفات في أحياء الرياض</h1>
                    <p class="text-muted text-base sm:text-lg leading-relaxed">نغطي مناطق الرياض الخمس بخدمات صيانة وتنظيف وتركيب المكيفات. اختر منطقتك أو حيّك لمعرفة طبيعة المباني والأعطال الشائعة فيها، وإذا لم تجد حيّك تواصل معنا وسنؤكد لك الموعد.</p>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-container mx-auto">
${K.AREAS.map(card).join('\n')}
                </div>
            </div>
        </section>

        <section class="py-18 sm:py-24 bg-primary text-white text-center relative overflow-hidden">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="max-w-2xl mx-auto">
                    <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold mb-5 text-white">تحتاج فني مكيفات في حيّك؟</h2>
                    <p class="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">اذكر لنا الحي ونوع المكيف والمشكلة، وسنوضح لك نطاق العمل والتكلفة ونحدد موعد الزيارة.</p>
                    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="tel:${K.PHONE}" data-contact-phone data-track-event="areas_hub_call"
                            class="w-full sm:w-auto inline-flex items-center justify-center gap-3 h-13 px-8 rounded-xl bg-accent hover:bg-accent-dark text-white font-bold text-base transition-all shadow-card hover:shadow-card-hover active:scale-95">
                            ${K.PHONE_SVG}<span>اتصل الآن: <span dir="ltr">${K.PHONE_DISPLAY}</span></span>
                        </a>
                        <a href="${K.waLink('السلام عليكم، أود الاستفسار عن خدمات المكيفات في حيّي بالرياض.')}" data-contact-whatsapp data-track-event="areas_hub_whatsapp"
                            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-13 px-8 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-base transition-all shadow-card hover:shadow-card-hover">
                            ${K.WA_SVG}<span>محادثة واتساب: <span dir="ltr">${K.PHONE_DISPLAY}</span></span>
                        </a>
                    </div>
                </div>
            </div>
        </section>

    </main>`;
}

if (require.main === module) {
  const { header, footer } = K.loadChrome();
  for (const d of DISTRICTS) {
    const siblings = [
      { slug: d.parent.slug, label: `خدمات المكيفات في ${d.parent.name}` },
      ...DISTRICTS.filter((o) => o.slug !== d.slug).map((o) => ({ slug: o.slug, label: `مكيفات ${o.name}` })),
      { slug: HUB.slug, label: 'كل أحياء الرياض' },
    ];
    const page = { ...d, siblings, otherHeading: 'خدمات المكيفات في أحياء أخرى' };
    K.writePage(d.slug, K.head(page) + header + K.main(page) + footer);
  }
  K.writePage(HUB.slug, K.head(HUB, hubSchema()) + header + hubMain() + footer);
}
