/**
 * TypeScript Type Definitions
 * 
 * Core interfaces and types used throughout the e-commerce API.
 * These types define the data structures for cart items, orders,
 * discount codes, store state, and API payloads.
 * 
 * All monetary values are represented as numbers (decimals) in the
 * application's base currency unit.
 */

/**
 * Cart Item Interface
 * 
 * Represents a single item in a user's shopping cart.
 * Quantity is optional and defaults to 1 if not specified.
 */
export interface CartItem {
  id: number;           // Unique product identifier
  name: string;         // Product display name
  price: number;        // Unit price in base currency
  qty?: number;         // Quantity (defaults to 1)
}

/**
 * Order Interface
 * 
 * Represents a completed purchase order with all calculated values.
 * Includes itemized products, pricing breakdown, and discount information.
 */
export interface Order {
  id: number;                   // Unique order identifier
  userId: string;               // Customer identifier
  items: CartItem[];            // Array of purchased items
  subtotal: number;             // Sum of item prices before discount
  discountPct: number;          // Discount percentage (0-100)
  discountAmount: number;       // Absolute discount amount
  total: number;                // Final amount after discount
  discountCode?: string;        // Applied discount code (if any)
}

/**
 * Discount Code Interface
 * 
 * Represents a promotional discount code that can be applied to orders.
 * Codes are generated based on order frequency rules.
 */
export interface DiscountCode {
  code: string;                 // Unique discount code
  percentage: number;           // Discount percentage (e.g., 10 for 10%)
  used: boolean;                // Usage status flag
  appliedOrderId?: number;      // Order ID where code was used
}

/**
 * Store Interface
 * 
 * Central data structure holding all application state.
 * Uses in-memory storage with Map for efficient cart lookups.
 */
export interface Store {
  carts: Map<string, CartItem[]>;     // User ID -> Cart items mapping
  orders: Order[];                    // Array of all completed orders
  discounts: DiscountCode[];         // Array of all discount codes
  stats: {
    totalItemsSold: number;           // Cumulative items sold count
    totalRevenue: number;             // Cumulative revenue after discounts
    totalDiscountGiven: number;       // Cumulative discount amount given
  };
}

/**
 * Checkout Payload Interface
 * 
 * Request payload structure for the checkout endpoint.
 * Contains user identification and optional discount code.
 */
export interface CheckoutPayload {
  userId: string;               // Customer identifier
  discountCode?: string;        // Optional discount code to apply
}
