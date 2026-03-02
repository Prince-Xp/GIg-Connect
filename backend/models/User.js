const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['employer', 'worker'], required: true },
    // New fields for recovery
    securityAnswer: { type: String, required: true, default: "myfirstpet" }, // Default for testing
    // ... existing fields
    phone: { type: String, default: "" },
    dob: { type: String, default: "" },
    address: { type: String, default: "" },
    specialization: { type: String, default: "" },
    skills: { type: [String], default: [] },
    
});

module.exports = mongoose.model('User', UserSchema, 'users');