import { describe, it } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

process.env.NODE_ENV = "test";

const { default: app } = await import("../src/server.ts");

describe("Backend API Tests", () => {

  it("GET / should return status 200.", async () => {
    const response = await request(app).get("/");

    assert.equal(response.status, 200);
  });

  it("GET / should return correct message.", async () => {
    const response = await request(app).get("/");

    assert.equal(
      response.body.message,
      "CI/CD Learning Backend"
    );
  });

  it("GET / should return correct version", async () => {
    const response = await request(app).get("/");

    assert.equal(response.body.version, "2.0.0");
  });

  it("GET /health should return healthy status", async () => {
    const response = await request(app).get("/health");

    assert.equal(response.status, 200);
    assert.equal(response.body.status, "healthy");
  });

  it("GET /health should return uptime", async () => {
    const response = await request(app).get("/health");

    assert.equal(typeof response.body.uptime, "number");
    assert.ok(response.body.uptime >= 0);
  });

  it("Unknown route should return 404", async () => {
    const response = await request(app).get("/unknown");

    assert.equal(response.status, 404);
  });

});