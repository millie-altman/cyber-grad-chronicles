// After deployment: node scripts/indexnow.mjs /about /research
const host = "cybergradchronicles.com";
const key = "57a3404df3bc4986a928689c8f5a3c9e";
const origin = `https://${host}`;

const urls = new Set();
for (const path of process.argv.slice(2)) {
  const url = new URL(path, origin);
  if (!path.startsWith("/") || url.origin !== origin || /[?#\\]/.test(path) ||
      /^\/my-journey/i.test(decodeURIComponent(url.pathname))) {
    throw new Error("Use public page paths only, such as /about.");
  }
  urls.add(url.href);
}

if (!urls.size || urls.size > 10000) {
  throw new Error("Provide 1 to 10,000 changed page paths.");
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ host, key, urlList: [...urls] }),
});
if (!response.ok) {
  throw new Error(`IndexNow submission failed (HTTP ${response.status}).`);
}
console.log(`Submitted ${urls.size} URL(s) to IndexNow (HTTP ${response.status}).`);
