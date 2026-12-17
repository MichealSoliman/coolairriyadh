/**
 * صفحة حاسبة قدرة المكيف (BTU) — /ac-btu-calculator-riyadh/
 * تشغيل: node src/build-calculator-page.js
 *
 * منطق الحساب متسق مع جدول مقال /blog/how-to-choose-ac-capacity-btu/:
 *   الأساس 1000 وحدة لكل م² (10 م² → 12 ألف، 16 → 18 ألف، 24 → 24 ألف، 30 → 30 ألف)
 *   + 15% دور أخير، + 10% نوافذ غربية/واسعة، + 15% سقف عالٍ، + 15% مطبخ/أجهزة كثيرة
 *   + 600 وحدة لكل شخص فوق شخصين، ثم التقريب لأقرب مقاس قياسي أعلى.
 */
const K = require('./build-area-pages.js');
const { SITE, PHONE, PHONE_DISPLAY, esc, strip, waLink, CHEVRON, PHONE_SVG, WA_SVG, FAQ_ICON } = K;

const PAGE = {
  slug: 'ac-btu-calculator-riyadh',
  name: 'حاسبة قدرة المكيف',
  title: 'حاسبة قدرة المكيف BTU | كم وحدة تحتاج غرفتك؟ | كول اير',
  description: 'احسب قدرة المكيف المناسبة لغرفتك بالوحدة BTU والطن حسب المساحة والدور الأخير والنوافذ وعدد الأشخاص في مناخ الرياض. حاسبة مجانية مع جدول تقريبي.',
  h1: 'حاسبة قدرة المكيف: كم وحدة BTU تحتاج غرفتك في الرياض؟',
  og: 'og-ac-copper-installation.jpg',
  faq: [
    ['كيف أحسب قدرة المكيف المناسبة لغرفتي؟', 'اضرب طول الغرفة في عرضها لتعرف المساحة بالمتر المربع. في مناخ الرياض نحسب تقريبًا 1,000 وحدة BTU لكل متر مربع، ثم نزيد إذا كانت الغرفة في الدور الأخير أو بها نوافذ غربية أو يجلس فيها أشخاص كثيرون، ونختار المقاس المتوفر المناسب.'],
    ['كم وحدة مكيف تحتاج غرفة 4×4؟', 'غرفة 4×4 مساحتها 16 م² وتحتاج تقريبًا 18,000 وحدة. إذا كانت في الدور الأخير أو بها نوافذ غربية واسعة فالأنسب غالبًا 24,000 وحدة.'],
    ['كم وحدة مكيف تحتاج غرفة 3×4؟', 'غرفة 3×4 مساحتها 12 م² وتحتاج غالبًا 18,000 وحدة في الرياض. قد يكفي 12,000 وحدة إذا كانت الغرفة محمية من الشمس وفي دور غير أخير.'],
    ['كم وحدة مكيف تحتاج غرفة 5×5 أو 4×6؟', 'غرفة 4×6 (24 م²) تحتاج تقريبًا 24,000 وحدة، وغرفة 5×5 (25 م²) تحتاج نحو 30,000 وحدة. مع الدور الأخير أو كثرة الأشخاص تحتاج الغرفتان غالبًا 30,000 وحدة.'],
    ['كم طن يساوي 18 ألف وحدة؟', 'كل 12,000 وحدة تساوي طنًا واحدًا تقريبًا، فالمكيف 18,000 وحدة يساوي طنًا ونصف، و24,000 وحدة يساوي طنين.'],
    ['هل نتيجة الحاسبة نهائية؟', 'لا، الحاسبة تقريبية للغرف السكنية. العزل وارتفاع السقف ونوع الزجاج واتجاه الغرفة تؤثر على الحمل الفعلي، لذلك ننصح بالمعاينة قبل شراء المكيف، خاصة للمجالس والصالات الكبيرة.'],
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
          { '@type': 'ListItem', position: 2, name: 'تركيب المكيفات', item: `${SITE}/ac-installation-riyadh/` },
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

const field = 'w-full h-12 px-4 rounded-xl border border-border bg-surface text-text focus:border-accent focus:ring-1 focus:ring-accent transition-colors text-sm';
const label = 'block text-sm font-bold text-primary mb-2';

function main() {
  const wa = waLink('السلام عليكم، أحتاج معرفة قدرة المكيف المناسبة لغرف بيتي في الرياض.');
  const select = (id, lbl, opts) => `
                            <div>
                                <label for="${id}" class="${label}">${lbl}</label>
                                <select id="${id}" class="${field}">
${opts.map(([v, t], i) => `                                    <option value="${v}"${i === 0 ? ' selected' : ''}>${t}</option>`).join('\n')}
                                </select>
                            </div>`;

  const TABLE_ROWS = [
    ['3×3', '9 م²', '12,000 وحدة (طن)', '18,000 وحدة'],
    ['3×4', '12 م²', '18,000 وحدة (طن ونصف)', '18,000 وحدة'],
    ['4×4', '16 م²', '18,000 وحدة', '24,000 وحدة'],
    ['4×5', '20 م²', '24,000 وحدة (طنين)', '24,000 وحدة'],
    ['5×5', '25 م²', '30,000 وحدة', '30,000 وحدة'],
    ['5×6', '30 م²', '30,000 وحدة', '36,000 وحدة أو وحدتين'],
    ['6×7 فأكثر', '42 م²+', 'دولابي أو مخفي أو أكثر من وحدة', 'معاينة مطلوبة'],
  ];

  return `    <main id="main-content">

        <nav aria-label="مسار التنقل" class="bg-surface border-b border-border py-3">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <ol class="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted">
                    <li><a href="/" class="hover:text-accent transition-colors">الرئيسية</a></li>
                    <li aria-hidden="true" class="text-border">${CHEVRON}</li>
                    <li><a href="/ac-installation-riyadh/" class="hover:text-accent transition-colors">تركيب المكيفات</a></li>
                    <li aria-hidden="true" class="text-border">${CHEVRON}</li>
                    <li aria-current="page" class="text-primary font-bold">${PAGE.name}</li>
                </ol>
            </div>
        </nav>

        <section id="calculator" class="py-14 sm:py-20 bg-gradient-to-b from-surface via-white to-white border-b border-border/60">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-10">
                    <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-[1.3] tracking-tight mb-6">${PAGE.h1}</h1>
                    <p class="text-muted text-base sm:text-lg leading-relaxed">أدخل مقاسات الغرفة وظروفها، وتعطيك الحاسبة القدرة التقريبية بالوحدة (BTU) وبالطن، مع أقرب مقاس مكيف متوفر في السوق. الحساب مبني على مناخ الرياض الحار.</p>
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-start">
                    <form id="btu-form" class="lg:col-span-7 bg-white p-6 sm:p-8 rounded-card border border-border shadow-soft" novalidate>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label for="room-length" class="${label}">طول الغرفة (متر)</label>
                                <input type="number" id="room-length" inputmode="decimal" min="1" max="30" step="0.1" value="4" class="${field} text-left font-mono" dir="ltr">
                            </div>
                            <div>
                                <label for="room-width" class="${label}">عرض الغرفة (متر)</label>
                                <input type="number" id="room-width" inputmode="decimal" min="1" max="30" step="0.1" value="4" class="${field} text-left font-mono" dir="ltr">
                            </div>
${select('room-floor', 'موقع الغرفة', [['0', 'دور أرضي أو متكرر'], ['0.15', 'دور أخير / ملحق سطح']])}
${select('room-sun', 'النوافذ والشمس', [['0', 'نوافذ عادية أو شمالية'], ['0.10', 'نوافذ غربية أو واجهة زجاج كبيرة']])}
${select('room-ceiling', 'ارتفاع السقف', [['0', 'عادي (حتى 3 متر)'], ['0.15', 'عالٍ (أكثر من 3 متر)']])}
${select('room-use', 'استخدام الغرفة', [['0', 'غرفة نوم / مكتب / صالة'], ['0.15', 'مطبخ أو غرفة بها أجهزة كثيرة']])}
                            <div>
                                <label for="room-people" class="${label}">عدد الأشخاص عادةً</label>
                                <input type="number" id="room-people" inputmode="numeric" min="1" max="40" step="1" value="2" class="${field} text-left font-mono" dir="ltr">
                            </div>
                        </div>
                        <button type="submit" class="mt-6 w-full inline-flex items-center justify-center h-13 px-8 rounded-xl bg-accent hover:bg-accent-dark text-white font-bold text-base transition-all shadow-card hover:shadow-card-hover active:scale-95">احسب قدرة المكيف</button>
                    </form>

                    <div class="lg:col-span-5 bg-white p-6 sm:p-8 rounded-card border border-accent/20 shadow-soft text-center" aria-live="polite">
                        <span class="text-accent text-sm font-bold block mb-2">النتيجة التقريبية</span>
                        <p class="text-muted text-sm mb-2">مساحة الغرفة: <strong id="out-area" class="text-primary">16 م²</strong></p>
                        <p class="text-muted text-sm mb-6">الحمل المحسوب: <strong id="out-btu" class="text-primary" dir="ltr">16,000 BTU</strong></p>
                        <p class="text-sm font-bold text-primary mb-2">المقاس المقترح</p>
                        <p id="out-size" class="text-3xl sm:text-4xl font-extrabold text-accent mb-2">18,000 وحدة</p>
                        <p id="out-ton" class="text-muted text-sm mb-6">طن ونصف تقريبًا</p>
                        <p id="out-note" class="text-xs text-muted leading-relaxed p-4 rounded-xl bg-cyan-light/30 border border-accent/20">مكيف سبليت جداري يناسب هذه المساحة غالبًا.</p>
                        <a href="${wa}" data-contact-whatsapp data-track-event="calculator_whatsapp"
                            class="mt-6 w-full inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm transition-all">
                            ${WA_SVG}<span>اطلب معاينة لتأكيد القدرة</span>
                        </a>
                    </div>
                </div>
                <p class="max-w-3xl mx-auto text-center text-xs text-muted leading-relaxed mt-6">النتيجة تقريبية للغرف السكنية ولا تغني عن المعاينة. العزل ونوع الزجاج واتجاه المبنى قد تغير الحمل الفعلي.</p>
            </div>
        </section>

        <section id="how" class="py-16 sm:py-20 bg-white">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto">
                    <h2 class="text-2xl sm:text-3xl font-bold text-primary mb-4">كيف تحسب الحاسبة قدرة المكيف؟</h2>
                    <p class="text-muted text-base leading-relaxed mb-4">نبدأ بمساحة الغرفة (الطول × العرض) ونضربها في 1,000 وحدة BTU لكل متر مربع، وهو تقدير مناسب لصيف الرياض الذي تتجاوز فيه الحرارة 45 درجة. ثم نضيف نسبة لكل عامل يرفع الحمل الحراري:</p>
                    <ul class="list-disc text-muted text-base leading-relaxed mb-4" style="padding-inline-start:1.25rem">
                        <li><strong class="text-primary">الدور الأخير:</strong> +15% بسبب حرارة السطح المعرض للشمس.</li>
                        <li><strong class="text-primary">النوافذ الغربية أو الزجاج الكبير:</strong> +10% بسبب شمس العصر.</li>
                        <li><strong class="text-primary">السقف العالي:</strong> +15% لأن حجم الهواء أكبر.</li>
                        <li><strong class="text-primary">المطبخ أو الأجهزة الكثيرة:</strong> +15%.</li>
                        <li><strong class="text-primary">الأشخاص:</strong> نحو 600 وحدة لكل شخص فوق شخصين.</li>
                    </ul>
                    <p class="text-muted text-base leading-relaxed">بعد ذلك نختار المقاس المتوفر المناسب للناتج: حتى 10,000 وحدة يكفي مكيف 12,000، وحتى 16,000 مكيف 18,000، وحتى 24,000 مكيف 24,000، وحتى 30,000 مكيف 30,000، وفوق ذلك 36,000 أو أكثر من وحدة. نترك هامشًا في المقاسات الصغيرة لأن ظهيرة الرياض أقسى من متوسط الحساب. لمعرفة التفاصيل وأخطاء الاختيار الشائعة اقرأ: <a href="/blog/how-to-choose-ac-capacity-btu/" class="text-accent font-bold hover:underline">كيف تختار قدرة المكيف المناسبة لغرفتك؟</a></p>
                </div>
            </div>
        </section>

        <section id="table" class="py-16 sm:py-20 bg-surface border-y border-border">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-10">
                    <h2 class="text-2xl sm:text-3xl font-bold text-primary mb-4">جدول قدرة المكيف حسب مقاس الغرفة</h2>
                    <p class="text-muted text-base leading-relaxed">قيم تقريبية لغرفة سكنية في الرياض بسقف عادي.</p>
                </div>
                <div class="max-w-4xl mx-auto overflow-x-auto bg-white rounded-card border border-border shadow-soft">
                    <table class="w-full text-sm text-right">
                        <thead class="bg-cyan-light/30 text-primary">
                            <tr><th class="p-4 font-bold">مقاس الغرفة</th><th class="p-4 font-bold">المساحة</th><th class="p-4 font-bold">دور متكرر</th><th class="p-4 font-bold">دور أخير أو نوافذ غربية</th></tr>
                        </thead>
                        <tbody class="text-text">
${TABLE_ROWS.map((r) => `                            <tr class="border-t border-border">${r.map((c, i) => `<td class="p-4${i === 0 ? ' font-bold text-primary' : ''}">${c}</td>`).join('')}</tr>`).join('\n')}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <section id="next" class="py-16 sm:py-20 bg-white">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-10">
                    <h2 class="text-2xl sm:text-3xl font-bold text-primary mb-4">بعد ما تعرف القدرة المناسبة</h2>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    <a href="/ac-installation-riyadh/" class="p-6 rounded-card border border-border bg-surface text-right hover:border-accent/40 hover:shadow-soft transition-all">
                        <h3 class="text-lg font-bold text-primary mb-2">فك وتركيب مكيفات بالرياض</h3>
                        <p class="text-xs text-muted leading-relaxed">تركيب سبليت وشباك بتثبيت صحيح وتفريغ هواء الدائرة قبل التشغيل.</p>
                    </a>
                    <a href="/ac-copper-piping-riyadh/" class="p-6 rounded-card border border-border bg-surface text-right hover:border-accent/40 hover:shadow-soft transition-all">
                        <h3 class="text-lg font-bold text-primary mb-2">تأسيس وتمديد نحاس المكيفات</h3>
                        <p class="text-xs text-muted leading-relaxed">مقاس مواسير النحاس يعتمد على قدرة الجهاز، فحددها قبل التأسيس.</p>
                    </a>
                    <a href="/blog/split-vs-concealed-ac-comparison/" class="p-6 rounded-card border border-border bg-surface text-right hover:border-accent/40 hover:shadow-soft transition-all">
                        <h3 class="text-lg font-bold text-primary mb-2">سبليت أم مخفي كونسيلد؟</h3>
                        <p class="text-xs text-muted leading-relaxed">للمجالس والصالات الكبيرة قارن بين الأنواع قبل الشراء.</p>
                    </a>
                </div>
            </div>
        </section>

        <section id="faq" class="py-16 sm:py-20 bg-surface border-y border-border">
            <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-3xl mx-auto text-center mb-12">
                    <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4">أسئلة شائعة عن قدرة المكيف</h2>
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
                    <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold mb-5 text-white">محتار في اختيار المكيف المناسب؟</h2>
                    <p class="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">نعاين الغرف ونقترح القدرة والنوع المناسب لكل غرفة قبل الشراء، ثم نركب المكيف بالطريقة الصحيحة.</p>
                    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="tel:${PHONE}" data-contact-phone data-track-event="calculator_final_call"
                            class="w-full sm:w-auto inline-flex items-center justify-center gap-3 h-13 px-8 rounded-xl bg-accent hover:bg-accent-dark text-white font-bold text-base transition-all shadow-card hover:shadow-card-hover active:scale-95">
                            ${PHONE_SVG}<span>اتصل الآن: <span dir="ltr">${PHONE_DISPLAY}</span></span>
                        </a>
                        <a href="${wa}" data-contact-whatsapp data-track-event="calculator_final_whatsapp"
                            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-13 px-8 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-base transition-all shadow-card hover:shadow-card-hover">
                            ${WA_SVG}<span>محادثة واتساب: <span dir="ltr">${PHONE_DISPLAY}</span></span>
                        </a>
                    </div>
                </div>
            </div>
        </section>

    </main>
<script>
(function () {
  var f = document.getElementById('btu-form');
  if (!f) return;
  // [أقصى حمل, المقاس] متسق مع جدول المقال: حتى 10 م² → 12 ألف، 10-16 → 18 ألف، 16-24 → 24 ألف، 24-30 → 30 ألف
  var SIZES = [[10000, 12000], [16000, 18000], [24000, 24000], [30000, 30000], [36000, 36000]];
  var TONS = { 12000: 'طن واحد تقريبًا', 18000: 'طن ونصف تقريبًا', 24000: 'طنين تقريبًا', 30000: 'طنين ونصف تقريبًا', 36000: '3 طن تقريبًا' };
  function num(id, d) { var v = parseFloat(document.getElementById(id).value); return isFinite(v) && v > 0 ? v : d; }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function calc() {
    var area = num('room-length', 4) * num('room-width', 4);
    var pct = 0;
    ['room-floor', 'room-sun', 'room-ceiling', 'room-use'].forEach(function (id) { pct += parseFloat(document.getElementById(id).value) || 0; });
    var people = Math.round(num('room-people', 2));
    var btu = area * 1000 * (1 + pct) + Math.max(0, people - 2) * 600;
    var size = null;
    for (var i = 0; i < SIZES.length; i++) { if (btu <= SIZES[i][0]) { size = SIZES[i][1]; break; } }
    document.getElementById('out-area').textContent = (Math.round(area * 10) / 10) + ' م²';
    document.getElementById('out-btu').textContent = fmt(btu) + ' BTU';
    var note;
    if (size) {
      document.getElementById('out-size').textContent = fmt(size) + ' وحدة';
      document.getElementById('out-ton').textContent = TONS[size];
      note = size <= 24000 ? 'مكيف سبليت جداري يناسب هذه المساحة غالبًا.' : 'يناسبها سبليت جداري كبير أو دولابي، أو مكيف مخفي للتوزيع الأفضل.';
    } else {
      var units = Math.ceil(btu / 24000);
      document.getElementById('out-size').textContent = fmt(btu) + ' وحدة+';
      document.getElementById('out-ton').textContent = 'نحو ' + (Math.round(btu / 12000 * 2) / 2) + ' طن';
      note = 'المساحة كبيرة: الأنسب مكيف مخفي (كونسيلد) أو دولابي أو ' + units + ' وحدات سبليت موزعة. ننصح بالمعاينة.';
    }
    document.getElementById('out-note').textContent = note;
  }
  f.addEventListener('submit', function (e) { e.preventDefault(); calc(); });
  f.addEventListener('input', calc);
  f.addEventListener('change', calc);
  calc();
})();
</script>`;
}

if (require.main === module) {
  const { header, footer } = K.loadChrome();
  K.writePage(PAGE.slug, K.head(PAGE, schema()) + header + main() + footer);
}

module.exports = { PAGE };
