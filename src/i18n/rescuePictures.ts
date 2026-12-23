import type { Language } from '../types';

export interface RescuePictureText {
  chat: string;
  number: string;
  receipt: string;
  /** A second scam: someone offers to get the money back for a fee. */
  refundOffer: string;
  newCode: string;
  phoneMayDiffer: string;
}

export const RESCUE_PICTURES: Record<Language, RescuePictureText> = {
  en: {
    chat: 'Chat',
    number: 'Phone number',
    receipt: 'Receipt',
    refundOffer: 'Pay RM500. I will get your money back!',
    newCode: 'New code',
    phoneMayDiffer: 'Your phone may look a little different.',
  },
  ms: {
    chat: 'Sembang',
    number: 'Nombor telefon',
    receipt: 'Resit',
    refundOffer: 'Bayar RM500. Saya dapatkan semula wang anda!',
    newCode: 'Kod baharu',
    phoneMayDiffer: 'Telefon anda mungkin nampak sedikit berbeza.',
  },
  zh: {
    chat: '聊天记录',
    number: '对方号码',
    receipt: '转账收据',
    refundOffer: '付 RM500，我帮您把钱追回来！',
    newCode: '新验证码',
    phoneMayDiffer: '您手机上的画面可能稍有不同。',
  },
};
