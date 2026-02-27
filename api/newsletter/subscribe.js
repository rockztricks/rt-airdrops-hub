export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email } = req.body;

  if (!email || !email.includes("@") || email.length > 255) {
    return res.status(400).json({ error: "Valid email required" });
  }

  try {
    const CONVERTKIT_API_KEY = process.env.CONVERTKIT_API_KEY;
    const CONVERTKIT_FORM_ID = process.env.CONVERTKIT_FORM_ID;

    console.log('API Key exists?', !!CONVERTKIT_API_KEY);
    console.log('Form ID:', CONVERTKIT_FORM_ID);
    console.log('Email:', email);

    if (!CONVERTKIT_API_KEY || !CONVERTKIT_FORM_ID) {
      throw new Error("Newsletter service not configured");
    }

    const response = await fetch(
      `https://api.kit.com/v3/forms/${CONVERTKIT_FORM_ID}/subscribe`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          api_key: CONVERTKIT_API_KEY,
          email: email,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Subscription failed");
    }

    return res.status(200).json({
      success: true,
      message: "Successfully subscribed!",
    });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Subscription failed",
    });
  }
}
