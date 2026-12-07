import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";
import { SignJWT, importPKCS8 } from "npm:jose@5";

function claveServicio(): string {
  const vieja = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (vieja) return vieja;
  try {
    const nuevas = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
    return nuevas.default || Object.values(nuevas)[0] as string;
  } catch (_) {
    return "";
  }
}

const db = createClient(Deno.env.get("SUPABASE_URL")!, claveServicio(), { auth: { persistSession: false } });

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const responder = (datos: unknown, estado = 200) =>
  new Response(JSON.stringify(datos), { status: estado, headers: { ...CORS, "Content-Type": "application/json" } });

let claves: { publica: string; privada: string } | null = null;

async function obtenerClaves() {
  if (claves) return claves;
  const { data } = await db.from("push_claves").select("publica, privada").eq("id", 1).maybeSingle();
  if (data) return (claves = data);
  const nuevas = webpush.generateVAPIDKeys();
  await db.from("push_claves").upsert({ id: 1, publica: nuevas.publicKey, privada: nuevas.privateKey });
  const { data: otra } = await db.from("push_claves").select("publica, privada").eq("id", 1).single();
  return (claves = otra);
}

const ultimos = new Map<string, number>();

let googleToken: { valor: string; hasta: number } | null = null;

function cuentaFcm(): { client_email: string; private_key: string; project_id: string } | null {
  try {
    const c = JSON.parse(Deno.env.get("FCM_CUENTA") || "null");
    return c && c.client_email && c.private_key && c.project_id ? c : null;
  } catch (_) {
    return null;
  }
}

async function tokenGoogle(c: { client_email: string; private_key: string }) {
  if (googleToken && googleToken.hasta > Date.now() + 60000) return googleToken.valor;
  const clave = await importPKCS8(c.private_key, "RS256");
  const jwt = await new SignJWT({ scope: "https://www.googleapis.com/auth/firebase.messaging" })
    .setProtectedHeader({ alg: "RS256", typ: "JWT" })
    .setIssuer(c.client_email)
    .setAudience("https://oauth2.googleapis.com/token")
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(clave);
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: jwt }),
  });
  const d = await r.json();
  googleToken = { valor: d.access_token, hasta: Date.now() + (d.expires_in || 3600) * 1000 };
  return googleToken.valor;
}

async function enviarA(s: { endpoint: string; sub: any }, aviso: { titulo: string; texto: string; tipo: string }, k: { publica: string; privada: string }) {
  if (s.sub && s.sub.fcm) {
    const c = cuentaFcm();
    if (!c) return false;
    const r = await fetch(`https://fcm.googleapis.com/v1/projects/${c.project_id}/messages:send`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${await tokenGoogle(c)}` },
      body: JSON.stringify({
        message: {
          token: s.sub.fcm,
          notification: { title: aviso.titulo, body: aviso.texto },
          data: { tipo: aviso.tipo || "" },
          android: { priority: "high", ttl: "86400s", notification: { channel_id: "avisos", icon: "ic_stat_aviso", color: "#D9822B" } },
        },
      }),
    });
    if (r.ok) return true;
    const txt = await r.text();
    if (r.status === 404 || txt.includes("UNREGISTERED") || txt.includes("INVALID_ARGUMENT")) await db.from("push_subs").delete().eq("endpoint", s.endpoint);
    return false;
  }
  webpush.setVapidDetails("mailto:avisos@ourplace.game", k.publica, k.privada);
  try {
    await webpush.sendNotification(s.sub, JSON.stringify(aviso), { TTL: 86400 });
    return true;
  } catch (e) {
    const codigo = (e as { statusCode?: number }).statusCode;
    if (codigo === 404 || codigo === 410) await db.from("push_subs").delete().eq("endpoint", s.endpoint);
    return false;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  let cuerpo: Record<string, any> = {};
  try {
    cuerpo = await req.json();
  } catch (_) {
    return responder({ error: "json" }, 400);
  }
  const { accion, hogar, yo } = cuerpo;
  const k = await obtenerClaves();

  if (accion === "clave") return responder({ clave: k.publica });

  if (accion === "despachar") {
    const { data: filas } = await db.from("push_programados").select("*").lte("cuando", new Date().toISOString()).eq("enviado", false).limit(50);
    let enviados = 0;
    for (const f of filas || []) {
      await db.from("push_programados").update({ enviado: true }).eq("id", f.id);
      let q = db.from("push_subs").select("endpoint, sub").eq("hogar", f.hogar);
      if (f.para === 0 || f.para === 1) q = q.eq("yo", f.para);
      const { data: subs } = await q;
      for (const s of subs || []) {
        if (await enviarA(s, { titulo: f.titulo, texto: f.texto, tipo: f.tipo || "" }, k)) enviados++;
      }
    }
    await db.from("push_programados").delete().eq("enviado", true).lt("cuando", new Date(Date.now() - 86400000).toISOString());
    return responder({ ok: true, enviados });
  }

  if (typeof hogar !== "string" || !/^[A-Z0-9]{6}$/.test(hogar) || (yo !== 0 && yo !== 1)) {
    return responder({ error: "datos" }, 400);
  }

  if (accion === "quitar") {
    if (cuerpo.endpoint) await db.from("push_subs").delete().eq("endpoint", cuerpo.endpoint);
    return responder({ ok: true });
  }

  const { data: casa } = await db.from("hogares").select("secreto, silencios").eq("id", hogar).maybeSingle();
  if (!casa || typeof cuerpo.s !== "string" || !cuerpo.s || casa.secreto !== cuerpo.s) return responder({ error: "permiso" }, 403);

  if (accion === "suscribir") {
    const sub = cuerpo.sub;
    if (!sub || typeof sub.endpoint !== "string" || (!sub.keys && typeof sub.fcm !== "string")) return responder({ error: "sub" }, 400);
    await db.from("push_subs").upsert({ endpoint: sub.endpoint, hogar, yo, sub, creado: new Date().toISOString() });
    return responder({ ok: true });
  }

  if (accion === "programar") {
    const cuando = Number(cuerpo.cuando);
    if (!Number.isFinite(cuando) || cuando < Date.now() - 60000 || cuando > Date.now() + 3 * 86400000) return responder({ error: "cuando" }, 400);
    const clave = String(cuerpo.clave || "").slice(0, 80);
    if (clave) await db.from("push_programados").delete().eq("hogar", hogar).eq("clave", clave).eq("enviado", false);
    await db.from("push_programados").insert({
      hogar,
      para: cuerpo.para === 0 || cuerpo.para === 1 ? cuerpo.para : null,
      cuando: new Date(cuando).toISOString(),
      titulo: String(cuerpo.titulo || "Our Place").slice(0, 60),
      texto: String(cuerpo.texto || "").slice(0, 160),
      tipo: String(cuerpo.tipo || "").slice(0, 20),
      clave,
    });
    return responder({ ok: true });
  }

  if (accion === "cancelar") {
    if (cuerpo.clave) await db.from("push_programados").delete().eq("hogar", hogar).eq("clave", String(cuerpo.clave)).eq("enviado", false);
    return responder({ ok: true });
  }

  if (accion === "enviar") {
    const clave = `${hogar}-${yo}-${cuerpo.tipo || ""}`;
    const ahora = Date.now();
    if ((ultimos.get(clave) || 0) > ahora - 20000) return responder({ ok: true, saltado: true });
    ultimos.set(clave, ahora);
    if (Array.isArray(casa.silencios) && casa.silencios.includes(1 - yo)) return responder({ ok: true, silenciado: true });
    const titulo = String(cuerpo.titulo || "Our Place").slice(0, 60);
    const texto = String(cuerpo.texto || "").slice(0, 160);
    const { data: subs } = await db.from("push_subs").select("endpoint, sub").eq("hogar", hogar).neq("yo", yo);
    let enviados = 0;
    for (const s of subs || []) {
      if (await enviarA(s, { titulo, texto, tipo: cuerpo.tipo || "" }, k)) enviados++;
    }
    return responder({ ok: true, enviados });
  }

  return responder({ error: "accion" }, 400);
});
