import { describe, it, expect } from "vitest";
import request from "supertest";
import { createConfiguredApp } from "../create-configured-app.js";

describe("createConfiguredApp", () => {
  it("returns a working app seeded with the provided quotes", async () => {
    delete process.env.DATABASE_URL;
    const app = await createConfiguredApp([{ quote: "Seeded", author: "Seeder" }]);
    const res = await request(app).get("/quotes");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ quote: "Seeded", author: "Seeder" });
  });

  it("returns 404 from an app with no seed quotes", async () => {
    delete process.env.DATABASE_URL;
    const app = await createConfiguredApp();
    const res = await request(app).get("/quotes");
    expect(res.status).toBe(404);
  });
});
