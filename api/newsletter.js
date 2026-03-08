const rateLimit = new Map();

const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS = 5;

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimit.get(ip);

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    rateLimit.set(ip, { windowStart: now, count: 1 });
    return false;
  }

  if (entry.count >= MAX_REQUESTS) return true;

  entry.count++;
  return false;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.socket?.remoteAddress ||
    "unknown";

  if (isRateLimited(ip)) {
    return res.status(429).json({ message: "Too many requests. Please try again later." });
  }

  const { email } = req.body || {};
  const trimmed = typeof email === "string" ? email.trim() : "";

  if (!trimmed || !EMAIL_RE.test(trimmed)) {
    return res.status(400).json({ message: "Please enter a valid email address." });
  }

  const formId = process.env.VITE_KIT_FORM_ID;
  const apiKey = process.env.KIT_API_KEY;

  if (!formId || !apiKey) {
    console.error("[newsletter] TEMP DEBUG - Missing env vars:", { hasFormId: !!formId, hasApiKey: !!apiKey });
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }

  try {
    const url = `https://api.convertkit.com/v3/forms/${formId}/subscribe`;
    console.log('[newsletter] TEMP DEBUG - API key preview:', apiKey?.substring(0, 6) ?? 'NOT FOUND');
    console.log("[newsletter] TEMP DEBUG - Calling Kit V3 API:", { url, formId });

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ 
        api_key: apiKey,
        email: trimmed 
      }),
    });

    const responseBody = await response.text();
    console.log("[newsletter] TEMP DEBUG - Kit response:", {
      status: response.status,
      statusText: response.statusText,
      body: responseBody,
    });

    if (response.ok) {
      return res.status(200).json({ message: "You're subscribed! Check your inbox to confirm." });
    }

    // V3 returns 400 for already subscribed
    if (response.status === 400 && responseBody.includes("already")) {
      return res.status(200).json({ message: "You're already on the list." });
    }

    return res.status(500).json({ message: "Something went wrong. Please try again." });
  } catch (error) {
    console.error("[newsletter] TEMP DEBUG - Fetch error:", {
      message: error.message,
      stack: error.stack,
    });
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
}
