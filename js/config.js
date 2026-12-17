/**
 * Cool Air Configuration
 * إعدادات موقع كول إير لخدمات المكيفات بالرياض
 *
 * تنبيه: لا يتم وضع أرقام وهمية أو عناوين غير حقيقية أو تقييمات مفبركة.
 * تفعيل الروابط والأزرار يتم ديناميكيًا فقط عند إدخال البيانات المعتمدة هنا.
 */

const SITE_CONFIG = {
  // اسم النشاط التجاري
  brandName: 'Cool Air',
  brandNameAr: 'كول إير',
  tagline: 'خدمات التكييف والمكيفات في الرياض',

  // النطاق الجغرافي
  city: 'الرياض',
  country: 'المملكة العربية السعودية',
  coverageNote: 'نخدم أحياء شمال وشرق وغرب ووسط وجنوب الرياض، ونحدد موعد الزيارة فور تواصلك.',

  // بيانات الاتصال الفعلية
  contact: {
    phone: '+966558577619',   // رقم الاتصال المعتمد بالصيغة الدولية (يعمل من داخل وخارج المملكة)
    whatsapp: '966558577619',   // رقم واتساب بصيغة دولية صالحة لمحادثات واتساب
    displayPhone: '0558577619', // صيغة العرض للمستخدم
    email: 'info@coolairriyadh.com',
    address: 'الرياض، المملكة العربية السعودية',
  },

  // إعدادات التقييمات وآراء العملاء وأزرار الاتصال
  features: {
    showTestimonials: false, // إذا كانت false، يُعرض بديل احترافي لمعايير الجودة والالتزام المهني
    enableCallButtons: true, // تفعيل أزرار الاتصال المباشر
    enableWhatsAppButtons: true, // تفعيل أزرار واتساب المباشرة
  },

  // أحياء الرياض المؤكدة أو المقترحة للتحقق عند الطلب
  serviceDistricts: [
    { name: 'النرجس', region: 'شمال الرياض' },
    { name: 'الملقا', region: 'شمال الرياض' },
    { name: 'الياسمين', region: 'شمال الرياض' },
    { name: 'العارض', region: 'شمال الرياض' },
    { name: 'الصحافة', region: 'شمال الرياض' },
    { name: 'حطين', region: 'شمال الرياض' },
    { name: 'العقيق', region: 'شمال الرياض' },
    { name: 'قرطبة', region: 'شرق الرياض' },
    { name: 'اليرموك', region: 'شرق الرياض' },
    { name: 'الحمراء', region: 'شرق الرياض' }
  ],

  // خدمات المكيفات الأساسية ومساراتها المستقبلية المخططة
  services: [
    {
      id: 'cleaning',
      title: 'تنظيف المكيفات',
      slug: 'ac-cleaning-riyadh',
      targetPath: '/ac-cleaning-riyadh/',
      shortDesc: 'تنظيف المكيفات وإزالة الأتربة المتراكمة وفق نوع الوحدة وحالتها، مع العناية بالفلاتر والأجزاء المناسبة للتنظيف.',
      icon: 'sparkles'
    },
    {
      id: 'maintenance',
      title: 'صيانة وإصلاح المكيفات',
      slug: 'air-conditioner-maintenance-riyadh',
      targetPath: '/air-conditioner-maintenance-riyadh/',
      shortDesc: 'فحص مشكلات التشغيل وضعف التبريد والأعطال الكهربائية أو الميكانيكية، وتحديد الإجراء المناسب بعد التشخيص.',
      icon: 'wrench'
    },
    {
      id: 'sanitization',
      title: 'تعقيم وغسيل المكيفات',
      slug: 'ac-sanitization-riyadh',
      targetPath: '/ac-sanitization-riyadh/',
      shortDesc: 'تعقيم المبخر وحوض التصريف ومجاري الهواء لإزالة الروائح والعفن، بمواد آمنة ومتوافقة مع تعليمات المصنع.',
      icon: 'shield-check'
    },
    {
      id: 'freon',
      title: 'شحن فريون المكيفات',
      slug: 'ac-freon-recharging-riyadh',
      targetPath: '/ac-freon-recharging-riyadh/',
      shortDesc: 'فحص أداء التبريد والتحقق من احتمال وجود تسرب، ثم تحديد الحاجة إلى الإصلاح وشحن وسيط التبريد المناسب وفق مواصفات الجهاز.',
      icon: 'gauge'
    },
    {
      id: 'copper',
      title: 'تمديد نحاس المكيفات',
      slug: 'ac-copper-piping-riyadh',
      targetPath: '/ac-copper-piping-riyadh/',
      shortDesc: 'تنفيذ تمديدات مواسير النحاس المناسبة لنوع المكيف ومتطلبات التركيب، مع مراعاة العزل والتوصيلات واختبارات العمل اللازمة.',
      icon: 'git-commit'
    },
    {
      id: 'installation',
      title: 'تركيب وفك المكيفات',
      slug: 'ac-installation-riyadh',
      targetPath: '/ac-installation-riyadh/',
      shortDesc: 'تركيب المكيفات أو فكها وإعادة تركيبها وفق مواصفات الجهاز ومتطلبات الموقع، مع التحقق من التوصيلات والتشغيل.',
      icon: 'box'
    }
  ],

  // تتبع التحويلات والإحصاءات (جاهزة للربط فور إدخال المعرفات المعتمدة)
  analytics: {
    gtmId: '',  // مثال: 'GTM-XXXXXXX'
    ga4Id: '',  // مثال: 'G-XXXXXXXXXX'
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SITE_CONFIG;
}
