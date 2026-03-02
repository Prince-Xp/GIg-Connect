const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user || user.password !== password) return res.status(400).json({ message: "Invalid credentials" });
        res.json({ userId: user._id, role: user.role, name: user.name });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Register Route
router.post('/register', async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "User already exists" });

        const newUser = new User({ name, email, password, role, phone });
        await newUser.save();
        res.status(201).json({ message: "User created successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    console.log("Login attempt for:", email); // DEBUG LINE 1

    try {
        const user = await User.findOne({ email: email });
        console.log("User found in DB:", user); // DEBUG LINE 2

        if (!user || user.password !== password) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        res.json({ userId: user._id, role: user.role, name: user.name });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get Profile Data
router.get('/profile/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update full profile information
router.put('/profile/update', async (req, res) => {
    // Make sure these field names match your frontend state exactly
    const { userId, phone, email, dob, address, specialization } = req.body;
    
    try {
        const updatedUser = await User.findByIdAndUpdate(
            userId, 
            { phone, email, dob, address, specialization }, 
            { new: true } // This 'new: true' is what sends back the UPDATED data
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(updatedUser); // Send the updated user back to the frontend
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to update profile info" });
    }
});

// RESET PASSWORD ROUTE
router.post('/reset-password', async (req, res) => {
    const { email, securityAnswer, newPassword } = req.body;

    try {
        // 1. Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "Email not found" });
        }

        // 2. Check Security Answer (Simple check)
        // In a real app, you would hash this answer too
        if (user.securityAnswer.toLowerCase() !== securityAnswer.toLowerCase()) {
            return res.status(400).json({ message: "Incorrect security answer" });
        }

        // 3. Update Password
        user.password = newPassword;
        await user.save();

        res.json({ message: "Password reset successful! You can now login." });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
module.exports = router;