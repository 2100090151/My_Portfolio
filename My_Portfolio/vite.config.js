import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vercel runs the api folder in production. This serves the same files locally.
const localMcp = () => {
  const mount = (server) => {
    server.middlewares.use(async (req, res, next) => {
      if (!/^\/(api\/)?mcp(\?|$)/.test(req.url)) return next();
      try {
        const { POST } = await import("./api/mcp.js");
        const chunks = [];
        for await (const c of req) chunks.push(c);
        const out = await POST(new Request(`http://${req.headers.host}${req.url}`, {
          method: req.method,
          headers: req.headers,
          body: chunks.length ? Buffer.concat(chunks) : undefined,
        }));
        res.writeHead(out.status, Object.fromEntries(out.headers));
        res.end(Buffer.from(await out.arrayBuffer()));
      } catch (e) {
        next(e);
      }
    });
  };
  return { name: "local-mcp", configureServer: mount, configurePreviewServer: mount };
};

export default defineConfig({ plugins: [react(), localMcp()] });
