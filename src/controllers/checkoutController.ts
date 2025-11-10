/**
 * Checkout Controller Module
 * 
 * Handles the checkout process including cart validation, discount code
 * application, order creation, and store statistics updates.
 * 
 * Features:
 * - Cart validation (must not be empty)
 * - Discount code validation and application
 * - Automatic order ID generation
 * - Store statistics tracking
 * - Cart clearing after successful checkout
 */

import { Request, Response } from "express";
import { memoryStore, store, calcItemsCount, calcSubtotal } from "../store/memoryStore";
import { CheckoutPayload, Order } from "../types";
import { config } from "../config/config";

// Extract configuration constants
const { nthOrder: NTH_ORDER, discountPct: DISCOUNT_PCT } = config;

/**
 * Validate Discount Code
 * 
 * Checks if a discount code is valid and available for use.
 * 
 * @param {string} discountCode - The discount code to validate
 * @returns {Object} Validation result with status, percentage, and optional reason
 */
function validateDiscount(discountCode?: string): { ok: boolean; pct: number; reason?: string } {
  // No discount code provided - valid with 0% discount
  if (!discountCode) return { ok: true, pct: 0 };
  
  // Check if discount code exists
  const found = memoryStore.getDiscount(discountCode);
  if (!found) return { ok: false, pct: 0, reason: "Invalid code" };
  
  // Check if discount code has already been used
  if (found.used) return { ok: false, pct: 0, reason: "Code already used" };
  
  return { ok: true, pct: found.percentage };
}

/**
 * Process Checkout
 * 
 * POST /api/checkout
 * 
 * Processes a complete checkout transaction including:
 * - Cart validation
 * - Discount application
 * - Order creation
 * - Store statistics update
 * - Cart clearing
 * 
 * @param {Request} req - Express request with userId and optional discountCode
 * @param {Response} res - Express response with order details
 * @returns {Response} JSON response with created order or error message
 */
export const checkout = (req: Request, res: Response) => {
  // Extract and validate request data
  const { userId, discountCode } = req.body as CheckoutPayload;
  if (!userId) return res.status(400).json({ error: "Missing userId" });

  // Validate cart is not empty
  const cart = memoryStore.getCart(userId);
  if (!cart.length) return res.status(400).json({ error: "Cart empty" });

  // Validate discount code
  const validate = validateDiscount(discountCode);
  if (!validate.ok) return res.status(400).json({ error: validate.reason });

  // Calculate pricing
  const subtotal = calcSubtotal(cart);
  const pct = validate.pct;
  const discountAmount = +(subtotal * (pct / 100)).toFixed(2);
  const total = +(subtotal - discountAmount).toFixed(2);

  // Create order object
  const order: Order = {
    id: memoryStore.nextOrderId(),
    userId,
    items: cart.map(i => ({ ...i })), // Deep copy cart items
    subtotal: +subtotal.toFixed(2),
    discountPct: pct,
    discountAmount,
    total,
    discountCode
  };

  // Mark discount code as used if applied
  if (discountCode) {
    const d = memoryStore.getDiscount(discountCode)!;
    d.used = true;
    d.appliedOrderId = order.id;
  }

  // Update store statistics
  store.stats.totalItemsSold += calcItemsCount(cart);
  store.stats.totalRevenue += total;
  store.stats.totalDiscountGiven += discountAmount;

  // Save order and clear cart
  memoryStore.addOrder(order);
  memoryStore.clearCart(userId);

  return res.json({ order });
};

/**
 * Check if Next Order Qualifies for Discount
 * 
 * Determines if the next order should generate a discount code
 * based on the configured NTH_ORDER frequency.
 * 
 * @returns {boolean} True if next order qualifies for discount generation
 */
export function nextOrderQualifies(): boolean {
  const nextIndex = store.orders.length + 1;
  return NTH_ORDER > 0 && nextIndex % NTH_ORDER === 0;
}

/**
 * Get Nth Order Configuration
 * 
 * @returns {number} The configured frequency for discount code generation
 */
export function getNthOrder(): number {
  return NTH_ORDER;
}

/**
 * Get Discount Percentage Configuration
 * 
 * @returns {number} The configured percentage for generated discount codes
 */
export function getDiscountPct(): number {
  return DISCOUNT_PCT;
}
