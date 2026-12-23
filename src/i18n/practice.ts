import type { Language } from '../types';

type Localized = Record<Language, string>;

export interface PracticeQuestion {
  sender: Localized;
  message: Localized;
  isScam: boolean;
  why: Localized;
}

// Two sets with the same mix (3 scams, 2 real), so a first and second try can be compared fairly
// without anyone simply remembering the answers.
export const PRACTICE_SETS: PracticeQuestion[][] = [
  [
    {
      sender: { en: 'Maybank Alert', ms: 'Amaran Maybank', zh: 'Maybank 提醒' },
      message: {
        en: 'Your account is blocked. Send us your 6-digit TAC within 30 minutes.',
        ms: 'Akaun anda disekat. Hantar kod TAC 6 digit kepada kami dalam 30 minit.',
        zh: '您的账户已被冻结。请在 30 分钟内把 6 位数 TAC 发给我们。',
      },
      isScam: true,
      why: {
        en: 'A real bank never asks for your TAC code.',
        ms: 'Bank sebenar tidak pernah meminta kod TAC anda.',
        zh: '真正的银行绝不会向您要 TAC 验证码。',
      },
    },
    {
      sender: { en: 'Health Clinic', ms: 'Klinik Kesihatan', zh: '政府诊所' },
      message: {
        en: 'Reminder: your appointment is on Monday, 9.30 am. Please bring your clinic book.',
        ms: 'Peringatan: temujanji anda pada hari Isnin, 9.30 pagi. Sila bawa buku rawatan.',
        zh: '提醒：您的预约是星期一早上 9 点 30 分。请带上诊所手册。',
      },
      isScam: false,
      why: {
        en: 'It does not ask for money, codes or a link.',
        ms: 'Ia tidak meminta wang, kod atau menyuruh anda menekan pautan.',
        zh: '它没有要钱、要验证码，也没有叫您点链接。',
      },
    },
    {
      sender: { en: 'Unknown number', ms: 'Nombor tidak dikenali', zh: '陌生号码' },
      message: {
        en: 'Hi Mum, this is my new number. Can you send me RM2,000 now? I will explain later.',
        ms: 'Mak, ini nombor baru saya. Boleh hantar RM2,000 sekarang? Nanti saya terangkan.',
        zh: '妈，这是我的新号码。现在可以转 RM2,000 给我吗？等下再解释。',
      },
      isScam: true,
      why: {
        en: 'Call your child on the old number first. Scammers pretend to be family.',
        ms: 'Telefon anak anda di nombor lama dahulu. Penipu suka menyamar sebagai keluarga.',
        zh: '先打孩子原来的号码。骗子会假装是您的家人。',
      },
    },
    {
      sender: { en: 'Mei Ling (saved contact)', ms: 'Mei Ling (dalam kenalan)', zh: '美玲（已存联系人）' },
      message: {
        en: 'Ma, I will reach home at 7. Do you want me to buy fruit?',
        ms: 'Mak, saya sampai rumah pukul 7. Nak saya belikan buah?',
        zh: '妈，我 7 点到家。要我买水果吗？',
      },
      isScam: false,
      why: {
        en: 'It is a normal chat from a number you already saved.',
        ms: 'Ini sembang biasa daripada nombor yang sudah anda simpan.',
        zh: '这是您已存号码发来的普通聊天。',
      },
    },
    {
      sender: { en: 'Parcel Service', ms: 'Khidmat Bungkusan', zh: '包裹服务' },
      message: {
        en: 'Your parcel is held. Pay RM1.90 in 12 hours: parcel-my.example/pay',
        ms: 'Bungkusan anda ditahan. Bayar RM1.90 dalam 12 jam: parcel-my.example/pay',
        zh: '您的包裹被扣留。请在 12 小时内付 RM1.90：parcel-my.example/pay',
      },
      isScam: true,
      why: {
        en: 'The small fee is a trick to get your bank card details.',
        ms: 'Bayaran kecil itu helah untuk mendapatkan maklumat kad bank anda.',
        zh: '小额费用是个圈套，目的是骗取您的银行卡资料。',
      },
    },
  ],
  [
    {
      sender: { en: '“Inspector Razak”', ms: '“Inspektor Razak”', zh: '“Razak 警官”' },
      message: {
        en: 'You are under investigation. Move your money to our safe account today. Tell no one.',
        ms: 'Anda sedang disiasat. Pindahkan wang ke akaun selamat kami hari ini. Jangan beritahu sesiapa.',
        zh: '您正在被调查。今天就把钱转到我们的安全账户，不要告诉任何人。',
      },
      isScam: true,
      why: {
        en: 'Police never ask you to move money or keep it secret.',
        ms: 'Polis tidak pernah menyuruh anda memindahkan wang atau merahsiakannya.',
        zh: '警察绝不会叫您转钱，也不会叫您保密。',
      },
    },
    {
      sender: { en: 'Your bank', ms: 'Bank anda', zh: '您的银行' },
      message: {
        en: 'RM85.20 paid to TNB. Not you? Call the number on the back of your card.',
        ms: 'RM85.20 dibayar kepada TNB. Bukan anda? Hubungi nombor di belakang kad anda.',
        zh: '已付 RM85.20 给 TNB。不是您本人？请打卡片背面的号码。',
      },
      isScam: false,
      why: {
        en: 'No link and no code. It tells you to use the number on your own card.',
        ms: 'Tiada pautan atau kod. Ia menyuruh anda guna nombor pada kad anda sendiri.',
        zh: '没有链接，也不要验证码，只叫您打自己卡片上的号码。',
      },
    },
    {
      sender: { en: 'Old friend', ms: 'Kawan lama', zh: '老朋友' },
      message: {
        en: 'You are invited to my son’s wedding! Install this card to see it: Invitation.apk',
        ms: 'Jemput ke majlis kahwin anak saya! Pasang kad ini untuk lihat: Jemputan.apk',
        zh: '请来参加我儿子的婚礼！安装这个请帖来看：Invitation.apk',
      },
      isScam: true,
      why: {
        en: 'A file ending in .apk is an app that can take over your phone.',
        ms: 'Fail yang berakhir dengan .apk ialah aplikasi yang boleh mengawal telefon anda.',
        zh: '以 .apk 结尾的文件是软件，可能会控制您的手机。',
      },
    },
    {
      sender: { en: 'Residents’ group', ms: 'Kumpulan penduduk', zh: '居民群组' },
      message: {
        en: 'Morning exercise is at 7.30 am on Saturday at the park. Bring a hat!',
        ms: 'Senaman pagi pukul 7.30 pagi hari Sabtu di taman. Bawa topi!',
        zh: '星期六早上 7 点 30 分在公园做晨运。记得戴帽子！',
      },
      isScam: false,
      why: {
        en: 'It only shares a time and place. Nothing is asked of you.',
        ms: 'Ia hanya memberitahu masa dan tempat. Tiada apa-apa diminta.',
        zh: '它只告诉您时间和地点，没有要求您给任何东西。',
      },
    },
    {
      sender: { en: 'Investment teacher', ms: 'Guru pelaburan', zh: '投资老师' },
      message: {
        en: 'Put in RM1,000 and get RM5,000 back in 3 days. Guaranteed! Only 2 places left.',
        ms: 'Labur RM1,000 dan dapat RM5,000 dalam 3 hari. Dijamin! Tinggal 2 tempat sahaja.',
        zh: '投入 RM1,000，3 天拿回 RM5,000，保证赚钱！只剩 2 个名额。',
      },
      isScam: true,
      why: {
        en: 'No real investment can promise fast, guaranteed profit.',
        ms: 'Tiada pelaburan sebenar yang boleh menjamin untung cepat.',
        zh: '真正的投资不可能保证很快赚钱。',
      },
    },
  ],
];

interface PracticeCopy {
  homeTitle: string;
  homeText: string;
  homeButton: string;
  homeAgain: string;
  title: string;
  progress: (n: number, total: number) => string;
  question: string;
  scamButton: string;
  okButton: string;
  right: string;
  wrong: string;
  isScam: string;
  isOk: string;
  next: string;
  finish: string;
  resultTitle: string;
  firstTry: string;
  today: string;
  again: string;
  teachTitle: string;
  teachText: string;
  adviceLabel: string;
  adviceStart: string;
  shareButton: string;
  shareMessage: (score: number, total: number, advice: string) => string;
}

const APP_URL = 'https://jaga-care.vercel.app/';

export const PRACTICE_COPY: Record<Language, PracticeCopy> = {
  en: {
    homeTitle: 'Can you spot the scam?',
    homeText: '5 short messages. No marks lost, just practice.',
    homeButton: 'Start practice',
    homeAgain: 'Practise again',
    title: 'Spot the Scam',
    progress: (n, total) => `Message ${n} of ${total}`,
    question: 'Is this a scam?',
    scamButton: 'Yes, a scam',
    okButton: 'No, looks fine',
    right: 'Well done!',
    wrong: 'Good try. Now you know.',
    isScam: 'This is a scam.',
    isOk: 'This one is fine.',
    next: 'Next message',
    finish: 'See my score',
    resultTitle: 'You did it!',
    firstTry: 'First time',
    today: 'This time',
    again: 'Practise with new messages',
    teachTitle: 'Now teach your family',
    teachText: 'You know this now. Your advice can protect your children and grandchildren too.',
    adviceLabel: 'Your advice, in your own words',
    adviceStart: 'If someone rushes you to pay, stop and call me first.',
    shareButton: 'Send to family on WhatsApp',
    shareMessage: (score, total, advice) =>
      `I got ${score} out of ${total} in the JagaCare “Spot the Scam” practice!\n\nMy advice to you: ${advice}\n\nCan you beat my score? ${APP_URL}`,
  },
  ms: {
    homeTitle: 'Bolehkah anda kesan penipuan?',
    homeText: '5 mesej pendek. Tiada markah ditolak, latihan sahaja.',
    homeButton: 'Mula latihan',
    homeAgain: 'Latih sekali lagi',
    title: 'Kesan Penipuan',
    progress: (n, total) => `Mesej ${n} daripada ${total}`,
    question: 'Adakah ini penipuan?',
    scamButton: 'Ya, penipuan',
    okButton: 'Tidak, nampak biasa',
    right: 'Bagus!',
    wrong: 'Cubaan yang baik. Sekarang anda tahu.',
    isScam: 'Ini penipuan.',
    isOk: 'Yang ini tiada masalah.',
    next: 'Mesej seterusnya',
    finish: 'Lihat markah saya',
    resultTitle: 'Anda berjaya!',
    firstTry: 'Kali pertama',
    today: 'Kali ini',
    again: 'Latih dengan mesej baru',
    teachTitle: 'Sekarang ajar keluarga anda',
    teachText: 'Anda sudah tahu. Nasihat anda boleh melindungi anak dan cucu juga.',
    adviceLabel: 'Nasihat anda, dengan kata-kata sendiri',
    adviceStart: 'Jika ada orang mendesak anda bayar, berhenti dan telefon saya dahulu.',
    shareButton: 'Hantar kepada keluarga di WhatsApp',
    shareMessage: (score, total, advice) =>
      `Saya dapat ${score} daripada ${total} dalam latihan “Kesan Penipuan” JagaCare!\n\nNasihat saya: ${advice}\n\nBolehkah anda kalahkan markah saya? ${APP_URL}`,
  },
  zh: {
    homeTitle: '您能认出骗局吗？',
    homeText: '5 条短消息，答错也没关系，只是练习。',
    homeButton: '开始练习',
    homeAgain: '再练一次',
    title: '认出骗局',
    progress: (n, total) => `第 ${n} 条，共 ${total} 条`,
    question: '这是诈骗吗？',
    scamButton: '是诈骗',
    okButton: '不是，看起来正常',
    right: '答对了！',
    wrong: '没关系，现在您知道了。',
    isScam: '这是诈骗。',
    isOk: '这条没有问题。',
    next: '下一条',
    finish: '看我的分数',
    resultTitle: '您完成了！',
    firstTry: '第一次',
    today: '这一次',
    again: '用新消息再练一次',
    teachTitle: '现在教教您的家人',
    teachText: '您已经学会了。您的经验也能保护儿女和孙辈。',
    adviceLabel: '用您自己的话写下忠告',
    adviceStart: '如果有人催你付钱，先停下来，打电话给我。',
    shareButton: '用 WhatsApp 发给家人',
    shareMessage: (score, total, advice) =>
      `我在 JagaCare“认出骗局”练习中答对了 ${score}/${total} 题！\n\n我的忠告：${advice}\n\n你能超过我吗？${APP_URL}`,
  },
};
