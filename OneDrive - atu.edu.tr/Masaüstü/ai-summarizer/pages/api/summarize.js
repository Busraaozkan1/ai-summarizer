export const config = {
  api: {
    bodyParser: {
      sizeLimit: '20mb',
    },
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'API key yapılandırılmamış. Vercel\'de ANTHROPIC_API_KEY ortam değişkenini ekleyin.' });
  }

  const { type, data, mediaType, youtubeUrl, videoId, prompt, lang } = req.body;

  const langStr = lang === 'tr' ? 'Türkçe' : 'English';

  let messages = [];

  if (type === 'pdf') {
    const instruction = prompt
      ? `Bu PDF belgesini analiz et. ${prompt}. Yanıtını ${langStr} olarak ver.`
      : `Bu PDF belgesini kapsamlı şekilde özetle. Ana konuları, önemli bilgileri ve sonuçları madde madde belirt. Yanıtını ${langStr} olarak ver.`;

    messages = [{
      role: 'user',
      content: [
        {
          type: 'document',
          source: { type: 'base64', media_type: 'application/pdf', data }
        },
        { type: 'text', text: instruction }
      ]
    }];

  } else if (type === 'image') {
    const instruction = prompt
      ? `Bu görseli analiz et. ${prompt}. Yanıtını ${langStr} olarak ver.`
      : `Bu görseldeki tüm içeriği kapsamlı şekilde analiz et. Metin varsa oku ve özetle, görsel unsurları ve önemli bilgileri çıkar. Yanıtını ${langStr} olarak ver.`;

    messages = [{
      role: 'user',
      content: [
        {
          type: 'image',
          source: { type: 'base64', media_type: mediaType, data }
        },
        { type: 'text', text: instruction }
      ]
    }];

  } else if (type === 'youtube') {
    const instruction = prompt
      ? `YouTube video linki: ${youtubeUrl}\nVideo ID: ${videoId}\n\n${prompt}\n\nYanıtını ${langStr} olarak ver. Gerçek transcript olmadığını belirt.`
      : `YouTube video linki: ${youtubeUrl}\nVideo ID: ${videoId}\n\nBu YouTube videosunu analiz et:\n1. Videonun muhtemel konusu ve içeriği\n2. Bu tür bir içerikte ele alınan ana noktalar\n3. Hedef kitle ve çıkarılabilecek dersler\n\nYanıtını ${langStr} olarak ver. Transcript olmadan genel bir analiz yaptığını belirt.`;

    messages = [{ role: 'user', content: instruction }];
  } else {
    return res.status(400).json({ error: 'Geçersiz içerik tipi.' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1500,
        messages,
      }),
    });

    const result = await response.json();

    if (result.error) {
      return res.status(500).json({ error: result.error.message });
    }

    const text = result.content.map(b => b.text || '').join('\n');
    return res.status(200).json({ summary: text });

  } catch (err) {
    return res.status(500).json({ error: 'API isteği başarısız: ' + err.message });
  }
}
