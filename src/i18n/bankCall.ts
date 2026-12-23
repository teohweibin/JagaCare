import type { EmergencyScenario, Language } from '../types';

export interface BankCallText {
  /** Button inside the "call your bank" step. */
  openCta: string;
  title: string;
  speakerTip: string;
  sayTitle: string;
  /** Short sentences to read to the bank, for each situation. */
  say: Record<EmergencyScenario, string[]>;
  /** Shown only in Chinese: the same words in Malay, for staff who do not speak Chinese. */
  malayTitle?: string;
  readyTitle: string;
  ready: Record<EmergencyScenario, string[]>;
  askTitle: string;
  ask: string[];
  neverTitle: string;
  neverItems: { password: string; pin: string; code: string; cvv: string };
  neverNote: string;
  receipt: { title: string; name: string; account: string };
  listen: string;
  stop: string;
}

// What to prepare follows Hong Leong Bank's NSRC FAQ and SoyaCincau's 997 guide. What never to say
// follows the Association of Banks in Malaysia. Checked on 23 Dec 2026.
export const BANK_CALL: Record<Language, BankCallText> = {
  en: {
    openCta: 'What do I say?',
    title: 'What to say to the bank',
    speakerTip: 'Turn on the loudspeaker. Then you can come back here and read while you talk.',
    sayTitle: 'Read this out',
    say: {
      money: ['Hello, I was scammed. I sent money to a scammer.', 'Please stop the money and lock my account now.'],
      apk: ['Hello, I installed a bad app. A scammer may be controlling my phone.', 'Please lock my account and online banking now.'],
      otp: ['Hello, I gave my bank code to a scammer.', 'Please lock my account and online banking now.'],
    },
    readyTitle: 'Have these ready',
    ready: {
      money: ['Your name and IC number', 'Your bank account number', 'How much you sent, and what time', 'The name and account you sent it to. Look at the receipt.'],
      apk: ['Your name and IC number', 'Your bank account number', 'What time you installed the app'],
      otp: ['Your name and IC number', 'Your bank account number', 'What time you gave the code'],
    },
    askTitle: 'Ask before you hang up',
    ask: ['Is my account locked now?', 'Has any other money gone out?', 'What is my report number? Write it down.'],
    neverTitle: 'Never say these',
    neverItems: { password: 'Password', pin: 'PIN', code: 'OTP or TAC code', cvv: '3 numbers behind the card' },
    neverNote: 'The real bank does not need them.',
    receipt: { title: 'Receipt', name: 'Name', account: 'Account' },
    listen: 'Read Aloud',
    stop: 'Stop Reading',
  },
  ms: {
    openCta: 'Apa perlu saya cakap?',
    title: 'Apa perlu dicakap kepada bank',
    speakerTip: 'Buka pembesar suara. Anda boleh kembali ke sini dan baca sambil bercakap.',
    sayTitle: 'Baca ayat ini',
    say: {
      money: ['Helo, saya kena tipu. Saya sudah hantar wang kepada penipu.', 'Tolong hentikan wang itu dan kunci akaun saya sekarang.'],
      apk: ['Helo, saya terpasang aplikasi jahat. Penipu mungkin mengawal telefon saya.', 'Tolong kunci akaun dan perbankan online saya sekarang.'],
      otp: ['Helo, saya sudah beri kod bank saya kepada penipu.', 'Tolong kunci akaun dan perbankan online saya sekarang.'],
    },
    readyTitle: 'Sediakan maklumat ini',
    ready: {
      money: ['Nama dan nombor IC anda', 'Nombor akaun bank anda', 'Berapa banyak wang dihantar, dan pukul berapa', 'Nama dan akaun penerima. Lihat pada resit.'],
      apk: ['Nama dan nombor IC anda', 'Nombor akaun bank anda', 'Pukul berapa anda pasang aplikasi itu'],
      otp: ['Nama dan nombor IC anda', 'Nombor akaun bank anda', 'Pukul berapa anda beri kod itu'],
    },
    askTitle: 'Tanya sebelum letak telefon',
    ask: ['Adakah akaun saya sudah dikunci?', 'Ada wang lain yang sudah keluar?', 'Apakah nombor laporan saya? Tulis nombor itu.'],
    neverTitle: 'Jangan sebut perkara ini',
    neverItems: { password: 'Kata laluan', pin: 'PIN', code: 'Kod OTP atau TAC', cvv: '3 nombor di belakang kad' },
    neverNote: 'Bank sebenar tidak memerlukannya.',
    receipt: { title: 'Resit', name: 'Nama', account: 'Akaun' },
    listen: 'Baca Dengan Kuat',
    stop: 'Berhenti Membaca',
  },
  zh: {
    openCta: '打通后怎么说？',
    title: '打通银行后怎么说',
    speakerTip: '先打开手机的扬声器，就可以回到这里，一边看一边说。',
    sayTitle: '照着念',
    say: {
      money: ['您好，我被骗了，我把钱转给了骗子。', '请马上帮我拦住这笔钱，并锁住我的账户。'],
      apk: ['您好，我装了有问题的软件，骗子可能在控制我的手机。', '请马上锁住我的账户和网上银行。'],
      otp: ['您好，我把银行验证码告诉了骗子。', '请马上锁住我的账户和网上银行。'],
    },
    malayTitle: '对方不会讲华语？念这段马来文',
    readyTitle: '先准备好这些',
    ready: {
      money: ['您的姓名和身份证号码', '您的银行账号', '转了多少钱，几点转的', '收款人的名字和账号，看转账收据就有'],
      apk: ['您的姓名和身份证号码', '您的银行账号', '几点装了那个软件'],
      otp: ['您的姓名和身份证号码', '您的银行账号', '几点把验证码告诉了对方'],
    },
    askTitle: '挂电话前，问这三句',
    ask: ['我的账户锁住了吗？', '还有没有别的钱被转走？', '我的报案编号是多少？（用笔记下来）'],
    neverTitle: '这些千万不要说',
    neverItems: { password: '密码', pin: 'PIN', code: 'OTP 或 TAC 验证码', cvv: '卡背面的 3 个数字' },
    neverNote: '真正的银行不需要这些。',
    receipt: { title: '转账收据', name: '名字', account: '账号' },
    listen: '语音朗读',
    stop: '停止朗读',
  },
};
