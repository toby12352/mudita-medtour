import { getRelativeLocaleUrl } from 'astro:i18n';

// Keep in sync with `i18n.locales` in astro.config.mjs.
export const locales = ['en', 'my'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** Each language named in itself, for the language switcher. */
export const languageNames: Record<Locale, string> = {
  en: 'English',
  my: 'မြန်မာ',
};

/** Open Graph locale codes. */
export const ogLocales: Record<Locale, string> = {
  en: 'en_US',
  my: 'my_MM',
};

/** Interface copy. English defines the keys; every other locale must translate all of them. */
const en = {
  'site.description':
    'Information for international patients about medical treatments, hospitals, specialists, and planning care abroad.',
  'nav.home': 'Home',
  'nav.articles': 'Articles',
  'nav.resources': 'Resources',
  'nav.contact': 'Contact',
  'nav.main': 'Main',
  'nav.menu': 'Menu',
  'nav.close': 'Close',
  'nav.language': 'Language',
  'blog.title': 'Blog',
  'blog.description':
    'Guides, patient stories, and news for people travelling for care with Mudita Medtour.',
  'blog.lead': 'Guides, patient stories, and news for people travelling for care.',
  'blog.empty': 'No posts match this filter yet.',
  'blog.all': 'All',
  'blog.filters': 'Post types',
  'layout.skipToContent': 'Skip to content',
  'common.opensInNewTab': '(opens in a new tab)',
  'footer.social': 'Social media',
  'footer.line': 'Mudita Medtour on Line',
  'footer.viber': 'Mudita Medtour on Viber',
  'footer.messenger': 'Message Mudita Medtour on Messenger',
  'footer.facebook': 'Mudita Medtour on Facebook',
  'social.line': 'Line',
  'social.messenger': 'Messenger',
  'social.facebook': 'Facebook',
  'home.heroTitle': 'Medical Tourism',
  'home.readArticles': 'Read articles',
  'home.hospitals.title': 'Featured Hospital Partners',
  'home.hospitals.lead':
    'Partnering with internationally accredited hospitals and ISO-certified facilities across Thailand to deliver quality healthcare.',
  'home.banner.alt':
    'Mudita MedTour banner for care in Thailand. Slogan: ကျန်းမာစွာအသက်ကြီးပါ. Contact: +9595401171, +95 9 98 216 4065, mudita.medtour@gmail.com.',
  'home.steps.title': 'How care abroad works',
  'home.steps.lead': 'From your first conversation to follow-up after you return home.',
  'home.steps.contact': 'Contact',
  'home.steps.contactText': 'Tell us which treatment you are looking into, and what you want to know.',
  'home.steps.planning': 'Planning',
  'home.steps.planningText':
    'Compare hospitals, specialists, dates, and what the quoted cost covers.',
  'home.steps.travel': 'Travel',
  'home.steps.travelText': 'Plan the journey, where you will stay, and how you will arrive.',
  'home.steps.procedure': 'Procedure',
  'home.steps.procedureText': 'Have the treatment, with the plan explained before it starts.',
  'home.steps.postOp': 'Post-op',
  'home.steps.postOpText': 'Recover with the care team nearby before you travel home.',
  'home.steps.followUp': 'Follow-up',
  'home.steps.followUpText': 'Stay in touch about recovery after you are home.',
  'home.steps.stepColumn': 'Step',
  'home.steps.testimonials': 'Read patient testimonials',
  'articles.title': 'Articles',
  'articles.description':
    'Articles and guides for international patients planning medical care abroad.',
  'articles.lead': 'Guides and information for international patients.',
  'articles.empty': 'No articles have been published yet.',
  'patient-testimonials.title': 'Patient Testimonials',
  'patient-testimonials.description':
    'Stories from patients who planned medical care abroad with Mudita Medtour.',
  'patient-testimonials.lead': 'Experiences from people who travelled for care.',
  'patient-testimonials.empty': 'No patient testimonials have been published yet.',
  'news-and-updates.title': 'News & Updates',
  'news-and-updates.description':
    'News and updates from Mudita Medtour about care abroad.',
  'news-and-updates.lead': 'Announcements and updates for international patients.',
  'news-and-updates.empty': 'No news or updates have been published yet.',
  'article.published': 'Published',
  'article.updated': 'Updated',
  'contact.title': 'Contact us',
  'contact.description':
    'Message Mudita Medtour on LINE, Viber, Messenger, or Facebook.',
  'contact.lead': 'Choose the way that suits you. Tap an option to open it on your phone.',
  'contact.channels': 'Ways to contact us',
  'contact.line': 'LINE',
  'contact.lineAction': 'Chat on LINE',
  'contact.viber': 'Viber',
  'contact.viberValue': 'Myanmar and Thailand',
  'contact.viberAction': 'Choose a number',
  'contact.viberNumbers': 'Viber numbers',
  'contact.myanmar': 'Myanmar',
  'contact.thailand': 'Thailand',
  'contact.messenger': 'Messenger',
  'contact.messengerAction': 'Send a message',
  'contact.facebook': 'Facebook',
  'contact.facebookAction': 'Open Facebook',
} as const;

export type UiKey = keyof typeof en;

const my: Record<UiKey, string> = {
  'site.description':
    'နိုင်ငံတကာ လူနာများအတွက် ဆေးကုသမှုများ၊ ဆေးရုံများ၊ အထူးကုဆရာဝန်များနှင့် နိုင်ငံခြားတွင် ဆေးကုသမှု စီစဉ်ခြင်းဆိုင်ရာ အချက်အလက်များ။',
  'nav.home': 'ပင်မစာမျက်နှာ',
  'nav.articles': 'ဆောင်းပါးများ',
  'nav.resources': 'အရင်းအမြစ်များ',
  'nav.contact': 'ဆက်သွယ်ရန်',
  'nav.main': 'ပင်မလမ်းညွှန်',
  'nav.menu': 'မီနူး',
  'nav.close': 'ပိတ်ရန်',
  'nav.language': 'ဘာသာစကား',
  'blog.title': 'ဘလော့ဂ်',
  'blog.description':
    'Mudita Medtour နှင့်အတူ ဆေးကုသမှုအတွက် ခရီးသွားသူများအတွက် လမ်းညွှန်များ၊ လူနာအတွေ့အကြုံများနှင့် သတင်းများ။',
  'blog.lead': 'ဆေးကုသမှုအတွက် ခရီးသွားသူများအတွက် လမ်းညွှန်များ၊ လူနာအတွေ့အကြုံများနှင့် သတင်းများ။',
  'blog.empty': 'ဤစစ်ထုတ်ချက်နှင့် ကိုက်ညီသော ပို့စ် မရှိသေးပါ။',
  'blog.all': 'အားလုံး',
  'blog.filters': 'ပို့စ် အမျိုးအစားများ',
  'layout.skipToContent': 'အကြောင်းအရာသို့ ကျော်သွားရန်',
  'common.opensInNewTab': '(တက်ဘ်အသစ်တွင် ဖွင့်ပါမည်)',
  'footer.social': 'လူမှုကွန်ရက်များ',
  'footer.line': 'Line တွင် Mudita Medtour',
  'footer.viber': 'Viber တွင် Mudita Medtour',
  'footer.messenger': 'Messenger မှ Mudita Medtour သို့ မက်ဆေ့ချ် ပို့ရန်',
  'footer.facebook': 'Facebook တွင် Mudita Medtour',
  'social.line': 'Line',
  'social.messenger': 'Messenger',
  'social.facebook': 'Facebook',
  'home.heroTitle': 'ဆေးကုသရေး ခရီးသွားလုပ်ငန်း',
  'home.readArticles': 'ဆောင်းပါးများ ဖတ်ရန်',
  'home.hospitals.title': 'ရွေးချယ်ထားသော မိတ်ဖက်ဆေးရုံများ',
  'home.hospitals.lead':
    'အရည်အသွေးမီ ကျန်းမာရေးစောင့်ရှောက်မှု ပေးနိုင်ရန် ထိုင်းနိုင်ငံတစ်ဝန်းရှိ နိုင်ငံတကာ အသိအမှတ်ပြု (internationally accredited) ဆေးရုံများနှင့် ISO လက်မှတ်ရ (ISO-certified) ဆေးကုသရေးဌာနများနှင့် ပူးပေါင်းဆောင်ရွက်လျက်ရှိပါသည်။',
  'home.banner.alt':
    'ထိုင်းနိုင်ငံတွင် ဆေးကုသမှုခံယူရန် Mudita MedTour ၏ ကြော်ငြာပုံ။ ဆောင်ပုဒ် - ကျန်းမာစွာအသက်ကြီးပါ။ ဆက်သွယ်ရန် - +9595401171၊ +95 9 98 216 4065၊ mudita.medtour@gmail.com။',
  'home.steps.title': 'နိုင်ငံခြားတွင် ဆေးကုသမှု ခံယူပုံ အဆင့်ဆင့်',
  'home.steps.lead':
    'ပထမဆုံး ဆက်သွယ်မေးမြန်းချိန်မှစ၍ အိမ်ပြန်ရောက်ပြီးနောက် ဆက်လက်စောင့်ရှောက်မှုအထိ။',
  'home.steps.contact': 'ဆက်သွယ်ခြင်း',
  'home.steps.contactText':
    'သင်စုံစမ်းနေသော ဆေးကုသမှုနှင့် သိလိုသည့်အချက်များကို ကျွန်ုပ်တို့ထံ ပြောပြပါ။',
  'home.steps.planning': 'စီစဉ်ခြင်း',
  'home.steps.planningText':
    'ဆေးရုံများ၊ အထူးကုဆရာဝန်များ၊ ရက်စွဲများနှင့် ကုန်ကျစရိတ် ခန့်မှန်းချက်တွင် ပါဝင်သည့်အရာများကို နှိုင်းယှဉ်ပါ။',
  'home.steps.travel': 'ခရီးသွားခြင်း',
  'home.steps.travelText': 'ခရီးစဉ်၊ တည်းခိုမည့်နေရာနှင့် ရောက်ရှိမည့်ပုံကို စီစဉ်ပါ။',
  'home.steps.procedure': 'ကုသမှု ခံယူခြင်း (Procedure)',
  'home.steps.procedureText': 'ကုသမှု မစတင်မီ အစီအစဉ်ကို ရှင်းပြပြီးနောက် ကုသမှု ခံယူပါ။',
  'home.steps.postOp': 'ခွဲစိတ်ပြီးနောက် စောင့်ရှောက်မှု (Post-op)',
  'home.steps.postOpText':
    'အိမ်မပြန်မီ ဆေးကုသရေးအဖွဲ့ အနီးတွင်ရှိစဉ် ပြန်လည်နာလန်ထူပါ။',
  'home.steps.followUp': 'နောက်ဆက်တွဲ စောင့်ရှောက်မှု (Follow-up)',
  'home.steps.followUpText':
    'အိမ်ပြန်ရောက်ပြီးနောက်လည်း ပြန်လည်နာလန်ထူမှုအကြောင်း ဆက်သွယ်မေးမြန်းနိုင်ပါသည်။',
  'home.steps.stepColumn': 'အဆင့်',
  'home.steps.testimonials': 'လူနာအတွေ့အကြုံများ ဖတ်ရန်',
  'articles.title': 'ဆောင်းပါးများ',
  'articles.description':
    'နိုင်ငံခြားတွင် ဆေးကုသမှု ခံယူရန် စီစဉ်နေသော နိုင်ငံတကာ လူနာများအတွက် ဆောင်းပါးများနှင့် လမ်းညွှန်များ။',
  'articles.lead': 'နိုင်ငံတကာ လူနာများအတွက် လမ်းညွှန်များနှင့် အချက်အလက်များ။',
  'articles.empty': 'ထုတ်ဝေထားသော ဆောင်းပါး မရှိသေးပါ။',
  'patient-testimonials.title': 'လူနာအတွေ့အကြုံများ',
  'patient-testimonials.description':
    'Mudita Medtour နှင့်အတူ နိုင်ငံခြားတွင် ဆေးကုသမှု စီစဉ်ခဲ့သော လူနာများ၏ အတွေ့အကြုံများ။',
  'patient-testimonials.lead': 'ဆေးကုသမှုအတွက် ခရီးသွားခဲ့သူများ၏ အတွေ့အကြုံများ။',
  'patient-testimonials.empty': 'ထုတ်ဝေထားသော လူနာအတွေ့အကြုံ မရှိသေးပါ။',
  'news-and-updates.title': 'သတင်းနှင့် အပ်ဒိတ်များ',
  'news-and-updates.description':
    'နိုင်ငံခြား ဆေးကုသမှုနှင့် ပတ်သက်သော Mudita Medtour ၏ သတင်းနှင့် အပ်ဒိတ်များ။',
  'news-and-updates.lead': 'နိုင်ငံတကာ လူနာများအတွက် ကြေညာချက်များနှင့် အပ်ဒိတ်များ။',
  'news-and-updates.empty': 'ထုတ်ဝေထားသော သတင်း သို့မဟုတ် အပ်ဒိတ် မရှိသေးပါ။',
  'article.published': 'ထုတ်ဝေသည့်ရက်',
  'article.updated': 'ပြင်ဆင်သည့်ရက်',
  'contact.title': 'ကျွန်ုပ်တို့ကို ဆက်သွယ်ရန်',
  'contact.description':
    'Mudita Medtour ကို LINE၊ Viber၊ Messenger သို့မဟုတ် Facebook မှတစ်ဆင့် မက်ဆေ့ချ် ပို့နိုင်ပါသည်။',
  'contact.lead':
    'သင့်အတွက် အဆင်ပြေသော နည်းလမ်းကို ရွေးချယ်ပါ။ နှိပ်လိုက်သည်နှင့် သင့်ဖုန်းတွင် ဖွင့်ပေးပါမည်။',
  'contact.channels': 'ဆက်သွယ်နိုင်သော နည်းလမ်းများ',
  'contact.line': 'LINE',
  'contact.lineAction': 'LINE တွင် စကားပြောရန်',
  'contact.viber': 'Viber',
  'contact.viberValue': 'မြန်မာနှင့် ထိုင်း',
  'contact.viberAction': 'နံပါတ် ရွေးချယ်ရန်',
  'contact.viberNumbers': 'Viber ဖုန်းနံပါတ်များ',
  'contact.myanmar': 'မြန်မာ',
  'contact.thailand': 'ထိုင်း',
  'contact.messenger': 'Messenger',
  'contact.messengerAction': 'မက်ဆေ့ချ် ပို့ရန်',
  'contact.facebook': 'Facebook',
  'contact.facebookAction': 'Facebook စာမျက်နှာ ဖွင့်ရန်',
};

export const ui: Record<Locale, Record<UiKey, string>> = { en, my };

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

/** Narrows `Astro.currentLocale` to a supported locale. */
export function getLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export function useTranslations(locale: Locale) {
  return (key: UiKey): string => ui[locale][key];
}

/** Turns a site path such as `/articles/` into its URL in `locale`. */
export function localizePath(locale: Locale, path: string): string {
  return getRelativeLocaleUrl(locale, path.replace(/^\/+|\/+$/g, ''));
}

/** Removes the locale prefix: `/my/articles/` becomes `/articles/`. */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split('/');
  if (first === defaultLocale || !isLocale(first)) return pathname;
  return `/${rest.join('/')}`;
}
