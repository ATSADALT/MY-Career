
 // Vercel serverless function: POST /api/run-code

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      error: 'Method not allowed.',
    });
  }

  const {
    source_code,
    language_id,
    stdin = '',
  } = req.body || {};

  if (
    typeof source_code !== 'string' ||
    !source_code.trim() ||
    !Number.isInteger(language_id) ||
    typeof stdin !== 'string'
  ) {
    return res.status(400).json({
      error: 'Valid source code, language ID and input are required.',
    });
  }

  if (source_code.length > 50000 || stdin.length > 10000) {
    return res.status(413).json({
      error: 'Code or input is too large.',
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);

  try {
    let upstream;
    let raw = '';

    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        upstream = await fetch(
          'https://ce.judge0.com/submissions?base64_encoded=false&wait=true',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              source_code,
              language_id,
              stdin,
            }),
            signal: controller.signal,
          }
        );

        raw = await upstream.text();

        if (
          upstream.ok ||
          ![502, 503, 504].includes(upstream.status) ||
          attempt === 1
        ) {
          break;
        }

        await new Promise(resolve => setTimeout(resolve, 400));

      } catch (error) {
        if (error.name === 'AbortError') {
          throw error;
        }

        if (attempt === 1) {
          throw error;
        }
      }
    }

    let result;

    try {
      result = JSON.parse(raw);
    } catch {
      result = null;
    }

    // Reject invalid or HTML responses.
    if (
      !result ||
      typeof result !== 'object' ||
      Array.isArray(result)
    ) {
      console.error('Invalid Judge0 response:', {
        status: upstream?.status,
        contentType: upstream?.headers?.get('content-type'),
        response: raw.slice(0, 1000),
      });

      return res.status(503).json({
        error: 'The online compiler is temporarily unavailable. Please try again shortly.',
        status: 'compiler_unavailable',
      });
    }

    // Log actual Judge0 errors for diagnosis.
    if (!upstream || !upstream.ok) {
      console.error('Judge0 diagnostic:', {
        status: upstream?.status,
        contentType: upstream?.headers?.get('content-type'),
        response: raw.slice(0, 1000),
      });

      return res.status(503).json({
        error:
          result.message ||
          result.error ||
          'The compiler service is temporarily unavailable.',
        status: 'compiler_error',
      });
    }

    return res.status(200).json(result);

  } catch (error) {
    console.error('Compiler request failed:', error.message);

    if (error.name === 'AbortError') {
      return res.status(504).json({
        error: 'Compiler request timed out. Please try again.',
        status: 'timeout',
      });
    }

    return res.status(502).json({
      error: 'Unable to connect to the compiler. Please try again later.',
      status: 'connection_error',
    });

  } finally {
    clearTimeout(timeout);
  }
};
