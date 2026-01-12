const express = require('express');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const otpGenerator = require('otp-generator');
const cors = require('cors');

const User = require('./Models/User'); 
const Otp = require('./Models/Otp');

const app = express();

app.use(cors({
  origin: 'http://localhost:5173', 
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// --- GMAIL CONFIGURATION ---
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com', // Replace with your Gmail
    pass: 'xxxx xxxx xxxx xxxx'  // Replace with your 16-digit App Password
  }
});

// --- ROUTES ---

// 1. Register User
app.post('/api/register', async (req, res) => {
  const { email, fullName, password, role } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ success: false, message: "User already exists" });

    const newUser = new User({ email, fullName, password, role: role || 'client' });
    await newUser.save();
    res.status(201).json({ success: true, message: "Registration successful!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// 2. Send OTP (Login Step 1)
app.post('/api/send-otp', async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ success: false, message: "User not found." });

    const otp = otpGenerator.generate(6, { upperCaseAlphabets: false, specialChars: false, lowerCaseAlphabets: false });

    // Save OTP to DB
    await Otp.findOneAndUpdate({ email }, { otp, createdAt: Date.now() }, { upsert: true });

    // Send the Email
    await transporter.sendMail({
      from: '"Your App" <your-email@gmail.com>',
      to: email,
      subject: "Your Login Verification Code",
      html: `<h3>Your code is: <b style="color:green;">${otp}</b></h3>`
    });

    res.status(200).json({ success: true, message: "Code sent to Gmail!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to send email." });
  }
});

// 3. Verify OTP (Login Step 2)
app.post('/api/login-verify', async (req, res) => {
  const { email, otp } = req.body;
  try {
    const otpData = await Otp.findOne({ email, otp });
    if (!otpData) return res.status(400).json({ success: false, message: "Invalid or expired code." });

    await Otp.deleteOne({ _id: otpData._id });
    const user = await User.findOne({ email });
    
    res.status(200).json({ 
      success: true, 
      user: { fullName: user.fullName, role: user.role, email: user.email } 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error during verification." });
  }
});

mongoose.connect('mongodb+srv://coblataylordelete250_db_user:9n6tV2iewbdK42LO@cluster0.807yje2.mongodb.net/?appName=Cluster0')
  .then(() => app.listen(3000, () => console.log("Server running on port 3000 ✅")));