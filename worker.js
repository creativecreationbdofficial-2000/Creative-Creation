import { onRequest as handlePagesRequest } from "./functions/[[path]].js";

const PRIVATE_FILES = new Set([
  "/README.md",
  "/wrangler.jsonc",
  "/worker.js",
  "/package.json"
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = decodeURIComponent(url.pathname);

    // Keep backend source and project configuration out of the public website.
    if (
      PRIVATE_FILES.has(path) ||
      path.startsWith("/src/") ||
      path.startsWith("/functions/")
    ) {
      return new Response("Not found", { status: 404 });
    }

    // Keep the familiar /admin route while the source file remains admin.html.
    if (path === "/admin" || path === "/admin/") {
      const adminUrl = new URL(request.url);
      adminUrl.pathname = "/admin.html";
      return env.ASSETS.fetch(new Request(adminUrl, request));
    }

    // Run the existing authenticated admin/store API through the Worker.
    if (path.startsWith("/api/")) {
      return handlePagesRequest({
        request,
        env,
        next: () => env.ASSETS.fetch(request)
      });
    }

    // All normal website and admin-page files remain static assets.
    return env.ASSETS.fetch(request);
  }
};
