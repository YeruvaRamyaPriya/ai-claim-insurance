# Quick Start Guide

## Prerequisites Check
- [ ] Node.js installed (v16+)
- [ ] MongoDB installed and running
- [ ] OpenAI API key obtained
- [ ] Git installed (optional)

## 5-Minute Setup

### Step 1: Configure Backend (2 min)
```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/insurance_claims
JWT_SECRET=my_super_secret_jwt_key_12345
OPENAI_API_KEY=sk-your-openai-api-key-here
NODE_ENV=development
```

### Step 2: Configure Frontend (2 min)
```bash
cd ../frontend
npm install
```

### Step 3: Seed Database (Optional - 1 min)
```bash
cd ../backend
node seed.js
```

This creates:
- Admin: admin@insurance.com / admin123
- User 1: john@example.com / password123
- User 2: jane@example.com / password123
- 4 sample claims

### Step 4: Start Application
Open two terminals:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server runs on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
App opens at http://localhost:3000

## First Login

### As User:
1. Go to http://localhost:3000
2. Click "Register" or use: john@example.com / password123
3. Submit a new claim
4. View AI analysis results

### As Admin:
1. Login with: admin@insurance.com / admin123
2. Click "Admin Panel"
3. Review claims with AI recommendations
4. Approve or reject claims

## Testing the AI Features

1. **Submit a Low-Risk Claim:**
   - Type: Auto
   - Amount: $2,000
   - Description: "Minor fender bender in parking lot"
   - Expected: Low fraud score, quick approval

2. **Submit a High-Risk Claim:**
   - Type: Property
   - Amount: $50,000
   - Description: "Total loss from fire"
   - Expected: Higher fraud score, manual review

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in .env

### OpenAI API Error
- Verify API key is valid
- Check account has credits
- System falls back to default analysis if API fails

### Port Already in Use
- Backend: Change PORT in .env
- Frontend: Set PORT=3001 in environment

### Dependencies Error
- Delete node_modules and package-lock.json
- Run `npm install` again

## Next Steps

1. **Customize AI Prompts**: Edit `backend/config/aiService.js`
2. **Add Email Notifications**: Integrate nodemailer
3. **Enhance UI**: Modify `frontend/src/styles.css`
4. **Add More Claim Types**: Update models and forms
5. **Deploy**: Use Heroku, AWS, or Vercel

## API Testing

Use Postman or curl:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"test123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

## Support

- Check README.md for detailed documentation
- Review API_DOCUMENTATION.md for endpoint details
- See PROJECT_STRUCTURE.md for architecture overview

## Production Deployment

Before deploying:
1. Change JWT_SECRET to strong random string
2. Use MongoDB Atlas for database
3. Set NODE_ENV=production
4. Enable HTTPS
5. Configure CORS properly
6. Set up environment variables on hosting platform
