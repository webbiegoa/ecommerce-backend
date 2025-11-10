/**
 * Cart Routes Module
 * 
 * Defines all HTTP endpoints for cart management operations.
 * Provides RESTful API routes for adding items to cart, retrieving
 * cart contents, and updating item quantities.
 * 
 * Base Path: /api/cart
 * 
 * Available Endpoints:
 * - POST /add - Add item to cart
 * - GET /:userId - Get user cart
 * - POST /update-qty - Update item quantity
 */

import { Router } from "express";
import { addToCart, getCart, updateQty } from "../controllers/cartController";
import { validate } from "../middlewares/validate";
import { addToCartSchema, getCartSchema, updateQtySchema } from "../validation/schemas";
import { ensureDemoUser, validateItemAgainstStore } from "../common/security/businessRules";



// Create router instance for cart operations
const router = Router();

/**
 * Add Item to Cart
 * POST /add
 * 
 * Request Body: { userId: string, item: CartItem }
 * Response: { userId: string, cart: CartItem[] }
 */
router.post("/add", validate(addToCartSchema), ensureDemoUser, validateItemAgainstStore, addToCart);

/**
 * Get User Cart
 * GET /:userId
 * 
 * URL Parameter: userId
 * Response: { userId: string, cart: CartItem[] }
 */
router.get("/:userId", validate(getCartSchema), ensureDemoUser, getCart);

/**
 * Update Item Quantity
 * POST /update-qty
 * 
 * Request Body: { userId: string, itemId: number, qty: number }
 * Response: { userId: string, cart: CartItem[] }
 */
router.post("/update-qty", validate(updateQtySchema), ensureDemoUser, updateQty);

export default router;
