import { businesses } from '@/data/businesses';
import { collaborations } from '@/data/collaborations';
import { experience } from '@/data/experience';
import { experiments } from '@/data/experiments';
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
  | 'beyond'
  | 'openSource'
  | 'contact';

const navLabelKeys: Record<NavItem['id'], NavLabelKey> = {
  hero: 'home',
  about: 'about',
  experience: 'journey',
  businesses: 'built',
  collaborations: 'together',
  experiments: 'beyond',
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
      Founder: 'بنیانگذار',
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
    statLabels: ['سال سابقه کار', 'مشتری در سراسر جهان'],
    location: 'ایران',
    birthMonth: 'دسامبر',
  },
  ar: {
    roles: {
      'Creative Developer': 'مطوّر إبداعي',
      'Backend Architect': 'مهندس معماري النظم الخلفية',
      'Technical Lead': 'قائد تقني',
      Founder: 'مؤسّس',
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
    statLabels: ['سنة خبرة', 'عميل حول العالم'],
    location: 'إيران',
    birthMonth: 'ديسمبر',
  },
  tr: {
    roles: {
      'Creative Developer': 'Yaratıcı Geliştirici',
      'Backend Architect': 'Arka Uç Mimarı',
      'Technical Lead': 'Teknik Lider',
      Founder: 'Kurucu',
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
    statLabels: ['yıllık deneyim', 'dünya çapında müşteri'],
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
    webiro: 'استودیوی طراحی، توسعه و بازاریابی دیجیتال.',
    webirox: 'دستیار هوشمند برای کسب‌وکار شما.',
    hamkar: 'افزونه Chrome برای مدیریت تیم‌ها، پروژه‌ها و گفت‌وگوها.',
    shabdiz: 'سکوی پخش آنلاین فیلم و سریال.',
    jarvis: 'دستیار هوش مصنوعی صوتی.',
    tisa: 'سکوی رژیم غذایی و تغذیه.',
    mizban: 'سکوی مدیریت کافه، رستوران و رزرو.',
    tabib: 'سکوی تخصصی پزشکان و متخصصان.',
    varizup: 'سکوی هوشمند انتقال کارت به کارت.',
    payviro: 'درگاه پرداخت.',
  },
  ar: {
    webiro: 'استوديو تصميم وتطوير وتسويق رقمي.',
    webirox: 'مساعد ذكي لعملك.',
    hamkar: 'إضافة Chrome لإدارة الفرق والمشاريع والمحادثات.',
    shabdiz: 'منصة بثّ الأفلام والمسلسلات عبر الإنترنت.',
    jarvis: 'مساعد ذكاء اصطناعي صوتي.',
    tisa: 'منصة الحمية والتغذية.',
    mizban: 'منصة إدارة المقاهي والمطاعم والحجوزات.',
    tabib: 'منصة مخصّصة للأطباء والأخصائيين.',
    varizup: 'منصة ذكية للتحويل من بطاقة إلى بطاقة.',
    payviro: 'بوابة دفع.',
  },
  tr: {
    webiro: 'Tasarım, geliştirme ve dijital pazarlama stüdyosu.',
    webirox: 'İşiniz için akıllı asistan.',
    hamkar: 'Ekipleri, projeleri ve sohbetleri yönetmek için Chrome uzantısı.',
    shabdiz: 'Film ve dizi izleme platformu.',
    jarvis: 'Ses tabanlı yapay zekâ asistanı.',
    tisa: 'Diyet ve beslenme platformu.',
    mizban: 'Kafe, restoran ve rezervasyon yönetim platformu.',
    tabib: 'Doktorlar ve uzmanlar için özel platform.',
    varizup: 'Akıllı karttan karta transfer platformu.',
    payviro: 'Ödeme geçidi.',
  },
};

const collaborationTexts: Record<
  TranslatedLocale,
  {
    names: Record<string, string>;
    description: string;
    roles: Record<string, string>;
    technologies: Record<string, string>;
  }
> = {
  fa: {
    names: {
      'placeholder-one': 'پروژه اول',
      'placeholder-two': 'پروژه دوم',
      'placeholder-three': 'پروژه سوم',
    },
    description: 'توضیح کوتاهی از پروژه، کارکرد آن و مشکلی که حل می‌کند.',
    roles: {
      'Development / Technical contribution': 'توسعه / مشارکت فنی',
      'Technical lead / Architecture': 'سرپرست فنی / معماری',
      'Collaborator / Developer': 'همکار / توسعهدهنده',
    },
    technologies: {
      Technology: 'فناوری',
      Framework: 'چارچوب',
      Database: 'پایگاه داده',
    },
  },
  ar: {
    names: {
      'placeholder-one': 'المشروع الأول',
      'placeholder-two': 'المشروع الثاني',
      'placeholder-three': 'المشروع الثالث',
    },
    description: 'وصف مختصر للمشروع، وما يفعله، والمشكلة التي يحلّها.',
    roles: {
      'Development / Technical contribution': 'التطوير / مساهمة تقنية',
      'Technical lead / Architecture': 'قائد تقني / معمارية',
      'Collaborator / Developer': 'متعاون / مطوّر',
    },
    technologies: {
      Technology: 'تقنية',
      Framework: 'إطار عمل',
      Database: 'قاعدة بيانات',
    },
  },
  tr: {
    names: {
      'placeholder-one': 'Birinci Proje',
      'placeholder-two': 'İkinci Proje',
      'placeholder-three': 'Üçüncü Proje',
    },
    description: 'Projenin kısa bir açıklaması, ne yaptığı ve hangi sorunu çözdüğü.',
    roles: {
      'Development / Technical contribution': 'Geliştirme / Teknik katkı',
      'Technical lead / Architecture': 'Teknik lider / Mimari',
      'Collaborator / Developer': 'İş ortağı / Geliştirici',
    },
    technologies: {
      Technology: 'Teknoloji',
      Framework: 'Framework',
      Database: 'Veritabanı',
    },
  },
};

const experimentDescriptions: Record<TranslatedLocale, Record<string, string>> = {
  fa: {
    lahze: 'سکویی برای ذخیره شیرین‌ترین خاطرات‌تان.',
    nava: 'انتشار و شنیدن پادکست‌های فارسی.',
    altabir: 'سرویس تعبیر خواب.',
  },
  ar: {
    lahze: 'منصة لحفظ أجمل ذكرياتك.',
    nava: 'انشر واسمع بودكاستات بالفارسية.',
    altabir: 'خدمة تفسير الأحلام.',
  },
  tr: {
    lahze: 'En tatlı anılarınızı kaydetmek için bir platform.',
    nava: 'Farsça podcast’leri yayınlayın ve dinleyin.',
    altabir: 'Rüya yorumlama servisi.',
  },
};

const repositoryDescriptions: Record<TranslatedLocale, Record<string, string>> = {
  fa: {
    'curated-skills':
      'مجموعه‌ای گزیده از مهارت‌ها، ابزارها و گردشکارهای عامل هوش مصنوعی که شخصاً استفاده و توصیه می‌کنم. متن باز، کاربردی و دائماً در حال تکامل.',
    PersianNationalCodeGenerator: 'کد‌های ملی ایرانی را بررسی و کد‌های ملی آزمایشی تولید کنید.',
    'ToshiMoshi-Bot': 'ربات ساده Telegram با الهام از بازی‌های tap-to-earn.',
    'chat-deepseek-rtl-fixer-chrome': 'افزونه Chrome: RTL Fixer.',
    'WordPress-AutoLogin-Service': 'نقطه ورودی که کاربر را بهطور خودکار وارد سیستم می‌کند.',
    'borogame-macos':
      'کلاینت macOS بومی Apple Silicon برای سرویس پخش بازی Borogame، ساخته‌شده بر پایه Moonlight.',
    'shabdiz-app': 'برنامه Flutter برای سرویس Shabdiz.',
    'ai-agentic-video-studio':
      'استودیوی ویرایش ویدیوی هوش مصنوعی محلی که سبک یک ویدیوی مرجع را یاد می‌گیرد، با زیرنویس‌های فارسی کلمه به کلمه.',
    'himym-rewatch': 'راهنمای قسمت‌ها برای تماشای دوباره How I Met Your Mother.',
    PayViro: 'سرویس درگاه برای پرداخت‌ها.',
    'hamkar-chrome': 'افزونه Chrome: دستیار Hamkar.',
    'webiro-laravel': 'سرویس‌های Webiro ساخته‌شده بر پایه Laravel.',
  },
  ar: {
    'curated-skills':
      'مجموعة مختارة من مهارات وكلاء الذكاء الاصطناعي والأدوات وسير العمل التي أستخدمها وأنصح بها شخصيًا. مفتوحة المصدر وعملية ومتطوّرة باستمرار.',
    PersianNationalCodeGenerator: 'تحقّق من الأكواد الوطنية الفارسية وتوليد أكواد وطنية للاختبار.',
    'ToshiMoshi-Bot': 'بوت Telegram بسيط مستوحى من ألعاب tap-to-earn.',
    'chat-deepseek-rtl-fixer-chrome': 'إضافة Chrome: RTL Fixer.',
    'WordPress-AutoLogin-Service': 'نقطة دخول تسجّل المستخدم تلقائيًا.',
    'borogame-macos':
      'عميل macOS أصلي لجهاز Apple Silicon لخدمة بثّ الألعاب Borogame، مبني على Moonlight.',
    'shabdiz-app': 'تطبيق Flutter لخدمة Shabdiz.',
    'ai-agentic-video-studio':
      'استوديو تحرير فيديو بالذكاء الاصطناعي يعمل محليًا ويتعلّم أسلوب فيديو مرجعي، مع ترجمة فارسية كلمة بكلمة.',
    'himym-rewatch': 'دليل الحلقات لإعادة مشاهدة How I Met Your Mother.',
    PayViro: 'خدمة بوابة للمدفوعات.',
    'hamkar-chrome': 'إضافة Chrome: مساعد Hamkar.',
    'webiro-laravel': 'خدمات Webiro مبنية على Laravel.',
  },
  tr: {
    'curated-skills':
      'Kişisel olarak kullandığım ve önerdiğim AI ajan becerileri, araçları ve iş akışlarından oluşan seçilmiş bir koleksiyon. Açık kaynak, pratik ve sürekli gelişiyor.',
    PersianNationalCodeGenerator: 'Fars ulusal kimlik kodlarını kontrol edin ve test kodları üretin.',
    'ToshiMoshi-Bot': 'tap-to-earn oyunlarından ilham alan basit bir Telegram botu.',
    'chat-deepseek-rtl-fixer-chrome': 'Chrome uzantısı: RTL Fixer.',
    'WordPress-AutoLogin-Service': 'Kullanıcıyı otomatik olarak giriş yapan giriş noktası.',
    'borogame-macos':
      'Borogame oyun yayın hizmeti için Apple Silicon üzerinde yerel macOS istemcisi, Moonlight ile geliştirildi.',
    'shabdiz-app': 'Shabdiz servisi için Flutter uygulaması.',
    'ai-agentic-video-studio':
      'Referans bir videonun stilini öğrenen yerel yapay zekâ video düzenleme stüdyosu; kelime kelime Farsça altyazılarla.',
    'himym-rewatch': 'How I Met Your Mother’ı yeniden izlemek için bölüm rehberi.',
    PayViro: 'Ödemeler için geçit hizmeti.',
    'hamkar-chrome': 'Chrome uzantısı: Hamkar asistanı.',
    'webiro-laravel': 'Laravel üzerine geliştirilen Webiro servisleri.',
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
      skills: group.skills.map((skill) => skillTexts[locale].skills[skill] ?? skill),
    })),
    businesses: businesses.map((business) => ({
      ...business,
      description: businessDescriptions[locale][business.id] ?? business.description,
    })),
    collaborations: collaborations.map((item) => {
      const translated = collaborationTexts[locale];
      return {
        ...item,
        name: translated.names[item.id] ?? item.name,
        description: translated.description,
        role: translated.roles[item.role] ?? item.role,
        technologies: item.technologies.map(
          (technology) => translated.technologies[technology] ?? technology,
        ),
      };
    }),
    experiments: experiments.map((item) => ({
      ...item,
      description: experimentDescriptions[locale][item.id] ?? item.description,
    })),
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
    businesses,
    collaborations,
    experiments,
    repositories,
    social: socialLinks,
  },
  fa: buildLocalizedData('fa'),
  ar: buildLocalizedData('ar'),
  tr: buildLocalizedData('tr'),
};
