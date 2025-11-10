import request from "supertest";
import app from "../src/app";
import { store } from "../src/store/memoryStore";

describe("Cart API", () => {
  beforeEach(() => {
    store.carts.clear();
  });

  it("adds to cart and returns updated cart", async () => {
    const res = await request(app)
      .post("/api/cart/add")
      .send({ userId: "u1", item: { id: 2, name: "Pen Set", price: 220, qty: 2 } });

    expect(res.status).toBe(200);
    expect(res.body.cart).toEqual([{ id: 2, name: "Pen Set", price: 220, qty: 2 }]);
  });

  it("updates quantity and removes when qty is zero", async () => {
    await request(app).post("/api/cart/add").send({ userId: "u1", item: { id: 2, name: "Pen Set", price: 220, qty: 2 } });
    const upd = await request(app).post("/api/cart/update-qty").send({ userId: "u1", itemId: 2, qty: 0 });
    expect(upd.status).toBe(200);
    expect(upd.body.cart).toEqual([]);
  });

  it("gets cart by userId", async () => {
    await request(app).post("/api/cart/add").send({ userId: "u2", item: { id: 2, name: "Pen Set", price: 220, qty: 2 } });
    const res = await request(app).get("/api/cart/u2");
    expect(res.status).toBe(200);
    expect(res.body.cart.length).toBe(1);
  });
});
