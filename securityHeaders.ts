// Security headers sent with every page. Used by next.config.ts.
// If you add an outside service (video, map, chat), list its address in the matching
// line of the policy below, or browsers will block it.

const isDev = process.env.NODE_ENV === "development";

const policy = {
  "default-src": ["'self'"],
  // Next.js adds small inline scripts. Dropping 'unsafe-inline' needs a per-request
  // code (nonce) set in proxy.ts.
  "script-src": [
    "'self'", "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'", "https://va.vercel-scripts.com"] : []),
  ],
  "style-src": ["'self'", "'unsafe-inline'"],
  "img-src": ["'self'", "data:", "blob:"],
  "font-src": ["'self'"],
  "connect-src": [
    "'self'", "https://api.web3forms.com",
    ...(isDev ? ["ws:"] : []),
  ],
  "frame-src": ["'self'"],
  "worker-src": ["'self'"],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'none'"],
};

const contentSecurityPolicy = Object.entries(policy)
  .map(([name, sources]) => [name, ...sources.filter(Boolean)].join(" "))
  .join("; ");

export const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
