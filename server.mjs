import express from "express";
import { statSync } from "node:fs";
import { resolve, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const defaultDist = fileURLToPath(new URL("./dist/", import.meta.url));

// Serve only the build output. Never expose source files, secrets or the repo.
export function createApp(distDir = defaultDist) {
  const root = resolve(distDir);
  if (!statSync(join(root, "index.html")).isFile()) {
    throw new Error(
      "Build output missing. Run npm run build before npm start.",
    );
  }
  const app = express();
  app.disable("x-powered-by");
  app.use((_req, res, next) => {
    res.set({
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
      "Content-Security-Policy": [
        "default-src 'self'",
        "script-src 'self'",
        // The existing UI uses inline styles for score bars and Google Fonts.
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data:",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "frame-ancestors 'none'",
        "form-action 'self'",
      ].join("; "),
    });
    next();
  });
  app.get("/healthz", (_req, res) => {
    res.set("Cache-Control", "no-store").json({ status: "ok" });
  });
  app.use((req, res, next) => {
    if (!["GET", "HEAD"].includes(req.method)) {
      res
        .set("Allow", "GET, HEAD")
        .status(405)
        .type("text")
        .send("Method not allowed");
      return;
    }
    next();
  });
  app.use(
    express.static(root, {
      dotfiles: "deny",
      redirect: false,
      index: "index.html",
      setHeaders(res, file) {
        const immutable =
          file.startsWith(join(root, "assets") + "/") &&
          /-[\w-]{8,}\.[\w]+$/.test(file);
        res.setHeader(
          "Cache-Control",
          immutable ? "public, max-age=31536000, immutable" : "no-cache",
        );
      },
    }),
  );
  // App routes use /#/…; unknown assets and future API routes must return 404,
  // not HTML disguised as a successful API or JavaScript response.
  app.use((_req, res) => res.status(404).type("text").send("Not found"));
  app.use((error, _req, res, _next) => {
    const status =
      error.status >= 400 && error.status < 500 ? error.status : 500;
    if (status === 500)
      console.error("Static response failed", error.code || "unknown");
    res
      .status(status)
      .type("text")
      .send(status === 500 ? "Internal server error" : "Invalid request");
  });
  return app;
}

export function parsePort(value = "8080") {
  if (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
  }
  return Number(value);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  try {
    const port = parsePort(process.env.PORT);
    const server = createApp().listen(port, "0.0.0.0", () => {
      console.log(`Stranger Dictionary listening on 0.0.0.0:${port}`);
    });
    server.on("error", (error) => {
      console.error(error.message);
      process.exit(1);
    });
    for (const signal of ["SIGTERM", "SIGINT"]) {
      process.once(signal, () => {
        console.log(`${signal}: draining HTTP connections`);
        server.close(() => process.exit(0));
        setTimeout(() => process.exit(1), 8000).unref();
      });
    }
  } catch (error) {
    console.error(`Startup failed: ${error.message}`);
    process.exit(1);
  }
}
