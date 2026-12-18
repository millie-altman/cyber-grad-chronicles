// Node 22.18+ (native TypeScript). Run from the project root.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { registerHooks } from "node:module";
import { join } from "node:path";

// Resolve the extensionless local imports used by Next in sitemap.ts.
async function sitemapEntries() {
  const hook = registerHooks({
    resolve(specifier, context, next) {
      if (specifier.startsWith(".") && context.parentURL?.endsWith(".ts") &&
          existsSync(new URL(specifier + ".ts", context.parentURL))) {
        return next(specifier + ".ts", context);
      }
      return next(specifier, context);
    },
  });
  try {
    const { default: sitemap } = await import("../app/sitemap.ts");
    return await sitemap();
  } finally {
    hook.deregister();
  }
}

const ignored = new Set([".git", ".next", ".vercel", "node_modules", "out", "build", "coverage", "dist", ".yarn"]);
function* sources(dir = ".") {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (ignored.has(entry.name) || entry.name.startsWith(".env")) continue;
    const file = join(dir, entry.name);
    if (entry.isDirectory()) yield* sources(file);
    else if (entry.isFile() && entry.name !== "next-env.d.ts" &&
      /(?:\.(?:[cm]?[jt]sx?|mdx?|markdown|jsonc?|ya?ml|html?|css|scss|txt|csv|toml|xml|svg)|^\.gitignore)$/i.test(entry.name)) {
      yield file.replaceAll("\\", "/");
    }
  }
}

const targets = new Map();
function add(url, source) {
  url.hash = "";
  if (!targets.has(url.href)) targets.set(url.href, new Set());
  targets.get(url.href).add(source);
}

const inventory = process.argv.includes("--github");
const entries = await sitemapEntries();
const origin = new URL(entries[0].url).origin;
const base = new URL(process.env.BASE_URL || origin);
function internal(url) {
  return new URL(url.pathname + url.search, base);
}
for (const entry of entries) add(internal(new URL(entry.url)), "app/sitemap.ts");
const routes = targets.size;
if (inventory) console.log("File\tLine\tURL");
for (const file of sources()) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  for (const [index, line] of lines.entries()) {
    const pattern = /https?:\/\/[^\s<>"'\x60\\{}]+/gi;
    for (const [match] of line.matchAll(pattern)) {
      let value = match.replace(/[.,;:!\]]+$/, "");
      while (value.endsWith(")") && value.split(")").length > value.split("(").length) {
        value = value.slice(0, -1);
      }
      if (!URL.canParse(value)) continue;
      const url = new URL(value);
      if (inventory && /(^|\.)github\.com$/i.test(url.hostname)) {
        console.log([file, index + 1, value].join("\t"));
      }
      // Local demos, reserved example addresses and form placeholders aren't public links.
      if (/^(localhost|127\..*|192\.0\.2\..*|\[::1\]|.*\.example)$/.test(url.hostname) ||
          line.includes("fieldPlaceholder: " + JSON.stringify(value))) continue;
      add(url.origin === origin ? internal(url) : url, file + ":" + (index + 1));
    }
  }
}

async function check([target, refs]) {
  const source = [...refs].join(", ");
  try {
    // Registry archives are large. Check their headers without downloading packages.
    const method = new URL(target).hostname === "registry.npmjs.org" ? "HEAD" : "GET";
    const response = await fetch(target, {
      method, redirect: "manual", signal: AbortSignal.timeout(15000),
    });
    await response.body?.cancel();
    if (response.ok) return "ok";
    const redirect = response.status < 400;
    const location = response.headers.get("location");
    const destination = location ? " -> " + new URL(location, target).href : "";
    console.log(response.status + " " + target + destination + " (" + source + ")");
    return redirect ? "redirects" : "errors";
  } catch (error) {
    console.log("NETWORK " + target + " " + (error.cause?.code || error.message) + " (" + source + ")");
    return "network";
  }
}

if (!inventory) {
  console.log("Checking " + routes + " unique sitemap routes and " + (targets.size - routes) + " other URLs");
  const counts = { ok: 0, redirects: 0, errors: 0, network: 0 };
  const queue = targets.entries();
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (const item of queue) counts[await check(item)]++;
  }));
  console.log(counts);
  if (counts.errors || counts.network) process.exitCode = 1;
}

