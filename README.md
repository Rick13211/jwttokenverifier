# 🔐 JWT Authentication API

A comprehensive JWT-based authentication system built with **Next.js 14**, **MongoDB**, and **TypeScript**. This API provides secure user registration, login, and token verification endpoints.

## 🚀 Features

- ✅ User registration with password hashing (bcrypt)
- ✅ User login with JWT token generation
- ✅ Token verification endpoint (decrypt & verify)
- ✅ Protected route example with middleware
- ✅ MongoDB integration with Mongoose
- ✅ TypeScript for type safety
- ✅ Secure password storage
- ✅ Error handling and validation

## 📋 Prerequisites

- Node.js 18+ installed
- MongoDB instance (local or MongoDB Atlas)
- npm or yarn package manager

## 🛠️ Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd d:\jwttokenverifier
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   
   Edit `.env.local` file with your MongoDB connection string:
   ```env
   MONGODB_URI=mongodb://localhost:27017/jwt-auth
   # For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/database
   
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=7d
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api/auth
```

---

### 1. Register User

**Endpoint:** `POST /api/auth/register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "65abc123...",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

**Error Response (409):**
```json
{
  "success": false,
  "message": "User with this email already exists"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe"
  }'
```

---

### 2. Login User

**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65abc123...",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

---

### 3. Verify Token (Main Endpoint)

**Endpoint:** `GET /api/auth/verify`

This endpoint **decrypts and verifies** the JWT token, returning the authenticated user's details.

**Headers:**
```
Authorization: Bearer <your-jwt-token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Token verified successfully",
  "user": {
    "id": "65abc123...",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:3000/api/auth/verify \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

### 4. Get Current User (Protected Route Example)

**Endpoint:** `GET /api/auth/me`

**Headers:**
```
Authorization: Bearer <your-jwt-token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "User details retrieved successfully",
  "user": {
    "id": "65abc123...",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## 🧪 Testing the API

### Step-by-step Testing

1. **Register a new user:**
   ```bash
   curl -X POST http://localhost:3000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"test123","name":"Test User"}'
   ```

2. **Login and get token:**
   ```bash
   curl -X POST http://localhost:3000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"test123"}'
   ```
   Copy the `token` from the response.

3. **Verify the token:**
   ```bash
   curl -X GET http://localhost:3000/api/auth/verify \
     -H "Authorization: Bearer <paste-your-token-here>"
   ```

4. **Access protected route:**
   ```bash
   curl -X GET http://localhost:3000/api/auth/me \
     -H "Authorization: Bearer <paste-your-token-here>"
   ```

### Using Postman

1. Import the endpoints into Postman
2. Set `Content-Type: application/json` for POST requests
3. Set `Authorization: Bearer <token>` for protected routes
4. Test each endpoint sequentially

---

## 🔒 Security Features

- **Password Hashing:** Passwords are hashed using bcrypt with salt rounds of 10
- **JWT Tokens:** Tokens are signed with HS256 algorithm
- **Token Expiration:** Tokens expire after 7 days by default
- **Environment Variables:** Sensitive data stored in `.env.local`
- **Input Validation:** Email format and required field validation
- **Password Minimum Length:** 6 characters minimum

---

## 📁 Project Structure

```
d:\jwttokenverifier\
├── app/
│   ├── api/
│   │   └── auth/
│   │       ├── register/
│   │       │   └── route.ts      # User registration endpoint
│   │       ├── login/
│   │       │   └── route.ts      # User login endpoint
│   │       ├── verify/
│   │       │   └── route.ts      # Token verification endpoint ⭐
│   │       └── me/
│   │           └── route.ts      # Protected route example
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Homepage with documentation
├── lib/
│   ├── mongodb.ts                # MongoDB connection utility
│   └── jwt.ts                    # JWT helper functions
├── middleware/
│   └── auth.ts                   # Authentication middleware
├── models/
│   └── User.ts                   # User model with password hashing
├── types/
│   └── index.ts                  # TypeScript type definitions
├── .env.local                    # Environment variables
├── .gitignore                    # Git ignore file
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

---

## 🔑 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/jwt-auth` |
| `JWT_SECRET` | Secret key for signing JWT tokens | `your-secret-key` |
| `JWT_EXPIRES_IN` | Token expiration time | `7d` (7 days) |

---

## 🛡️ Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (in development)"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created (registration)
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid credentials/token)
- `404` - Not Found (user not found)
- `409` - Conflict (user already exists)
- `500` - Internal Server Error

---

## 🚀 Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

Make sure to set these in your hosting platform:
- `MONGODB_URI`
- `JWT_SECRET` (use a strong, random string)
- `JWT_EXPIRES_IN`

---

## 📝 License

This project is open source and available for educational purposes.

---

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

## 📧 Support

For questions or issues, please create an issue in the repository.

---

**Built with ❤️ using Next.js, MongoDB, and TypeScript**
