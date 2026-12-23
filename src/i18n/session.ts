import type { Language } from '../types';

export interface SessionCopy {
  welcome: string;
  addTitle: string;
  addIphone: string[];
  addAndroid: string[];
  addThen: string;
  continueHere: string;
  quizTitle: string;
  quizText: string;
  start: string;
  skip: string;
  sendTitle: string;
  sendText: string;
  send: string;
  message: (score: number, total: number, day: string) => string;
  open: string;
}

export const SESSION_COPY: Record<Language, SessionCopy> = {
  en: {
    welcome: 'Welcome to JagaCare',
    addTitle: 'First, put JagaCare on your phone',
    addIphone: ['Tap the Share button: a square with an arrow. If you cannot see it, tap ••• first.', 'Tap “Add to Home Screen”, then “Add”.'],
    addAndroid: ['Tap ⋮ at the top of the screen.', 'Tap “Add to Home screen”, then “Add” or “Install”.'],
    addThen: 'Then open JagaCare from the new picture on your Home Screen.',
    continueHere: 'I cannot add it. Continue here',
    quizTitle: 'First, 5 short messages',
    quizText: 'Tell us if each one is a scam. It is fine to get some wrong.',
    start: 'Start',
    skip: 'Skip the 5 messages',
    sendTitle: 'Send your score to your helper',
    sendText: 'It sends only the score and the date.',
    send: 'Send on WhatsApp',
    message: (score, total, day) => `JagaCare first quiz: ${score}/${total} (${day})`,
    open: 'Open JagaCare',
  },
  ms: {
    welcome: 'Selamat datang ke JagaCare',
    addTitle: 'Mula-mula, letakkan JagaCare di telefon anda',
    addIphone: ['Tekan butang Kongsi: petak dengan anak panah. Jika tidak nampak, tekan ••• dahulu.', 'Tekan “Tambah ke Skrin Utama”, kemudian “Tambah”.'],
    addAndroid: ['Tekan ⋮ di bahagian atas skrin.', 'Tekan “Tambah pada Skrin utama”, kemudian “Tambah” atau “Pasang”.'],
    addThen: 'Kemudian buka JagaCare daripada gambar baharu di Skrin Utama anda.',
    continueHere: 'Saya tidak dapat menambahnya. Teruskan di sini',
    quizTitle: 'Mula-mula, 5 mesej pendek',
    quizText: 'Beritahu kami sama ada setiap mesej ialah penipuan. Tidak mengapa jika ada yang salah.',
    start: 'Mula',
    skip: 'Langkau 5 mesej ini',
    sendTitle: 'Hantar markah kepada pembantu anda',
    sendText: 'Hanya markah dan tarikh dihantar.',
    send: 'Hantar di WhatsApp',
    message: (score, total, day) => `Kuiz pertama JagaCare: ${score}/${total} (${day})`,
    open: 'Buka JagaCare',
  },
  zh: {
    welcome: '欢迎使用 JagaCare',
    addTitle: '先把 JagaCare 放到手机主屏幕',
    addIphone: ['点“分享”按钮：方框加箭头。看不到的话，先点 •••。', '点“添加到主屏幕”，再点“添加”。'],
    addAndroid: ['点屏幕上方的 ⋮。', '点“添加到主屏幕”，再点“添加”或“安装”。'],
    addThen: '然后从主屏幕上的新图标打开 JagaCare。',
    continueHere: '放不了，在这里继续',
    quizTitle: '先看 5 条短消息',
    quizText: '告诉我们每一条是不是骗局。答错也没关系。',
    start: '开始',
    skip: '跳过这 5 条消息',
    sendTitle: '把分数发给志愿者',
    sendText: '只会发送分数和日期。',
    send: '用 WhatsApp 发送',
    message: (score, total, day) => `JagaCare 第一次测验：${score}/${total}（${day}）`,
    open: '打开 JagaCare',
  },
};
