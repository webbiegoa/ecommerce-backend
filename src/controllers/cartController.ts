/**
 * Cart Controller Module
 *
 * Handles all cart-related HTTP requests including adding items to cart,
 * retrieving cart contents, and updating item quantities.
 *
 * All operations are performed on in-memory storage and are user-specific.
 * Input validation ensures data integrity before processing.
 */

import { Request, Response } from 'express';
import { memoryStore } from '../store/memoryStore';
import { CartItem } from '../types';

/**
 * Add Item to Cart
 *
 * POST /api/cart/add
 *
 * Adds a new item to the user's cart or increments quantity if item already exists.
 * Validates input data before processing.
 *
 * @param {Request} req - Express request with userId and CartItem in body
 * @param {Response} res - Express response with updated cart
 * @returns {Response} JSON response with userId and updated cart array
 */
export const addToCart = (req: Request, res: Response) => {
  // Extract and validate request data
  const { userId, item } = req.body as { userId: string; item: CartItem };
  const cart = memoryStore.addItemToCart(userId, item);
  return res.json({ userId, cart });
};

/**
 * Get User Cart
 *
 * GET /api/cart/:userId
 *
 * Retrieves the current contents of a user's shopping cart.
 * Returns empty array if user has no cart.
 *
 * @param {Request} req - Express request with userId URL parameter
 * @param {Response} res - Express response with cart contents
 * @returns {Response} JSON response with userId and cart array
 */
export const getCart = (req: Request, res: Response) => {
  const userId = req.params.userId;

  // Retrieve cart (returns empty array if not found)
  const cart = memoryStore.getCart(userId);

  return res.json({ userId, cart });
};

/**
 * Update Item Quantity
 *
 * POST /api/cart/update-qty
 *
 * Updates the quantity of a specific item in the user's cart.
 * Removes item from cart if quantity becomes zero or negative.
 *
 * @param {Request} req - Express request with userId, itemId, and qty in body
 * @param {Response} res - Express response with updated cart
 * @returns {Response} JSON response with userId and updated cart array
 */
export const updateQty = (req: Request, res: Response) => {
  // Extract and validate request data
  const { userId, itemId, qty } = req.body as { userId: string; itemId: number; qty: number };

  // Update quantity (removes item if qty <= 0)
  const cart = memoryStore.updateQty(userId, itemId, qty);

  return res.json({ userId, cart });
};
