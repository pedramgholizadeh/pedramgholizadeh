import { businesses } from '@/data/businesses';
import { businessLogos } from '@/data/logos.generated';
import { collaborations } from '@/data/collaborations';
import { experience } from '@/data/experience';
import { navigation, type NavItem } from '@/data/navigation';
import { profile } from '@/data/profile';
import { repositories } from '@/data/repositories';
import { skillGroups } from '@/data/skills';
import { socialLinks } from '@/data/social';
import { copy } from '@/i18n/copy';
import type { Locale, LocalizedData } from '@/i18n/types';

type TranslatedLocale = Exclude<Locale, 'en'>;

type MonthName =
  | 'January'
  | 'February'
  | 'March'
  | 'April'
  | 'May'
  | 'June'
  | 'July'
  | 'August'
  | 'September'
  | 'October'
  | 'November'
  | 'December';

type NavLabelKey =
  | 'home'
  | 'about'
  | 'journey'
  | 'built'
  | 'together'
  | 'openSource'
  | 'contact';

const navLabelKeys: Record<NavItem['id'], NavLabelKey> = {
  hero: 'home',
  about: 'about',
  experience: 'journey',
  businesses: 'built',
  collaborations: 'together',
  github: 'openSource',
  contact: 'contact',
};

const profileTexts: Record<
  TranslatedLocale,
  {
    roles: Record<string, string>;
    introduction: string;
    about: string[];
    philosophy: { title: string; body: string };
    statLabels: [string, string];
    location: string;
    birthMonth: string;
  }
> = {
  fa: {
    roles: {
      'Creative Developer': 'توسعهدهنده خلاق',
      'Backend Architect': 'معمار بکاند',
      'Technical Lead': 'سرپرست فنی',
    },
    introduction:
      'من سیستم‌ها، محصولات و ایده‌هایی می‌سازم که مسائل پیچیده را به تجربه‌های معنادار تبدیل می‌کنند.',
    about: [
      'من توسعه‌ای خلاق هستم که عاشق خلق راهحل‌های نوآورانه‌ای است که تأثیر واقعی بر زندگی مردم دارند؛ همواره به دنبال چالش‌های تازه و یادگیری فناوری‌های روز برای تحقق ایده‌ها هستم.',
      'من به متن باز باور دارم، به آزادی اینترنت متعهدم و از آزادی بیان دفاع می‌کنم.',
    ],
    philosophy: {
      title: 'مهندسی با تخیل.',
      body: 'بهترین کارها جایی شکل می‌گیرند که تفکر دقیق سیستمی با آزادی آزمایش روبهرو می‌شود. برای معماریای که دوام داشته باشد، رابط‌های کاملاً سنجیده و فناوری‌ایی که باز بماند، اهمیت قائلم.',
    },
    statLabels: ['سال سابقه کار', 'پروژه در سراسر جهان'],
    location: 'ایران',
    birthMonth: 'دسامبر',
  },
  ar: {
    roles: {
      'Creative Developer': 'مطوّر إبداعي',
      'Backend Architect': 'مهندس معماري النظم الخلفية',
      'Technical Lead': 'قائد تقني',
    },
    introduction: 'أبني أنظمةً ومنتجاتٍ وأفكارًا تحوّل المشكلات المعقّدة إلى تجارب ذات معنى.',
    about: [
      'أنا مطوّر إبداعي شغوف بصنع حلول مبتكرة تُحدث أثرًا حقيقيًا في حياة الناس، وأسعى دائمًا إلى تحديات جديدة وتعلّم أحدث التقنيات لتحويل الأفكار إلى واقع.',
      'أؤمن بشدة بالمصادر المفتوحة، وأكرّس جهدي لحرية الإنترنت ولحرية التعبير.',
    ],
    philosophy: {
      title: 'هندسةٌ بخيالٍ.',
      body: 'أفضل الأعمال تولد حيث يلتقي التفكير النظمي الصارم بحرية التجريب. أهتم ببنية تدوم، وواجهات مصمّمة بعناية، وتقنيات تبقى مفتوحة.',
    },
    statLabels: ['سنة خبرة', 'مشروع حول العالم'],
    location: 'إيران',
    birthMonth: 'ديسمبر',
  },
  tr: {
    roles: {
      'Creative Developer': 'Yaratıcı Geliştirici',
      'Backend Architect': 'Arka Uç Mimarı',
      'Technical Lead': 'Teknik Lider',
    },
    introduction:
      'Karmaşık problemleri anlamlı deneyimlere dönüştüren sistemler, ürünler ve fikirler inşa ediyorum.',
    about: [
      'İnsanların hayatında gerçek bir fark yaratan yenilikçi çözümler üretmeye tutkun yaratıcı bir geliştiriciyim; fikirleri hayata geçirmek için sürekli yeni zorlukların ve güncel teknolojilerin peşindeyim.',
      'Açık kaynağa güçlü şekilde inanıyorum; internet özgürlüğüne ve özgür ifadeye bağlıyım.',
    ],
    philosophy: {
      title: 'Hayal gücüyle mühendislik.',
      body: 'En iyi işler, titiz sistem düşüncesinin deney özgürlüğüyle buluştuğu yerde ortaya çıkar. Kalıcı mimari, özenle tasarlanmış arayüzler ve açık kalan teknolojiler benim için önemli.',
    },
    statLabels: ['yıllık deneyim', 'dünya çapında proje'],
    location: 'İran',
    birthMonth: 'Aralık',
  },
};

const monthNames: Record<TranslatedLocale, Record<MonthName, string>> = {
  fa: {
    January: 'ژانویه',
    February: 'فوریه',
    March: 'مارس',
    April: 'آوریل',
    May: 'مه',
    June: 'ژوئن',
    July: 'ژوئیه',
    August: 'اوت',
    September: 'سپتامبر',
    October: 'اکتبر',
    November: 'نوامبر',
    December: 'دسامبر',
  },
  ar: {
    January: 'يناير',
    February: 'فبراير',
    March: 'مارس',
    April: 'أبريل',
    May: 'مايو',
    June: 'يونيو',
    July: 'يوليو',
    August: 'أغسطس',
    September: 'سبتمبر',
    October: 'أكتوبر',
    November: 'نوفمبر',
    December: 'ديسمبر',
  },
  tr: {
    January: 'Ocak',
    February: 'Şubat',
    March: 'Mart',
    April: 'Nisan',
    May: 'Mayıs',
    June: 'Haziran',
    July: 'Temmuz',
    August: 'Ağustos',
    September: 'Eylül',
    October: 'Ekim',
    November: 'Kasım',
    December: 'Aralık',
  },
};

const experienceRoles: Record<TranslatedLocale, Record<string, string>> = {
  fa: {
    'Project Manager': 'مدیر پروژه',
    'Co-Founder, Tech Lead': 'همبنیانگذار، سرپرست فنی',
    'Senior Developer': 'توسعهدهنده ارشد',
    'Content Specialist': 'کارشناس محتوا',
    'SEO Specialist': 'کارشناس SEO',
    'Tech Lead, Developer': 'سرپرست فنی، توسعهدهنده',
    'WordPress Developer': 'توسعهدهنده WordPress',
    'Co-Founder, Developer': 'همبنیانگذار، توسعهدهنده',
    'Web Developer': 'توسعهدهنده وب',
    'Website Manager': 'مدیر وبسایت',
  },
  ar: {
    'Project Manager': 'مدير المشروع',
    'Co-Founder, Tech Lead': 'مؤسس مشارك، قائد تقني',
    'Senior Developer': 'مطوّر أول',
    'Content Specialist': 'أخصائي محتوى',
    'SEO Specialist': 'أخصائي SEO',
    'Tech Lead, Developer': 'قائد تقني، مطوّر',
    'WordPress Developer': 'مطوّر WordPress',
    'Co-Founder, Developer': 'مؤسس مشارك، مطوّر',
    'Web Developer': 'مطوّر ويب',
    'Website Manager': 'مدير الموقع',
  },
  tr: {
    'Project Manager': 'Proje Yöneticisi',
    'Co-Founder, Tech Lead': 'Kurucu Ortak, Teknik Lider',
    'Senior Developer': 'Kıdemli Geliştirici',
    'Content Specialist': 'İçerik Uzmanı',
    'SEO Specialist': 'SEO Uzmanı',
    'Tech Lead, Developer': 'Teknik Lider, Geliştirici',
    'WordPress Developer': 'WordPress Geliştiricisi',
    'Co-Founder, Developer': 'Kurucu Ortak, Geliştirici',
    'Web Developer': 'Web Geliştiricisi',
    'Website Manager': 'Site Yöneticisi',
  },
};

const presentLabels: Record<TranslatedLocale, string> = {
  fa: 'اکنون',
  ar: 'الحالي',
  tr: 'Devam ediyor',
};

const skillTexts: Record<
  TranslatedLocale,
  { titles: Record<string, string>; descriptions: Record<string, string>; skills: Record<string, string> }
> = {
  fa: {
    titles: {
      'Backend & Architecture': 'بکاند و معماری',
      'The Wider Toolbox': 'ابزارهای گسترده‌تر',
    },
    descriptions: {
      'PHP is home turf. Frameworks, APIs, data stores, and the architecture underneath it all.':
        'PHP قلمرو من است. چارچوب‌ها، APIها، مخازن داده و معماری زیرین آنها.',
      'Content, deployment, and infrastructure — the things that keep a product alive after launch.':
        'محتوا، استقرار و زیرساخت — چیزهایی که محصول را بعد از عرضه زنده نگه می‌دارند.',
    },
    skills: {
      'Telegram Bots': 'ربات‌های Telegram',
      'CRM Architecture': 'معماری CRM',
      'CMS Development': 'توسعه CMS',
      'Technical SEO': 'SEO فنی',
      'Content Strategy': 'استراتژی محتوا',
      'JavaScript Libraries': 'کتابخانه‌های JavaScript',
      'WordPress Plugin Development': 'توسعه افزونه WordPress',
      'WordPress Theme Development': 'توسعه قالب WordPress',
    },
  },
  ar: {
    titles: {
      'Backend & Architecture': 'الخلفية والمعمارية',
      'The Wider Toolbox': 'مجموعة الأدوات الأوسع',
    },
    descriptions: {
      'PHP is home turf. Frameworks, APIs, data stores, and the architecture underneath it all.':
        'PHP هي أرضي المعتادة. أطر العمل وواجهات البرمجة ومخازن البيانات والبنية التي تحتها.',
      'Content, deployment, and infrastructure — the things that keep a product alive after launch.':
        'المحتوى والنشر والبنية التحتية — ما يُبقي المنتج حيًّا بعد الإطلاق.',
    },
    skills: {
      'Telegram Bots': 'بوتات Telegram',
      'CRM Architecture': 'معمارية CRM',
      'CMS Development': 'تطوير CMS',
      'Technical SEO': 'SEO تقني',
      'Content Strategy': 'استراتيجية المحتوى',
      'JavaScript Libraries': 'مكتبات JavaScript',
      'WordPress Plugin Development': 'تطوير إضافات WordPress',
      'WordPress Theme Development': 'تطوير قوالب WordPress',
    },
  },
  tr: {
    titles: {
      'Backend & Architecture': 'Arka Uç ve Mimari',
      'The Wider Toolbox': 'Daha Geniş Araç Kutusu',
    },
    descriptions: {
      'PHP is home turf. Frameworks, APIs, data stores, and the architecture underneath it all.':
        'PHP benim saham. Framework’ler, API’ler, veri depoları ve tüm bunların altındaki mimari.',
      'Content, deployment, and infrastructure — the things that keep a product alive after launch.':
        'İçerik, dağıtım ve altyapı — ürünü lansman sonrası ayakta tutan şeyler.',
    },
    skills: {
      'Telegram Bots': 'Telegram bot’ları',
      'CRM Architecture': 'CRM mimarisi',
      'CMS Development': 'CMS geliştirme',
      'Technical SEO': 'Teknik SEO',
      'Content Strategy': 'İçerik stratejisi',
      'JavaScript Libraries': 'JavaScript kütüphaneleri',
      'WordPress Plugin Development': 'WordPress eklenti geliştirme',
      'WordPress Theme Development': 'WordPress tema geliştirme',
    },
  },
};

const businessDescriptions: Record<TranslatedLocale, Record<string, string>> = {
  fa: {
    webiro: 'آژانس خلاق طراحی سایت، توسعه، سئو و رشد دیجیتال.',
    webirox: 'اکستند وبیرو: دستیار هوش مصنوعی برای کسب‌وکارها.',
    'webiro-cms': 'فراتر از وردپرس؛ نصب ساده و لایسنس مقرون به صرفه.',
    lahze: 'شبکه اجتماعی برای اشتراک لحظات شیرین زندگی و ماندگار کردن آن‌ها.',
  },
  ar: {
    webiro: 'وكالة إبداعية لتصميم المواقع والتطوير وتحسين محركات البحث والنمو الرقمي.',
    webirox: 'امتداد Webiro: مساعد ذكاء اصطناعي للشركات.',
    'webiro-cms': 'ما وراء WordPress: تثبيت بسيط وترخيص مناسب التكلفة.',
    lahze: 'شبكة اجتماعية لمشاركة اللحظات الجميلة من الحياة وحفظها إلى الأبد.',
  },
  tr: {
    webiro: 'Web tasarım, geliştirme, SEO ve dijital büyüme için yaratıcı ajans.',
    webirox: 'Webiro uzantısı: işletmeler için yapay zekâ asistanı.',
    'webiro-cms': 'WordPress ötesi: kolay kurulum ve uygun lisans.',
    lahze: 'Hayatın tatlı anlarını paylaşmak ve sonsuza dek saklamak için sosyal ağ.',
  },
};

const collaborationTexts: Record<
  TranslatedLocale,
  {
    names: Record<string, string>;
    descriptions: Record<string, string>;
    roles: Record<string, string>;
    technologies: Record<string, string>;
  }
> = {
  fa: {
    names: { varizup: 'VarizUp', altabir: 'Altabir' },
    descriptions: {
      varizup: 'حل مشکل پرداخت کارت به کارت در varizup.ir.',
      altabir: 'سرویس تعبیر خواب با هوش مصنوعی.',
    },
    roles: {
      'Android app development, backend development and mentoring.':
        'توسعه اپلیکیشن اندروید، بکاند و منتورینگ.',
      'Android app development.': 'توسعه اپلیکیشن اندروید.',
    },
    technologies: {
      Android: 'اندروید',
      Backend: 'بکاند',
      Mentoring: 'منتورینگ',
      AI: 'هوش مصنوعی',
    },
  },
  ar: {
    names: { varizup: 'VarizUp', altabir: 'Altabir' },
    descriptions: {
      varizup: 'حل مشكلة الدفع من بطاقة إلى بطاقة على varizup.ir.',
      altabir: 'خدمة تفسير الأحلام بالذكاء الاصطناعي.',
    },
    roles: {
      'Android app development, backend development and mentoring.':
        'تطوير تطبيق أندرويد، تطوير الواجهة الخلفية والإرشاد.',
      'Android app development.': 'تطوير تطبيق أندرويد.',
    },
    technologies: {
      Android: 'أندرويد',
      Backend: 'الواجهة الخلفية',
      Mentoring: 'الإرشاد',
      AI: 'الذكاء الاصطناعي',
    },
  },
  tr: {
    names: { varizup: 'VarizUp', altabir: 'Altabir' },
    descriptions: {
      varizup: 'varizup.ir üzerinde karttan karta ödeme çözümü.',
      altabir: 'Yapay zekâ destekli rüya yorumlama servisi.',
    },
    roles: {
      'Android app development, backend development and mentoring.':
        'Android uygulama geliştirme, arka uç geliştirme ve mentorluk.',
      'Android app development.': 'Android uygulama geliştirme.',
    },
    technologies: {
      Android: 'Android',
      Backend: 'Arka uç',
      Mentoring: 'Mentorluk',
      AI: 'Yapay zekâ',
    },
  },
};

const repositoryDescriptions: Record<TranslatedLocale, Record<string, string>> = {
  fa: {
    'curated-skills':
      'مجموعه‌ای گزیده از مهارت‌ها، ابزارها و گردش کارهای عامل هوش مصنوعی که شخصاً استفاده و توصیه میکنم.',
    'borogame-macos':
      'کلاینت macOS بومی Apple Silicon برای سرویس پخش بازی Borogame، ساختهشده بر پایه Moonlight.',
    'ai-agentic-video-studio':
      'استودیوی ویرایش ویدیوی هوش مصنوعی محلی که سبک یک ویدیوی مرجع را یاد میگیرد، با زیرنویسهای فارسی کلمه به کلمه.',
    build123d: 'آزمایشهای مدلسازی و اسکریپتنویسی CAD پارامتریک با build123d.',
    'vibefarsiui-plus': 'اجزا و ابزارهای رابط کاربری فارسی محور برای ساخت سریعتر رابطها.',
    'himym-rewatch': 'راهنمای قسمتها برای تماشای دوباره How I Met Your Mother.',
    PayViro: 'سرویس درگاه برای پرداختها.',
    'hamkar-chrome': 'افزونه Chrome: دستیار Hamkar.',
    'cf-tunnel-wizard-script': 'اسکریپت راهنما برای تنظیم تونلهای Cloudflare.',
  },
  ar: {
    'curated-skills':
      'مجموعة مختارة من مهارات وكلاء الذكاء الاصطناعي والأدوات وسير العمل التي أستخدمها وأنصح بها شخصيًا.',
    'borogame-macos':
      'عميل macOS أصلي لجهاز Apple Silicon لخدمة بثّ الألعاب Borogame، مبني على Moonlight.',
    'ai-agentic-video-studio':
      'استوديو تحرير فيديو بالذكاء الاصطناعي يعمل محليًا ويتعلّم أسلوب فيديو مرجعي، مع ترجمة فارسية كلمة بكلمة.',
    build123d: 'تجارب النمذجة والسكربتة البارامترية CAD باستخدام build123d.',
    'vibefarsiui-plus': 'مكوّنات وأدوات واجهات مستخدم باللغة الفارسية لبناء واجهات أسرع.',
    'himym-rewatch': 'دليل الحلقات لإعادة مشاهدة How I Met Your Mother.',
    PayViro: 'خدمة بوابة للمدفوعات.',
    'hamkar-chrome': 'إضافة Chrome: مساعد Hamkar.',
    'cf-tunnel-wizard-script': 'سكربت معالج لإعداد أنفاق Cloudflare.',
  },
  tr: {
    'curated-skills':
      'Kişisel olarak kullandığım ve önerdiğim AI ajan becerileri, araçları ve iş akışlarından oluşan seçilmiş koleksiyon.',
    'borogame-macos':
      'Borogame oyun yayın hizmeti için Apple Silicon üzerinde yerel macOS istemcisi, Moonlight ile geliştirildi.',
    'ai-agentic-video-studio':
      'Referans bir videonun stilini öğrenen yerel yapay zekâ video düzenleme stüdyosu; kelime kelime Farsça altyazılarla.',
    build123d: 'build123d ile parametrik CAD modelleme ve betik yazma denemeleri.',
    'vibefarsiui-plus': 'Daha hızlı arayüzler için Farsça öncelikli UI bileşenleri ve araçları.',
    'himym-rewatch': 'How I Met Your Mother’ı yeniden izlemek için bölüm rehberi.',
    PayViro: 'Ödemeler için geçit hizmeti.',
    'hamkar-chrome': 'Chrome uzantısı: Hamkar asistanı.',
    'cf-tunnel-wizard-script': 'Cloudflare tünellerini kurmak için sihirbaz betiği.',
  },
};

const monthPattern =
  /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/g;

function buildLocalizedData(locale: TranslatedLocale): LocalizedData {
  const text = profileTexts[locale];
  const months = monthNames[locale];

  return {
    navigation: navigation.map((item) => ({
      ...item,
      label: copy[locale].nav[navLabelKeys[item.id]],
    })),
    profile: {
      roles: profile.roles.map((role) => text.roles[role] ?? role),
      introduction: text.introduction,
      about: [...text.about],
      philosophy: { ...text.philosophy },
      stats: profile.stats.map((stat, index) => ({
        value: stat.value,
        label: text.statLabels[index] ?? stat.label,
      })),
      location: text.location,
      birthDate: profile.birthDate.replace(monthPattern, (name) => months[name as MonthName] ?? name),
    },
    experience: experience.map((entry) => ({
      ...entry,
      role: experienceRoles[locale][entry.role] ?? entry.role,
      period:
        entry.period === 'Present'
          ? presentLabels[locale]
          : entry.period.replace(monthPattern, (name) => months[name as MonthName] ?? name),
    })),
    skillGroups: skillGroups.map((group) => ({
      ...group,
      title: skillTexts[locale].titles[group.title] ?? group.title,
      description: skillTexts[locale].descriptions[group.description] ?? group.description,
      skills: group.skills.map((skill) => ({
        ...skill,
        name: skillTexts[locale].skills[skill.name] ?? skill.name,
      })),
    })),
    businesses: businesses.map((business) => ({
      ...business,
      description: businessDescriptions[locale][business.id] ?? business.description,
      logo:
        businessLogos[business.id] ?? businessLogos[business.id.replace(/-/g, '')] ?? business.logo,
    })),
    collaborations: collaborations.map((item) => {
      const translated = collaborationTexts[locale];
      return {
        ...item,
        name: translated.names[item.id] ?? item.name,
        description: translated.descriptions[item.id] ?? item.description,
        role: translated.roles[item.role] ?? item.role,
        technologies: item.technologies.map(
          (technology) => translated.technologies[technology] ?? technology,
        ),
      };
    }),
    repositories: repositories.map((item) => ({
      ...item,
      description: repositoryDescriptions[locale][item.name] ?? item.description,
    })),
    social: socialLinks.map((link) =>
      link.id === 'website' ? { ...link, label: copy[locale].contact.website } : link,
    ),
  };
}

export const localizedData: Record<Locale, LocalizedData> = {
  en: {
    navigation,
    profile: {
      roles: [...profile.roles],
      introduction: profile.introduction,
      about: [...profile.about],
      philosophy: { ...profile.philosophy },
      stats: profile.stats.map((stat) => ({ value: stat.value, label: stat.label })),
      location: profile.location,
      birthDate: profile.birthDate,
    },
    experience,
    skillGroups,
    businesses: businesses.map((business) => ({
      ...business,
      logo:
        businessLogos[business.id] ?? businessLogos[business.id.replace(/-/g, '')] ?? business.logo,
    })),
    collaborations,
    repositories,
    social: socialLinks,
  },
  fa: buildLocalizedData('fa'),
  ar: buildLocalizedData('ar'),
  tr: buildLocalizedData('tr'),
};
