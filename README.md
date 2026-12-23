# JagaCare

> Calm, elderly-friendly anti-scam checker for WhatsApp, Telegram, SMS, screenshots, and voice notes.

## Public demo (no API key)

**Try it:** [jaga-care.vercel.app](https://jaga-care.vercel.app/)

This repository deploys to Vercel as a free product demo.

**Messages, photos and voice notes.** The Vercel function `api/check-content.ts` sends the content to Google Gemini, which returns a verdict and an explanation in all three languages. To turn it on, add `GEMINI_API_KEY` (from [Google AI Studio](https://aistudio.google.com/apikey)) in Vercel → Project → Settings → Environment Variables, then redeploy. `GEMINI_MODEL` optionally changes the first model tried; others take over when it is busy or slow. Free limits are per model and can be as low as 20 checks a day, so turn on billing before a public event. The code never shows **SAFE** when the content asks for money, codes, links or apps. If Gemini can't be reached, messages fall back to simple word rules that can say **STOP** or **WAIT** but never **SAFE**, and photos and voice notes say they could not be checked. JagaCare does not store the content, but on Gemini's free tier Google may use it to improve its products; the paid tier does not.

**Spot the Scam practice.** Two matched sets of five messages (`src/i18n/practice.ts`) give a first and a later score, kept only on the device. Afterwards the senior can send their own advice to family on WhatsApp.

**Live PenipuMY lookups (optional).** The **Phone** and **Bank** tabs ask two small Vercel functions, `api/check-phone.ts` and `api/check-bank.ts`, for live scam reports from [PenipuMY](https://penipu.my). Police reports, verified reports, a fraud mark, or a BNM alert turn the verdict into **STOP**, and the report counts are shown on the result. To turn this on, add `PENIPUMY_KEY` in Vercel → Project → Settings → Environment Variables, then redeploy. The key is only read on the server and is never sent to the browser. Without the key, or if PenipuMY can't be reached, the app quietly falls back to the local rules.

To deploy, import this GitHub repository into Vercel and use its defaults (`npm run build`, output `dist`). `vercel.json` includes the single-page-app rewrite, which leaves `/api/*` to the functions.

JagaCare lets a senior (or the family member helping them) paste a suspicious message, upload a screenshot or voice note, or type in a phone number or bank account — and get back a plain-language verdict: **STOP**, **WAIT**, or **SAFE**. Explanations are written the way you'd explain something to a 70-year-old parent, in **English, Bahasa Melayu, or 简体中文**, with no technical jargon.

Built around Malaysian scam patterns: fake PDRM/LHDN calls, Macau Scam, mule accounts, fake parcel notices, `.apk` installers, and OTP/TAC requests.

---

## Features

**Five ways to check something**

| Tab | What it takes | What it does |
| --- | --- | --- |
| Message | Pasted text | Analyses wording, links, urgency tactics |
| Message | Screenshot (≤20 MB) | Reads the image for fake bank alerts, fake receipts, suspicious links |
| Message | Voice note (≤4 MB) | Listens for scam scripts and pressure tactics |
| Phone | Malaysian or foreign number | Rule checks + live PenipuMY scam-report lookup |
| Bank | Account number + bank | Mule-account guidance; never returns SAFE |

**Safety rules enforced in code, not just in the prompt**

The server computes its own assessment before calling the model and injects it as a hard constraint:

- A bank account check can **never** come back `SAFE` — an unfamiliar account can't be cleared from its number alone.
- If the sender claims to be a bank, police, LHDN, or MCMC and is asking for a transfer, the verdict is forced to `STOP`.
- Requests for money, bank details, 6-digit OTP/TAC codes, or `.apk` installs are never labelled `SAFE`.
- Bank hotline numbers are checked against a built-in allowlist of real Malaysian hotlines, so the model can't invent one.
- Numbers or accounts flagged earlier on the device (stored in `localStorage`) force a `STOP` on the next check.

**Around the result**

- **Family share** — a two-sentence WhatsApp-ready summary, sendable to a saved trusted contact.
- **Emergency screen** — step-by-step rescue flows for three situations (money already transferred, `.apk` installed, OTP shared), plus a one-tap `tel:997` call to Malaysia's NSRC and direct dial buttons for 20 Malaysian banks and e-wallets.
- **Official-link shortcuts** — PDRM Semak Mule, Pos Laju and J&T tracking, BNM scam alerts.
- **Translate a result** in place without re-running the analysis.
- **Local history** of past checks, kept on the device.
- **Onboarding guide** for first-time users.

---

## Tech stack

- **Frontend** — React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion, lucide-react
- **Backend** — Express 4 on Node, `multer` for uploads, Vite in middleware mode during development
- **AI** — `@google/genai` (Gemini) with a strict JSON response schema and retry-on-failure
- **External data** — PenipuMY API for phone scam reports (optional)

---

## Getting started

### Prerequisites

- Node 20+
- No API key is needed for the public demo. For live PenipuMY lookups set `PENIPUMY_KEY`, and for AI checks `GEMINI_API_KEY` (in Vercel, or in a local `.env` file, which `npm run dev` reads)

### Install

```bash
git clone https://github.com/teohweibin/JagaCare.git
cd JagaCare
npm install
```

### Run

```bash
npm run dev      # Vite development server
npm run build    # production bundle to dist/
npm run lint     # tsc --noEmit
```

Open the address shown by Vite (normally http://localhost:5173).

> Set `DISABLE_HMR=true` to turn off file watching and HMR (used when an agent is editing files).

---

## API

| Method | Route | Body / query | Returns |
| --- | --- | --- | --- |
| `GET` | `/api/health` | — | `{ ok: true }` |
| `GET` | `/api/check-phone` | `?q=<phone>` | PenipuMY lookup summary |
| `POST` | `/api/analyze` | JSON or `multipart/form-data` | `AnalysisResult` |
| `POST` | `/api/translate-result` | `{ result, targetLanguage }` | Translated `AnalysisResult` |

`POST /api/analyze` accepts `text`, `phoneNumber`, `bankAccount`, `bankName`, `claimedIdentity`, `localFlagReason`, and `language`, plus optional `image` and `audio` file fields. `claimedIdentity` is one of `bank`, `police_gov`, `courier`, `family`, `seller`, `not_sure`.

A result looks like:

```json
{
  "verdict": "STOP",
  "headline": "This is a fake bank message",
  "scam_category": "Fake Bank Alert",
  "simple_summary": "Someone is pretending to be your bank to scare you into clicking a link.",
  "red_flags": [
    {
      "quoted_clue": "akaun anda akan disekat dalam 24 jam",
      "plain_explanation": "Real banks do not threaten to close your account by SMS."
    }
  ],
  "safe_check_steps": [
    "Do not click the link in the message.",
    "Call the number printed on the back of your bank card instead."
  ],
  "family_share_summary": "I got a message saying my bank account will be blocked. Can you check it with me before I do anything?"
}
```

---

## Project structure

```
api/check-phone.ts         Vercel function: PenipuMY phone lookup
api/check-bank.ts          Vercel function: PenipuMY bank account lookup
api/check-content.ts       Vercel function: checks messages, photos and voice notes with Gemini
api/_lib/penipumy.ts       Shared PenipuMY client (reads PENIPUMY_KEY on the server)
server.ts                  Express server (full Gemini version), safety rules
index.html                 Vite entry
src/
  App.tsx                  App state, screen routing, API calls
  types.ts                 Shared types (Verdict, AnalysisResult, HistoryEntry, …)
  i18n/translations.ts     en / ms / zh copy, hotlines, official links
  components/              HomeScreen, CheckScreen, ResultsScreen, EmergencyScreen,
                           MeScreen, AlertsScreen, PracticeScreen, FamilyModal,
                           OnboardingGuide, Header, BottomNav, illustrations
  utils/
    formatters.ts          Display formatting
    localFlags.ts          On-device scam flags + demo test numbers
```

### Demo values

`src/utils/localFlags.ts` ships built-in test entries so the STOP path can be demonstrated without a real scam — for example the phone numbers `011-5555 8888` (fake police / Macau Scam) and `018-999 4444` (fake parcel / LHDN).

---

## Limitations

- JagaCare is a **second opinion, not a verdict**. It can be wrong in both directions. Always verify with a bank's official hotline or a trusted family member before acting.
- A bank account check cannot confirm an account is safe — it can only warn.
- Phone intelligence depends on PenipuMY coverage; an unreported scam number will look unremarkable.
- History and flags live in `localStorage` on one device; nothing is synced.

If money has already moved, call **NSRC 997** (24/7) first.

---

## License

Copyright © 2026 Teoh Wei Bin. **All rights reserved.**

This source is published for review, evaluation, and portfolio purposes only. No
license to use, copy, modify, or distribute the software is granted by its
publication, and **commercial use is prohibited**.

If you would like to use any part of JagaCare, please
[open an issue](https://github.com/teohweibin/JagaCare/issues) and ask first.
See [LICENSE](LICENSE) for the full terms.
