
const bcrypt = require("bcryptjs");
const db = require("../config/db");
const jwt = require("jsonwebtoken");

// ================= REGISTER USER =================
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        // Basic password validation
        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters long"
            });
        }

        // Public registration always creates a student account
        const role = "student";

        // Check whether email already exists
        db.query(
            "SELECT id FROM users WHERE email = ?",
            [email],
            async (err, results) => {
                if (err) {
                    console.error(err);
                    return res.status(500).json({
                        message: "Database error"
                    });
                }

                if (results.length > 0) {
                    return res.status(400).json({
                        message: "Email already registered"
                    });
                }

                try {
                    // Hash password
                    const hashedPassword = await bcrypt.hash(password, 10);

                    // Insert student account
                    const sql = `
                        INSERT INTO users (name, email, password, role)
                        VALUES (?, ?, ?, ?)
                    `;

                    db.query(
                        sql,
                        [name.trim(), email.trim().toLowerCase(), hashedPassword, role],
                        (err, result) => {
                            if (err) {
                                console.error(err);
                                return res.status(500).json({
                                    message: "User registration failed"
                                });
                            }

                            return res.status(201).json({
                                message: "Student registered successfully!",
                                userId: result.insertId,
                                role: role
                            });
                        }
                    );
                } catch (error) {
                    console.error(error);
                    return res.status(500).json({
                        message: "Password processing failed"
                    });
                }
            }
        );

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};


// ================= LOGIN USER =================
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        db.query(
            "SELECT * FROM users WHERE email = ?",
            [email.trim().toLowerCase()],
            async (err, results) => {
                if (err) {
                    console.error(err);
                    return res.status(500).json({
                        message: "Database error"
                    });
                }

                if (results.length === 0) {
                    return res.status(401).json({
                        message: "Invalid email or password"
                    });
                }

                const user = results[0];

                // Compare password
                const passwordMatch = await bcrypt.compare(
                    password,
                    user.password
                );

                if (!passwordMatch) {
                    return res.status(401).json({
                        message: "Invalid email or password"
                    });
                }

                // Generate JWT
                const token = jwt.sign(
                    {
                        id: user.id,
                        email: user.email,
                        role: user.role
                    },
                    process.env.JWT_SECRET,
                    {
                        expiresIn: "1d"
                    }
                );

                return res.json({
                    message: "Login successful!",
                    token: token,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        role: user.role
                    }
                });
            }
        );

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};


module.exports = {
    registerUser,
    loginUser
};
