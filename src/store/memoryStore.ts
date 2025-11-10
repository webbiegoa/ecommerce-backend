/**
 * In-Memory Data Store Module
 * 
 * Provides centralized data storage and management for the e-commerce API.
 * Uses in-memory data structures (Map for carts, arrays for orders/discounts)
 * with helper functions for common operations.
 * 
 * Data Persistence: All data is stored in memory and will be lost on server restart.
 * Thread Safety: Not thread-safe - designed for single-threaded Node.js execution.
 * 
 * Key Features:
 * - User-specific cart management with Map-based storage
 * - Order tracking with sequential ID generation
 * - Discount code management with usage tracking
 * - Store statistics aggregation
 * - Pricing calculation helpers
 */

import { CartItem, DiscountCode, Order, Store } from '../types';

/**
 * Global Store Instance
 * 
 * Central data repository for all application state.
 * Contains carts, orders, discount codes, and aggregated statistics.
 */
export const store: Store = {
  carts: new Map(),           // User ID -> Cart items mapping
  orders: [],                 // Array of all completed orders
  discounts: [],              // Array of all discount codes
  stats: {
    totalItemsSold: 0,        // Cumulative count of items sold
    totalRevenue: 0,          // Cumulative revenue after discounts
    totalDiscountGiven: 0     // Cumulative discount amount given
  }
};

/**
 * Memory Store Operations
 * 
 * Collection of functions for managing application data.
 * Provides CRUD operations for carts, orders, and discount codes.
 */
export const memoryStore = {
  /**
   * Add Item to Cart
   * 
   * Adds an item to the user's cart. If the item already exists,
   * increments the quantity. Creates a new cart if user doesn't have one.
   * 
   * @param {string} userId - Unique user identifier
   * @param {CartItem} item - Item to add to cart
   * @returns {CartItem[]} Updated cart contents
   */
  addItemToCart(userId: string, item: CartItem): CartItem[] {
    // Create cart for user if it doesn't exist
    if (!store.carts.has(userId)) store.carts.set(userId, []);
    const cart = store.carts.get(userId)!;
    const qty = item.qty ?? 1; // Default quantity to 1

    // Check if item already exists in cart
    const idx = cart.findIndex((i) => i.id === item.id);
    if (idx >= 0) {
      // Increment existing item quantity
      cart[idx].qty = (cart[idx].qty ?? 1) + qty;
    } else {
      // Add new item to cart
      cart.push({ ...item, qty });
    }
    return cart;
  },

  /**
   * Get User Cart
   * 
   * Retrieves the contents of a user's cart.
   * Returns empty array if user has no cart.
   * 
   * @param {string} userId - Unique user identifier
   * @returns {CartItem[]} Cart contents (empty array if none)
   */
  getCart(userId: string): CartItem[] {
    return store.carts.get(userId) ?? [];
  },

  /**
   * Update Item Quantity
   * 
   * Updates the quantity of a specific item in the user's cart.
   * Removes the item if quantity becomes zero or negative.
   * 
   * @param {string} userId - Unique user identifier
   * @param {number} itemId - Item identifier to update
   * @param {number} qty - New quantity (<= 0 removes item)
   * @returns {CartItem[]} Updated cart contents
   */
  updateQty(userId: string, itemId: number, qty: number): CartItem[] {
    // Create cart for user if it doesn't exist
    if (!store.carts.has(userId)) store.carts.set(userId, []);
    const cart = store.carts.get(userId)!;
    const idx = cart.findIndex((i) => i.id === itemId);
    
    if (idx >= 0) {
      if (qty <= 0) {
        // Remove item if quantity is zero or negative
        cart.splice(idx, 1);
      } else {
        // Update item quantity
        cart[idx].qty = qty;
      }
    }
    return cart;
  },

  /**
   * Clear User Cart
   * 
   * Removes all items from the user's cart.
   * 
   * @param {string} userId - Unique user identifier
   * @returns {void}
   */
  clearCart(userId: string): void {
    store.carts.set(userId, []);
  },

  /**
   * Generate Next Order ID
   * 
   * Calculates the next sequential order ID based on existing orders.
   * 
   * @returns {number} Next available order ID
   */
  nextOrderId(): number {
    return store.orders.length + 1;
  },

  /**
   * Add Order
   * 
   * Adds a completed order to the store's order history.
   * 
   * @param {Order} order - Completed order to store
   * @returns {void}
   */
  addOrder(order: Order): void {
    store.orders.push(order);
  },

  /**
   * Add Discount Code
   * 
   * Adds a new discount code to the store's available codes.
   * 
   * @param {DiscountCode} code - Discount code to add
   * @returns {void}
   */
  addDiscount(code: DiscountCode): void {
    store.discounts.push(code);
  },

  /**
   * Get Discount Code
   * 
   * Retrieves a discount code by its code string.
   * 
   * @param {string} code - Discount code string to lookup
   * @returns {DiscountCode | undefined} Discount code or undefined if not found
   */
  getDiscount(code: string): DiscountCode | undefined {
    return store.discounts.find((d) => d.code === code);
  }
};

/**
 * Pricing Calculation Helpers
 * 
 * Utility functions for calculating cart totals and item counts.
 */

/**
 * Calculate Subtotal
 * 
 * Calculates the total price of all items in a cart before discounts.
 * 
 * @param {CartItem[]} items - Array of cart items
 * @returns {number} Total price of all items
 */
export function calcSubtotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.price * (i.qty ?? 1), 0);
}

/**
 * Calculate Items Count
 * 
 * Counts the total number of items in a cart (sum of all quantities).
 * 
 * @param {CartItem[]} items - Array of cart items
 * @returns {number} Total item count
 */
export function calcItemsCount(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + (i.qty ?? 1), 0);
}


