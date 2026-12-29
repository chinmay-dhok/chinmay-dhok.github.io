/**
 * chinmaydhok.com — Cloudflare Pages Edge Hygiene Middleware
 * - Blocks non-public build/runtime/CI files from being served publicly (L-03)
 * - Redirects *.pages.dev alias to canonical https://chinmaydhok.com
 */

const PRIMARY_ORIGIN = "https://chinmaydhok.com";
const BLOCKED_PREFIXES = ["/scripts/", "/.github/", "/.git/", "/functions/"];
const BLOCKED_EXACT = new Set([
  "/server.js",
  "/package.json",
  "/package-lock.json",
  "/Dockerfile",
  "/.dockerignore",
  "/_headers",
  "/README.md",
  "/readme.md",
  "/LICENSE",
  "/.gitignore",
  "/.nojekyll",
]);

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  const path = url.pathname;

  if (url.hostname.endsWith(".pages.dev")) {
    return new Response(null, {
      status: 301,
      headers: {
        Location: `${PRIMARY_ORIGIN}${path}${url.search}`,
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  if (BLOCKED_EXACT.has(path) || BLOCKED_PREFIXES.some((p) => path.startsWith(p))) {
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
