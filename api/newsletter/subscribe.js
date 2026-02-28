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

    console.log('=== Newsletter Subscribe Debug ===');
    console.log('CONVERTKIT_API_KEY exists?', !!process.env.CONVERTKIT_API_KEY);
    console.log('CONVERTKIT_API_KEY length:', process.env.CONVERTKIT_API_KEY?.length);
    console.log('CONVERTKIT_FORM_ID:', process.env.CONVERTKIT_FORM_ID);
    console.log('Email received:', email);
    console.log('Request URL:', `https://api.kit.com/v4/forms/${process.env.CONVERTKIT_FORM_ID}/subscribe`);

    if (!CONVERTKIT_API_KEY || !CONVERTKIT_FORM_ID) {
      throw new Error("Newsletter service not configured");
    }

    const response = await fetch(
      `https://api.kit.com/v4/forms/${CONVERTKIT_FORM_ID}/subscribe`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${CONVERTKIT_API_KEY}`,
        },
        body: JSON.stringify({
          email_address: email,
        }),
      }
    );

    console.log('Kit API Response Status:', response.status);

    const responseData = await response.json();

    console.log('Kit API Response:', responseData);

    if (!response.ok) {
      console.error('Kit API Error:', responseData);
      return res.status(response.status).json({
        error: responseData.message || 'Subscription failed',
        details: responseData,
      });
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
