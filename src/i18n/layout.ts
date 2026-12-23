import type { Language } from '../types';

export interface ScamAlert {
  id: 'police' | 'family' | 'job' | 'apk' | 'invest';
  title: string;
  advice: string;
}

/** A photo on the home page with big words over it. Photo: public/posters/<id>.webp */
export interface Poster {
  id: 'rescue' | ScamAlert['id'];
  title: string;
  text: string;
}

interface LayoutCopy {
  back: string;
  guide: string;
  language: string;
  languageShort: string;
  family: string;
  tilesLabel: string;
  /** Which kinds of scam can be checked, shown above the four tiles. */
  scope: string;
  tilePhoto: string;
  tileMessage: string;
  tilePhone: string;
  tileBank: string;
  photoNote: string;
  rescue: string;
  navLabel: string;
  me: string;
  home: string;
  alerts: string;
  newAlerts: string;
  meTitle: string;
  familyTitle: string;
  familyEmpty: string;
  familyAdd: string;
  familyChange: string;
  alertsTitle: string;
  alertsText: string;
  alertItems: ScamAlert[];
  posters: Poster[];
  posterPrevious: string;
  posterNext: string;
}

export const LANGUAGE_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'ms', label: 'Bahasa Melayu' },
  { code: 'zh', label: '中文' },
];

// Raise this when alertItems change, so the bell shows its red dot again.
export const ALERTS_VERSION = '2026-12-job';

export const LAYOUT_COPY: Record<Language, LayoutCopy> = {
  en: {
    back: 'Back',
    guide: 'Guide',
    language: 'Change language',
    languageShort: 'EN',
    family: 'Family',
    tilesLabel: 'What do you want to check?',
    scope: 'Fake job, love, police or investment? Check it here.',
    tilePhoto: 'Photo or screenshot',
    tileMessage: 'Check message',
    tilePhone: 'Check phone number',
    tileBank: 'Check bank account',
    photoNote: 'Photos are read by Google’s AI. Hide card numbers and passwords first.',
    rescue: 'Calm Rescue Guide',
    navLabel: 'Main menu',
    me: 'Me',
    home: 'Home',
    alerts: 'Alerts',
    newAlerts: 'New alerts',
    meTitle: 'Me',
    familyTitle: 'My trusted family member',
    familyEmpty: 'Add someone you trust, so you can ask them in one tap.',
    familyAdd: 'Add family member',
    familyChange: 'Change',
    alertsTitle: 'Scams to watch for',
    alertsText: 'Five common tricks, and what to do.',
    alertItems: [
      { id: 'police', title: '“Police” or “bank” calls you', advice: 'They say you are in trouble and must move your money. Hang up. Real police never ask for this.' },
      { id: 'family', title: '“Mum, this is my new number”', advice: 'Call your child on the old number before you send any money.' },
      { id: 'job', title: '“Easy job, high pay”', advice: 'Do not pay to get a job. Do not send photos of your IC to a stranger. Ask your family first.' },
      { id: 'apk', title: 'A file ending in .apk', advice: 'Wedding cards, parcels or bills sent as .apk can take over your phone. Do not open them.' },
      { id: 'invest', title: '“Guaranteed” fast profit', advice: 'No real investment can promise this. Do not pay to join.' },
    ],
    posters: [
      { id: 'rescue', title: 'Already sent money?', text: 'Call your bank first, then 997.' },
      { id: 'police', title: '“Police” want your money?', text: 'Hang up. Real police never ask for this.' },
      { id: 'family', title: '“Mum, this is my new number”', text: 'Call your child’s old number first.' },
      { id: 'job', title: '“Easy job, high pay”?', text: 'Do not pay. Do not send photos of your IC.' },
      { id: 'apk', title: 'Got an .apk file?', text: 'Do not open it. It can take over your phone.' },
      { id: 'invest', title: '“Guaranteed” profit?', text: 'It is a scam. Do not pay.' },
    ],
    posterPrevious: 'Previous poster',
    posterNext: 'Next poster',
  },
  ms: {
    back: 'Kembali',
    guide: 'Panduan',
    language: 'Tukar bahasa',
    languageShort: 'BM',
    family: 'Keluarga',
    tilesLabel: 'Apa yang anda mahu semak?',
    scope: 'Kerja, cinta, polis, pelaburan palsu? Semak di sini.',
    tilePhoto: 'Gambar atau skrin',
    tileMessage: 'Semak mesej',
    tilePhone: 'Semak no. telefon',
    tileBank: 'Semak akaun bank',
    photoNote: 'AI Google membaca gambar. Tutup nombor kad dan kata laluan.',
    rescue: 'Panduan Penyelamatan Tenang',
    navLabel: 'Menu utama',
    me: 'Saya',
    home: 'Utama',
    alerts: 'Amaran',
    newAlerts: 'Amaran baharu',
    meTitle: 'Saya',
    familyTitle: 'Ahli keluarga yang saya percaya',
    familyEmpty: 'Tambah orang yang anda percaya supaya mudah bertanya dengan satu tekan.',
    familyAdd: 'Tambah ahli keluarga',
    familyChange: 'Tukar',
    alertsTitle: 'Awas penipuan ini',
    alertsText: 'Lima helah biasa, dan apa yang perlu dibuat.',
    alertItems: [
      { id: 'police', title: '“Polis” atau “bank” menelefon', advice: 'Mereka kata anda ada masalah dan mesti pindahkan wang. Letak telefon. Polis sebenar tidak pernah minta begini.' },
      { id: 'family', title: '“Mak, ini nombor baru saya”', advice: 'Telefon anak anda di nombor lama sebelum hantar wang.' },
      { id: 'job', title: '“Kerja mudah, gaji tinggi”', advice: 'Jangan bayar untuk dapat kerja. Jangan hantar gambar IC kepada orang tidak dikenali. Tanya keluarga dahulu.' },
      { id: 'apk', title: 'Fail yang berakhir dengan .apk', advice: 'Kad kahwin, bungkusan atau bil dalam bentuk .apk boleh mengawal telefon anda. Jangan buka.' },
      { id: 'invest', title: 'Untung cepat yang “dijamin”', advice: 'Tiada pelaburan sebenar boleh menjanjikannya. Jangan bayar untuk sertai.' },
    ],
    posters: [
      { id: 'rescue', title: 'Sudah hantar wang?', text: 'Telefon bank dahulu, kemudian 997.' },
      { id: 'police', title: '“Polis” minta wang?', text: 'Letak telefon. Polis sebenar tidak minta begini.' },
      { id: 'family', title: '“Mak, ini nombor baru saya”', text: 'Telefon nombor lama anak anda dahulu.' },
      { id: 'job', title: '“Kerja mudah, gaji tinggi”?', text: 'Jangan bayar. Jangan hantar gambar IC.' },
      { id: 'apk', title: 'Dapat fail .apk?', text: 'Jangan buka. Ia boleh mengawal telefon anda.' },
      { id: 'invest', title: 'Untung “dijamin”?', text: 'Ini penipuan. Jangan bayar.' },
    ],
    posterPrevious: 'Poster sebelumnya',
    posterNext: 'Poster seterusnya',
  },
  zh: {
    back: '返回',
    guide: '指南',
    language: '更换语言',
    languageShort: '中文',
    family: '家人',
    tilesLabel: '您想查什么？',
    scope: '假工作、假爱情、假警察、假投资，都可以在这里查。',
    tilePhoto: '上传照片截图',
    tileMessage: '检查消息',
    tilePhone: '查电话号码',
    tileBank: '查银行账号',
    photoNote: '照片由 Google 的 AI 读取，请先遮住卡号和密码。',
    rescue: '冷静急救指南',
    navLabel: '主菜单',
    me: '我的',
    home: '首页',
    alerts: '提醒',
    newAlerts: '有新提醒',
    meTitle: '我的',
    familyTitle: '我信任的家人',
    familyEmpty: '添加一位您信任的家人，有疑问时一按就能问。',
    familyAdd: '添加家人',
    familyChange: '更改',
    alertsTitle: '小心这些骗局',
    alertsText: '五种常见骗术，以及该怎么做。',
    alertItems: [
      { id: 'police', title: '“警察”或“银行”打电话来', advice: '对方说您惹上麻烦，要您转走存款。请挂断电话，真正的警察绝不会这样要求。' },
      { id: 'family', title: '“妈，这是我的新号码”', advice: '转钱之前，先打孩子原来的号码。' },
      { id: 'job', title: '“工作轻松，薪水很高”', advice: '找工作不用先付钱。不要把身份证照片发给陌生人。先问问家人。' },
      { id: 'apk', title: '以 .apk 结尾的文件', advice: '用 .apk 发来的喜帖、包裹单或账单，可能会控制您的手机。不要打开。' },
      { id: 'invest', title: '“保证”快速赚钱', advice: '真正的投资不可能这样保证。不要付钱加入。' },
    ],
    posters: [
      { id: 'rescue', title: '已经转钱了？', text: '先打银行，再打 997。' },
      { id: 'police', title: '“警察”叫您转钱？', text: '马上挂断，真警察不会这样要求。' },
      { id: 'family', title: '“妈，我换号码了”', text: '先打孩子的旧号码问清楚。' },
      { id: 'job', title: '“工作轻松，薪水高”？', text: '别先付钱，别发身份证照片。' },
      { id: 'apk', title: '收到 .apk 文件？', text: '不要打开，手机可能被控制。' },
      { id: 'invest', title: '“保证”赚钱？', text: '这是骗局，不要付钱。' },
    ],
    posterPrevious: '上一张',
    posterNext: '下一张',
  },
};
