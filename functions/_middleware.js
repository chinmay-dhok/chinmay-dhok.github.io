/**
 * chinmaydhok.com — Cloudflare Pages Edge Hygiene Middleware
 * - Blocks non-public build/runtime/CI files from being served publicly (L-03)
 * - Redirects *.pages.dev alias to canonical https://chinmaydhok.com
 */

const PRIMARY_ORIGIN = "https://chinmaydhok.com";
const BLOCKED_PREFIXES = ["/scripts/", "/.github/", "/.git/", "/functions/", "/.wrangler/", "/workers/", "/tests/", "/.vscode/", "/.idea/"];
const BLOCKED_EXACT = new Set([
  "/server.js",
  "/package.json",
  "/package-lock.json",
  "/dockerfile",
  "/.dockerignore",
  "/.gcloudignore",
  "/_headers",
  "/_redirects",
  "/.env",
  "/.env.local",
  "/.env.production",
  "/wrangler.toml",
  "/readme.md",
  "/security.md",
  "/contributing.md",
  "/code_of_conduct.md",
  "/license",
  "/.gitignore",
  "/.nojekyll",
]);

function normalizePath(rawPath) {
  let decoded = String(rawPath || "/");
  for (let i = 0; i < 2; i++) {
    const next = decodeURIComponent(decoded);
    if (next === decoded) break;
    decoded = next;
  }
  return decoded.replace(/\\/g, "/").replace(/\/+/g, "/").toLowerCase();
}

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  let normPath;
  try {
    normPath = normalizePath(url.pathname);
  } catch {
    return new Response("Bad Request", {
      status: 400,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  if (url.hostname.endsWith(".pages.dev") || url.hostname === "www.chinmaydhok.com") {
    const safePath = url.pathname.replace(/^\/+/, "/");
    return new Response(null, {
      status: 301,
      headers: {
        Location: `${PRIMARY_ORIGIN}${safePath}${url.search}`,
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  if (BLOCKED_EXACT.has(normPath) || BLOCKED_PREFIXES.some((p) => normPath.startsWith(p))) {
    return new Response("Not Found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  return next();
}
