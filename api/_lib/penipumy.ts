// PenipuMY scam-report lookups. Shared by the Vercel functions in api/ and by server.ts.
// The API key is read from the PENIPUMY_KEY environment variable on the server only;
// it must never be sent to or bundled into the browser.

export interface PenipuMYLookupResult {
  available: boolean;
  phone?: string;
  police_report_count: number;
  police_report_status?: string;
  verified_report_count: number;
  unverified_report_count: number;
  spam: boolean;
  fraud: boolean;
  risk_level?: string;
  risk_score?: number;
  risk_reasons?: string[];
  business_tier?: string;
  business_name?: string;
  spoofing_report_count?: number;
  reason?: string;
}

export interface PenipuMYBankLookupResult {
  available: boolean;
  bank_account?: string;
  holder_name?: string;
  bank_name?: string;
  police_report_count: number;
  police_report_status?: string;
  verified_report_count: number;
  unverified_report_count: number;
  bnm_alert: boolean;
  fraud: boolean;
  risk_level?: string;
  risk_score?: number;
  risk_reasons?: string[];
  reason?: string;
}

export function getPenipuMYKey(): string {
  return (process.env.PENIPUMY_KEY || process.env.PENIPUMY_API_KEY || "").trim();
}

export function cleanPhoneForLookup(raw: string): string {
  const trimmed = raw.trim();
  const hasLeadingPlus = trimmed.startsWith("+");
  const digitsOnly = trimmed.replace(/\D/g, "");
  if (!digitsOnly) return "";
  return hasLeadingPlus ? `+${digitsOnly}` : digitsOnly;
}

// PenipuMY's own errors are JSON. An HTML error comes from the CDN in front of it, so report
// the details its support team needs to find the blocked request.
async function describeHtmlBlock(response: Response): Promise<string> {
  const page = await response.text().catch(() => "");
  const title = page.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim();
  const code = page.match(/error code:?\s*(\d{3,4})/i)?.[1];
  const details = [
    title && `page "${title}"`,
    code && `error code ${code}`,
    response.headers.get("cf-mitigated") && `cf-mitigated ${response.headers.get("cf-mitigated")}`,
    response.headers.get("cf-ray") && `cf-ray ${response.headers.get("cf-ray")}`,
  ].filter(Boolean);
  return `Upstream network/CDN blocked request (status ${response.status})${
    details.length ? `: ${details.join(", ")}` : ""
  }.`;
}

// risk.reasons is a list of { code, text, source, points } objects.
function readRiskReasons(reasons: unknown): string[] | undefined {
  if (!Array.isArray(reasons)) return undefined;
  return reasons
    .map((r) => (typeof r === "string" ? r : (r as { text?: unknown } | null)?.text))
    .filter((r): r is string => typeof r === "string");
}

export async function fetchPenipuMYJson(
  url: string,
  apiKey: string,
  signal: AbortSignal
): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; reason: string }> {
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "X-API-Key": apiKey,
      Accept: "application/json",
      "User-Agent": "JagaCare/1.0",
    },
    signal,
  });

  if (response.status === 429) {
    return {
      ok: false,
      reason: "Live database is temporarily busy. Using safety rules instead.",
    };
  }

  if (!response.ok) {
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      try {
        const errJson = (await response.json()) as Record<string, unknown>;
        const msg =
          typeof errJson.error === "string"
            ? errJson.error
            : typeof errJson.message === "string"
              ? errJson.message
              : "";
        return {
          ok: false,
          reason: msg
            ? `Live database error (${response.status}): ${msg}`
            : `Live database returned status ${response.status}.`,
        };
      } catch {
        // Fall through to generic status reason
      }
    } else if (contentType.includes("text/html")) {
      return { ok: false, reason: await describeHtmlBlock(response) };
    }
    return {
      ok: false,
      reason: `Live database returned status ${response.status}.`,
    };
  }

  const rawJson = (await response.json()) as Record<string, unknown>;
  const payload =
    rawJson && typeof rawJson.data === "object" && rawJson.data !== null
      ? (rawJson.data as Record<string, unknown>)
      : rawJson;
  return { ok: true, data: payload };
}

export async function lookupPenipuMY(rawPhone: string): Promise<PenipuMYLookupResult> {
  const emptyResult = (reason?: string): PenipuMYLookupResult => ({
    available: false,
    police_report_count: 0,
    verified_report_count: 0,
    unverified_report_count: 0,
    spam: false,
    fraud: false,
    ...(reason ? { reason } : {}),
  });

  const apiKey = getPenipuMYKey();
  if (!apiKey) {
    return emptyResult("PENIPUMY_KEY is not set on this deployment.");
  }

  const cleaned = cleanPhoneForLookup(rawPhone);
  if (cleaned.replace(/\D/g, "").length < 7) {
    return emptyResult();
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10_000);

  try {
    const res = await fetchPenipuMYJson(
      `https://api.penipu.my/v1/phone?q=${encodeURIComponent(cleaned)}`,
      apiKey,
      controller.signal
    );
    if (!res.ok) {
      return emptyResult(res.reason);
    }

    const payload = res.data;

    const policeReportCount = Number(payload.police_report_count) || 0;
    const verifiedReportCount = Number(payload.verified_report_count) || 0;
    const unverifiedReportCount = Number(payload.unverified_report_count) || 0;
    const spam = Boolean(payload.spam);
    const fraud = Boolean(payload.fraud);

    const riskObj =
      payload.risk && typeof payload.risk === "object"
        ? (payload.risk as Record<string, unknown>)
        : undefined;
    const businessObj =
      payload.business && typeof payload.business === "object"
        ? (payload.business as Record<string, unknown>)
        : undefined;

    return {
      available: true,
      phone: cleaned,
      police_report_count: policeReportCount,
      police_report_status:
        typeof payload.police_report_status === "string"
          ? payload.police_report_status
          : undefined,
      verified_report_count: verifiedReportCount,
      unverified_report_count: unverifiedReportCount,
      spam,
      fraud,
      risk_level: typeof riskObj?.level === "string" ? riskObj.level : undefined,
      risk_score: typeof riskObj?.score === "number" ? riskObj.score : undefined,
      risk_reasons: readRiskReasons(riskObj?.reasons),
      business_tier: typeof businessObj?.tier === "string" ? businessObj.tier : undefined,
      business_name: [businessObj?.brand_name, businessObj?.display_name].find(
        (name): name is string => typeof name === "string" && name !== ""
      ),
      spoofing_report_count:
        typeof businessObj?.spoofing_report_count === "number"
          ? businessObj.spoofing_report_count
          : undefined,
    };
  } catch {
    return emptyResult("Could not reach the live database right now.");
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function lookupPenipuMYBank(rawAccount: string): Promise<PenipuMYBankLookupResult> {
  const emptyResult = (reason?: string): PenipuMYBankLookupResult => ({
    available: false,
    police_report_count: 0,
    verified_report_count: 0,
    unverified_report_count: 0,
    bnm_alert: false,
    fraud: false,
    ...(reason ? { reason } : {}),
  });

  const apiKey = getPenipuMYKey();
  if (!apiKey) {
    return emptyResult("PENIPUMY_KEY is not set on this deployment.");
  }

  const digits = rawAccount.replace(/\D/g, "");
  if (digits.length < 6) {
    return emptyResult();
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10_000);

  try {
    const res = await fetchPenipuMYJson(
      `https://api.penipu.my/v1/bank?q=${encodeURIComponent(digits)}`,
      apiKey,
      controller.signal
    );
    if (!res.ok) {
      return emptyResult(res.reason);
    }

    const payload = res.data;

    const policeReportCount = Number(payload.police_report_count) || 0;
    const verifiedReportCount = Number(payload.verified_report_count) || 0;
    const unverifiedReportCount = Number(payload.unverified_report_count) || 0;
    const bnmAlert = Boolean(payload.bnm_alert);
    const fraud = Boolean(payload.fraud);

    const riskObj =
      payload.risk && typeof payload.risk === "object"
        ? (payload.risk as Record<string, unknown>)
        : undefined;

    return {
      available: true,
      bank_account: typeof payload.bank_account === "string" ? payload.bank_account : digits,
      holder_name: typeof payload.holder_name === "string" ? payload.holder_name : undefined,
      bank_name: typeof payload.bank_name === "string" ? payload.bank_name : undefined,
      police_report_count: policeReportCount,
      police_report_status:
        typeof payload.police_report_status === "string"
          ? payload.police_report_status
          : undefined,
      verified_report_count: verifiedReportCount,
      unverified_report_count: unverifiedReportCount,
      bnm_alert: bnmAlert,
      fraud,
      risk_level: typeof riskObj?.level === "string" ? riskObj.level : undefined,
      risk_score: typeof riskObj?.score === "number" ? riskObj.score : undefined,
      risk_reasons: readRiskReasons(riskObj?.reasons),
    };
  } catch {
    return emptyResult("Could not reach the live database right now.");
  } finally {
    clearTimeout(timeoutId);
  }
}
