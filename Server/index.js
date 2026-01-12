const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors()); // Allows your React app to talk to this server
app.use(bodyParser.json());

const users = []; // Temporary storage

// Register Endpoint
app.post('/api/register', (req, res) => {
    const { fullName, email, password } = req.body;
    users.push({ fullName, email, password });
    console.log("User Registered:", email);
    res.status(201).json({ message: "User created successfully!" });
});

// Login Endpoint
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        res.status(200).json({ message: "Login successful!", user });
    } else {
        res.status(401).json({ message: "Invalid email or password" });
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));

coblataylordelete250_db_user
XZB2kNoOPDIzGOmS
