const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Employee = require('../models/Employee');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

const dummyEmployees = [
  {
    name: "Alice Johnson",
    email: "alice@example.com",
    department: "Engineering",
    skills: ["React", "Node.js", "MongoDB"],
    performanceScore: 92,
    experience: 4
  },
  {
    name: "Bob Smith",
    email: "bob@example.com",
    department: "Sales",
    skills: ["Communication", "Negotiation"],
    performanceScore: 78,
    experience: 2
  },
  {
    name: "Charlie Brown",
    email: "charlie@example.com",
    department: "HR",
    skills: ["Recruitment", "Conflict Resolution"],
    performanceScore: 85,
    experience: 5
  },
  {
    name: "Diana Prince",
    email: "diana@example.com",
    department: "Design",
    skills: ["Figma", "UI/UX", "CSS"],
    performanceScore: 95,
    experience: 6
  },
  {
    name: "Evan Davis",
    email: "evan@example.com",
    department: "Engineering",
    skills: ["Python", "Django", "AWS"],
    performanceScore: 65,
    experience: 1
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');

    await Employee.deleteMany();
    await User.deleteMany();
    console.log('Existing data cleared');

    await Employee.insertMany(dummyEmployees);
    console.log('Dummy employees added');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin'
    });
    console.log('Admin user created (admin@example.com / password123)');

    await User.create({
      name: 'HR Manager',
      email: 'hr@example.com',
      password: hashedPassword,
      role: 'hr'
    });
    console.log('HR user created (hr@example.com / password123)');

    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
