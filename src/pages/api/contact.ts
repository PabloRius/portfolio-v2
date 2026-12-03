/**
 * Formulario de contacto → email vía Resend.
 *
 * Variables de entorno (Vercel):
 *   RESEND_API_KEY   obligatoria
 *   CONTACT_TO       a quién llega (por defecto, el email del perfil)
 *   CONTACT_FROM     remitente; debe ser de un dominio verificado en Resend.
 *                    Sin él se usa onboarding@resend.dev, que solo puede
 *                    enviar al email de la propia cuenta de Resend.
 */
import type { APIRoute } from "astro";
import { profile, LANGS, type Lang } from "../../data/content";

export const prerender = false;

const MIN_FILL_MS = 2500;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
// Límite por IP "de buena fe": vive en la memoria de cada instancia
const hits = new Map<string, number[]>();

function limited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const POST: APIRoute = async ({ request, clientAddress, redirect }) => {
  const wantsJson = (request.headers.get("accept") ?? "").includes("application/json");
  const reply = (status: number, error?: string) => {
    if (wantsJson) return Response.json(error ? { ok: false, error } : { ok: true }, { status });
    return redirect(status < 300 ? "/?sent=1#contact" : "/?sent=0#contact", 303);
  };

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, "bad_request");
  }
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const name = get("name").slice(0, 100);
  const email = get("email").slice(0, 200);
  const message = get("message").slice(0, 5000);
  const langRaw = get("lang");
  const lang: Lang = (LANGS as readonly string[]).includes(langRaw) ? (langRaw as Lang) : "en";

  // Bots: rellenan el campo oculto o envían en menos de lo que tarda una persona.
  // Les decimos que todo fue bien para no darles pistas.
  const elapsed = Number(get("t"));
  if (get("website") || (Number.isFinite(elapsed) && elapsed > 0 && elapsed < MIN_FILL_MS)) return reply(200);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return reply(422, "invalid");
  }

  let ip = "unknown";
  try {
    ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || clientAddress;
  } catch {}
  if (limited(ip, Date.now())) return reply(429, "rate_limited");

  const key = import.meta.env.RESEND_API_KEY ?? process.env.RESEND_API_KEY;
  if (!key) {
    console.error("contact: falta RESEND_API_KEY");
    return reply(500, "not_configured");
  }
  const to = import.meta.env.CONTACT_TO ?? process.env.CONTACT_TO ?? profile.email;
  const from = import.meta.env.CONTACT_FROM ?? process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Portfolio · ${name}`,
      text: `${name} <${email}> (${lang})\n\n${message}`,
      html: `<p><strong>${esc(name)}</strong> &lt;${esc(email)}&gt; · ${lang}</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
    }),
  });
  if (!res.ok) {
    console.error("contact: Resend", res.status, await res.text().catch(() => ""));
    return reply(502, "send_failed");
  }
  return reply(200);
};
