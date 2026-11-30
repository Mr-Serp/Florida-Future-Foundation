const origin = "https://mr-serp.github.io";
const url = Deno.env.get("SUPABASE_URL");
const serverKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
const publicKey = Deno.env.get("SUPABASE_ANON_KEY");
const headers = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Cache-Control": "no-store",
  "Vary": "Origin",
};

function reply(body: object, status = 200) {
  return Response.json(body, { status, headers });
}

Deno.serve(async (request) => {
  if (request.headers.get("origin") !== origin) return reply({ error: "Sign in from the F3 website." }, 403);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "POST") return reply({ error: "Method not allowed." }, 405);
  if (!url || !serverKey || !publicKey) return reply({ error: "Sign-in is unavailable." }, 503);

  try {
    const reader = request.body?.getReader();
    if (!reader) return reply({ error: "Invalid sign-in request." }, 400);
    let size = 0;
    let body = "";
    const decoder = new TextDecoder();
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.length;
      if (size > 4096) {
        await reader.cancel();
        return reply({ error: "Invalid sign-in request." }, 400);
      }
      body += decoder.decode(chunk.value, { stream: true });
    }
    body += decoder.decode();
    const { username: name, password } = JSON.parse(body);
    const username = typeof name === "string" ? name.trim().toLowerCase() : "";
    if (!/^[a-z0-9_]{3,30}$/.test(username) || typeof password !== "string" || !password || password.length > 1024) {
      return reply({ error: "Invalid username or password." }, 400);
    }
    const match = await fetch(url + "/rest/v1/rpc/f3_username_auth_email", {
      method: "POST",
      headers: { apikey: serverKey, Authorization: "Bearer " + serverKey, "Content-Type": "application/json" },
      body: JSON.stringify({ requested_username: username }),
    });
    if (!match.ok) return reply({ error: "Sign-in is unavailable." }, 503);
    const email = await match.json();
    const result = await fetch(url + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: { apikey: publicKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email: email ?? "username-not-registered@f3.invalid", password }),
    });
    if (result.status === 429) return reply({ error: "Too many attempts. Try again later." }, 429);
    if (!result.ok || !email) return reply({ error: "Invalid username or password. Confirm your email if you just registered." }, 401);
    const { access_token, refresh_token } = await result.json();
    return reply({ access_token, refresh_token });
  } catch {
    return reply({ error: "Could not sign in. Try again." }, 400);
  }
});
