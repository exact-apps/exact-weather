/**
 * Exact Weather — Met Office NSWWS proxy for Cloudflare Workers.
 * Configure MET_OFFICE_FEED_URL and MET_OFFICE_API_KEY as Worker secrets/variables.
 * Optional: MET_OFFICE_API_HEADER (defaults to x-api-key), ALLOWED_ORIGIN.
 */
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "*";
    const cors = {
      "Access-Control-Allow-Origin": allowed === "*" ? "*" : allowed,
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Cache-Control": "public, max-age=300"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "GET") return new Response("Method not allowed", { status: 405, headers: cors });
    if (allowed !== "*" && origin && origin !== allowed) return new Response("Origin not allowed", { status: 403, headers: cors });
    if (!env.MET_OFFICE_FEED_URL || !env.MET_OFFICE_API_KEY) {
      return Response.json({ error: "Met Office feed URL and API key are not configured." }, { status: 503, headers: cors });
    }
    const authHeader = env.MET_OFFICE_API_HEADER || "x-api-key";
    const headers = { [authHeader]: env.MET_OFFICE_API_KEY, "Accept": "application/atom+xml, application/xml, text/xml" };
    try {
      const feedResponse = await fetch(env.MET_OFFICE_FEED_URL, { headers });
      if (!feedResponse.ok) throw new Error("Met Office feed returned HTTP " + feedResponse.status);
      const xml = await feedResponse.text();
      const related = [...xml.matchAll(/<link\b([^>]*)\/?\s*>/gi)]
        .map(match => match[1])
        .find(attrs => /\brel=["']related["']/i.test(attrs));
      if (!related) throw new Error("No current-warnings link was found in the Met Office Atom feed.");
      const href = related.match(/\bhref=["']([^"']+)["']/i)?.[1];
      if (!href) throw new Error("The Met Office feed did not include a current-warnings URL.");
      const warningsUrl = new URL(href, env.MET_OFFICE_FEED_URL).toString();
      const warningsResponse = await fetch(warningsUrl, { headers: { [authHeader]: env.MET_OFFICE_API_KEY, "Accept": "application/geo+json, application/json" } });
      if (!warningsResponse.ok) throw new Error("Met Office warnings returned HTTP " + warningsResponse.status);
      const data = await warningsResponse.json();
      return Response.json(data, { headers: cors });
    } catch (error) {
      return Response.json({ error: error.message }, { status: 502, headers: { ...cors, "Cache-Control": "no-store" } });
    }
  }
};
