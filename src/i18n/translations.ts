import type { Language } from '../types';

export interface ExampleItem {
  id: string;
  label: string;
  text: string;
}

export interface EmergencyStep {
  todo: string;
  /** The reason, in plain words. People follow a step they understand. */
  why: string;
  /** A button shown inside the step. */
  action?: 'bank' | '997' | 'family';
}

export interface EmergencyScenarioContent {
  tabLabel: string;
  steps: EmergencyStep[];
}

export interface BankHotline {
  name: string;
  displayPhone: string;
  telHref: string;
  /** Hours the bank publishes for this line. Left out when the bank does not say. */
  hours?: '24h' | { open: number; close: number };
}

export interface PortalInfo {
  id: 'semak_mule' | 'poslaju' | 'jnt' | 'bnm';
  label: string;
  url: string;
}

export interface TranslationBundle {
  brandTitle: string;
  speechLocale: string;
  home: {
    messagePrivacy: string;
    pasteSectionTitle: string;
    pasteButton: string;
    clearButton: string;
    textareaPlaceholder: string;
    emptyTextError: string;
    clipboardError: string;
    checkMessageButton: string;
    uploadAudioButton: string;
    audioTooLargeError: string;
    imageTooLargeError: string;
    tryExampleLabel: string;
    examples: ExampleItem[];
    rescueNow: string;
    recentChecksTitle: string;
    recentChecksClear: string;
    recentChecksEmpty: string;
    verdictLabels: {
      STOP: string;
      WAIT: string;
      SAFE: string;
    };
    inputTypeLabels: {
      text: string;
      image: string;
      audio: string;
      phone: string;
      bank: string;
    };
    phoneInputLabel: string;
    phoneInputPlaceholder: string;
    phoneEmptyError: string;
    phoneInvalidError: string;
    claimedByLabel: string;
    claimedOptions: {
      bank: string;
      police_gov: string;
      courier: string;
      family: string;
      seller: string;
      not_sure: string;
    };
    checkPhoneButton: string;
    tryTestPhoneLabel: string;
    bankInputLabel: string;
    bankInputPlaceholder: string;
    bankEmptyError: string;
    bankInvalidError: string;
    bankNameLabel: string;
    bankClaimedByLabel: string;
    checkBankButton: string;
    tryTestBankLabel: string;
    extractedFoundLabel: string;
    checkExtractedPrefix: string;
  };
  familyModal: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    nameError: string;
    phoneError: string;
    saveButton: string;
    cancelButton: string;
    savedToast: string;
    sharedToast: string;
  };
  results: {
    loadingTitle: string;
    loadingPhotoTitle: string;
    checkProblem: Record<
      'image' | 'audio',
      Record<'unreadable' | 'failed', { title: string; text: string }>
    >;
    loadingSub: string;
    cancelButton: string;
    errorTitle: string;
    tryAgainButton: string;
    checkingAudioPrefix: string;
    checkingImagePrefix: string;
    checkingPhonePrefix: string;
    checkingBankPrefix: string;
    extractedNumberTitle: string;
    checkExtractedButtonPrefix: string;
    copySemakMuleButton: string;
    copiedSemakMuleToast: string;
    copyPenipuMyButton: string;
    copiedPenipuMyToast: string;
    truecallerButton: string;
    dbSummaryTitle: string;
    dbPoliceReports: string;
    dbCommunityReports: string;
    dbBnmAlert: string;
    dbBnmYes: string;
    dbSpoofingBadge: string;
    dbCompromisedBadge: string;
    dbNotCheckedYet: string;
    dbPolicePendingNote: string;
    policeCheckPendingBanner: string;
    policeCheck: {
      title: string;
      notSafeNote: string;
      stopNote: string;
      howTitle: string;
      chooseStep: string;
      pasteStep: string;
      tapStep: string;
      button: string;
      copyNote: string;
      resultNote: string;
      banner: string;
    };
    dbZeroReportsNote: string;
    dbUnavailableNote: string;
    localFlagBadgeTitle: string;
    markAsScamButton: string;
    markScamCardTitle: string;
    markScamQuickReasons: string[];
    markScamReasonPlaceholder: string;
    markScamSaveButton: string;
    markScamCancelButton: string;
    markScamSavedToast: string;
    removeLocalFlagButton: string;
    removeLocalFlagToast: string;
    phoneVerdictBanner: {
      reportsFound: string;
      suspiciousFound: string;
      noReportsFound: string;
    };
    bankVerdictBanner: {
      reportsFound: string;
      suspiciousFound: string;
      noReportsFound: string;
    };
    verdictBanner: {
      STOP: string;
      WAIT: string;
      SAFE: string;
    };
    readAloudButton: string;
    stopReadingButton: string;
    speechUnsupported: string;
    translatingBanner: string;
    translateErrorToast: string;
    whyRiskyTitle: string;
    whatCheckedTitle: string;
    safeStepsTitle: string;
    portalsTitle: string;
    sendToFamilyButton: string;
    checkAnotherButton: string;
    emergencyButton: string;
    portals: Record<PortalInfo['id'], string>;
    whatsappSharePrefix: string;
    whatsappShareWarningsTitle: string;
    copyResultButton: string;
    copiedResultToast: string;
    trends: {
      title: string;
      checksUnitSingular: string;
      checksUnitPlural: string;
      flaggedRiskySuffix: string;
      emptyText: string;
      footerNote: string;
      chartAriaLabel: string;
      categories: {
        impersonation: string;
        phishing: string;
        investment: string;
        payment: string;
        safe: string;
        other: string;
      };
    };
  };
  emergency: {
    alertTitle: string;
    alertSub: string;
    questionTitle: string;
    whyLabel: string;
    showBanksCta: string;
    callFamilyCta: (name: string) => string;
    scenarios: {
      money: EmergencyScenarioContent;
      apk: EmergencyScenarioContent;
      otp: EmergencyScenarioContent;
    };
    call997Cta: string;
    warnFamilyCta: string;
    hijackWarningMessage: string;
    bankHotlinesTitle: string;
    bankHotlinesSub: string;
    bankHours24: string;
    bankHours: (open: number, close: number) => string;
  };
  onboarding: {
    skipButton: string;
    readAloudButton: string;
    stopReadingButton: string;
    backButtonLabel: string;
    nextButton: string;
    stepLabel: (current: number, total: number) => string;
    phoneChoiceLabel: string;
    steps: {
      stop: { title: string; caption: string };
      screenshot: { title: string; caption: string };
      upload: { title: string; caption: string };
      result: { title: string };
    };
    pictures: {
      scamMessage: string;
      scamLink: string;
      stop: { label: string; meaning: string };
      wait: { label: string; meaning: string };
      safe: { label: string; meaning: string };
      askFamily: string;
      familyReply: string;
    };
    slide3: {
      title: string;
      subtitle: string;
      homeScreenTip: string;
      saveAndStartButton: string;
      skipForNowButton: string;
    };
  };
}

// From the banks' own websites on 23 Dec 2026, using the scam or fraud line where there is one. CIMB,
// RHB, Hong Leong, HSBC, OCBC and GXBank were read from search summaries of those sites. Call to check before a public event: a wrong number here could cost someone their savings.
export const BANK_HOTLINES: BankHotline[] = [
  { name: 'Maybank', displayPhone: '03-5891-4744', telHref: 'tel:0358914744', hours: '24h' },
  { name: 'CIMB', displayPhone: '03-6204-7788', telHref: 'tel:0362047788', hours: '24h' },
  { name: 'Public Bank', displayPhone: '03-2177-3555', telHref: 'tel:0321773555', hours: '24h' },
  { name: 'RHB', displayPhone: '03-9206-8118', telHref: 'tel:0392068118', hours: '24h' },
  { name: 'Hong Leong Bank', displayPhone: '03-7626-8899', telHref: 'tel:0376268899', hours: '24h' },
  { name: 'AmBank', displayPhone: '03-2178-8888', telHref: 'tel:0321788888', hours: { open: 9, close: 21 } },
  { name: 'Bank Islam', displayPhone: '03-2690-0900', telHref: 'tel:0326900900', hours: '24h' },
  { name: 'BSN', displayPhone: '03-2613-1900', telHref: 'tel:0326131900' },
  { name: 'Bank Rakyat', displayPhone: '1300-80-5454', telHref: 'tel:1300805454' },
  { name: 'Affin Bank', displayPhone: '03-8230-2222', telHref: 'tel:0382302222', hours: { open: 8, close: 24 } },
  { name: 'Alliance Bank', displayPhone: '03-5516-9800', telHref: 'tel:0355169800', hours: '24h' },
  { name: 'Agrobank', displayPhone: '1300-88-2476', telHref: 'tel:1300882476', hours: { open: 9, close: 19 } },
  { name: 'Bank Muamalat', displayPhone: '03-2615-8000', telHref: 'tel:0326158000' },
  { name: 'MBSB Bank', displayPhone: '03-2083-7900', telHref: 'tel:0320837900', hours: '24h' },
  { name: 'HSBC', displayPhone: '03-8800-7420', telHref: 'tel:0388007420', hours: '24h' },
  { name: 'OCBC', displayPhone: '03-8317-5000', telHref: 'tel:0383175000', hours: '24h' },
  { name: 'UOB', displayPhone: '03-2612-8100', telHref: 'tel:0326128100', hours: '24h' },
  { name: 'Standard Chartered', displayPhone: '03-7849-6888', telHref: 'tel:0378496888', hours: '24h' },
  { name: 'GXBank', displayPhone: '03-7498-3188', telHref: 'tel:0374983188', hours: '24h' },
  { name: 'Touch ’n Go eWallet', displayPhone: '03-5022-3888', telHref: 'tel:0350223888', hours: '24h' },
];

export const PORTAL_URLS: Record<PortalInfo['id'], string> = {
  semak_mule: 'https://semakmule.rmp.gov.my',
  poslaju: 'https://tracking.pos.com.my',
  jnt: 'https://www.jtexpress.my/tracking',
  bnm: 'https://www.bnm.gov.my/scam-alert',
};

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    brandTitle: 'JagaCare',
    speechLocale: 'en-MY',
    home: {
      messagePrivacy: 'Messages and voice notes are sent to Google’s AI to be checked. Leave out passwords and codes.',
      pasteSectionTitle: 'Paste Message Text',
      pasteButton: 'Paste',
      clearButton: 'Clear',
      textareaPlaceholder: 'Paste the suspicious WhatsApp, Telegram, or SMS message here...',
      emptyTextError: 'Please paste or type a message first before checking.',
      clipboardError: 'Could not read your clipboard automatically. Please tap inside the box and paste.',
      checkMessageButton: 'Check Message',
      uploadAudioButton: 'Upload Voice Note / Audio',
      audioTooLargeError: 'This audio file is too large. Please choose a file smaller than 4MB.',
      imageTooLargeError: 'This photo is too large. Please choose an image smaller than 20MB.',
      tryExampleLabel: 'Try an example:',
      examples: [
        {
          id: 'bank',
          label: 'Fake Bank SMS',
          text: 'RM0.00 MAYBANK: Your MAE account is suspended due to suspicious transaction RM2,450.00. Verify within 2 hours at http://maybank2u-verify-my.com or funds will be frozen.',
        },
        {
          id: 'job',
          label: 'Telegram Job Scam',
          text: 'Hi! Join our Telegram VIP part-time task team. Just like 3 TikTok videos and get RM50 instant Touch n Go transfer! Upgrade RM300 VIP task to earn RM1,200 daily guaranteed! Contact @HR_Jason88 now.',
        },
        {
          id: 'safe',
          label: 'Safe Family Message',
          text: 'Hi Ma, I just reached KL safely. Remember to take your afternoon medicine and drink more water. I will bring dinner back at 6:30pm!',
        },
      ],
      rescueNow: 'Already paid? Tap here.',
      recentChecksTitle: 'Recent Checks (Last 5)',
      recentChecksClear: 'Clear',
      recentChecksEmpty: 'No checks yet. Your last 5 message checks will be saved here so you can view them again anytime.',
      verdictLabels: {
        STOP: 'STOP',
        WAIT: 'WAIT',
        SAFE: 'SAFE',
      },
      inputTypeLabels: {
        text: 'Message',
        image: 'Photo',
        audio: 'Voice Note',
        phone: 'Phone Number',
        bank: 'Bank Account',
      },
      phoneInputLabel: 'Enter Phone Number',
      phoneInputPlaceholder: 'e.g., 012-3456789 or +6011...',
      phoneEmptyError: 'Please type or paste a phone number first.',
      phoneInvalidError: 'Please enter a valid phone number (at least 7 digits).',
      claimedByLabel: 'Who do they claim to be?',
      claimedOptions: {
        bank: 'Bank',
        police_gov: 'Police / Gov / LHDN / MCMC',
        courier: 'Courier / Parcel',
        family: 'Friend / Family',
        seller: 'Online Seller / Stranger',
        not_sure: 'Not Sure',
      },
      checkPhoneButton: 'Check This Number',
      tryTestPhoneLabel: 'Try test scam number:',
      bankInputLabel: 'Enter Bank Account Number',
      bankInputPlaceholder: 'e.g., 1122 3344 5566 or 5140...',
      bankEmptyError: 'Please type or paste a bank account number first.',
      bankInvalidError: 'Please enter a valid bank account number (at least 8 digits).',
      bankNameLabel: 'Which bank? (Optional)',
      bankClaimedByLabel: 'Who asked you to transfer to this account?',
      checkBankButton: 'Check This Bank Account',
      tryTestBankLabel: 'Try test scam account:',
      extractedFoundLabel: 'Phone number found in message:',
      checkExtractedPrefix: 'Check extracted number:',
    },
    familyModal: {
      title: 'Trusted Family Member',
      subtitle: 'Save a trusted family member so you can send suspicious messages to them in one tap.',
      nameLabel: "Family Member's Name",
      namePlaceholder: 'e.g., Mei Ling / Ah Boy',
      phoneLabel: 'WhatsApp Phone Number',
      phonePlaceholder: 'e.g., 012-345 6789',
      nameError: 'Please enter your family member’s name.',
      phoneError: 'Please enter a valid phone number with at least 7 digits.',
      saveButton: 'Save Contact',
      cancelButton: 'Cancel',
      savedToast: 'Trusted family contact saved!',
      sharedToast: 'Contact saved! Opening WhatsApp to share with your family member.',
    },
    results: {
      loadingTitle: 'Checking safely for you...',
      loadingPhotoTitle: 'Reading your photo...',
      checkProblem: {
        image: {
          unreadable: { title: 'We could not read this photo', text: 'Please take a clearer screenshot and try again. Do not reply or pay yet.' },
          failed: { title: 'We could not check this photo', text: 'This does not mean it is safe. Do not reply or pay yet. Try again, or ask your family to look at it.' },
        },
        audio: {
          unreadable: { title: 'We could not hear this clearly', text: 'Please try a clearer recording. Do not reply or pay yet.' },
          failed: { title: 'We could not check this voice note', text: 'This does not mean it is safe. Do not reply or pay yet. Try again, or ask your family to look at it.' },
        },
      },
      loadingSub: 'Please wait a moment. Do not reply or click anything yet.',
      cancelButton: 'Cancel',
      errorTitle: 'Could not complete check',
      tryAgainButton: 'Try Again',
      checkingAudioPrefix: 'Checking audio:',
      checkingImagePrefix: 'Checked photo:',
      checkingPhonePrefix: 'Checking phone number:',
      checkingBankPrefix: 'Checking bank account:',
      extractedNumberTitle: 'Phone number found in this message',
      checkExtractedButtonPrefix: '📞 Check extracted number:',
      copySemakMuleButton: '📋 Copy & Check on PDRM Semak Mule',
      copiedSemakMuleToast: 'Copied! Paste it into Semak Mule to check police reports',
      copyPenipuMyButton: '📋 Copy & Check on Penipu.my',
      copiedPenipuMyToast: 'Copied! Paste it into Penipu.my to check community reports',
      truecallerButton: '🔍 Check on Truecaller Scam Checker',
      dbSummaryTitle: 'Database Check Summary',
      dbPoliceReports: 'Police Reports:',
      dbCommunityReports: 'Community Reports:',
      dbBnmAlert: 'BNM Alert:',
      dbBnmYes: 'Yes',
      dbSpoofingBadge: 'Official Number Often Faked',
      dbCompromisedBadge: 'Business Number Taken Over by Scammers',
      dbNotCheckedYet: 'Not checked yet',
      dbPolicePendingNote: 'The police check is not finished. This does not mean it is safe. Please check again later.',
      policeCheckPendingBanner: 'WAIT — Police Check Not Finished. Do not pay yet.',
      policeCheck: {
        title: 'We could not check the police records',
        notSafeNote: 'This does not mean it is safe. Do not pay yet.',
        stopNote: 'This still looks like a scam. Do not reply or pay, even if the police site shows nothing.',
        howTitle: 'You can check on the police website:',
        chooseStep: 'Choose “No Telefon”',
        pasteStep: 'Press and hold the box, then tap Paste',
        tapStep: 'Tap “SEMAK”',
        button: 'Check with the police (Semak Mule)',
        copyNote: 'We copy the number for you. The police website will open.',
        resultNote: 'If it shows police reports, do not pay. If it shows nothing, still ask your family first.',
        banner: 'WAIT — Police Records Not Checked. Do not pay yet.',
      },
      dbZeroReportsNote: '0 reports found yet — still be careful, scammers constantly switch SIM cards.',
      dbUnavailableNote: '',
      localFlagBadgeTitle: '⚠️ Previously Flagged as Suspicious on This Device',
      markAsScamButton: '🚩 Mark This Number/Account as Scam',
      markScamCardTitle: 'Save a local warning on this device',
      markScamQuickReasons: [
        'Fake Police / Bank Call',
        'Asked for Money / OTP',
        'Fake Online Seller / Parcel',
      ],
      markScamReasonPlaceholder: 'Short note (e.g., Pretended to be LHDN)',
      markScamSaveButton: 'Save Warning on This Device',
      markScamCancelButton: 'Cancel',
      markScamSavedToast: 'Saved warning on this device so you stay protected next time!',
      removeLocalFlagButton: 'Remove local warning',
      removeLocalFlagToast: 'Local warning removed.',
      phoneVerdictBanner: {
        reportsFound: '🛑 STOP — Scam Reports Found. Do NOT reply, answer, or pay.',
        suspiciousFound: '⚠️ WAIT — Suspicious Reports Found. Check safely first.',
        noReportsFound: 'WAIT — No Reports Found Yet. Still Be Careful.',
      },
      bankVerdictBanner: {
        reportsFound: '🛑 STOP — Scam Reports Found for This Bank Account. Do NOT transfer money.',
        suspiciousFound: '⚠️ WAIT — Suspicious Reports Found for This Account. Check safely first.',
        noReportsFound: 'WAIT — No Reports Found Yet. Verify Carefully Before Transferring.',
      },
      verdictBanner: {
        STOP: 'STOP — Likely a Scam. Do NOT reply, click, or pay.',
        WAIT: 'WAIT — Looks Suspicious. Check safely first.',
        SAFE: 'NO OBVIOUS DANGER — Still never share OTP codes or transfer money to strangers.',
      },
      readAloudButton: 'Read This Aloud',
      stopReadingButton: 'Stop Reading',
      speechUnsupported: 'Voice reading is not supported on this browser.',
      translatingBanner: 'Translating result into English…',
      translateErrorToast: 'Could not translate this result right now. Please try again.',
      whyRiskyTitle: 'Why This Looks Risky',
      whatCheckedTitle: 'What We Checked',
      safeStepsTitle: 'How to Check Safely Before Acting',
      portalsTitle: 'Official Safe Check Portals',
      sendToFamilyButton: 'Send to Family to Double-Check',
      checkAnotherButton: 'Check Another Message',
      emergencyButton: 'Help! I Already Paid or Clicked a Link',
      portals: {
        semak_mule: 'PDRM Semak Mule',
        poslaju: 'Official PosLaju Tracker',
        jnt: 'Official J&T Express Tracker',
        bnm: 'Bank Negara Scam Alert',
      },
      whatsappSharePrefix: 'JagaCare Scam Check',
      whatsappShareWarningsTitle: 'Warning signs spotted:',
      copyResultButton: '📋 Copy Result Summary',
      copiedResultToast: 'Result copied to clipboard! Ready to paste into notes or chat.',
      trends: {
        title: 'Scam Detection Trends',
        checksUnitSingular: 'local check',
        checksUnitPlural: 'local checks',
        flaggedRiskySuffix: 'flagged STOP or WAIT',
        emptyText: 'Your check history is empty. Run checks to see your personal scam category trends here.',
        footerNote: 'Calculated privately from your saved local check history on this device.',
        chartAriaLabel: 'Bar chart showing the distribution of scam types from your local check history',
        categories: {
          impersonation: 'Impersonation',
          phishing: 'Phishing & Fake Links',
          investment: 'Investment & Job Scams',
          payment: 'Mule & Seller Risk',
          safe: 'Safe / No Threat',
          other: 'Other Suspicious',
        },
      },
    },
    emergency: {
      alertTitle: 'Calm Rescue Guide',
      alertSub: 'It is not your fault. Scammers trick many people. Take a deep breath and do one step at a time.',
      questionTitle: 'What happened?',
      whyLabel: 'Why?',
      showBanksCta: 'See my bank’s number',
      callFamilyCta: (name) => `Call ${name}`,
      scenarios: {
        money: {
          tabLabel: 'I sent money',
          steps: [
            {
              todo: 'Call your bank now. Say: “I was scammed. Please stop the money.”',
              why: 'The bank may still be able to stop the money and lock your account. The faster you call, the better the chance.',
              action: 'bank',
            },
            {
              todo: 'Then call 997. It is open 24 hours.',
              why: '997 is the government’s scam centre. It works with the police and the banks to find and freeze the money, even after it goes to another bank.',
              action: '997',
            },
            {
              todo: 'Do not delete anything. Take screenshots of the chat, the phone number and the receipt.',
              why: 'The bank and police need these as proof. They show where your money went.',
            },
            {
              todo: 'Do not pay anyone who says they can get your money back.',
              why: 'This is often a second scam. The bank, police and 997 do not ask for a fee to help you.',
            },
          ],
        },
        apk: {
          tabLabel: 'I installed an app or opened a file',
          steps: [
            {
              todo: 'Turn on Airplane Mode. Swipe down from the top of the screen and tap the aeroplane picture ✈. Check that Wi-Fi is off too.',
              why: 'The app may let the scammer control your phone from far away. With no internet, they are cut off.',
            },
            {
              todo: 'Use another phone to call your bank, then 997. Borrow one from family or a neighbour.',
              why: 'The bank can lock your account before money is taken. The scammer may be able to see what you do on your own phone.',
              action: 'bank',
            },
            {
              todo: 'Do not open your bank or eWallet app on this phone.',
              why: 'The bad app may see your password when you type it.',
            },
            {
              todo: 'Do not delete the app or reset the phone yet. Ask 997 or the police first.',
              why: 'The phone may hold proof that helps the police. After you report it, ask family or a phone shop to clean the phone.',
            },
          ],
        },
        otp: {
          tabLabel: 'I gave someone a code (OTP / TAC)',
          steps: [
            {
              todo: 'Was it a bank code? Call your bank now. Say: “Please lock my account.”',
              why: 'The code is like the key to your money. The scammer can use it within minutes.',
              action: 'bank',
            },
            {
              todo: 'Was it a WhatsApp code? Phone your family and friends now.',
              why: 'The scammer can use your WhatsApp to pretend to be you and ask them for money.',
              action: 'family',
            },
            {
              todo: 'Open WhatsApp and log in again with your own number. Ask family to help if you need it.',
              why: 'WhatsApp will send you a new code. When you log in with it, the scammer is logged out.',
            },
            {
              todo: 'Never tell anyone a code again, even if they say they are the bank or a friend.',
              why: 'Real banks, police and friends never need your code. Only a scammer asks for it.',
            },
          ],
        },
      },
      call997Cta: 'Call 997 now',
      warnFamilyCta: 'Warn family on WhatsApp',
      hijackWarningMessage:
        'URGENT: My WhatsApp or Telegram may have been hijacked. Please ignore any messages asking for money or OTP codes from my account until I call you.',
      bankHotlinesTitle: 'Official Malaysian Bank Hotlines',
      bankHotlinesSub: 'Tap your bank to call. No answer or closed? Call 997, open 24 hours.',
      bankHours24: 'Open 24 hours',
      bankHours: (open, close) => `Open ${open}am to ${close === 24 ? 'midnight' : `${close - 12}pm`}`,
    },
    onboarding: {
      skipButton: 'Skip',
      readAloudButton: '🔊 Read Aloud',
      stopReadingButton: 'Stop Reading',
      backButtonLabel: 'Back',
      nextButton: 'Next',
      stepLabel: (current, total) => `Step ${current} of ${total}`,
      phoneChoiceLabel: 'Which phone do you have?',
      steps: {
        stop: { title: 'Worrying message? Stop.', caption: 'Do not tap the link. Do not reply.' },
        screenshot: {
          title: 'Take a screenshot',
          caption: 'Press these 2 buttons together, then let go.',
        },
        upload: { title: 'Tap “Photo or screenshot”', caption: 'Then choose your screenshot.' },
        result: { title: 'Look at the colour' },
      },
      pictures: {
        scamMessage: 'Your bank account is blocked!',
        scamLink: 'Tap here now',
        stop: { label: 'STOP', meaning: 'Do not reply or pay.' },
        wait: { label: 'WAIT', meaning: 'Check with family first.' },
        safe: { label: 'NO OBVIOUS DANGER', meaning: 'Still be careful.' },
        askFamily: 'Is this a scam?',
        familyReply: 'Don\'t pay! I\'ll call you.',
      },
      slide3: {
        title: 'Add a family member (optional)',
        subtitle:
          'One tap to ask them for help on WhatsApp.',
        homeScreenTip:
          "📱 Tip: Save this app to your phone's Home Screen (tap your browser menu ⋮ or Share icon → 'Add to Home Screen') so it's always easy to find next to WhatsApp!",
        saveAndStartButton: 'Save & Start Checking',
        skipForNowButton: 'Skip for Now',
      },
    },
  },
  ms: {
    brandTitle: 'JagaCare',
    speechLocale: 'ms-MY',
    home: {
      messagePrivacy: 'Mesej dan nota suara dihantar kepada AI Google untuk disemak. Jangan masukkan kata laluan dan kod.',
      pasteSectionTitle: 'Tampal Teks Mesej',
      pasteButton: 'Tampal',
      clearButton: 'Padam',
      textareaPlaceholder: 'Tampal mesej WhatsApp, Telegram, atau SMS yang mencurigakan di sini...',
      emptyTextError: 'Sila tampal atau taip mesej terlebih dahulu sebelum menyemak.',
      clipboardError: 'Tidak dapat membaca papan keratan secara automatik. Sila tekan kotak dan tampal.',
      checkMessageButton: 'Semak Mesej',
      uploadAudioButton: 'Muat Naik Nota Suara / Audio',
      audioTooLargeError: 'Fail audio ini terlalu besar. Sila pilih fail yang kurang daripada 4MB.',
      imageTooLargeError: 'Gambar ini terlalu besar. Sila pilih gambar yang kurang daripada 20MB.',
      tryExampleLabel: 'Cuba contoh:',
      examples: [
        {
          id: 'bank',
          label: 'SMS Bank Palsu',
          text: 'RM0.00 MAYBANK: Akaun MAE anda telah digantung kerana transaksi mencurigakan RM2,450.00. Sahkan dalam masa 2 jam di http://maybank2u-verify-my.com atau wang anda akan dibekukan.',
        },
        {
          id: 'job',
          label: 'Penipuan Kerja Telegram',
          text: 'Hai! Sertai pasukan tugasan sambilan VIP Telegram kami. Cuma like 3 video TikTok dan dapat bayaran segera RM50 ke Touch n Go! Naik taraf tugasan VIP RM300 untuk jana RM1,200 sehari dijamin! Hubungi @HR_Jason88 sekarang.',
        },
        {
          id: 'safe',
          label: 'Mesej Keluarga Selamat',
          text: 'Hai Mak, saya baru sampai di KL dengan selamat. Ingat makan ubat petang dan minum banyak air ya. Nanti saya bawa balik makan malam pukul 6:30 petang!',
        },
      ],
      rescueNow: 'Sudah bayar? Tekan sini.',
      recentChecksTitle: 'Semakan Terkini (5 Terakhir)',
      recentChecksClear: 'Padam',
      recentChecksEmpty: 'Belum ada semakan lagi. 5 semakan mesej terakhir anda akan disimpan di sini supaya anda boleh melihatnya semula bila-bila masa.',
      verdictLabels: {
        STOP: 'BERHENTI',
        WAIT: 'TUNGGU',
        SAFE: 'SELAMAT',
      },
      inputTypeLabels: {
        text: 'Mesej',
        image: 'Gambar',
        audio: 'Nota Suara',
        phone: 'Nombor Telefon',
        bank: 'Akaun Bank',
      },
      phoneInputLabel: 'Masukkan Nombor Telefon',
      phoneInputPlaceholder: 'cth., 012-3456789 atau +6011...',
      phoneEmptyError: 'Sila taip atau tampal nombor telefon dahulu.',
      phoneInvalidError: 'Sila masukkan nombor telefon yang sah (sekurang-kurangnya 7 digit).',
      claimedByLabel: 'Mereka mengaku sebagai siapa?',
      claimedOptions: {
        bank: 'Bank',
        police_gov: 'Polis / Kerajaan / LHDN / MCMC',
        courier: 'Kurier / Bungkusan',
        family: 'Kawan / Keluarga',
        seller: 'Penjual Online / Orang Asing',
        not_sure: 'Tidak Pasti',
      },
      checkPhoneButton: 'Semak Nombor Ini',
      tryTestPhoneLabel: 'Cuba nombor ujian penipu:',
      bankInputLabel: 'Masukkan Nombor Akaun Bank',
      bankInputPlaceholder: 'cth., 1122 3344 5566 atau 5140...',
      bankEmptyError: 'Sila taip atau tampal nombor akaun bank dahulu.',
      bankInvalidError: 'Sila masukkan nombor akaun bank yang sah (sekurang-kurangnya 8 digit).',
      bankNameLabel: 'Bank mana? (Pilihan)',
      bankClaimedByLabel: 'Siapa yang meminta anda pindahkan wang ke akaun ini?',
      checkBankButton: 'Semak Akaun Bank Ini',
      tryTestBankLabel: 'Cuba akaun ujian penipu:',
      extractedFoundLabel: 'Nombor telefon dikesan dalam mesej:',
      checkExtractedPrefix: 'Semak nombor dikesan:',
    },
    familyModal: {
      title: 'Ahli Keluarga Dipercayai',
      subtitle: 'Simpan nombor ahli keluarga supaya anda boleh hantar mesej mencurigakan kepada mereka dengan satu tekan.',
      nameLabel: 'Nama Ahli Keluarga',
      namePlaceholder: 'cth., Mei Ling / Ah Boy',
      phoneLabel: 'Nombor Telefon WhatsApp',
      phonePlaceholder: 'cth., 012-345 6789',
      nameError: 'Sila masukkan nama ahli keluarga anda.',
      phoneError: 'Sila masukkan nombor telefon yang sah (sekurang-kurangnya 7 digit).',
      saveButton: 'Simpan Kenalan',
      cancelButton: 'Batal',
      savedToast: 'Kenalan keluarga dipercayai telah disimpan!',
      sharedToast: 'Kenalan disimpan! Membuka WhatsApp untuk berkongsi dengan keluarga anda.',
    },
    results: {
      loadingTitle: 'Sedang menyemak dengan selamat...',
      loadingPhotoTitle: 'Sedang membaca gambar anda...',
      checkProblem: {
        image: {
          unreadable: { title: 'Kami tidak dapat membaca gambar ini', text: 'Sila ambil tangkapan skrin yang lebih jelas dan cuba lagi. Jangan balas atau bayar dahulu.' },
          failed: { title: 'Kami tidak dapat menyemak gambar ini', text: 'Ini tidak bermaksud ia selamat. Jangan balas atau bayar dahulu. Cuba lagi, atau minta keluarga melihatnya.' },
        },
        audio: {
          unreadable: { title: 'Kami tidak dapat mendengar ini dengan jelas', text: 'Sila cuba rakaman yang lebih jelas. Jangan balas atau bayar dahulu.' },
          failed: { title: 'Kami tidak dapat menyemak nota suara ini', text: 'Ini tidak bermaksud ia selamat. Jangan balas atau bayar dahulu. Cuba lagi, atau minta keluarga melihatnya.' },
        },
      },
      loadingSub: 'Sila tunggu sebentar. Jangan balas atau tekan apa-apa lagi.',
      cancelButton: 'Batal',
      errorTitle: 'Tidak dapat melengkapkan semakan',
      tryAgainButton: 'Cuba Lagi',
      checkingAudioPrefix: 'Menyemak audio:',
      checkingImagePrefix: 'Gambar disemak:',
      checkingPhonePrefix: 'Menyemak nombor telefon:',
      checkingBankPrefix: 'Menyemak akaun bank:',
      extractedNumberTitle: 'Nombor telefon dikesan dalam mesej ini',
      checkExtractedButtonPrefix: '📞 Semak nombor dikesan:',
      copySemakMuleButton: '📋 Salin & Semak di PDRM Semak Mule',
      copiedSemakMuleToast: 'Disalin! Tampal ke Semak Mule untuk semak laporan polis',
      copyPenipuMyButton: '📋 Salin & Semak di Penipu.my',
      copiedPenipuMyToast: 'Disalin! Tampal ke Penipu.my untuk semak laporan komuniti',
      truecallerButton: '🔍 Semak di Truecaller Scam Checker',
      dbSummaryTitle: 'Ringkasan Semakan Pangkalan Data',
      dbPoliceReports: 'Laporan Polis:',
      dbCommunityReports: 'Laporan Komuniti:',
      dbBnmAlert: 'Amaran BNM:',
      dbBnmYes: 'Ya',
      dbSpoofingBadge: 'Nombor Rasmi Sering Dipalsukan',
      dbCompromisedBadge: 'Nombor Perniagaan Diambil Alih Penipu',
      dbNotCheckedYet: 'Belum disemak',
      dbPolicePendingNote: 'Semakan polis belum selesai. Ini tidak bermaksud ia selamat. Sila semak semula nanti.',
      policeCheckPendingBanner: 'TUNGGU — Semakan Polis Belum Selesai. Jangan bayar dahulu.',
      policeCheck: {
        title: 'Kami tidak dapat menyemak rekod polis',
        notSafeNote: 'Ini tidak bermaksud ia selamat. Jangan bayar dahulu.',
        stopNote: 'Ini masih nampak seperti penipuan. Jangan balas atau bayar, walaupun laman polis tidak menunjukkan apa-apa.',
        howTitle: 'Anda boleh semak di laman web polis:',
        chooseStep: 'Pilih “No Telefon”',
        pasteStep: 'Tekan lama pada kotak, kemudian tekan Tampal',
        tapStep: 'Tekan “SEMAK”',
        button: 'Semak dengan polis (Semak Mule)',
        copyNote: 'Kami salin nombor itu untuk anda. Laman web polis akan dibuka.',
        resultNote: 'Jika ada laporan polis, jangan bayar. Jika tiada, tetap tanya keluarga dahulu.',
        banner: 'TUNGGU — Rekod Polis Belum Disemak. Jangan bayar dahulu.',
      },
      dbZeroReportsNote: '0 laporan ditemui setakat ini — tetap berhati-hati kerana penipu sering tukar kad SIM baharu.',
      dbUnavailableNote: '',
      localFlagBadgeTitle: '⚠️ Pernah Ditanda Mencurigakan pada Peranti Ini',
      markAsScamButton: '🚩 Tandakan Nombor/Akaun Ini Sebagai Penipu',
      markScamCardTitle: 'Simpan amaran setempat pada peranti ini',
      markScamQuickReasons: [
        'Panggilan Polis / Bank Palsu',
        'Minta Wang / Kod OTP',
        'Penjual Online / Bungkusan Palsu',
      ],
      markScamReasonPlaceholder: 'Nota ringkas (cth., Mengaku dari LHDN)',
      markScamSaveButton: 'Simpan Amaran pada Peranti Ini',
      markScamCancelButton: 'Batal',
      markScamSavedToast: 'Amaran disimpan pada peranti ini supaya anda dilindungi lain kali!',
      removeLocalFlagButton: 'Buang amaran setempat',
      removeLocalFlagToast: 'Amaran setempat dibuang.',
      phoneVerdictBanner: {
        reportsFound: '🛑 BERHENTI — Laporan Penipuan Ditemui. JANGAN balas, jawab, atau bayar.',
        suspiciousFound: '⚠️ TUNGGU — Laporan Mencurigakan Ditemui. Semak dengan selamat dahulu.',
        noReportsFound: 'TUNGGU — Tiada Laporan Ditemui Setakat Ini. Tetap Berhati-hati.',
      },
      bankVerdictBanner: {
        reportsFound: '🛑 BERHENTI — Laporan Penipuan Ditemui untuk Akaun Bank Ini. JANGAN pindah wang.',
        suspiciousFound: '⚠️ TUNGGU — Laporan Mencurigakan Ditemui untuk Akaun Ini. Semak dahulu.',
        noReportsFound: 'TUNGGU — Tiada Laporan Ditemui Setakat Ini. Sahkan Sebelum Pindah Wang.',
      },
      verdictBanner: {
        STOP: 'BERHENTI — Kemungkinan Penipuan. JANGAN balas, tekan pautan, atau bayar.',
        WAIT: 'TUNGGU — Kelihatan Mencurigakan. Semak dengan selamat dahulu.',
        SAFE: 'TIADA BAHAYA KETARA — Tetap jangan kongsi kod OTP atau pindah wang kepada orang tidak dikenali.',
      },
      readAloudButton: 'Bacakan Dengan Kuat',
      stopReadingButton: 'Berhenti Membaca',
      speechUnsupported: 'Bacaan suara tidak disokong pada pelayar ini.',
      translatingBanner: 'Sedang menterjemah keputusan ke Bahasa Melayu…',
      translateErrorToast: 'Tidak dapat menterjemah keputusan ini buat masa ini. Sila cuba lagi.',
      whyRiskyTitle: 'Mengapa Ini Kelihatan Berisiko',
      whatCheckedTitle: 'Apa Yang Kami Semak',
      safeStepsTitle: 'Cara Semak Dengan Selamat Sebelum Bertindak',
      portalsTitle: 'Portal Semakan Rasmi',
      sendToFamilyButton: 'Hantar Kepada Keluarga Untuk Semakan',
      checkAnotherButton: 'Semak Mesej Lain',
      emergencyButton: 'Tolong! Saya Sudah Bayar atau Tekan Pautan',
      portals: {
        semak_mule: 'PDRM Semak Mule',
        poslaju: 'Penjejak Rasmi PosLaju',
        jnt: 'Penjejak Rasmi J&T Express',
        bnm: 'Amaran Penipuan Bank Negara',
      },
      whatsappSharePrefix: 'Semakan Penipuan JagaCare',
      whatsappShareWarningsTitle: 'Tanda amaran yang dikesan:',
      copyResultButton: '📋 Salin Ringkasan Keputusan',
      copiedResultToast: 'Keputusan disalin ke papan keratan! Sedia untuk ditampal ke nota atau chat.',
      trends: {
        title: 'Trend Pengesanan Penipuan',
        checksUnitSingular: 'semakan setempat',
        checksUnitPlural: 'semakan setempat',
        flaggedRiskySuffix: 'ditanda BERHENTI atau TUNGGU',
        emptyText: 'Sejarah semakan anda kosong. Jalankan semakan untuk melihat pecahan jenis penipuan anda di sini.',
        footerNote: 'Dikira secara peribadi daripada sejarah semakan pada peranti ini sahaja.',
        chartAriaLabel: 'Carta bar menunjukkan pecahan jenis penipuan daripada sejarah semakan anda',
        categories: {
          impersonation: 'Penyamaran',
          phishing: 'Pancingan & Pautan Palsu',
          investment: 'Pelaburan & Kerja Palsu',
          payment: 'Akaun Keldai & Penjual',
          safe: 'Selamat / Tiada Bahaya',
          other: 'Risiko Lain',
        },
      },
    },
    emergency: {
      alertTitle: 'Panduan Penyelamatan Tenang',
      alertSub: 'Ini bukan salah anda. Ramai orang pernah ditipu. Tarik nafas dan buat satu langkah demi satu langkah.',
      questionTitle: 'Apa yang berlaku?',
      whyLabel: 'Kenapa?',
      showBanksCta: 'Lihat nombor bank saya',
      callFamilyCta: (name) => `Telefon ${name}`,
      scenarios: {
        money: {
          tabLabel: 'Saya sudah hantar wang',
          steps: [
            {
              todo: 'Telefon bank anda sekarang. Katakan: “Saya kena tipu. Tolong hentikan wang itu.”',
              why: 'Bank mungkin masih sempat menahan wang dan mengunci akaun anda. Lagi cepat anda telefon, lagi baik peluangnya.',
              action: 'bank',
            },
            {
              todo: 'Kemudian hubungi 997. Dibuka 24 jam.',
              why: '997 ialah pusat penipuan kerajaan. Ia bekerjasama dengan polis dan bank untuk mencari dan membekukan wang, walaupun wang sudah masuk ke bank lain.',
              action: '997',
            },
            {
              todo: 'Jangan padam apa-apa. Ambil gambar skrin sembang, nombor telefon dan resit.',
              why: 'Bank dan polis perlukannya sebagai bukti. Ia menunjukkan ke mana wang anda pergi.',
            },
            {
              todo: 'Jangan bayar sesiapa yang kata boleh dapatkan semula wang anda.',
              why: 'Ini selalunya penipuan kali kedua. Bank, polis dan 997 tidak minta bayaran untuk membantu anda.',
            },
          ],
        },
        apk: {
          tabLabel: 'Saya pasang aplikasi atau buka fail',
          steps: [
            {
              todo: 'Hidupkan Mod Pesawat. Leret ke bawah dari atas skrin dan tekan gambar kapal terbang ✈. Pastikan Wi-Fi juga ditutup.',
              why: 'Aplikasi itu mungkin membolehkan penipu mengawal telefon anda dari jauh. Tanpa internet, mereka terputus.',
            },
            {
              todo: 'Guna telefon lain untuk menghubungi bank, kemudian 997. Pinjam daripada keluarga atau jiran.',
              why: 'Bank boleh mengunci akaun sebelum wang diambil. Penipu mungkin boleh nampak apa yang anda buat pada telefon anda.',
              action: 'bank',
            },
            {
              todo: 'Jangan buka aplikasi bank atau eDompet pada telefon ini.',
              why: 'Aplikasi jahat itu mungkin nampak kata laluan semasa anda menaipnya.',
            },
            {
              todo: 'Jangan padam aplikasi atau set semula telefon dahulu. Tanya 997 atau polis dahulu.',
              why: 'Telefon itu mungkin ada bukti yang membantu polis. Selepas membuat laporan, minta keluarga atau kedai telefon membersihkannya.',
            },
          ],
        },
        otp: {
          tabLabel: 'Saya beri kod (OTP / TAC)',
          steps: [
            {
              todo: 'Kod bank? Telefon bank anda sekarang. Katakan: “Tolong kunci akaun saya.”',
              why: 'Kod itu seperti kunci kepada wang anda. Penipu boleh menggunakannya dalam beberapa minit.',
              action: 'bank',
            },
            {
              todo: 'Kod WhatsApp? Telefon keluarga dan kawan anda sekarang.',
              why: 'Penipu boleh guna WhatsApp anda, menyamar sebagai anda dan meminta wang daripada mereka.',
              action: 'family',
            },
            {
              todo: 'Buka WhatsApp dan log masuk semula dengan nombor anda sendiri. Minta keluarga bantu jika perlu.',
              why: 'WhatsApp akan hantar kod baharu kepada anda. Apabila anda log masuk dengan kod itu, penipu akan dikeluarkan.',
            },
            {
              todo: 'Jangan beritahu kod kepada sesiapa lagi, walaupun mereka kata mereka bank atau kawan.',
              why: 'Bank, polis dan kawan sebenar tidak perlukan kod anda. Hanya penipu yang memintanya.',
            },
          ],
        },
      },
      call997Cta: 'Hubungi 997 sekarang',
      warnFamilyCta: 'Beritahu keluarga di WhatsApp',
      hijackWarningMessage:
        'SEGERA: WhatsApp atau Telegram saya mungkin telah diambil alih. Sila abaikan sebarang mesej daripada akaun saya yang meminta wang atau kod OTP sehingga saya menghubungi anda.',
      bankHotlinesTitle: 'Talian Rasmi Bank Malaysia',
      bankHotlinesSub: 'Tekan bank anda untuk menelefon. Tidak dijawab atau tutup? Hubungi 997, dibuka 24 jam.',
      bankHours24: 'Dibuka 24 jam',
      bankHours: (open, close) =>
        `${open} pagi hingga ${close === 24 ? '12 tengah malam' : `${close - 12} malam`}`,
    },
    onboarding: {
      skipButton: 'Langkau',
      readAloudButton: '🔊 Baca Dengan Kuat',
      stopReadingButton: 'Berhenti Membaca',
      backButtonLabel: 'Kembali',
      nextButton: 'Seterusnya',
      stepLabel: (current, total) => `Langkah ${current} daripada ${total}`,
      phoneChoiceLabel: 'Telefon anda yang mana?',
      steps: {
        stop: { title: 'Mesej merisaukan? Berhenti.', caption: 'Jangan tekan pautan. Jangan balas.' },
        screenshot: {
          title: 'Ambil tangkapan skrin',
          caption: 'Tekan 2 butang ini serentak, kemudian lepaskan.',
        },
        upload: { title: 'Tekan “Gambar atau skrin”', caption: 'Kemudian pilih tangkapan skrin anda.' },
        result: { title: 'Lihat warnanya' },
      },
      pictures: {
        scamMessage: 'Akaun bank anda disekat!',
        scamLink: 'Tekan di sini',
        stop: { label: 'BERHENTI', meaning: 'Jangan balas atau bayar.' },
        wait: { label: 'TUNGGU', meaning: 'Tanya keluarga dahulu.' },
        safe: { label: 'TIADA BAHAYA KETARA', meaning: 'Tetap berhati-hati.' },
        askFamily: 'Ini penipuan ke?',
        familyReply: 'Jangan bayar! Saya telefon.',
      },
      slide3: {
        title: 'Tambah ahli keluarga (pilihan)',
        subtitle:
          'Satu tekan untuk minta bantuan mereka di WhatsApp.',
        homeScreenTip:
          "📱 Petua: Simpan aplikasi ini ke Skrin Utama telefon anda (tekan menu pelayar ⋮ atau ikon Kongsi → 'Tambah ke Skrin Utama') supaya mudah dicari di sebelah WhatsApp!",
        saveAndStartButton: 'Simpan & Mula Semak',
        skipForNowButton: 'Langkau Buat Masa Ini',
      },
    },
  },
  zh: {
    brandTitle: 'JagaCare 安心查',
    speechLocale: 'zh-CN',
    home: {
      messagePrivacy: '消息和语音会传给 Google 的 AI 来检查。请不要包含密码和验证码。',
      pasteSectionTitle: '粘贴消息文字',
      pasteButton: '粘贴',
      clearButton: '清空',
      textareaPlaceholder: '请把可疑的 WhatsApp、Telegram 或短信内容粘贴到这里……',
      emptyTextError: '请先粘贴或输入消息内容，再点击检查。',
      clipboardError: '无法自动读取剪贴板，请点击输入框后手动粘贴。',
      checkMessageButton: '检查消息',
      uploadAudioButton: '上传语音 / 录音文件',
      audioTooLargeError: '这个语音文件太大了，请选择小于 4MB 的文件。',
      imageTooLargeError: '这张图片太大了，请选择小于 20MB 的图片。',
      tryExampleLabel: '试试例子：',
      examples: [
        {
          id: 'bank',
          label: '假银行短信',
          text: 'RM0.00 MAYBANK：您的 MAE 账户因出现 RM2,450.00 可疑交易已被暂停。请在2小时内前往 http://maybank2u-verify-my.com 验证，否则资金将被冻结。',
        },
        {
          id: 'job',
          label: 'Telegram 兼职骗局',
          text: '你好！欢迎加入我们的 Telegram VIP 兼职任务群。只需给 3 个 TikTok 视频点赞，即可马上收到 RM50 Touch n Go 转账！升级 RM300 VIP 任务保证每天赚 RM1,200！马上联系 @HR_Jason88。',
        },
        {
          id: 'safe',
          label: '家人安全消息',
          text: '妈，我刚安全到吉隆坡了。记得吃下午的药，多喝水。我晚上6点半带晚饭回来！',
        },
      ],
      rescueNow: '已经转钱了？点这里。',
      recentChecksTitle: '最近检查记录（最近 5 条）',
      recentChecksClear: '清空',
      recentChecksEmpty: '还没有检查记录。您最近检查过的 5 条消息会自动保存在这里，方便随时回来查看。',
      verdictLabels: {
        STOP: '停止',
        WAIT: '等待',
        SAFE: '安全',
      },
      inputTypeLabels: {
        text: '文字消息',
        image: '图片截图',
        audio: '语音消息',
        phone: '电话号码',
        bank: '银行账号',
      },
      phoneInputLabel: '输入电话号码',
      phoneInputPlaceholder: '例如：012-3456789 或 +6011...',
      phoneEmptyError: '请先输入或粘贴电话号码。',
      phoneInvalidError: '请输入有效的电话号码（至少 7 位数字）。',
      claimedByLabel: '对方自称是谁？',
      claimedOptions: {
        bank: '银行',
        police_gov: '警方 / 政府 / 税收局 / MCMC',
        courier: '快递 / 包裹公司',
        family: '朋友 / 家人',
        seller: '网购卖家 / 陌生人',
        not_sure: '不确定',
      },
      checkPhoneButton: '检查这个号码',
      tryTestPhoneLabel: '试试测试诈骗号码：',
      bankInputLabel: '输入银行账号',
      bankInputPlaceholder: '例如：1122 3344 5566 或 5140...',
      bankEmptyError: '请先输入或粘贴银行账号。',
      bankInvalidError: '请输入有效的银行账号（至少 8 位数字）。',
      bankNameLabel: '哪家银行？（可选）',
      bankClaimedByLabel: '是谁要求您转账到这个账号？',
      checkBankButton: '检查这个银行账号',
      tryTestBankLabel: '试试测试诈骗账号：',
      extractedFoundLabel: '在消息里发现电话号码：',
      checkExtractedPrefix: '查询提取的号码：',
    },
    familyModal: {
      title: '信任的家人联系人',
      subtitle: '保存家人的联系方式，以后一键就能把可疑消息发给家人帮忙确认。',
      nameLabel: '家人称呼 / 姓名',
      namePlaceholder: '例如：美玲 / 阿伟',
      phoneLabel: 'WhatsApp 电话号码',
      phonePlaceholder: '例如：012-345 6789',
      nameError: '请输入家人的称呼或姓名。',
      phoneError: '请输入至少 7 位数字的有效电话号码。',
      saveButton: '保存联系人',
      cancelButton: '取消',
      savedToast: '已保存信任的家人联系人！',
      sharedToast: '已保存联系人！正在打开 WhatsApp 发给家人。',
    },
    results: {
      loadingTitle: '正在为您安全检查中……',
      loadingPhotoTitle: '正在读取您的照片……',
      checkProblem: {
        image: {
          unreadable: { title: '我们看不清这张照片', text: '请重新截一张更清楚的图再试。先不要回复或付钱。' },
          failed: { title: '我们没能检查这张照片', text: '这不代表安全。先不要回复或付钱。请再试一次，或请家人帮忙看看。' },
        },
        audio: {
          unreadable: { title: '我们听不清这段录音', text: '请换一段更清楚的录音再试。先不要回复或付钱。' },
          failed: { title: '我们没能检查这段录音', text: '这不代表安全。先不要回复或付钱。请再试一次，或请家人帮忙看看。' },
        },
      },
      loadingSub: '请稍等片刻，先不要回复或点击任何链接。',
      cancelButton: '取消',
      errorTitle: '暂时无法完成检查',
      tryAgainButton: '再试一次',
      checkingAudioPrefix: '正在检查语音：',
      checkingImagePrefix: '已检查图片：',
      checkingPhonePrefix: '正在检查电话号码：',
      checkingBankPrefix: '正在检查银行账号：',
      extractedNumberTitle: '在这条消息中发现电话号码',
      checkExtractedButtonPrefix: '📞 查询发现的号码：',
      copySemakMuleButton: '📋 复制并前往警方 Semak Mule 查询',
      copiedSemakMuleToast: '已复制！打开 Semak Mule 后粘贴即可查看警方报案记录',
      copyPenipuMyButton: '📋 复制并前往 Penipu.my 查询',
      copiedPenipuMyToast: '已复制！打开 Penipu.my 后粘贴即可查看民众举报',
      truecallerButton: '🔍 在 Truecaller 诈骗查询网站检查',
      dbSummaryTitle: '数据库查证摘要',
      dbPoliceReports: '警方报案记录：',
      dbCommunityReports: '民众举报记录：',
      dbBnmAlert: '国家银行 (BNM) 警报：',
      dbBnmYes: '是',
      dbSpoofingBadge: '官方号码常被冒充伪造',
      dbCompromisedBadge: '商家号码已被骗子盗用',
      dbNotCheckedYet: '尚未查到',
      dbPolicePendingNote: '警方记录还没查完，这不代表安全。请稍后再查一次。',
      policeCheckPendingBanner: '先等一等 — 警方记录还没查完，先不要付钱。',
      policeCheck: {
        title: '我们没能查到警方记录',
        notSafeNote: '这不代表安全。先不要付钱。',
        stopNote: '这看起来仍像诈骗。就算警方网站没有记录，也不要回复或付钱。',
        howTitle: '您可以到警方网站查：',
        chooseStep: '选择“No Telefon”（电话号码）',
        pasteStep: '长按方框，再点“粘贴”',
        tapStep: '点“SEMAK”（检查）',
        button: '到警方网站查（Semak Mule）',
        copyNote: '我们会帮您复制号码，并打开警方网站。',
        resultNote: '如果有报案记录，不要付钱。如果没有记录，也请先问问家人。',
        banner: '先等一等 — 还没查警方记录，先不要付钱。',
      },
      dbZeroReportsNote: '暂未查到举报记录 — 但骗子经常更换新电话卡，仍请务必小心核实。',
      dbUnavailableNote: '',
      localFlagBadgeTitle: '⚠️ 此号码/账号此前已在本设备被标记为可疑',
      markAsScamButton: '🚩 将此号码/账号标记为诈骗',
      markScamCardTitle: '在本设备保存本地提醒',
      markScamQuickReasons: [
        '假冒警察 / 银行来电',
        '索要钱财 / 验证码',
        '假网购卖家 / 快递诈骗',
      ],
      markScamReasonPlaceholder: '简短备注（例如：冒充税收局）',
      markScamSaveButton: '保存在本设备',
      markScamCancelButton: '取消',
      markScamSavedToast: '已保存在本设备，下次再遇到会自动提醒您！',
      removeLocalFlagButton: '移除本地提醒',
      removeLocalFlagToast: '已移除本地提醒。',
      phoneVerdictBanner: {
        reportsFound: '🛑 立刻停止 — 查到诈骗举报记录！千万不要回复、接听或转账。',
        suspiciousFound: '⚠️ 先等一等 — 查到可疑举报记录。请先安全核实。',
        noReportsFound: '先等一等 — 暂未查到举报记录，仍需保持警惕。',
      },
      bankVerdictBanner: {
        reportsFound: '🛑 立刻停止 — 查到此银行账号有诈骗举报记录！千万不要转账。',
        suspiciousFound: '⚠️ 先等一等 — 查到此账号有可疑举报记录。请先核实再决定。',
        noReportsFound: '先等一等 — 暂未查到举报记录，转账前仍请务必核实清楚。',
      },
      verdictBanner: {
        STOP: '立刻停止 — 很可能是诈骗。千万不要回复、点击或转账。',
        WAIT: '先等一等 — 看起来很可疑。请先安全核实。',
        SAFE: '暂未发现明显危险 — 但仍绝不要把 OTP 验证码告诉陌生人或随便转账。',
      },
      readAloudButton: '语音朗读结果',
      stopReadingButton: '停止朗读',
      speechUnsupported: '当前浏览器不支持语音朗读功能。',
      translatingBanner: '正在将检查结果翻译为简体中文……',
      translateErrorToast: '暂时无法翻译此检查结果，请稍后再试。',
      whyRiskyTitle: '为什么这条消息有风险',
      whatCheckedTitle: '我们检查了什么',
      safeStepsTitle: '行动前如何安全核实',
      portalsTitle: '官方安全查证网站',
      sendToFamilyButton: '发给家人帮忙再确认',
      checkAnotherButton: '检查另一条消息',
      emergencyButton: '救命！我已经转钱或点了链接',
      portals: {
        semak_mule: '警方 Semak Mule 查账号',
        poslaju: 'PosLaju 官方快递查询',
        jnt: 'J&T Express 官方快递查询',
        bnm: '国家银行防诈骗警报',
      },
      whatsappSharePrefix: 'JagaCare 安心查结果',
      whatsappShareWarningsTitle: '发现的可疑之处：',
      copyResultButton: '📋 复制检查结果摘要',
      copiedResultToast: '已复制检查结果到剪贴板！可直接粘贴到笔记或聊天中。',
      trends: {
        title: '诈骗类型趋势',
        checksUnitSingular: '条本地检查记录',
        checksUnitPlural: '条本地检查记录',
        flaggedRiskySuffix: '条被标记为停止或等待',
        emptyText: '暂无检查记录。完成检查后，这里会显示您查过的诈骗类型分布。',
        footerNote: '仅根据本设备保存的本地检查记录在本地统计，不会上传任何隐私。',
        chartAriaLabel: '展示您本地检查记录中各类诈骗分布的条形图',
        categories: {
          impersonation: '冒充身份（银行/警方/快递）',
          phishing: '钓鱼链接与假网站',
          investment: '投资与兼职骗局',
          payment: '人头账户与网购风险',
          safe: '安全 / 无明显危险',
          other: '其他可疑情况',
        },
      },
    },
    emergency: {
      alertTitle: '冷静急救指南',
      alertSub: '这不是您的错，很多人都被骗过。先深呼吸，一步一步来。',
      questionTitle: '发生了什么事？',
      whyLabel: '为什么？',
      showBanksCta: '看我银行的电话',
      callFamilyCta: (name) => `打给 ${name}`,
      scenarios: {
        money: {
          tabLabel: '我转了钱',
          steps: [
            {
              todo: '马上打电话给您的银行，说：“我被骗了，请帮我拦住这笔钱。”',
              why: '银行可能还来得及拦住这笔钱，并锁住您的账户。越快打，机会越大。',
              action: 'bank',
            },
            {
              todo: '然后打 997，24 小时都有人接。',
              why: '997 是政府的防诈骗中心，会和警方、银行一起追查并冻结这笔钱，就算钱已经转去别的银行。',
              action: '997',
            },
            {
              todo: '什么都不要删。把聊天记录、对方号码和转账收据截图。',
              why: '银行和警方需要这些证据，才能查到您的钱去了哪里。',
            },
            {
              todo: '有人说付钱就能帮您把钱追回来，不要相信。',
              why: '这常常是第二次骗局。银行、警方和 997 帮您都不收费。',
            },
          ],
        },
        apk: {
          tabLabel: '我装了软件或打开了文件',
          steps: [
            {
              todo: '打开飞行模式：从屏幕最上面往下滑，点飞机图案 ✈。再看看 Wi-Fi 是不是也关了。',
              why: '那个软件可能让骗子在远处控制您的手机。没有网络，他们就连不上了。',
            },
            {
              todo: '用另一部电话打给银行，再打 997。可以向家人或邻居借。',
              why: '银行可以在钱被转走之前锁住账户。您自己手机上做的事，骗子可能看得到。',
              action: 'bank',
            },
            {
              todo: '不要在这部手机上打开银行或电子钱包软件。',
              why: '您输入密码时，坏软件可能会偷看到。',
            },
            {
              todo: '先不要删软件，也不要重置手机。先问 997 或警方。',
              why: '手机里可能有帮助警方查案的证据。报案之后，再请家人或手机店清理。',
            },
          ],
        },
        otp: {
          tabLabel: '我把验证码告诉了别人（OTP / TAC）',
          steps: [
            {
              todo: '是银行的验证码吗？马上打给银行，说：“请锁住我的账户。”',
              why: '验证码就像您存款的钥匙，骗子几分钟内就能用它。',
              action: 'bank',
            },
            {
              todo: '是 WhatsApp 的验证码吗？马上打电话告诉家人和朋友。',
              why: '骗子能用您的 WhatsApp 假装是您，向他们要钱。',
              action: 'family',
            },
            {
              todo: '打开 WhatsApp，用自己的号码重新登录。需要的话请家人帮忙。',
              why: 'WhatsApp 会发一个新验证码给您。您用它登录后，骗子就会被登出。',
            },
            {
              todo: '以后不要把验证码告诉任何人，就算对方说是银行或朋友。',
              why: '真正的银行、警察和朋友都不需要您的验证码，只有骗子才会要。',
            },
          ],
        },
      },
      call997Cta: '马上打 997',
      warnFamilyCta: '用 WhatsApp 提醒家人',
      hijackWarningMessage:
        '紧急通知：我的 WhatsApp 或 Telegram 账号可能被盗用了。在接到我亲自电话确认之前，千万不要相信我账号发出的借钱、转账或索要验证码消息！',
      bankHotlinesTitle: '马来西亚各大银行官方热线',
      bankHotlinesSub: '点击您的银行即可拨打。没人接或已休息？请打 997，24 小时服务。',
      bankHours24: '24 小时服务',
      bankHours: (open, close) =>
        `早上 ${open} 点至${close === 24 ? '午夜 12 点' : `晚上 ${close - 12} 点`}`,
    },
    onboarding: {
      skipButton: '跳过',
      readAloudButton: '🔊 语音朗读',
      stopReadingButton: '停止朗读',
      backButtonLabel: '上一步',
      nextButton: '下一步',
      stepLabel: (current, total) => `第 ${current} 步，共 ${total} 步`,
      phoneChoiceLabel: '您用的是哪种手机？',
      steps: {
        stop: { title: '收到可疑消息？先停下', caption: '不要点链接，不要回复。' },
        screenshot: {
          title: '截图',
          caption: '同时按下这两个按键，然后松开。',
        },
        upload: { title: '点“上传照片截图”', caption: '然后选择您的截图。' },
        result: { title: '看颜色' },
      },
      pictures: {
        scamMessage: '您的银行账户已被冻结！',
        scamLink: '立即点击这里',
        stop: { label: '停止', meaning: '不要回复，不要付钱。' },
        wait: { label: '等一等', meaning: '先问问家人。' },
        safe: { label: '暂未发现明显危险', meaning: '仍要小心。' },
        askFamily: '这是诈骗吗？',
        familyReply: '别付钱！我打给您。',
      },
      slide3: {
        title: '添加一位家人（可选）',
        subtitle:
          '以后一按就能用 WhatsApp 请家人帮忙。',
        homeScreenTip:
          '📱 小贴士：把本应用添加到手机主屏幕（点击浏览器菜单 ⋮ 或分享图标 →「添加到主屏幕」），以后放在 WhatsApp 旁边随时一按就能用！',
        saveAndStartButton: '保存并开始检查',
        skipForNowButton: '暂时跳过',
      },
    },
  },
};
