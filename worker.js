const RUNWAY_API = "https://api.dev.runwayml.com/v1";
const ALLOWED_ORIGIN = "https://eypyk7.github.io";

function cors(origin) {
  const allowed = origin === ALLOWED_ORIGIN || origin === "http://localhost:8788";
  return {
    "Access-Control-Allow-Origin": allowed ? origin : ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...cors(origin), "Cache-Control": "no-store" }
  });
}
function authorized(request, env) {
  const value = request.headers.get("Authorization") || "";
  return !!env.MICO_ACCESS_CODE && value === "Bearer " + env.MICO_ACCESS_CODE;
}
async function runway(path, env, options = {}) {
  return fetch(RUNWAY_API + path, {
    ...options,
    headers: {
      "Authorization": "Bearer " + env.RUNWAY_API_KEY,
      "X-Runway-Version": "2024-11-06",
      ...(options.headers || {})
    }
  });
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors(origin) });
    }
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return json({ error: "Not found" }, 404, origin);
    if (!authorized(request, env)) return json({ error: "Erişim kodu geçersiz." }, 401, origin);
    if (!env.RUNWAY_API_KEY) return json({ error: "Video sağlayıcısı sunucuya bağlanmamış." }, 503, origin);

    if (request.method === "POST" && url.pathname === "/api/generate") {
      let body;
      try { body = await request.json(); } catch { return json({ error: "Geçersiz istek." }, 400, origin); }
      const prompt = String(body.prompt || "").trim();
      const duration = Number(body.duration);
      const ratio = String(body.ratio || "");
      if (prompt.length < 12 || prompt.length > 1000) return json({ error: "Komut 12–1000 karakter olmalı." }, 400, origin);
      if (![5, 10].includes(duration)) return json({ error: "İlk sürümde 5 veya 10 saniye seçilebilir." }, 400, origin);
      if (!["720:1280", "1280:720"].includes(ratio)) return json({ error: "Video formatı desteklenmiyor." }, 400, origin);
      const promptText = prompt + "\n\nVisual direction: high-quality cinematic 3D animated short film, expressive character acting, coherent anatomy, natural motion, detailed lighting, consistent character appearance.";
      const upstream = await runway("/text_to_video", env, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "gen4.5", promptText: promptText.slice(0, 1000), ratio, duration })
      });
      const data = await upstream.json().catch(() => ({}));
      if (!upstream.ok) return json({ error: data.error || data.message || "Video sağlayıcısı isteği kabul etmedi." }, upstream.status, origin);
      if (!data.id) return json({ error: "Video sağlayıcısından görev numarası alınamadı." }, 502, origin);
      return json({ taskId: data.id, status: "PENDING" }, 202, origin);
    }

    const taskMatch = url.pathname.match(/^\/api\/tasks\/([0-9a-f-]{20,64})$/i);
    if (request.method === "GET" && taskMatch) {
      const upstream = await runway("/tasks/" + taskMatch[1], env);
      const data = await upstream.json().catch(() => ({}));
      if (!upstream.ok) return json({ error: data.error || "Görev durumu alınamadı." }, upstream.status, origin);
      return json({ status: data.status || "PENDING", error: data.failure || data.error || null }, 200, origin);
    }

    const videoMatch = url.pathname.match(/^\/api\/video\/([0-9a-f-]{20,64})$/i);
    if (request.method === "GET" && videoMatch) {
      const taskResponse = await runway("/tasks/" + videoMatch[1], env);
      const task = await taskResponse.json().catch(() => ({}));
      if (!taskResponse.ok || task.status !== "SUCCEEDED" || !Array.isArray(task.output) || !task.output[0]) {
        return json({ error: "Video henüz hazır değil." }, 409, origin);
      }
      const media = await fetch(task.output[0]);
      if (!media.ok) return json({ error: "Video akışı alınamadı." }, 502, origin);
      return new Response(media.body, {
        status: 200,
        headers: {
          ...cors(origin),
          "Content-Type": media.headers.get("Content-Type") || "video/mp4",
          "Cache-Control": "private, no-store",
          "Content-Disposition": 'inline; filename="mico-video.mp4"'
        }
      });
    }
    return json({ error: "Not found" }, 404, origin);
  }
};
