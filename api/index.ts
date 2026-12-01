import express from "express";
import { registerApiRoutes } from "../src/lib/registerApiRoutes.ts";

const app = express();

// Guard against Express body-parser hanging when serverless runtime pre-parses req.body
app.use((req: any, _res, next) => {
  if (req.body !== undefined && req._body === undefined) {
    req._body = true;
  }
  next();
});

app.use(express.json());

// Restore original /api/<route> path when Vercel rewrites /api/(.*) -> /api/index?__vpath=$1
app.use((req: any, _res, next) => {
  const vpath = req.query?.__vpath;
  if (typeof vpath === "string" && vpath.length > 0) {
    const parsed = new URL(req.url || "/", "http://localhost");
    parsed.searchParams.delete("__vpath");
    const qs = parsed.searchParams.toString();
    const cleanSubpath = vpath.replace(/^\/+/, "");
    req.url = `/api/${cleanSubpath}${qs ? `?${qs}` : ""}`;
  }
  next();
});

registerApiRoutes(app);

export default app;
