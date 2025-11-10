import request from "supertest";
import app from "../src/app";

describe("Business logic validation", () => {
  it("rejects any non-demo-user actions", async () => {
    const res = await request(app)
      .post("/api/cart/add")
      .send({ userId: "hacker", item: { id: 1, name: "Notebook", price: 120 } });
    expect(res.status).toBe(403);
  });

  it("rejects item tampering (wrong price)", async () => {
    const res = await request(app)
      .post("/api/cart/add")
      .send({ userId: "demo-user", item: { id: 1, name: "Notebook", price: 1 } });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/Price mismatch/i);
  });

  it("accepts correct item and user", async () => {
    const res = await request(app)
      .post("/api/cart/add")
      .send({ userId: "demo-user", item: { id: 1, name: "Notebook", price: 120 } });
    expect(res.status).toBe(200);
  });
});
