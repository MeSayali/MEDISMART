const pool = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey"; // Use ENV in production

// 👉 REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    console.log("In register", email, role)
    // Check if user already exists
    const [existing] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [name, email, hashedPassword, role || "user"]
    );

    res.status(201).json({ message: "User registered", userId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: "Registration failed", details: err.message });
  }
};

// 👉 LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    console.log("in login")
    console.log(email, role)
    // Fetch user by email + role
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ? AND role = ?", [email, role]);
    if (rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const user = rows[0];

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token,
      role: user.role
    });
  } catch (err) {
    res.status(500).json({ error: "Login failed", details: err.message });
  }
};
