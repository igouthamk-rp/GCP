# Password Manager Backend API

A secure and robust Node.js backend API for password management with full CRUD operations, built with Express.js and MongoDB Atlas.

## 🚀 Features

- **Complete CRUD Operations**: Create, Read, Update, Delete passwords
- **MongoDB Atlas Integration**: Cloud database with secure connection
- **Password Encryption**: Automatic password hashing with bcrypt
- **Search & Filter**: Search by title, website, username, or email
- **Category Management**: Organize passwords by categories
- **Favorites System**: Mark important passwords as favorites
- **Input Validation**: Comprehensive data validation
- **Error Handling**: Robust error handling middleware
- **Security Features**: Rate limiting, CORS, Helmet security headers
- **RESTful API**: Clean and intuitive API endpoints

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (already configured)

## 🛠️ Installation

1. **Navigate to the backend directory**
   ```bash
   cd "c:\Users\gkakula\OneDrive - RealPage\Desktop\My Projects\GCP\Backend"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   The `.env` file is already configured with your MongoDB Atlas credentials:
   ```
   MONGODB_URI=mongodb+srv://kakulagowthamkumar_db_user:ah4kDBiALdFNelNA@clustergcp.mongodb.net/password-manager?retryWrites=true&w=majority
   PORT=3000
   NODE_ENV=development
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

4. **Start the server**
   ```bash
   # Development mode with auto-restart
   npm run dev

   # Production mode
   npm start
   ```

5. **Verify installation**
   Open your browser and visit: `http://localhost:3000/api/health`

## 📁 Project Structure

```
password-manager-backend/
├── config/
│   └── database.js          # MongoDB connection configuration
├── middleware/
│   └── errorHandler.js      # Global error handling middleware
├── models/
│   └── Password.js          # Password schema and model
├── routes/
│   └── passwordRoutes.js    # API routes for password operations
├── .env                     # Environment variables
├── package.json             # Project dependencies and scripts
├── server.js               # Main application entry point
└── README.md               # This file
```

## 🔌 API Endpoints

### Base URL: `http://localhost:3000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/passwords` | Get all passwords |
| GET | `/passwords/:id` | Get password by ID |
| POST | `/passwords` | Create new password |
| PUT | `/passwords/:id` | Update password |
| DELETE | `/passwords/:id` | Delete password |
| PATCH | `/passwords/:id/favorite` | Toggle favorite status |

### 📝 API Documentation

#### 1. Get All Passwords
```http
GET /api/passwords
```

**Query Parameters:**
- `category` (optional): Filter by category
- `search` (optional): Search in title, website, username, email
- `favorite` (optional): Filter favorites (true/false)

**Example:**
```bash
curl "http://localhost:3000/api/passwords?category=Social Media&search=facebook"
```

#### 2. Get Single Password
```http
GET /api/passwords/:id
```

#### 3. Create New Password
```http
POST /api/passwords
Content-Type: application/json

{
  "title": "Facebook Account",
  "website": "https://facebook.com",
  "username": "john.doe",
  "email": "john@example.com",
  "password": "mySecurePassword123",
  "category": "Social Media",
  "notes": "Personal Facebook account",
  "isFavorite": false
}
```

#### 4. Update Password
```http
PUT /api/passwords/:id
Content-Type: application/json

{
  "title": "Updated Facebook Account",
  "notes": "Updated notes"
}
```

#### 5. Delete Password
```http
DELETE /api/passwords/:id
```

#### 6. Toggle Favorite
```http
PATCH /api/passwords/:id/favorite
```

## 📊 Response Format

All API responses follow this format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { /* response data */ },
  "count": 10 // (for list endpoints)
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

## 🗂️ Password Categories

- Social Media
- Banking
- Email
- Work
- Shopping
- Entertainment
- Other (default)

## 🔒 Security Features

- **Password Encryption**: All passwords are hashed using bcrypt with salt rounds of 12
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS Protection**: Configurable cross-origin resource sharing
- **Helmet Security**: Security headers for protection against common vulnerabilities
- **Input Validation**: Comprehensive validation using Mongoose schemas

## 🧪 Testing the API

### Using curl:

1. **Create a password:**
```bash
curl -X POST http://localhost:3000/api/passwords \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Gmail Account",
    "website": "https://gmail.com",
    "username": "myemail@gmail.com",
    "password": "mySecurePassword123",
    "category": "Email"
  }'
```

2. **Get all passwords:**
```bash
curl http://localhost:3000/api/passwords
```

3. **Search passwords:**
```bash
curl "http://localhost:3000/api/passwords?search=gmail"
```

### Using Postman:

1. Import the following collection or create requests manually
2. Set base URL to `http://localhost:3000/api`
3. Use the endpoints documented above

## 🚨 Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Database connection issues
- Invalid ObjectIds
- Duplicate entries
- Server errors

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB Atlas connection string | Required |
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment mode | development |
| `JWT_SECRET` | Secret for JWT tokens | Required |

## 📈 Performance & Scalability

- **Database Indexing**: Optimized queries with proper indexing
- **Rate Limiting**: Prevents API abuse
- **Error Logging**: Comprehensive error logging for debugging
- **Async/Await**: Modern asynchronous JavaScript patterns

## 🛡️ Security Best Practices

1. **Never expose the `.env` file** in production
2. **Change the JWT_SECRET** before deploying to production
3. **Use HTTPS** in production environments
4. **Regularly update dependencies** to patch security vulnerabilities
5. **Implement authentication** for production use

## 🚀 Deployment

For production deployment:

1. Set `NODE_ENV=production` in your environment
2. Update CORS origin to your frontend domain
3. Use a strong JWT secret
4. Enable MongoDB Atlas IP whitelist for your production server
5. Consider using PM2 for process management

## 📞 Support

If you encounter any issues:

1. Check the console logs for error messages
2. Verify MongoDB Atlas connection
3. Ensure all environment variables are set correctly
4. Check that your IP is whitelisted in MongoDB Atlas

## 🎯 Next Steps

- Add user authentication and authorization
- Implement password strength validation
- Add password generation functionality
- Create a frontend application
- Add API documentation with Swagger
- Implement backup and restore features

---

**Happy Coding! 🎉**
