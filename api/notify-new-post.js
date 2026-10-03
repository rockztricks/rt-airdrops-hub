function stripHtml(html) {
  return (html || '').replace(/<[^>]*>/g, '').trim();
}

module.exports = async function handler(req, res) {
  console.log('notify-new-post called, method:', req.method, 'query:', JSON.stringify(req.query));

  try {
    if (req.method !== 'POST') {
      return res.status(405).json({ status: 'error', message: 'Method not allowed' });
    }

    const webhookSecret = process.env.WEBHOOK_SECRET;
    const secret = req.query.secret || req.body?.secret;
    if (!webhookSecret || secret !== webhookSecret) {
      return res.status(401).json({ status: 'error', message: 'Unauthorized' });
    }

    const onesignalAppId = process.env.VITE_ONESIGNAL_APP_ID;
    const onesignalApiKey = process.env.ONESIGNAL_REST_API_KEY;

    if (!onesignalAppId || !onesignalApiKey) {
      return res.status(500).json({ status: 'error', message: 'Missing OneSignal configuration' });
    }

    const { title, slug, excerpt } = req.body || {};

    if (!slug) {
      return res.status(400).json({ status: 'error', message: 'Missing slug in request body' });
    }

    const cleanTitle = stripHtml(title) || 'New Post';
    const rawExcerpt = stripHtml(excerpt);
    const cleanExcerpt = rawExcerpt.length > 100 ? rawExcerpt.substring(0, 97) + '...' : rawExcerpt;

    const notifResponse = await fetch('https://onesignal.com/api/v1/notifications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${onesignalApiKey}`,
      },
      body: JSON.stringify({
        app_id: onesignalAppId,
        included_segments: ['All'],
        headings: { en: cleanTitle },
        contents: { en: cleanExcerpt || 'Check out our latest article!' },
        url: `https://airdrops.rockztricks.com/${slug}`,
        web_icon: 'https://airdrops.rockztricks.com/favicon.png',
      }),
    });

    const notifResult = await notifResponse.json();

    if (!notifResponse.ok) {
      console.error('OneSignal API error:', JSON.stringify(notifResult));
      return res.status(502).json({ status: 'error', message: 'Failed to send notification' });
    }

    const vercelHookUrl = process.env.VERCEL_DEPLOY_HOOK_URL;
    if (vercelHookUrl) {
      try {
        await fetch(vercelHookUrl, { method: 'POST' });
        console.log('Vercel redeploy triggered');
      } catch (err) {
        console.error('Failed to trigger Vercel redeploy:', err.message);
        // Don't fail the whole request if redeploy fails
      }
    }

    return res.status(200).json({ status: 'ok', message: 'Notification sent', post: slug });
  } catch (error) {
    console.error('notify-new-post fatal error:', error.message, error.stack);
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      detail: error.message,
    });
  }
};
