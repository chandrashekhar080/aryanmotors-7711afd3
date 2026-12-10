import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/media/$")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const path = params._splat ?? "";
        if (!/^[a-zA-Z0-9/_.-]{1,300}$/.test(path) || path.includes("..")) return new Response("Not found", { status: 404 });
        const url = process.env["SUPABASE_URL"] ?? import.meta.env["VITE_SUPABASE_URL"];
        const key = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
        const headers = new Headers({ apikey: key });
        const range = request.headers.get("Range");
        if (range) headers.set("Range", range);
        const r = await fetch(`${url}/storage/v1/object/authenticated/site-media/${path}`, { headers });
        if (!r.ok || !r.body) return new Response("Not found", { status: 404 });
        const responseHeaders = new Headers({ "Content-Type": r.headers.get("Content-Type") ?? "application/octet-stream", "Cache-Control": "public, max-age=86400", "X-Content-Type-Options": "nosniff" });
        for (const name of ["Content-Length", "Content-Range", "Accept-Ranges"]) { const value = r.headers.get(name); if (value) responseHeaders.set(name, value); }
        return new Response(r.body, { status: r.status, headers: responseHeaders });
      },
    },
  },
});
