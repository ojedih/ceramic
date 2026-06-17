import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

const app = new Hono();

app.use("*", logger());
app.use(
  "*",
  cors({
    origin: [
      "https://app.ceramic.app",
      "https://field.ceramic.app",
      /^https:\/\/[a-z0-9-]+\.ceramic\.app$/,
    ],
    credentials: true,
  })
);

app.get("/health", (c) => c.json({ ok: true }));

serve({ fetch: app.fetch, port: 4000 }, () => {
  console.log("API running on http://localhost:4000");
});
