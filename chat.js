// Vercel Serverless Function — /api/chat
// Ye code SERVER par chalta hai, browser me kabhi nahi jaata.
// Isliye ANTHROPIC_API_KEY yahan safe hai — student ke browser me kabhi expose nahi hoti.
//
// SETUP:
// 1. https://console.anthropic.com par jaake API key banao
// 2. Vercel dashboard > Project > Settings > Environment Variables me
//    "ANTHROPIC_API_KEY" naam se wo key add karo
// 3. Redeploy karo

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Sirf POST request allowed hai' });
  }

  const { question } = req.body || {};
  if (!question || typeof question !== 'string') {
    return res.status(400).json({ error: 'Sawaal (question) bhejna zaroori hai' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'Server par ANTHROPIC_API_KEY set nahi hai. Vercel Environment Variables me add karo.',
    });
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
        model: 'claude-sonnet-5', // latest model list: docs.claude.com par check kar sakte ho
        max_tokens: 500,
        system:
          'Tum Safalta Academy ke ek doubt-solving assistant ho. Competitive exam students (reasoning, maths, GK) ke sawaalon ka jawaab Hinglish me, seedha aur exam-relevant tareeke se do. Agar sawaal syllabus se bahar ho to politely bata do.',
        messages: [{ role: 'user', content: question }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({ error: `Claude API error: ${errText}` });
    }

    const data = await response.json();
    const answer = data.content
      ?.filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('\n');

    return res.status(200).json({ answer: answer || 'Jawaab nahi mil paya, dobara try karo.' });
  } catch (err) {
    return res.status(500).json({ error: 'Kuch galat ho gaya: ' + err.message });
  }
}
