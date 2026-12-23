import type { Language } from '../types';

export interface UsageCopy {
  title: string;
  text: string;
  open: string;
  since: string;
  checks: string;
  familyShares: string;
  adviceShares: string;
  rescueOpens: string;
  sessionChecks: string;
  firstScore: string;
  lastScore: string;
  notYet: string;
  types: string;
  send: string;
  reset: string;
  resetAsk: string;
  resetYes: string;
  resetNo: string;
}

export const USAGE_COPY: Record<Language, UsageCopy> = {
  en: {
    title: 'My usage numbers',
    text: 'Only numbers, kept on this phone. No messages or names. A JagaCare helper may ask for them.',
    open: 'Show my numbers',
    since: 'Counting since',
    checks: 'Checks done',
    familyShares: 'Sent to family',
    adviceShares: 'Advice sent',
    rescueOpens: 'Rescue guide opened',
    sessionChecks: 'Checks on session day (practice)',
    firstScore: 'First practice score',
    lastScore: 'Latest practice score',
    notYet: 'Not yet',
    types: 'Kinds of scam found',
    send: 'Send numbers on WhatsApp',
    reset: 'Start again from 0',
    resetAsk: 'Set all these numbers to 0? Practice scores stay.',
    resetYes: 'Yes, set to 0',
    resetNo: 'No, keep them',
  },
  ms: {
    title: 'Angka penggunaan saya',
    text: 'Angka sahaja, disimpan di telefon ini. Tiada mesej atau nama. Pembantu JagaCare mungkin memintanya.',
    open: 'Tunjuk angka saya',
    since: 'Dikira sejak',
    checks: 'Semakan dibuat',
    familyShares: 'Dihantar kepada keluarga',
    adviceShares: 'Nasihat dihantar',
    rescueOpens: 'Panduan penyelamatan dibuka',
    sessionChecks: 'Semakan pada hari sesi (latihan)',
    firstScore: 'Markah latihan pertama',
    lastScore: 'Markah latihan terkini',
    notYet: 'Belum ada',
    types: 'Jenis penipuan ditemui',
    send: 'Hantar angka di WhatsApp',
    reset: 'Mula semula dari 0',
    resetAsk: 'Tukar semua angka ini kepada 0? Markah latihan kekal.',
    resetYes: 'Ya, tukar kepada 0',
    resetNo: 'Tidak, simpan',
  },
  zh: {
    title: '我的使用次数',
    text: '只有数字，存在这部手机里，没有消息内容和姓名。JagaCare 志愿者可能会问您这些数字。',
    open: '查看我的次数',
    since: '开始日期',
    checks: '检查次数',
    familyShares: '发给家人',
    adviceShares: '发送忠告',
    rescueOpens: '打开急救指南',
    sessionChecks: '活动当天的检查（练习）',
    firstScore: '第一次练习分数',
    lastScore: '最近一次练习分数',
    notYet: '还没有',
    types: '发现的骗局种类',
    send: '用 WhatsApp 发送次数',
    reset: '从 0 重新计算',
    resetAsk: '要把这些次数改成 0 吗？练习分数会保留。',
    resetYes: '是，改成 0',
    resetNo: '不，保留',
  },
};
