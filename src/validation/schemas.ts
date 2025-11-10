import { z } from "zod";
import { sanitizeString, sanitizeCode, toPositiveInt, toMoney } from "../common/security/sanitize";

const userIdSchema = z.string().min(1).max(64).transform(v => sanitizeString(v, { maxLen: 64 }));

/**
 * Add to Cart Schema
 * 
 * Validates request body for adding items to cart, including user ID, item ID, name, price, and optional quantity.
 */
export const addToCartSchema = {
  body: z.object({
    userId: userIdSchema,
    item: z.object({
      id: z.preprocess(v => toPositiveInt(v, { min: 1 }), z.number().int().min(1)),
      name: z.string().min(1).max(100).transform(v => sanitizeString(v, { maxLen: 100 })),
      price: z.preprocess(v => toMoney(v, { min: 0 }), z.number().min(0)),
      qty: z.preprocess(v => toPositiveInt(v, { min: 1, max: 999 }), z.number().int().min(1).max(999)).optional()
    })
  })
};

/**
 * Update Quantity Schema
 * 
 * Validates request body for updating item quantity in cart, including user ID, item ID, and new quantity.
 */
export const updateQtySchema = {
  body: z.object({
    userId: userIdSchema,
    itemId: z.preprocess(v => toPositiveInt(v, { min: 1 }), z.number().int().min(1)),
    qty: z.preprocess(v => toPositiveInt(v, { min: 0, max: 9999 }), z.number().int().min(0).max(9999))
  })
};

/**
 * Get Cart Schema
 * 
 * Validates request params for fetching user cart, including user ID.
 */
export const getCartSchema = {
  params: z.object({
    userId: userIdSchema
  })
};

/**
 * Checkout Schema
 * 
 * Validates request body for checkout process, including user ID and optional discount code.
 */
export const checkoutSchema = {
  body: z.object({
    userId: userIdSchema,
    discountCode: z.string().max(32).optional().transform(v => (v ? sanitizeCode(v) : undefined))
  })
};

/**
 * Items List Schema
 * 
 * Validates request query for fetching items list, with optional pagination parameters.
 */
export const itemsListSchema = {
  query: z.object({}).optional()
};
