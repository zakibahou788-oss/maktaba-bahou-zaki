export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Method not allowed' } });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: { message: 'مفتاح API غير مضبوط في إعدادات Vercel' } });
  }

  try {
    const endpoint = 'https://' + 'generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({ error: { message: 'تعذر الاتصال بخادم الذكاء الاصطناعي حالياً' } });
  }
}
