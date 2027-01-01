// Vercel serverless function: POST /api/run-code
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const { source_code, language_id, stdin = '' } = req.body || {};

  if (
    typeof source_code !== 'string' ||
    !source_code.trim() ||
    !Number.isInteger(language_id)
  ) {
    return res.status(400).json({
      error: 'Valid source code and language ID are required.',
    });
  }

  try {
    const upstream = await fetch(
      'https://ce.judge0.com/submissions?base64_encoded=false&wait=true',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source_code, language_id, stdin }),
      }
    );

    const raw = await upstream.text();
    let result;
    try {
      result = raw ? JSON.parse(raw) : {};
    } catch {
      result = { message: raw };
    }

    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error: result.message || result.error || `Judge0 returned HTTP ${upstream.status}.`,
      });
    }

    return res.status(200).json(result);
  } catch (error) {
    console.error('Judge0 request failed:', error);
    return res.status(502).json({
      error: 'The compiler service could not be reached. Please try again shortly.',
    });
  }
}
