export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      // Handle preflight CORS requests
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*", // or your site: "https://your-site.pages.dev"
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization"

        },
      });
    }

    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    const body = await request.json();

    // Forward to Supabase or whatever backend
    const supaRes = await fetch(`${env.SUPABASE_URL}/rest/v1/form_submissions`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    apikey: env.SUPABASE_SERVICE_ROLE_KEY,
    Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
    Prefer: "return=representation",
  },
  body: JSON.stringify([body]),
});

const supaData = await supaRes.json();

return new Response(JSON.stringify({
  error: err?.message || null,
  workerReceived: body,
  supaStatus: supaRes.status,
  supaOk: supaRes.ok,
  supaHeaders: Object.fromEntries(supaRes.headers.entries()),
  supaRaw: supaData

}), {
  status: supaRes.ok ? 200 : 500,
  headers: {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  },
});
  },
};