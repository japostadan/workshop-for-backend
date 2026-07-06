import express from "express";
import cors from "cors";
import { createQuotesRouter } from "./routes/quotes.js";

export function createApp(store, corsOrigin) {
  const app = express();

  app.use(cors(corsOrigin ? { origin: corsOrigin } : undefined));
  app.use(express.json());
  app.use(createQuotesRouter(store));

  app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
      res.status(400).json({ error: "Expected body to be JSON." });
      return;
    }
    next(err);
  });

  return app;
}
