export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const allowedOrigin = env.ALLOWED_ORIGIN;

    if (!allowedOrigin || origin !== allowedOrigin) {
      return new Response('Forbidden', { status: 403 });
    }

    const corsHeaders = {
      'Access-Control-Allow-Origin': allowedOrigin,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'GET') {
      return new Response('Method not allowed', {
        status: 405,
        headers: corsHeaders,
      });
    }

    const query = new URL(request.url).searchParams.get('q')?.trim();
    if (!query || query.length > 100) {
      return Response.json({ error: { message: 'Enter a city name.' } }, {
        status: 400,
        headers: corsHeaders,
      });
    }

    if (!env.WEATHER_API_KEY) {
      return Response.json({ error: { message: 'Weather service is not configured.' } }, {
        status: 500,
        headers: corsHeaders,
      });
    }

    const apiUrl = new URL('https://api.weatherapi.com/v1/current.json');
    apiUrl.searchParams.set('key', env.WEATHER_API_KEY);
    apiUrl.searchParams.set('q', query);

    try {
      const upstream = await fetch(apiUrl);
      const body = await upstream.text();
      return new Response(body, {
        status: upstream.status,
        headers: {
          ...corsHeaders,
          'Content-Type': upstream.headers.get('Content-Type') || 'application/json',
          'Cache-Control': 'no-store',
        },
      });
    } catch {
      return Response.json({ error: { message: 'Weather service is temporarily unavailable.' } }, {
        status: 502,
        headers: corsHeaders,
      });
    }
  },
};
