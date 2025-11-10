import request from 'supertest';
import app from '../src/app';
import { store } from '../src/store/memoryStore';

describe('Validation and sanitization', () => {
  beforeEach(() => {
    store.carts = new Map();
    store.orders = [];
    store.discounts = [];
    store.stats.totalItemsSold = 0;
    store.stats.totalRevenue = 0;
    store.stats.totalDiscountGiven = 0;
  });

  it('rejects invalid payloads', async () => {
    const res = await request(app)
      .post('/api/cart/add')
      .send({ userId: '', item: { id: 0, name: '', price: -1 } });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation failed');
  });

  it('rejects client-supplied name/price and uses trusted store values', async () => {
    const res = await request(app)
      .post('/api/cart/add')
      .send({
        userId: 'demo-user',
        item: { id: 1, name: '<script>alert(1)</script> Pen', price: 120, qty: 1 }
      });

    expect(res.status).toBe(200);
    const item = res.body.cart[0];
    expect(item.name).toBe('Notebook'); // authoritative name
    expect(item.price).toBe(120); // authoritative price
  });

  it('ignores malformed discount codes', async () => {
    await request(app)
      .post('/api/cart/add')
      .send({ userId: 'demo-user', item: { id: 1, name: 'Notebook', price: 120, qty: 1 } });

    const res = await request(app)
      .post('/api/checkout')
      .send({ userId: 'demo-user', discountCode: 'bad code !' });

    // Sanitization removes invalid chars, so code disappears and checkout succeeds
    expect(res.status).toBe(200);
    expect(res.body.order.discountPct).toBe(0);
  });
});
