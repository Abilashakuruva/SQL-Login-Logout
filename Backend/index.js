const express=require("express")
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const session = require('express-session');
const bodyParser = require('body-parser');
const cors = require('cors');


const app=express()
const db = new sqlite3.Database('./users.db');

app.use(cors({
  origin: 'http://localhost:5173', // allow your frontend dev server
  credentials: true // if sending cookies
}));

// Middleware
app.use(bodyParser.json());
app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000 } // 1 day
}));

// Create users table if not exists
db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT
)`);

// Register Route
app.post('/api/register', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email & password required' });

    // Email duplicate check
    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
        if (user) return res.status(409).json({ message: 'Email already exists' });
        const hashed = await bcrypt.hash(password, 10);
        db.run('INSERT INTO users (email, password) VALUES (?, ?)', [email, hashed], function (err) {
            if (err) return res.status(500).json({ message: 'Error registering user' });
            res.status(201).json({ message: 'Registered successfully' });
        });
    });
});

// Login Route
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });
        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ message: 'Invalid credentials' });

        // Set session
        req.session.userId = user.id;
        res.json({ message: 'Login successful' });
    });
});

// Session Check (Protected route example: /dashboard)
app.get('/api/dashboard', (req, res) => {
    if (!req.session.userId) return res.status(401).json({ message: 'Unauthorized' });
    db.get('SELECT email FROM users WHERE id = ?', [req.session.userId], (err, user) => {
        res.json({ message: `Welcome, ${user.email}` });
    });
});

// Logout Route
app.post('/api/logout', (req, res) => {
    req.session.destroy();
    res.json({ message: 'Logged out' });
});

// User Session Check
app.get('/api/session', (req, res) => {
    res.json({ loggedIn: !!req.session.userId });
});

const PORT=4000;
app.listen(PORT,()=>{
    console.log(`server started & running at ${PORT}`)
})
app.use('/',(req,res)=>{
    res.send("<h1> Welcome to Login & Logout Flow in React.js ")
})