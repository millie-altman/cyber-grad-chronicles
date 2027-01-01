const deliveryError = "We couldn't send your form. Please try again or email cybergradchronicles@gmail.com.";

const maxBodyBytes = 200_000;
const maxFields = 40;

// Slows down bursts from one address. Counts live in this server's memory, so they reset on
// each deploy and aren't shared between servers. A Vercel firewall rule is the stronger limit.
const maxRequests = 5;
const windowMs = 10 * 60 * 1000;
const recent = new Map<string, number[]>();

function tooManyRequests(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] >= windowMs) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((time) => now - time < windowMs);
  if (times.length >= maxRequests) return true;
  recent.set(ip, [...times, now]);
  return false;
}

function error(message: string, status = 400) {
  return Response.json({ ok: false, error: message }, { status });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  // Browsers label where a request came from. Other websites can't submit our forms.
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return error("Please use the form on our website.", 403);

  const tooLarge = () => error("Your message is too long. Please shorten it and try again.", 413);
  if (Number(request.headers.get("content-length")) > maxBodyBytes) return tooLarge();
  const raw = await request.arrayBuffer().catch(() => null);
  if (!raw) return error("Please check your form and try again.");
  if (raw.byteLength > maxBodyBytes) return tooLarge();

  let body: unknown = null;
  try {
    body = JSON.parse(new TextDecoder().decode(raw));
  } catch {}
  if (!isRecord(body)) return error("Please check your form and try again.");

  const { website, formType, fields } = body;
  if (website) return Response.json({ ok: true });

  if ((formType !== "contact" && formType !== "intake") || !isRecord(fields)) {
    return error("Please check your form and try again.");
  }
  if (Object.keys(fields).length > maxFields) return error("Please check your form and try again.");
  if (Object.values(fields).some(value => typeof value !== "string" || value.length >= 5000)) {
    return error("Each field must contain fewer than 5,000 characters.");
  }

  const { name, email } = fields;
  if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim()) {
    return error("Please enter your name and email address.");
  }
  const address = email.trim();
  const [local, domain, extra] = address.split("@");
  if (
    extra !== undefined || !domain?.includes(".") ||
    !local.split(".").every(part => /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+$/i.test(part)) ||
    !domain.split(".").every(part => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(part))
  ) {
    return error("Please enter a valid email address.");
  }

  const ip = request.headers.get("x-real-ip") ?? "unknown";
  if (tooManyRequests(ip)) {
    return error("You've sent several messages recently. Please wait 10 minutes and try again.", 429);
  }

  const secret = process.env.FORMS_SECRET;
  const url = process.env.FORMS_WEBHOOK_URL;
  if (!secret || !url) return error(deliveryError, 503);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, formType, fields: { ...fields, name: name.trim(), email: address } }),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return error(deliveryError, 502);

    const type = response.headers.get("content-type") ?? "";
    if (type.includes("text/html")) return error(deliveryError, 502);
    if (type.includes("application/json")) {
      const result = await response.json();
      if (result?.ok === false || result?.success === false || result?.error) {
        return error(deliveryError, 502);
      }
    }
    return Response.json({ ok: true });
  } catch {
    return error(deliveryError, 502);
  }
}
