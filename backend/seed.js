require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Claim = require('./models/Claim');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Claim.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@insurance.com',
      password: 'admin123',
      role: 'admin',
      phone: '1234567890',
      address: '123 Admin St'
    });
    console.log('Admin created:', admin.email);

    // Create regular users
    const user1 = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      phone: '5551234567',
      address: '456 User Ave'
    });

    const user2 = await User.create({
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'password123',
      phone: '5559876543',
      address: '789 Customer Blvd'
    });
    console.log('Users created');

    // Create sample claims
    const claims = [
      {
        userId: user1._id,
        claimNumber: 'CLM' + Date.now(),
        claimType: 'auto',
        incidentDate: new Date('2024-01-15'),
        description: 'Car accident on highway, rear-end collision',
        claimAmount: 5000,
        status: 'pending',
        aiAnalysis: {
          fraudScore: 15,
          riskLevel: 'low',
          recommendations: 'Standard claim, proceed with normal verification',
          analyzedAt: new Date()
        }
      },
      {
        userId: user1._id,
        claimNumber: 'CLM' + (Date.now() + 1),
        claimType: 'health',
        incidentDate: new Date('2024-01-20'),
        description: 'Emergency room visit for broken arm',
        claimAmount: 3500,
        status: 'approved',
        approvedAmount: 3500,
        aiAnalysis: {
          fraudScore: 10,
          riskLevel: 'low',
          recommendations: 'Medical records verified, approve claim',
          analyzedAt: new Date()
        }
      },
      {
        userId: user2._id,
        claimNumber: 'CLM' + (Date.now() + 2),
        claimType: 'property',
        incidentDate: new Date('2024-01-10'),
        description: 'Water damage from burst pipe in basement',
        claimAmount: 12000,
        status: 'under_review',
        aiAnalysis: {
          fraudScore: 45,
          riskLevel: 'medium',
          recommendations: 'Request additional documentation and inspection',
          analyzedAt: new Date()
        }
      },
      {
        userId: user2._id,
        claimNumber: 'CLM' + (Date.now() + 3),
        claimType: 'auto',
        incidentDate: new Date('2024-01-25'),
        description: 'Vehicle theft from parking lot',
        claimAmount: 25000,
        status: 'rejected',
        adminNotes: 'Inconsistencies in police report',
        aiAnalysis: {
          fraudScore: 85,
          riskLevel: 'high',
          recommendations: 'High fraud indicators, recommend thorough investigation',
          analyzedAt: new Date()
        }
      }
    ];

    await Claim.insertMany(claims);
    console.log('Sample claims created');

    console.log('\n=== Seed Data Summary ===');
    console.log('Admin: admin@insurance.com / admin123');
    console.log('User 1: john@example.com / password123');
    console.log('User 2: jane@example.com / password123');
    console.log('Claims: 4 sample claims created');
    console.log('========================\n');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
