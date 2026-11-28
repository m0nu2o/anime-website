export default {
  async fetch(request, env) {
    // Prefer Service Binding if configured to avoid extra network hops
    if (env && env.NEXTGEN_WORKER) {
      return env.NEXTGEN_WORKER.fetch(request);
    }

    const url = new URL(request.url);
    const upstreamOrigin = "https://nextgenanime.7973monugoswami.workers.dev";
    const target = new URL(url.pathname + url.search, upstreamOrigin);

    const headers = new Headers(request.headers);
    headers.set("host", "nextgenanime.7973monugoswami.workers.dev");
    headers.set("x-forwarded-host", url.host);

    const init = {
      method: request.method,
      headers,
      redirect: "manual",
    };

    if (request.method !== "GET" && request.method !== "HEAD") {
      init.body = request.body;
    }

    const resp = await fetch(target.toString(), init);
    const respHeaders = new Headers(resp.headers);
    const location = respHeaders.get("location");
    if (location && location.includes(upstreamOrigin)) {
      respHeaders.set("location", location.replace(upstreamOrigin, url.origin));
    }

    return new Response(resp.body, {
      status: resp.status,
      statusText: resp.statusText,
      headers: respHeaders,
    });
  },
};
