// Store last known post ID in module-level variable
// Note: This resets on cold starts, so worst case a duplicate notification is sent
let lastKnownPostId = null;

function stripHtml(html) {
  return (html || '').replace(/<[^>]*>/g, '').trim();
}

export default async function handler(req, res) {
  // Security: only allow GET (Vercel cron uses GET)
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Security: verify Vercel cron secret header
  const authHeader = req.headers['authorization'];
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const onesignalAppId = process.env.VITE_ONESIGNAL_APP_ID;
  const onesignalApiKey = process.env.ONESIGNAL_REST_API_KEY;

  if (!onesignalAppId || !onesignalApiKey) {
    console.error('Missing OneSignal configuration');
    return res.status(500).json({ error: 'Missing OneSignal configuration' });
  }

  try {
    // Fetch latest post from WordPress
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    const wpResponse = await fetch(
      'https://wwp.rockztricks.com/wp-json/wp/v2/posts?per_page=1&orderby=date&order=desc&_embed=true',
      { signal: controller.signal }
    );
    clearTimeout(timeout);

    if (!wpResponse.ok) {
      console.error(`WordPress API error: ${wpResponse.status}`);
      return res.status(502).json({ error: 'WordPress API error' });
    }

    const posts = await wpResponse.json();
    if (!posts || posts.length === 0) {
      return res.status(200).json({ message: 'No posts found' });
    }

    const latestPost = posts[0];
    const postId = latestPost.id;

    // First run: store the ID without sending notification
    if (lastKnownPostId === null) {
      lastKnownPostId = postId;
      return res.status(200).json({ message: 'Initialized', postId });
    }

    // No new post
    if (postId === lastKnownPostId) {
      return res.status(200).json({ message: 'No new posts', postId });
    }

    // New post detected — send push notification
    lastKnownPostId = postId;

    const title = stripHtml(latestPost.title?.rendered || 'New Post');
    const rawExcerpt = stripHtml(latestPost.excerpt?.rendered || '');
    const excerpt = rawExcerpt.length > 100 ? rawExcerpt.substring(0, 97) + '...' : rawExcerpt;
    const postUrl = `https://airdrops.rockztricks.com/${latestPost.slug}`;

    const notificationPayload = {
      app_id: onesignalAppId,
      included_segments: ['All'],
      headings: { en: title },
      contents: { en: excerpt || 'Check out our latest article!' },
      url: postUrl,
      chrome_web_icon: 'https://airdrops.rockztricks.com/favicon.png',
    };

    const notifResponse = await fetch('https://onesignal.com/api/v1/notifications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${onesignalApiKey}`,
      },
      body: JSON.stringify(notificationPayload),
    });

    const notifResult = await notifResponse.json();

    if (!notifResponse.ok) {
      console.error('OneSignal API error:', JSON.stringify(notifResult));
      return res.status(502).json({ error: 'Failed to send notification' });
    }

    console.log(`Notification sent for post: ${postId} - ${title}`);
    return res.status(200).json({
      message: 'Notification sent',
      postId,
      notificationId: notifResult.id,
    });
  } catch (error) {
    const message = error.name === 'AbortError' ? 'Request timed out' : error.message;
    console.error(`check-new-posts error: ${message}`);
    return res.status(500).json({ error: message });
  }
}
