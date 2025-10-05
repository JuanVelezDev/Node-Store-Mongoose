# Library MongoDB API

A RESTful API built with Node.js, Express, TypeScript, and MongoDB for managing a library of products and categories.

## Features

- **Product Management**: Create and retrieve products with validation
- **Category Management**: Create and retrieve product categories
- **MongoDB Integration**: Uses Mongoose for database operations
- **TypeScript Support**: Full TypeScript implementation with type safety
- **Input Validation**: Middleware for validating product data
- **CORS Support**: Cross-origin resource sharing enabled

## Tech Stack

- **Backend**: Node.js, Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Development**: Nodemon, tsx for hot reloading
- **Environment**: dotenv for configuration

## Project Structure

```
Library-Mongo/
├── src/
│   ├── config/
│   │   └── db.ts              # Database configuration
│   ├── controllers/
│   │   ├── category.ts        # Category controller functions
│   │   └── product.ts         # Product controller functions
│   ├── middlewares/
│   │   └── validateProducts.ts # Product validation middleware
│   ├── models/
│   │   ├── category.ts        # Category model schema
│   │   └── product.ts         # Product model schema
│   └── routes/
│       ├── category.ts        # Category routes
│       └── product.ts         # Product routes
├── app.ts                     # Express app configuration
├── server.ts                  # Server startup file
├── package.json               # Dependencies and scripts
└── tsconfig.json             # TypeScript configuration
```

## Prerequisites

Before running this project, make sure you have:

- **Node.js** (v16 or higher)
- **MongoDB** (running locally or MongoDB Atlas connection)
- **npm** or **yarn** package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Library-Mongo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   
   Create a `.env` file in the root directory:
   ```env
   MONGO_URL=mongodb://localhost:27017/library-mongo
   PORT=4000
   ```
   
   For MongoDB Atlas, use your connection string:
   ```env
   MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/library-mongo
   PORT=4000
   ```

4. **Start MongoDB**
   
   If using local MongoDB:
   ```bash
   mongod
   ```

## Running the Application

### Development Mode
```bash
npm run dev
```

This will start the server with hot reloading using nodemon and tsx.

### Production Mode
```bash
# Build TypeScript
npx tsc

# Run the compiled JavaScript
node dist/server.js
```

The server will start on `http://localhost:4000` (or the port specified in your `.env` file).

## API Endpoints

### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | Get all categories |
| POST | `/api/categories` | Create a new category |

**Create Category Request Body:**
```json
{
  "name": "Electronics",
  "description": "Electronic devices and accessories"
}
```

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products (with populated categories) |
| POST | `/api/products` | Create a new product |

**Create Product Request Body:**
```json
{
  "name": "iPhone 14",
  "price": 999.99,
  "category": "category_id_here",
  "description": "Latest iPhone model",
  "inStock": true
}
```

## Data Models

### Category Model
```typescript
{
  name: string;           // Required, unique
  description: string;    // Required
  createdAt: Date;       // Auto-generated
}
```

### Product Model
```typescript
{
  name: string;                    // Required, unique
  price: number;                   // Required, minimum 0
  category: ObjectId;             // Required, references Category
  description?: string;           // Optional
  inStock: boolean;              // Default: true
  createdAt: Date;               // Auto-generated
}
```

## Validation

The API includes validation middleware for products:
- **Price validation**: Ensures price is not negative
- **Required fields**: Name, price, and category are required for products
- **Unique constraints**: Product and category names must be unique

## Error Handling

The API returns appropriate HTTP status codes:
- `200`: Success
- `201`: Created successfully
- `400`: Bad request (validation errors)
- `500`: Internal server error

Error responses include descriptive messages:
```json
{
  "error": "The Price must be positive"
}
```

## Development

### Available Scripts

- `npm run dev`: Start development server with hot reloading
- `npm test`: Run tests (currently not implemented)

### Adding New Features

1. Create models in `src/models/`
2. Add controllers in `src/controllers/`
3. Define routes in `src/routes/`
4. Add middleware in `src/middlewares/` if needed
5. Update the main app in `app.ts`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test your changes
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

If you encounter any issues or have questions, please create an issue in the repository.
