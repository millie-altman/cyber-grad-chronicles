// Security headers sent with every page. Used by next.config.ts.
// If you add an outside service (video, map, chat), list its address in the matching
// line of the policy below, or browsers will block it once the policy is enforced.

const isDev = process.env.NODE_ENV === "development";

// Clerk's address is encoded in its public key, so this stays right if the key changes.
function clerkOrigin() {
  const encoded = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.trim().split("_")[2];
  if (!encoded) return "";
  const host = Buffer.from(encoded, "base64").toString("utf8").replace(/\$$/, "");
  return /^[a-z0-9.-]+$/i.test(host) ? `https://${host}` : "";
}

const clerk = clerkOrigin();
const clerkProtect = "https://*.protect.clerk.com";
const botCheck = "https://challenges.cloudflare.com";

const policy = {
  "default-src": ["'self'"],
  // Next.js adds small inline scripts. Dropping 'unsafe-inline' needs a per-request
  // code (nonce) set in proxy.ts.
  "script-src": [
    "'self'", "'unsafe-inline'", clerk, clerkProtect, botCheck,
    ...(isDev ? ["'unsafe-eval'", "https://va.vercel-scripts.com"] : []),
  ],
  "style-src": ["'self'", "'unsafe-inline'"],
  "img-src": ["'self'", "data:", "blob:", "https://img.clerk.com"],
  "font-src": ["'self'"],
  "connect-src": [
    "'self'", clerk, `${clerkProtect}:*`, "https://img.clerk.com",
    "https://clerk-telemetry.com", "https://*.clerk-telemetry.com",
    "https://api.web3forms.com",
    ...(isDev ? ["ws:"] : []),
  ],
  "frame-src": ["'self'", botCheck, clerkProtect],
  "worker-src": ["'self'", "blob:"],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'none'"],
};

const contentSecurityPolicy = Object.entries(policy)
  .map(([name, sources]) => [name, ...sources.filter(Boolean)].join(" "))
  .join("; ");

export const securityHeaders = [
  // Report-only: browsers log problems but block nothing. Once sign-in has been tested on a
  // preview, rename this to "Content-Security-Policy" to enforce it.
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
  // Enforced now: these rules don't affect sign-in. Merge them when the full policy is enforced.
  { key: "Content-Security-Policy", value: "object-src 'none'; base-uri 'self'; frame-ancestors 'none'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
