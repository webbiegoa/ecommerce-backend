/**
 * Checkout and Admin API Integration Tests
 *
 * Comprehensive test suite for checkout process and administrative operations.
 * Tests cover order processing, discount code generation and application,
 * store statistics, and discount code reuse prevention.
 *
 * Test Configuration:
 * - Forces NTH_ORDER=2 for predictable discount generation
 * - Resets all store data before each test for isolation
 * - Tests both success and error scenarios
 */
// Force NTH_ORDER to 2 for predictable discount generation in tests
process.env.NTH_ORDER = '2';
import request from 'supertest';
import app from '../src/app';
import { store } from '../src/store/memoryStore';




describe('Checkout and Admin API', () => {
  /**
   * Test Setup
   *
   * Resets all store data before each test to ensure
   * test isolation and prevent data contamination.
   */
  beforeEach(() => {    
    jest.resetModules();    
    // Reset store to clean state
    store.carts = new Map();
    store.orders = [];
    store.discounts = [];
    store.stats.totalItemsSold = 0;
    store.stats.totalRevenue = 0;
    store.stats.totalDiscountGiven = 0;
  });

  /**
   * Test: Checkout Without Discount
   *
   * Verifies successful checkout process without applying any discount code.
   * Tests order creation, pricing calculations, and store statistics updates.
   */
  it('checks out without discount', async () => {
    // Add items to cart
    await request(app)
      .post('/api/cart/add')
      .send({ userId: 'u1', item: { id: 1, name: 'Notebook', price: 120, qty: 1 } })
      .expect(200);

    // Process checkout
    const res = await request(app).post('/api/checkout').send({ userId: 'u1' });

    // Verify response
    expect(res.status).toBe(200);
    expect(res.body.order.subtotal).toBe(120);
    expect(res.body.order.total).toBe(120);

    // Verify store statistics
    expect(store.stats.totalItemsSold).toBe(1);
    expect(store.stats.totalRevenue).toBe(120);
    expect(store.stats.totalDiscountGiven).toBe(0);
  });

  /**
   * Test: Discount Code Generation Eligibility
   *
   * Verifies that discount codes are only generated when the next order
   * qualifies based on the NTH_ORDER configuration (every 2nd order).
   */
  it('admin generates code only when next order qualifies', async () => {
    // First call should not qualify (next order is #1)
    const gen1 = await request(app).post('/api/admin/discounts/generate');
    expect(gen1.status).toBe(200);
    expect(gen1.body.eligible).toBe(false);

    // Place one order to make next order index = 2
    await request(app)
      .post('/api/cart/add')
      .send({ userId: 'u1', item: { id: 2, name: 'Pen Set', price: 220, qty: 1 } });
    await request(app).post('/api/checkout').send({ userId: 'u1' });
    // Now next order is #2, generation should succeed
    const gen2 = await request(app).post('/api/admin/discounts/generate');
    expect(gen2.status).toBe(201);
    expect(gen2.body.eligible).toBe(true);
    expect(gen2.body.code.code).toMatch(/^SAVE/); // Verify code format
  });

  /**
   * Test: Discount Code Application and Reuse Prevention
   *
   * Verifies that discount codes can be successfully applied to orders
   * and that used codes cannot be reused on subsequent orders.
   */
  it('applies discount code and marks as used', async () => {
    // Make next order index 2 which qualifies for discount
    await request(app)
      .post('/api/cart/add')
      .send({ userId: 'u1', item: { id: 2, name: 'Pen Set', price: 220, qty: 2 } });
    await request(app).post('/api/checkout').send({ userId: 'u1' });

    // Generate discount code
    const gen = await request(app).post('/api/admin/discounts/generate');
    const code = gen.body.code.code;

    // Create order with discount code
    await request(app)
      .post('/api/cart/add')
      .send({ userId: 'u2', item: { id: 2, name: 'Pen Set', price: 220, qty: 1 } });
    const ck = await request(app).post('/api/checkout').send({ userId: 'u2', discountCode: code });

    // Verify discount application
    expect(ck.status).toBe(200);
    expect(ck.body.order.discountPct).toBe(10);
    expect(ck.body.order.discountAmount).toBe(22);
    expect(ck.body.order.total).toBe(198);

    // Verify statistics update
    const stats = await request(app).get('/api/admin/stats');
    expect(stats.body.totals.totalDiscountGiven).toBe(22);

    // Attempt to reuse discount code (should fail)
    await request(app)
      .post('/api/cart/add')
      .send({ userId: 'u2', item: { id: 5, name: 'Headphones', price: 2599, qty: 1 } });
    const reuse = await request(app)
      .post('/api/checkout')
      .send({ userId: 'u2', discountCode: code });

    expect(reuse.status).toBe(400);
    expect(reuse.body.error).toMatch(/already used/i);
  });

  /**
   * Test: Store Statistics Retrieval
   *
   * Verifies that store statistics endpoint returns correct data
   * including order counts and discount code inventory.
   */
  it('stats lists codes and totals', async () => {
    const stats = await request(app).get('/api/admin/stats');

    expect(stats.status).toBe(200);
    expect(stats.body.totals.orders).toBe(0);
    expect(Array.isArray(stats.body.discountCodes)).toBe(true);
  });
});
