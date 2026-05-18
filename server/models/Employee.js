const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Employee name is required']
  },
  email: {
    type: String,
    required: [true, 'Employee email is required'],
    unique: true,
    lowercase: true
  },
  department: {
    type: String,
    required: [true, 'Department is required']
  },
  skills: {
    type: [String],
    default: []
  },
  performanceScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  experience: {
    type: Number,
    default: 0,
    required: [true, 'Years of experience is required']
  }
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);
