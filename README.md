# 🛍️ E-Commerce Store API

A comprehensive TypeScript-based REST API for an e-commerce store featuring cart management, checkout processing, and an intelligent discount code generation system. Built with Express.js and designed for scalability and maintainability.

## ✨ Key Features

- **🛒 Cart Management**: Add, update, and retrieve shopping cart items
- **💳 Checkout System**: Process orders with optional discount codes
- **🎯 Discount Engine**: Automatically generate discount codes every Nth order
- **📊 Admin Dashboard**: Real-time sales statistics and discount management
- **💾 In-Memory Storage**: Lightning-fast data access without database dependencies
- **🏥 Health Monitoring**: Built-in health check endpoint for monitoring
- **🧪 Comprehensive Testing**: Full Jest test suite with supertest integration
- **🔒 Type Safety**: Complete TypeScript implementation with strict typing

## 🏗️ Architecture Overview

This application follows **clean architecture principles** with a modular, layered design:

### Design Patterns
- **MVC Architecture**: Separation of concerns with controllers, models, and routes
- **Repository Pattern**: In-memory data store abstraction
- **Middleware Pattern**: Cross-cutting concerns like error handling
- **Factory Pattern**: Order and discount code generation
- **Singleton Pattern**: Centralized configuration and store management

### Technology Stack
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Testing**: Jest with Supertest
- **Linting**: ESLint with TypeScript support
- **Formatting**: Prettier
- **Logging**: Morgan HTTP logger

## 📁 Detailed Project Structure

```
src/                           # Source code directory
├── app.ts                    # Express application configuration
├── server.ts                 # Server bootstrap and port binding
├── config/
│   └── config.ts            # Environment-based configuration management
├── controllers/               # Request handlers (MVC pattern)
│   ├── cartController.ts    # Cart operations (CRUD operations)
│   ├── checkoutController.ts # Order processing and payment logic
│   └── admin/
│       └── adminController.ts # Admin operations and analytics
├── middlewares/
│   └── errorHandler.ts      # Global error handling middleware
├── routes/                    # API endpoint definitions
│   ├── health.routes.ts     # Health check endpoint
│   ├── cartRoutes.ts        # Cart API routes
│   ├── checkoutRoutes.ts    # Checkout API routes
│   └── adminRoutes.ts       # Admin API routes
├── store/
│   └── memoryStore.ts       # In-memory data storage with helper functions
└── types/
    └── index.ts             # TypeScript type definitions

tests/                         # Test suite directory
├── cart.test.ts              # Cart functionality tests
└── checkout_admin.test.ts   # Checkout and admin integration tests

PostmanCollections/            # API documentation and examples
├── Ecommerce_Store_API.postman_collection.json
└── Ecommerce_Local.postman_environment.json

Configuration Files:
├── .env                      # Environment variables
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── jest.config.ts            # Jest testing configuration
├── eslint.config.mts         # ESLint configuration
└── .prettierrc               # Prettier formatting rules
```

## 🔧 Configuration Management

The application uses a centralized configuration system with environment variable fallback:

```env
# Server Configuration
PORT=4000                    # Server port (default: 4000)

# Discount System Configuration
NTH_ORDER=3                  # Generate discount every Nth order (default: 3)
DISCOUNT_PCT=10              # Discount percentage (default: 10%)
NODE_ENV=development          # Environment (default: development)
BASE_URL=http://localhost:4000 # Base URL for API requests
```

### Configuration Benefits
- **Environment-specific**: Different settings for development/production
- **Fallback values**: Prevents application crashes from missing env vars
- **Type safety**: All configuration values are properly typed
- **Centralized**: Single source of truth for application settings

## 🎯 Detailed Component Analysis

### 1. Cart Management System (`cartController.ts`, `memoryStore.ts`)

**Purpose**: Manages user shopping carts with sophisticated item handling

**Key Features**:
- **Item Merging**: Automatically merges items with same ID
- **Quantity Management**: Handles default quantities and updates
- **Cart Persistence**: User-specific cart storage using Map data structure
- **Validation**: Comprehensive input validation for all operations

**Business Logic Flow**:
1. **Add Item**: Check if item exists → Merge quantities or add new item
2. **Update Quantity**: Find item → Update quantity or remove if zero
3. **Get Cart**: Retrieve user-specific cart from memory store
4. **Clear Cart**: Remove all items after successful checkout

**Performance Optimizations**:
- O(1) cart retrieval using Map data structure
- Efficient item merging with array find operations
- Memory-efficient cart clearing

### 2. Checkout Processing System (`checkoutController.ts`)

**Purpose**: Handles order processing with discount code integration

**Key Features**:
- **Subtotal Calculation**: Accurate price × quantity calculations
- **Discount Validation**: Secure discount code verification
- **Order Generation**: Unique order ID generation with comprehensive details
- **Statistics Tracking**: Real-time sales metrics updates

**Business Logic Flow**:
1. **Validate Cart**: Ensure cart is not empty
2. **Validate Discount**: Check discount code existence and usage status
3. **Calculate Totals**: Compute subtotal, discount amount, and final total
4. **Generate Order**: Create order record with all calculated values
5. **Update Statistics**: Increment sales metrics
6. **Clear Cart**: Remove items after successful order

**Financial Calculations**:
- **Subtotal**: Sum of (price × quantity) for all items
- **Discount Amount**: (subtotal × discount percentage) / 100
- **Total**: subtotal - discount amount
- **Rounding**: All monetary values rounded to 2 decimal places

### 3. Discount Code System (`adminController.ts`)

**Purpose**: Intelligent discount code generation based on order frequency

**Key Features**:
- **Nth Order Logic**: Configurable frequency for code generation
- **Secure Generation**: Cryptographically secure random code generation
- **Single-Use Enforcement**: Prevents code reuse after application
- **Eligibility Checking**: Pre-generation validation

**Business Logic**:
- Every Nth order qualifies for discount code generation
- Codes generated using Node.js crypto module for security
- Format: "SAVE{6-character-hex}" for professional appearance
- Once used, codes are marked as used and linked to specific orders

### 4. In-Memory Store (`memoryStore.ts`)

**Purpose**: Centralized data management with efficient operations

**Data Structures**:
- **Carts**: Map<string, CartItem[]> for O(1) user cart retrieval
- **Orders**: Order[] array for sequential order storage
- **Discounts**: DiscountCode[] for code management
- **Statistics**: Aggregated metrics for analytics

**Helper Functions**:
- **calcSubtotal**: Calculates total cart value
- **calcItemsCount**: Counts total items (considering quantities)
- **nextOrderId**: Generates sequential order IDs

### 5. Error Handling (`errorHandler.ts`)

**Purpose**: Global error management with environment-specific responses

**Features**:
- **Centralized Handling**: Single point for all error processing
- **Environment Awareness**: Development vs production error details
- **HTTP Status Codes**: Appropriate status codes for different error types
- **Logging**: Console error logging for debugging

## 🧪 Testing Architecture

### Test Strategy
- **Unit Tests**: Individual component testing
- **Integration Tests**: API endpoint testing with supertest
- **State Management**: Store reset between tests for isolation
- **Environment Control**: Override environment variables for predictable testing

### Test Coverage
- **Cart Operations**: Add items, update quantities, remove items
- **Checkout Flow**: Order processing with and without discounts
- **Discount System**: Code generation, validation, and reuse prevention
- **Admin Functions**: Statistics generation and code management
- **Error Scenarios**: Invalid inputs, empty carts, used codes

### Test Configuration (`jest.config.ts`)
- **TypeScript Support**: ts-jest preset for TypeScript compilation
- **Node Environment**: Appropriate for backend API testing
- **Module Mapping**: Handles ES module imports correctly

## 🚀 API Documentation

### Health Check Endpoint
```http
GET /health
```
**Response**:
```json
{
  "status": "ok",
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

### Cart Operations

#### Add Item to Cart
```http
POST /api/cart/add
Content-Type: application/json

{
  "userId": "user123",
  "item": {
    "id": 1,
    "name": "Book",
    "price": 19.99,
    "qty": 2
  }
}
```

#### Update Item Quantity
```http
POST /api/cart/update-qty
Content-Type: application/json

{
  "userId": "user123",
  "itemId": 1,
  "qty": 3
}
```

#### Get User Cart
```http
GET /api/cart/user123
```

### Checkout Operations

#### Process Order
```http
POST /api/checkout
Content-Type: application/json

{
  "userId": "user123",
  "discountCode": "SAVEABC123"
}
```

### Admin Operations

#### Generate Discount Code
```http
POST /api/admin/discounts/generate
```

#### Get Statistics
```http
GET /api/admin/stats
```

**Response**:
```json
{
  "totals": {
    "orders": 15,
    "totalItemsSold": 45,
    "totalRevenue": 1250.50,
    "totalDiscountGiven": 75.25
  },
  "discountCodes": [
    {
      "code": "SAVEABC123",
      "percentage": 10,
      "used": true,
      "appliedOrderId": 5
    }
  ]
}
```

## 🛠️ Development Workflow

### Initial Setup
```bash
# Clone and install dependencies
npm install

# Start development server with hot reload
npm run dev

# Run tests
npm test

# Run tests in watch mode for development
npm run test:watch
```

### Code Quality
```bash
# Check code quality and style
npm run lint

# Auto-fix linting issues
npm run lint:fix
```

### Production Build
```bash
# Compile TypeScript to JavaScript
npm run build

# Start production server
npm start
```

## 📊 Data Model Specifications

### CartItem Interface
```typescript
interface CartItem {
  id: number;        // Unique product identifier
  name: string;      // Product name
  price: number;     // Unit price in currency units
  qty?: number;      // Optional quantity (defaults to 1)
}
```

### Order Interface
```typescript
interface Order {
  id: number;                // Sequential order identifier
  userId: string;           // Customer identifier
  items: CartItem[];        // Array of ordered items
  subtotal: number;         // Total before discount
  discountPct: number;      // Discount percentage (0-100)
  discountAmount: number;   // Calculated discount amount
  total: number;           // Final amount after discount
  discountCode?: string;   // Applied discount code (optional)
}
```

### DiscountCode Interface
```typescript
interface DiscountCode {
  code: string;            // Unique discount code
  percentage: number;      // Discount percentage
  used: boolean;          // Usage status
  appliedOrderId?: number; // Associated order ID if used
}
```

### Store Interface
```typescript
interface Store {
  carts: Map<string, CartItem[]>;  // User cart storage
  orders: Order[];                // Order history
  discounts: DiscountCode[];      // Available discount codes
  stats: {
    totalItemsSold: number;        // Cumulative items sold
    totalRevenue: number;          // Cumulative revenue
    totalDiscountGiven: number;    // Cumulative discounts
  };
}
```

## 🔒 Security & Validation

### Input Validation
- **Required Fields**: Validation for all required parameters
- **Type Checking**: Strict type validation for numbers, strings, and objects
- **Range Validation**: Quantity and price range checking
- **Format Validation**: User ID and item structure validation

### Error Handling
- **Graceful Degradation**: Application continues running despite errors
- **User-Friendly Messages**: Clear error messages for client consumption
- **Development vs Production**: Detailed errors in development, sanitized in production
- **HTTP Status Codes**: Appropriate status codes for different error types

### Business Rule Enforcement
- **Empty Cart Prevention**: Checkout blocked for empty carts
- **Discount Code Uniqueness**: Single-use discount code enforcement
- **Order Integrity**: Complete order data validation
- **Statistics Accuracy**: Consistent statistical tracking

## 🚀 Deployment Considerations

### Production Readiness
- **Environment Configuration**: Environment-based settings management
- **Error Handling**: Comprehensive error management
- **Health Monitoring**: Built-in health check endpoint
- **Logging**: Request and error logging for monitoring

### Scalability Notes
- **In-Memory Storage**: Fast but not persistent across restarts
- **Single Instance**: Designed for single-instance deployment
- **Memory Management**: Efficient data structures for memory usage
- **Stateless Design**: Easy to scale horizontally with external storage

### Monitoring & Observability
- **Health Endpoint**: `/health` for uptime monitoring
- **Request Logging**: Morgan HTTP logger for traffic analysis
- **Error Tracking**: Console error logging for debugging
- **Statistics API**: Built-in metrics endpoint for business intelligence

## 🎯 Business Value

### E-Commerce Features
- **Shopping Cart**: Complete cart management system
- **Promotional System**: Automated discount code generation
- **Order Processing**: Full checkout flow with payment simulation
- **Admin Analytics**: Real-time sales and discount tracking

### Technical Benefits
- **Type Safety**: Complete TypeScript implementation
- **Test Coverage**: Comprehensive test suite
- **API Documentation**: Postman collection included
- **Developer Experience**: Hot reload, linting, and formatting
- **Production Ready**: Error handling, logging, and monitoring

This API provides a solid foundation for e-commerce applications with room for extension to include payment processing, inventory management, and user authentication.