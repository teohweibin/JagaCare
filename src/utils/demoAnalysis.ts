import type { AnalysisResult, BankLookupSummary, Language, PhoneLookupSummary, ResultCopy, SubmittedInput, Verdict } from '../types';
import { getLocalScamFlag } from './localFlags';

const COPY: Record<Language, Record<'stop' | 'wait' | 'safe' | 'upload', ResultCopy>> = {
  en: {
    stop: { headline: 'Stop — this looks like a scam', scam_category: 'Possible scam', simple_summary: 'This has signs of someone trying to rush or trick you. Do not reply, click, install anything, or send money.', red_flags: [{ quoted_clue: 'Urgent request or suspicious detail', plain_explanation: 'Real organisations do not pressure you to act immediately by message.' }], safe_check_steps: ['Do not use any link or phone number in the message.', 'Call the official number on your card or official website, or ask family to check with you.'], family_share_summary: 'I received something that may be a scam. Please look at it with me before I do anything.' },
    wait: { headline: 'Wait and check first', scam_category: 'Needs verification', simple_summary: 'There is not enough information to call this safe. Please verify it using an official contact before acting.', red_flags: [{ quoted_clue: 'Unfamiliar sender or request', plain_explanation: 'A message can look genuine even when it is not.' }], safe_check_steps: ['Do not send money, personal details, OTP or TAC codes.', 'Find the organisation’s official number yourself and call it.'], family_share_summary: 'Could you help me check this message before I respond or pay anything?' },
    safe: { headline: 'No clear scam sign found', scam_category: 'No obvious warning', simple_summary: 'This demo did not find a common warning sign. It cannot prove that a message or caller is safe.', red_flags: [{ quoted_clue: 'No common scam phrase found', plain_explanation: 'Scammers can use new wording, so it is still wise to be careful.' }], safe_check_steps: ['Never share OTP, TAC, passwords, or bank details.', 'If money is involved, verify independently with the official organisation.'], family_share_summary: 'I checked this in the JagaCare demo. It did not show an obvious warning, but please help me verify it if money is involved.' },
    upload: { headline: 'Demo preview: check the example', scam_category: 'Illustrative upload check', simple_summary: 'This free demo does not read voice notes. It shows how JagaCare would guide a person to pause and verify.', red_flags: [{ quoted_clue: 'Uploaded file', plain_explanation: 'A live version would inspect the contents; this public demo deliberately does not send your file anywhere.' }], safe_check_steps: ['Do not act on instructions in the file until you verify them.', 'Use the message examples or enter a phone or bank test number to explore the full demo.'], family_share_summary: 'I used the JagaCare demo to see the safety steps. Please help me verify this file before I act.' },
  },
  ms: {
    stop: { headline: 'Berhenti — ini nampak seperti penipuan', scam_category: 'Kemungkinan penipuan', simple_summary: 'Ini ada tanda seseorang cuba mendesak atau memperdaya anda. Jangan balas, tekan pautan, pasang apa-apa, atau hantar wang.', red_flags: [{ quoted_clue: 'Permintaan segera atau butiran mencurigakan', plain_explanation: 'Organisasi sebenar tidak mendesak anda bertindak segera melalui mesej.' }], safe_check_steps: ['Jangan gunakan pautan atau nombor telefon dalam mesej itu.', 'Hubungi nombor rasmi pada kad atau laman web rasmi, atau minta keluarga semak bersama anda.'], family_share_summary: 'Saya menerima sesuatu yang mungkin penipuan. Tolong lihat bersama saya sebelum saya buat apa-apa.' },
    wait: { headline: 'Tunggu dan semak dahulu', scam_category: 'Perlu pengesahan', simple_summary: 'Maklumat belum cukup untuk menganggapnya selamat. Sahkan melalui saluran rasmi sebelum bertindak.', red_flags: [{ quoted_clue: 'Pengirim atau permintaan tidak dikenali', plain_explanation: 'Mesej boleh nampak asli walaupun sebenarnya tidak.' }], safe_check_steps: ['Jangan hantar wang, butiran peribadi, kod OTP atau TAC.', 'Cari nombor rasmi organisasi itu sendiri dan hubungi mereka.'], family_share_summary: 'Boleh tolong saya semak mesej ini sebelum saya membalas atau membuat bayaran?' },
    safe: { headline: 'Tiada tanda penipuan jelas ditemui', scam_category: 'Tiada amaran jelas', simple_summary: 'Demo ini tidak menemui tanda amaran biasa. Ia tidak boleh membuktikan mesej atau pemanggil itu selamat.', red_flags: [{ quoted_clue: 'Tiada frasa penipuan biasa ditemui', plain_explanation: 'Penipu boleh menggunakan ayat baru, jadi terus berhati-hati.' }], safe_check_steps: ['Jangan sesekali kongsi OTP, TAC, kata laluan atau butiran bank.', 'Jika melibatkan wang, sahkan sendiri dengan organisasi rasmi.'], family_share_summary: 'Saya menyemak ini dalam demo JagaCare. Tiada amaran jelas, tetapi tolong bantu saya sahkan jika melibatkan wang.' },
    upload: { headline: 'Pratonton demo: semak contoh', scam_category: 'Semakan muat naik contoh', simple_summary: 'Demo percuma ini tidak membaca nota suara yang dimuat naik. Ia menunjukkan cara JagaCare meminta anda berhenti dan mengesahkan.', red_flags: [{ quoted_clue: 'Fail dimuat naik', plain_explanation: 'Versi langsung akan memeriksa kandungan; demo awam ini tidak menghantar fail anda ke mana-mana.' }], safe_check_steps: ['Jangan ikut arahan dalam fail sebelum anda mengesahkannya.', 'Gunakan contoh mesej atau nombor ujian untuk meneroka demo penuh.'], family_share_summary: 'Saya menggunakan demo JagaCare untuk melihat langkah keselamatan. Tolong bantu saya sahkan fail ini sebelum bertindak.' },
  },
  zh: {
    stop: { headline: '停止——这看起来像骗局', scam_category: '可能的诈骗', simple_summary: '这里有催促或欺骗您的迹象。请不要回复、点击、安装任何东西或转账。', red_flags: [{ quoted_clue: '紧急要求或可疑细节', plain_explanation: '真正的机构不会通过短信催促您马上行动。' }], safe_check_steps: ['不要使用信息中的链接或电话号码。', '请自行找到卡片或官网上的官方号码，或请家人和您一起核实。'], family_share_summary: '我收到的内容可能是诈骗。请在我做任何事前和我一起看看。' },
    wait: { headline: '先等一等，再核实', scam_category: '需要核实', simple_summary: '资料不足，不能说它安全。请通过官方渠道核实后再行动。', red_flags: [{ quoted_clue: '不熟悉的发件人或要求', plain_explanation: '信息看起来真实，也可能并不是真的。' }], safe_check_steps: ['不要转账、提供个人资料、OTP 或 TAC 验证码。', '请自行寻找该机构的官方号码并致电。'], family_share_summary: '您能帮我核实这条信息吗？我回复或付款前想先确认。' },
    safe: { headline: '未发现明显诈骗迹象', scam_category: '没有明显警告', simple_summary: '此演示没有发现常见警告迹象，但不能证明信息或来电安全。', red_flags: [{ quoted_clue: '未发现常见诈骗用语', plain_explanation: '骗子会使用新说法，所以仍要小心。' }], safe_check_steps: ['绝不要分享 OTP、TAC、密码或银行资料。', '涉及金钱时，请自行向官方机构核实。'], family_share_summary: '我在 JagaCare 演示中检查了这项内容。它没有显示明显警告，但如果涉及钱，请帮我核实。' },
    upload: { headline: '演示预览：检查示例', scam_category: '示例上传检查', simple_summary: '这个免费演示不会读取上传的语音。它会展示 JagaCare 如何引导用户暂停并核实。', red_flags: [{ quoted_clue: '已上传的文件', plain_explanation: '正式版本会检查内容；这个公开演示不会把您的文件发送到任何地方。' }], safe_check_steps: ['在核实之前，请不要遵照文件中的指示。', '请使用消息示例或输入测试号码，探索完整演示。'], family_share_summary: '我用 JagaCare 演示查看了安全步骤。请在我行动前帮我核实这个文件。' },
  },
};

// English and Malay words use word boundaries; Chinese has no spaces, so it is matched as plain substrings.
const RISK_PATTERN = /\b(otp|tac|password|pin|verify|verification|blocked|suspended|urgent|immediately|click|link|transfer|payment|parcel|delivery|police|pdrm|lhdn|bank|apk|bitcoin|crypto|investment|refund|prize|winner|sahkan|pengesahan|disekat|digantung|dibekukan|segera|klik|pautan|pindahan|bayaran|bungkusan|polis|pelaburan|hadiah|pemenang|tugasan|sambilan|dijamin)\b|https?:\/\/|\.apk|验证|暂停|冻结|紧急|立即|马上|点击|链接|转账|付款|包裹|快递|警察|银行|投资|中奖|退款|兼职|任务|保证|密码/i;
const MONEY_PATTERN = /\b(transfer|payment|bank|otp|tac|apk|urgent|police|pdrm|lhdn|guaranteed|part-time|pindahan|bayaran|segera|polis|dijamin|sambilan)\b|https?:\/\/|\.apk|转账|付款|银行|紧急|警察|保证|兼职/i;

function phoneNumbers(text: string) { return text.match(/(?:\+?60|0)1\d[-\s]?\d{3,4}[-\s]?\d{3,4}/g) ?? []; }

export function getWaitCopy(language: Language): ResultCopy {
  return COPY[language].wait;
}

export interface LiveLookup {
  phone?: PhoneLookupSummary;
  bank?: BankLookupSummary;
}

export function analyzeDemo(input: SubmittedInput, language: Language, lookup?: LiveLookup): AnalysisResult {
  // Voice notes are not read yet. Photos never get here: see imageCheck.ts.
  if (input.type === 'image' || input.type === 'audio') return { verdict: 'WAIT', ...COPY[language].upload, extracted_phone_numbers: [] };
  if (input.type === 'phone') {
    const flag = getLocalScamFlag('phone', input.phoneNumber, language);
    const db = lookup?.phone?.available ? lookup.phone : undefined;
    // Live PenipuMY reports (police, verified, or marked fraud) or a hacked business number force STOP. A number is never SAFE.
    const reported = Boolean(db && (db.police_report_count > 0 || db.verified_report_count > 0 || db.fraud || db.business_tier === 'compromised'));
    const verdict: Verdict = flag || reported || input.claimedIdentity === 'bank' || input.claimedIdentity === 'police_gov' ? 'STOP' : 'WAIT';
    const base = COPY[language][verdict === 'STOP' ? 'stop' : 'wait'];
    return { verdict, ...base, red_flags: flag ? [{ quoted_clue: input.phoneNumber ?? '', plain_explanation: flag.reason }] : base.red_flags, extracted_phone_numbers: input.phoneNumber ? [input.phoneNumber] : [], ...(db ? { phone_lookup: db } : {}) };
  }
  if (input.type === 'bank') {
    const flag = getLocalScamFlag('bank', input.bankAccount, language);
    const db = lookup?.bank?.available ? lookup.bank : undefined;
    const reported = Boolean(db && (db.police_report_count > 0 || db.verified_report_count > 0 || db.fraud || db.bnm_alert));
    const stop = Boolean(flag) || reported;
    const base = COPY[language][stop ? 'stop' : 'wait'];
    return { verdict: stop ? 'STOP' : 'WAIT', ...base, red_flags: flag ? [{ quoted_clue: input.bankAccount ?? '', plain_explanation: flag.reason }] : base.red_flags, extracted_phone_numbers: [], ...(db ? { bank_lookup: db } : {}) };
  }
  const text = input.text ?? '';
  const verdict: Verdict = MONEY_PATTERN.test(text) ? 'STOP' : RISK_PATTERN.test(text) ? 'WAIT' : 'SAFE';
  return { verdict, ...COPY[language][verdict.toLowerCase() as 'stop' | 'wait' | 'safe'], extracted_phone_numbers: phoneNumbers(text) };
}

type CopyKey = 'stop' | 'wait' | 'safe' | 'upload';
const LANGS: Language[] = ['en', 'ms', 'zh'];
const COPY_KEYS: CopyKey[] = ['stop', 'wait', 'safe', 'upload'];

// Work out which copy block a result was built from (in any language), so an
// upload result stays an upload result after translation.
function findCopyKey(result: AnalysisResult): CopyKey {
  for (const lang of LANGS) {
    for (const key of COPY_KEYS) {
      if (COPY[lang][key].headline === result.headline) return key;
    }
  }
  return result.verdict.toLowerCase() as CopyKey;
}

function isGenericFlag(key: CopyKey, clue: string | undefined) {
  return LANGS.some((lang) => COPY[lang][key].red_flags.some((rf) => rf.quoted_clue === clue));
}

export function translateDemo(result: AnalysisResult, language: Language): AnalysisResult {
  if (result.translations) return { ...result, ...result.translations[language] };
  const key = findCopyKey(result);
  const base = COPY[language][key];
  // Keep specific red flags (a flagged phone or account) and translate their reason, instead of
  // replacing them with the generic warning.
  const red_flags = result.red_flags.every((rf) => isGenericFlag(key, rf.quoted_clue))
    ? base.red_flags
    : result.red_flags.map((rf) => {
        const flag = getLocalScamFlag('phone', rf.quoted_clue, language) ?? getLocalScamFlag('bank', rf.quoted_clue, language);
        return flag ? { ...rf, plain_explanation: flag.reason } : rf;
      });
  return { ...result, ...base, red_flags };
}
