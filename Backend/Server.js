const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

// 1. Connect to MongoDB
// Replace 'YOUR_CONNECTION_STRING' with the string from MongoDB Atlas


mongoose.connect(mongoURI)
    .then(() => console.log("Connected to MongoDB successfully! ✅"))
    .catch((err) => console.log("MongoDB connection error: ❌", err));

// 2. Define User Blueprint (Schema)
const UserSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});

const User = mongoose.model('User', UserSchema);

// 3. Updated Register Route
app.post('/api/register', async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        
        // Check if email already exists in DB
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "User already exists!" });

        const newUser = new User({ fullName, email, password });
        await newUser.save(); // This saves it permanently to the cloud!
        
        res.status(201).json({ message: "User registered to database!" });
    } catch (err) {
        res.status(500).json({ message: "Server error during registration" });
    }
});

// 4. Updated Login Route
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });

        if (user) {
            res.status(200).json({ message: "Login successful!", user });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (err) {
        res.status(500).json({ message: "Server error during login" });
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));