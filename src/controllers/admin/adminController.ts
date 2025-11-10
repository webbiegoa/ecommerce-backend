/**
 * Admin Controller Module
 * 
 * Handles administrative operations including discount code generation
 * and store statistics retrieval. Provides functionality for managing
 * the e-commerce system's promotional features and monitoring performance.
 */

import { Request, Response } from "express";
import crypto from "crypto";
import { memoryStore, store } from "../../store/memoryStore";
import { DiscountCode } from "../../types"; 
import { getDiscountPct, nextOrderQualifies } from "../checkoutController";

/**
 * Generate Discount Code
 * 
 * Creates a unique discount code using cryptographic randomness.
 * Prefixes codes with "SAVE" for easy identification.
 * 
 * @returns {string} Unique discount code (e.g., "SAVEA1B2C3")
 */
function genCode(): string {
  return "SAVE" + crypto.randomBytes(3).toString("hex").toUpperCase();
}

/**
 * Generate Discount Code (Admin)
 * POST /api/admin/discounts/generate
 * 
 * Creates a new discount code only if the next order qualifies based
 * on the configured order frequency (NTH_ORDER setting).
 * 
 * @param {Request} _req - Express request (unused)
 * @param {Response} res - Express response
 * @returns {Response} JSON response with eligibility status and code details
 */
export const generateDiscountCode = (_: Request, res: Response) => {
  // Check if next order qualifies for discount generation
  if (!nextOrderQualifies()) {
    return res.status(200).json({ 
      eligible: false, 
      message: "Next order does not qualify yet" 
    });
  }
  
  // Create new discount code
  const code: DiscountCode = {
    code: genCode(),
    percentage: getDiscountPct(),
    used: false
  };
  
  // Store the discount code
  memoryStore.addDiscount(code);
  
  return res.status(201).json({ 
    eligible: true, 
    code 
  });
};

/**
 * Get Store Statistics
 * GET /api/admin/stats
 * 
 * Retrieves comprehensive store statistics including order totals,
 * revenue metrics, and discount code inventory.
 * 
 * @param {Request} _req - Express request (unused)
 * @param {Response} res - Express response
 * @returns {Response} JSON response with store statistics
 */
export const getStats = (_: Request, res: Response) => {
  // Extract statistics from store
  const { totalItemsSold, totalRevenue, totalDiscountGiven } = store.stats;
  
  // Format discount codes for response
  const discountCodes = store.discounts.map(d => ({
    code: d.code,
    percentage: d.percentage,
    used: d.used,
    appliedOrderId: d.appliedOrderId ?? null
  }));
  
  return res.json({
    totals: {
      orders: store.orders.length,
      totalItemsSold,
      totalRevenue: +totalRevenue.toFixed(2),
      totalDiscountGiven: +totalDiscountGiven.toFixed(2)
    },
    discountCodes
  });
};


/**
 * Reset All Data
 * POST /api/admin/reset
 * 
 * Resets all store data, including carts, orders, and discount codes.
 * Primarily used for testing and development purposes.
 * 
 * @param {Request} _req - Express request (unused)
 * @param {Response} res - Express response
 * @returns {Response} JSON response indicating success
 */
export const resetAll = (_: Request, res: Response) => {
  store.carts = new Map();
  store.orders = [];
  store.discounts = [];
  store.stats.totalItemsSold = 0;
  store.stats.totalRevenue = 0;
  store.stats.totalDiscountGiven = 0;

  return res.json({ ok: true });
};
