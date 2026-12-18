const deliveryError = "We couldn't send your form. Please try again or email cybergradchronicles@gmail.com.";

function error(message: string, status = 400) {
  return Response.json({ ok: false, error: message }, { status });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!isRecord(body)) return error("Please check your form and try again.");

  const { website, formType, fields } = body;
  if (website) return Response.json({ ok: true });

  if ((formType !== "contact" && formType !== "intake") || !isRecord(fields)) {
    return error("Please check your form and try again.");
  }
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
