// AlanUI -> Discord (Cloudflare Worker) v3.1 (bloqueo y ficha ordenada)
// KV: LIMITES
// Secretos con botones: BOT_TOKEN, PUBLIC_KEY, CHANNEL_ID, ADMIN_ID (tu ID de usuario)
// Recomendado: HASH_SECRET (texto largo al azar; si cambia, se pierden los bloqueos)
// Opcional: CHANNEL_SUGERENCIAS (canal aparte). Sin BOT_TOKEN usa WEBHOOK_URL (sin botones).
const ESPERA_SEG = 1800;   // 30 min, por separado para errores y sugerencias
const TOPE_DIARIO = 150;          // cada reporte gasta 4 escrituras de KV
const TOPE_PERSONA = 10;          // por conexion y dia (las redes compartidas cuentan juntas)
const DURA_BLOQUEO = 60 * 60 * 24 * 30;
const DURA_REMITENTE = DURA_BLOQUEO * 2;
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
// Separa "](" para que nadie arme un enlace escondido [texto](destino).
const sinMascara = v => String(v ?? "").replace(/\]\(/g, "] (");
// Quita el enlace completo de los datos automaticos.
const QUITAR = /(https?:\/\/|www\.)\S*|[\w-]+\.(com|net|org|gg|io|xyz|ly|me|co|app|dev|link)(?![A-Za-z0-9])(\/\S*)?/gi;
const hex = h => new Uint8Array((h.match(/../g) || []).map(b => parseInt(b, 16)));

// Fila 1: estado. Fila 2: bloqueo ("normal", "confirmar" o "bloqueado").
function botones(id, modo = "normal") {
  const b = (letra, label, style) => ({ type: 2, style, label, custom_id: letra + ":" + id });
  const bloqueo = modo === "bloqueado" ? [b("u", "Desbloquear", 2)]
    : modo === "confirmar" ? [b("y", "Sí, bloquear 30 días", 4), b("n", "Cancelar", 2)]
    : [b("x", "Bloquear", 2)];
  return [
    { type: 1, components: [b("a", "Aceptar", 3), b("p", "Posponer", 2), b("r", "Rechazar", 4), b("s", "Resuelto", 1)] },
    { type: 1, components: bloqueo },
  ];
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
  if (i.type !== 3 || !id || !i.message?.embeds?.[0]) return privado("Botón desconocido.");
  const embed = i.message.embeds[0];
  const actualizar = (cambios, modo) =>
    Response.json({ type: 7, data: { embeds: [{ ...embed, ...cambios }], components: botones(id, modo) } });
  const bloqueadoAhora = String(i.message.components?.[1]?.components?.[0]?.custom_id || "").startsWith("u:");
  try {
    if (letra === "x") return actualizar({}, "confirmar");
    if (letra === "n") return actualizar({}, "normal");
    if (letra === "y" || letra === "u") {
      const remitente = await env.LIMITES.get("rep:" + id);
      if (!remitente) return privado("Este reporte ya no permite bloquear o desbloquear.");
      if (letra === "y") await env.LIMITES.put("ban:" + remitente, "1", { expirationTtl: DURA_BLOQUEO });
      else await env.LIMITES.delete("ban:" + remitente);
      return actualizar({}, letra === "y" ? "bloqueado" : "normal");
    }
    const estado = ESTADOS[letra];
    if (!estado) return privado("Botón desconocido.");
    await env.LIMITES.put("st:" + id, estado, { expirationTtl: DURA_ESTADO });
    return actualizar({ footer: { text: "Estado: " + estado.toUpperCase() } }, bloqueadoAhora ? "bloqueado" : "normal");
  } catch {
    return privado("No se pudo guardar. Prueba más tarde.");
  }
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
  const sal = env.HASH_SECRET || env.BOT_TOKEN || env.WEBHOOK_URL;
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip + sal));
  const remitente = [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, "0")).join("");
  // El bloqueo se revisa primero y solo lee: un bloqueado no gasta escrituras.
  if (await env.LIMITES.get("ban:" + remitente)) return resp(403, "No puedes enviar reportes por ahora");

  const hoy = new Date().toISOString().slice(0, 10);
  const clave = (sugerencia ? "sug:" : "err:") + remitente;
  const dia = "dia:" + hoy, persona = "n:" + hoy + ":" + remitente;
  if (await env.LIMITES.get(clave)) return resp(429, "Debes esperar 30 minutos entre envios del mismo tipo");
  const total = Number(await env.LIMITES.get(dia)) || 0;
  if (total >= TOPE_DIARIO) return resp(429, "Limite diario alcanzado");
  const mios = Number(await env.LIMITES.get(persona)) || 0;
  if (mios >= TOPE_PERSONA) return resp(429, "Llegaste a tu limite de reportes de hoy");

  // Los datos automaticos tambien se limpian: una peticion falsa podria traer enlaces.
  const limpiar = (v, max) => txt(sinMascara(String(v ?? "").replace(QUITAR, "[enlace]")), max);
  const placeId = String(d.placeId ?? "").replace(/\D/g, "").slice(0, 20);
  // Va dentro de [texto](url): sus corchetes pasan a parentesis, ej. (FPS).
  const juego = limpiar(d.juego, 100).replace(/\[/g, "(").replace(/\]/g, ")");
  const actual = Number(d.versionJuego) || 0, probada = Number(d.versionProbada) || 0;
  let version = "Versión " + (actual || "-");
  if (probada) version += (actual > probada ? " ⚠️" : actual === probada ? " ✅" : "") + ` probado en ${probada}`;
  const errores = d.diagnostico && d.diagnostico !== "Sin errores registrados"
    ? "\n\n**Errores de la interfaz**\n```\n" + limpiar(d.diagnostico, 900) + "\n```" : "";
  const embed = {
    title: TIPOS[tipo].etiqueta + " · " + limpiar(titulo, 80),
    color: TIPOS[tipo].color,
    description: txt(sinMascara(d.mensaje), MAX_MENSAJE) + errores,
    fields: [
      { name: "Script", value: limpiar(d.script, 100) + " · v" + limpiar(d.versionScript, 40) },
      { name: "Juego", value: (placeId ? `[${juego}](https://www.roblox.com/games/${placeId})` : juego) + "\n" + version },
      { name: "Entorno", value: [d.ejecutor, d.plataforma, "AlanUI " + d.versionUI].map(v => limpiar(v, 60)).join(" · ") },
      { name: "Remitente", value: `anónimo #${remitente.slice(0, 6).toUpperCase()} · reporte ${mios + 1} de hoy` },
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
    await env.LIMITES.put(persona, String(mios + 1), { expirationTtl: 172800 });
    if (conBot) await env.LIMITES.put("rep:" + id, remitente, { expirationTtl: DURA_REMITENTE });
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
