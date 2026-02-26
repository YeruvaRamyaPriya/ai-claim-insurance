# Project Structure

```
ai-insurance-claim-system/
│
├── backend/
│   ├── config/
│   │   ├── database.js          # MongoDB connection
│   │   └── aiService.js         # OpenAI integration
│   │
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── claimController.js   # Claim management logic
│   │
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication
│   │   └── upload.js            # File upload handling
│   │
│   ├── models/
│   │   ├── User.js              # User schema
│   │   └── Claim.js             # Claim schema
│   │
│   ├── routes/
│   │   ├── auth.js              # Auth routes
│   │   └── claims.js            # Claim routes
│   │
│   ├── uploads/                 # Uploaded documents
│   │
│   ├── .env.example             # Environment template
│   ├── package.json             # Dependencies
│   ├── seed.js                  # Database seeder
│   └── server.js                # Express server
│
├── frontend/
│   ├── public/
│   │   └── index.html           # HTML template
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js        # Navigation bar
│   │   │   ├── ClaimList.js     # Claims display
│   │   │   └── PrivateRoute.js  # Route protection
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.js         # Login page
│   │   │   ├── Register.js      # Registration page
│   │   │   ├── Dashboard.js     # User dashboard
│   │   │   └── AdminDashboard.js # Admin panel
│   │   │
│   │   ├── services/
│   │   │   └── api.js           # API client
│   │   │
│   │   ├── utils/
│   │   │   └── AuthContext.js   # Auth state management
│   │   │
│   │   ├── App.js               # Main component
│   │   ├── index.js             # Entry point
│   │   └── styles.css           # Global styles
│   │
│   └── package.json             # Dependencies
│
├── .gitignore                   # Git ignore rules
├── README.md                    # Project documentation
├── API_DOCUMENTATION.md         # API reference
├── PROJECT_STRUCTURE.md         # This file
└── setup.bat                    # Quick setup script
```

## Key Components

### Backend Architecture
- **MVC Pattern**: Models, Controllers, Routes separation
- **Middleware**: Authentication, file upload, error handling
- **AI Service**: OpenAI integration for claim analysis
- **Database**: MongoDB with Mongoose ODM

### Frontend Architecture
- **Component-Based**: Reusable React components
- **Context API**: Global state management for auth
- **Protected Routes**: Role-based access control
- **API Service**: Centralized API communication

### Data Flow
1. User submits claim through frontend
2. Request sent to backend API
3. Claim saved to MongoDB
4. AI service analyzes claim
5. Results stored and returned
6. Frontend displays updated status

### Security Layers
- Password hashing (bcrypt)
- JWT token authentication
- Protected API routes
- Role-based authorization
- File upload validation
- Input sanitization
