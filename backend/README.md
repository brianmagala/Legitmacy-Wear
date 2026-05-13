# Legitmacy Backend API

Node.js/Express REST API for the Legitmacy Wear e-commerce platform.

## Project Structure

```
backend/
├── controllers/          # Request handlers and business logic
│   └── productController.js
├── models/              # Data models
│   ├── User.js
│   └── Product.js
├── routes/              # API route definitions
│   └── products.js
├── middleware/          # Custom middleware
│   └── auth.js
├── utils/               # Helper functions
│   └── helpers.js
├── server.js            # Express server entry point
├── package.json         # Project dependencies
├── .env.example         # Environment variables template
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file from `.env.example`:

```bash
cp .env.example .env
```

3. Update `.env` with your configuration

## Running the Server

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

Server will run on `http://localhost:5000` (or custom PORT in .env)

## API Health Check

Test if the server is running:

```bash
curl http://localhost:5000/api/health
```

## Available Endpoints

### Products (Implemented)

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (requires auth)
- `PUT /api/products/:id` - Update product (requires auth)
- `DELETE /api/products/:id` - Delete product (requires auth)

### Authentication (To be implemented)

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh token

### Orders (To be implemented)

- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details

### Payments (To be implemented)

- `POST /api/payments` - Process payment with Stripe
- `GET /api/payments/:id` - Get payment status

## Environment Variables

| Variable                 | Description                             | Default               |
| ------------------------ | --------------------------------------- | --------------------- |
| `PORT`                   | Server port                             | 5000                  |
| `NODE_ENV`               | Environment (development/production)    | development           |
| `MONGODB_URI`            | MongoDB connection string               | localhost:27017       |
| `JWT_SECRET`             | JWT signing secret                      | -                     |
| `JWT_EXPIRE`             | JWT expiration time                     | 7d                    |
| `STRIPE_SECRET_KEY`      | Stripe secret key                       | -                     |
| `STRIPE_PUBLISHABLE_KEY` | Stripe public key                       | -                     |
| `CORS_ORIGIN`            | Allowed CORS origin(s), comma-separated | http://localhost:5173 |
| `FRONTEND_URL`           | (Legacy) Frontend URL for CORS          | http://localhost:5173 |

## Dependencies

### Production

- **express** - Web framework
- **cors** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables
- **mongoose** - MongoDB ODM
- **stripe** - Payment processing
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **axios** - HTTP client

### Development

- **eslint** - Code linting
- **nodemon** - Auto-reload on file changes

## Next Steps

1. **Set up MongoDB** - Configure database connection
2. **Implement Authentication** - Complete user registration/login
3. **Add Order Management** - Implement order processing
4. **Integrate Stripe** - Payment processing
5. **Add Input Validation** - Sanitize and validate inputs
6. **Implement Error Handling** - Comprehensive error handling
7. **Add API Documentation** - Swagger/OpenAPI docs
8. **Testing** - Unit and integration tests

## Scripts

- `npm run dev` - Start development server with auto-reload
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Security Considerations

- Always use environment variables for sensitive data
- Never commit `.env` file to version control
- Use HTTPS in production
- Implement rate limiting
- Validate and sanitize all inputs
- Use JWT tokens with short expiration times
- Hash passwords with bcryptjs

## Database Models (To be implemented)

### User

- id
- name
- email
- password (hashed)
- role (admin/customer)
- createdAt
- updatedAt

### Product

- id
- name
- price
- description
- image
- stock
- category
- createdAt
- updatedAt

### Order

- id
- userId
- items
- total
- status
- createdAt
- updatedAt

## Troubleshooting

### Port already in use

Change the PORT in `.env` file

### MongoDB connection error

Ensure MongoDB is running and MONGODB_URI is correct

### CORS errors

Check FRONTEND_URL in `.env` matches your frontend URL
