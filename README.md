# Password Manager Project

A full-stack password management application with secure backend API and future frontend integration.

## 📁 Project Structure

```
GCP/
├── Backend/                 # Node.js Express API
│   ├── config/             # Database configuration
│   ├── middleware/         # Express middleware
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API routes
│   ├── .env               # Environment variables
│   ├── server.js          # Main server file
│   ├── package.json       # Backend dependencies
│   └── README.md          # Backend documentation
└── README.md              # This file
```

## 🚀 Quick Start

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd Backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm run dev
   ```

4. **Test the API:**
   - Health check: http://localhost:3000/api/health
   - API endpoints: http://localhost:3000/api/passwords

## 📚 Documentation

- **Backend API**: See `Backend/README.md` for complete API documentation
- **MongoDB Atlas**: Already configured with ClusterGCP connection

## 🔧 Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas
- **Security**: bcrypt, helmet, CORS, rate limiting
- **Validation**: Mongoose schemas

### Future Frontend (Planned)
- React.js / Vue.js / Angular
- Modern UI framework
- API integration

## 🎯 Features

- ✅ Complete CRUD operations for passwords
- ✅ Password encryption with bcrypt
- ✅ Search and filtering capabilities
- ✅ Category management
- ✅ Favorites system
- ✅ MongoDB Atlas integration
- ✅ Security middleware
- ✅ Comprehensive error handling
- ✅ API documentation

## 🚀 Next Steps

1. **Test the backend API** using the examples in `Backend/README.md`
2. **Create a frontend application** to interact with the API
3. **Add user authentication** for multi-user support
4. **Deploy to cloud platform** (Heroku, Vercel, etc.)

## 📞 Support

For detailed backend setup and API usage, see `Backend/README.md`.

---

**Happy Coding! 🎉**
