# AI-Driven Insurance Claim Process System

A full-stack web application that leverages AI to automate and streamline insurance claim processing with fraud detection and risk assessment.

## Features

### Core Functionality
- **User Authentication**: Secure registration and login with JWT
- **Claim Submission**: Submit claims with document uploads
- **AI-Powered Analysis**: Automatic fraud detection and risk assessment using OpenAI
- **Real-time Status Tracking**: Monitor claim progress
- **Admin Dashboard**: Comprehensive claim management interface
- **Document Management**: Upload and store claim-related documents

### AI Capabilities
- Fraud score calculation (0-100)
- Risk level assessment (low/medium/high)
- Automated recommendations for claim processing
- Pattern recognition for suspicious claims

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT Authentication
- OpenAI API Integration
- Multer for file uploads

### Frontend
- React 18
- React Router v6
- Axios for API calls
- Context API for state management
- Responsive CSS

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- OpenAI API Key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/insurance_claims
JWT_SECRET=your_secure_jwt_secret_key
OPENAI_API_KEY=your_openai_api_key
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Usage

### User Flow
1. **Register**: Create a new account
2. **Login**: Access your dashboard
3. **Submit Claim**: Fill out claim form with details and upload documents
4. **AI Analysis**: System automatically analyzes claim for fraud risk
5. **Track Status**: Monitor claim progress in real-time

### Admin Flow
1. **Login**: Use admin credentials
2. **View Dashboard**: See statistics and all claims
3. **Review Claims**: Check AI analysis and recommendations
4. **Approve/Reject**: Make decisions on claims
5. **Add Notes**: Provide feedback to users

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Claims
- `POST /api/claims` - Create new claim
- `GET /api/claims/my-claims` - Get user's claims
- `GET /api/claims/:id` - Get specific claim
- `GET /api/claims/all` - Get all claims (admin)
- `PATCH /api/claims/:id/status` - Update claim status (admin)
- `GET /api/claims/stats` - Get claim statistics (admin)

## Database Schema

### User
- name, email, password (hashed)
- role (user/admin)
- phone, address
- timestamps

### Claim
- userId (reference)
- claimNumber (unique)
- claimType (auto/health/property/life)
- incidentDate, description, claimAmount
- documents (array)
- status (pending/under_review/approved/rejected)
- aiAnalysis (fraudScore, riskLevel, recommendations)
- approvedAmount, adminNotes
- timestamps

## Security Features
- Password hashing with bcrypt
- JWT token authentication
- Protected routes
- Role-based access control
- File upload validation
- Input sanitization

## AI Integration

The system uses OpenAI's GPT-3.5-turbo to analyze claims:
- Evaluates claim description and details
- Calculates fraud probability
- Assesses risk level
- Provides actionable recommendations

## Future Enhancements
- Email notifications
- Advanced analytics dashboard
- Document OCR processing
- Multi-language support
- Mobile application
- Payment gateway integration
- Blockchain for claim verification

## License
MIT

## Support
For issues and questions, please open an issue in the repository.
