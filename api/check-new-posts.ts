import type { VercelRequest, VercelResponse } from '@vercel/node';

let lastKnownPostId: number | null = null;

function stripHtml(html: string): string {
  return (html || '').replace(/<[^>]*>/g, '').trim();
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ status: 'error', message: 'Method not allowed' });
  }

  const authHeader = req.headers['authorization'];
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ status: 'error', message: 'Unauthorized' });
  }

  const onesignalAppId = process.env.VITE_ONESIGNAL_APP_ID;
  const onesignalApiKey = process.env.ONESIGNAL_REST_API_KEY;

  if (!onesignalAppId || !onesignalApiKey) {
    return res.status(500).json({ status: 'error', message: 'Missing OneSignal configuration' });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    const wpResponse = await fetch(
      'https://wwp.rockztricks.com/wp-json/wp/v2/posts?per_page=1&orderby=date&order=desc&_embed=true',
      { signal: controller.signal }
    );
    clearTimeout(timeout);

    if (!wpResponse.ok) {
      return res.status(502).json({ status: 'error', message: `WordPress API error: ${wpResponse.status}` });
    }

    const posts = await wpResponse.json();
    if (!posts || posts.length === 0) {
      return res.status(200).json({ status: 'ok', message: 'No posts found' });
    }

    const latestPost = posts[0];
    const postId = latestPost.id;

    if (lastKnownPostId === null) {
      lastKnownPostId = postId;
      return res.status(200).json({ status: 'ok', message: 'Initialized', post: latestPost.slug });
    }

    if (postId === lastKnownPostId) {
      return res.status(200).json({ status: 'ok', message: 'No new posts' });
    }

    lastKnownPostId = postId;

    const title = stripHtml(latestPost.title?.rendered || 'New Post');
    const rawExcerpt = stripHtml(latestPost.excerpt?.rendered || '');
    const excerpt = rawExcerpt.length > 100 ? rawExcerpt.substring(0, 97) + '...' : rawExcerpt;

    const notifResponse = await fetch('https://onesignal.com/api/v1/notifications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${onesignalApiKey}`,
      },
      body: JSON.stringify({
        app_id: onesignalAppId,
        included_segments: ['All'],
        headings: { en: title },
        contents: { en: excerpt || 'Check out our latest article!' },
        url: `https://airdrops.rockztricks.com/${latestPost.slug}`,
        web_icon: 'https://airdrops.rockztricks.com/favicon.png',
      }),
    });

    const notifResult = await notifResponse.json();

    if (!notifResponse.ok) {
      console.error('OneSignal API error:', JSON.stringify(notifResult));
      return res.status(502).json({ status: 'error', message: 'Failed to send notification' });
    }

    return res.status(200).json({ status: 'ok', message: 'Notification sent', post: latestPost.slug });
  } catch (error: any) {
    const message = error.name === 'AbortError' ? 'Request timed out' : error.message;
    console.error(`check-new-posts error: ${message}`);
    return res.status(500).json({ status: 'error', message });
  }
}
