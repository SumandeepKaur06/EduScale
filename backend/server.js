const express = require("express");
const cors = require("cors");
require("dotenv").config();
const path = require("path");
const db = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const authenticateToken = require("./middleware/authMiddleware");
const projectRoutes = require("./routes/projectRoutes");
const app = express();


app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.get("/api/protected", authenticateToken, (req, res) => {
    res.json({
        message: "You accessed a protected route!",
        user: req.user
    });
});

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to EduScale API 🚀"
    });
});

// Database test route
app.get("/api/test-db", (req, res) => {
    db.query("SELECT 1 AS result", (err, result) => {
        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "Database connection failed"
            });
        }

        res.json({
            message: "Database connected successfully!",
            result: result[0].result
        });
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`EduScale server running on port ${PORT}`);
});