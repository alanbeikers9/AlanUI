// AlanUI -> Discord (Cloudflare Worker) v2
// KV: LIMITES
// Secretos con botones: BOT_TOKEN, PUBLIC_KEY, CHANNEL_ID, ADMIN_ID (tu ID de usuario)
// Opcional: CHANNEL_SUGERENCIAS (canal aparte). Sin BOT_TOKEN usa WEBHOOK_URL (sin botones).
const ESPERA_SEG = 1800;   // 30 min, por separado para errores y sugerencias
const TOPE_DIARIO = 200;
const DURA_ESTADO = 60 * 60 * 24 * 30;
const MAX_MENSAJE = 2500;
const ENLACE = /http|:\/\/|www\.|[\w-]\.(com|net|org|gg|io|xyz|ly|me|co|app|dev|link)(?![A-Za-z0-9])/i;
const ESTADOS = { a: "aceptado", p: "pospuesto", r: "rechazado", s: "resuelto" };
const TIPOS = {
  "Error": { etiqueta: "🔴 ERROR", color: 15158332 },
  "El juego se actualizó": { etiqueta: "🟠 JUEGO ACTUALIZADO", color: 15105570 },
  "Sugerencia": { etiqueta: "🟢 SUGERENCIA", color: 3066993 },
};

const resp = (status, msg, extra) => Response.json({ ok: status === 200, msg, ...extra }, { status });
const txt = (v, max) => String(v ?? "").replace(/```/g, "'''").slice(0, max) || "-";
const hex = h => new Uint8Array((h.match(/../g) || []).map(b => parseInt(b, 16)));

function botones(id) {
  const b = (letra, label, style) => ({ type: 2, style, label, custom_id: letra + ":" + id });
  return [{ type: 1, components: [b("a", "Aceptar", 3), b("p", "Posponer", 2), b("r", "Rechazar", 4), b("s", "Resuelto", 1)] }];
}

async function interaccion(req, env) {
  const cuerpo = await req.text();
  let valido = false;
  try {
    const clave = await crypto.subtle.importKey("raw", hex(env.PUBLIC_KEY), { name: "Ed25519" }, false, ["verify"]);
    valido = await crypto.subtle.verify("Ed25519", clave,
      hex(req.headers.get("x-signature-ed25519") || ""),
      new TextEncoder().encode((req.headers.get("x-signature-timestamp") || "") + cuerpo));
  } catch {}
  if (!valido) return new Response("Firma invalida", { status: 401 });

  const i = JSON.parse(cuerpo);
  if (i.type === 1) return Response.json({ type: 1 });
  const privado = content => Response.json({ type: 4, data: { content, flags: 64 } });
  const usuario = i.member?.user?.id || i.user?.id;
  if (!env.ADMIN_ID || usuario !== env.ADMIN_ID) return privado("No tienes permiso para responder reportes.");

  const [letra, id] = String(i.data?.custom_id || "").split(":");
  const estado = ESTADOS[letra];
  if (!estado || !id) return privado("Botón desconocido.");
  try {
    await env.LIMITES.put("st:" + id, estado, { expirationTtl: DURA_ESTADO });
  } catch {
    return privado("No se pudo guardar el estado. Prueba más tarde.");
  }
  const embed = { ...i.message.embeds[0], footer: { text: "Estado: " + estado.toUpperCase() } };
  return Response.json({ type: 7, data: { embeds: [embed], components: botones(id) } });
}

async function consultar(url, env) {
  const ids = (url.searchParams.get("ids") || "").split(",").filter(x => /^[0-9a-f-]{36}$/.test(x)).slice(0, 5);
  const estados = {};
  for (const id of ids) estados[id] = (await env.LIMITES.get("st:" + id)) || "pendiente";
  return Response.json({ ok: true, estados });
}

async function reportar(req, env) {
  const crudo = await req.text();
  if (crudo.length > 20000) return resp(413, "Reporte demasiado grande");
  let d;
  try { d = JSON.parse(crudo); } catch { return resp(400, "JSON invalido"); }
  if (!d || typeof d.mensaje !== "string" || d.mensaje.trim().length < 10)
    return resp(400, "Describe el problema (minimo 10 caracteres)");
  if (d.mensaje.length > MAX_MENSAJE) return resp(400, "Maximo " + MAX_MENSAJE + " caracteres");
  const titulo = typeof d.titulo === "string" ? d.titulo : "Sin título";
  if (ENLACE.test(d.mensaje) || ENLACE.test(titulo)) return resp(400, "No se permiten enlaces");

  const tipo = TIPOS[d.tipo] ? d.tipo : "Error";
  const sugerencia = tipo === "Sugerencia";
  const ip = req.headers.get("CF-Connecting-IP") || "?";
  const sal = env.BOT_TOKEN || env.WEBHOOK_URL;
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip + sal));
  const clave = (sugerencia ? "sug:" : "err:") + [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, "0")).join("");
  const dia = "dia:" + new Date().toISOString().slice(0, 10);

  if (await env.LIMITES.get(clave)) return resp(429, "Debes esperar 30 minutos entre envios del mismo tipo");
  const total = Number(await env.LIMITES.get(dia)) || 0;
  if (total >= TOPE_DIARIO) return resp(429, "Limite diario alcanzado");

  // Los datos automaticos tambien se limpian: una peticion falsa podria traer enlaces.
  const sinEnlaces = v => String(v ?? "").replace(new RegExp(ENLACE.source, "gi"), "[enlace]");
  const campo = (name, v) => ({ name, value: txt(sinEnlaces(v), 200), inline: true });
  const errores = d.diagnostico && d.diagnostico !== "Sin errores registrados"
    ? "\n\n**Errores de la interfaz**\n```\n" + txt(sinEnlaces(d.diagnostico), 900) + "\n```" : "";
  const embed = {
    title: TIPOS[tipo].etiqueta + " · " + txt(titulo, 80),
    color: TIPOS[tipo].color,
    description: txt(d.mensaje, MAX_MENSAJE) + errores,
    fields: [
      campo("Script", d.script), campo("Versión del script", d.versionScript), campo("AlanUI", d.versionUI),
      campo("Juego", d.juego), campo("Versión del juego", d.versionJuego), campo("PlaceId", d.placeId),
      campo("Ejecutor", d.ejecutor), campo("Dispositivo", d.plataforma),
    ],
    footer: { text: "Estado: PENDIENTE" },
    timestamp: new Date().toISOString(),
  };

  const id = crypto.randomUUID();
  const mensaje = { allowed_mentions: { parse: [] }, embeds: [embed] };
  const conBot = env.BOT_TOKEN && env.CHANNEL_ID && env.PUBLIC_KEY;
  const canal = (sugerencia && env.CHANNEL_SUGERENCIAS) || env.CHANNEL_ID;
  const r = await fetch(conBot ? `https://discord.com/api/v10/channels/${canal}/messages` : env.WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "DiscordBot (https://github.com/alanbeikers9/AlanUI, 2.16)",
      ...(conBot ? { Authorization: "Bot " + env.BOT_TOKEN } : {}),
    },
    body: JSON.stringify(conBot ? { ...mensaje, components: botones(id) } : mensaje),
  });
  if (!r.ok) return resp(502, "Discord no acepto el reporte (" + r.status + ")");

  // El mensaje ya llego a Discord: si KV falla aqui, no se le dice al usuario que fallo.
  try {
    await env.LIMITES.put(clave, "1", { expirationTtl: ESPERA_SEG });
    await env.LIMITES.put(dia, String(total + 1), { expirationTtl: 172800 });
  } catch (e) {
    console.error("No se pudo guardar el limite", e);
  }
  return resp(200, "Enviado", conBot ? { id } : {});
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!env.LIMITES || !(env.WEBHOOK_URL || env.BOT_TOKEN)) return resp(500, "Worker sin configurar");
    if (req.method === "GET" && url.pathname === "/estado") return consultar(url, env);
    if (req.method !== "POST") return resp(405, "Solo POST");
    if (url.pathname === "/discord") return interaccion(req, env);
    return reportar(req, env);
  },
};
