const express = require('express');
const router = express.Router();
const DB = require('../DB/dbconnection');
const jwt = require('jsonwebtoken');

// POST: /sendData
router.post('/sendData', async (req, res) => {
  console.log("DATA RECEIVED");

  const { emp_id, password } = req.body;

  try {
    // Validate input
    if (!emp_id || !password) {
      return res.status(400).json({ message: "emp_id and password are required" });
    }

    // Query to fetch employee
    const get_query = 'SELECT * FROM employees WHERE emp_id = $1 AND password = $2';
    const result = await DB.query(get_query, [emp_id, password]);

    // If no result found
    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // JWT Token generation
    const jwtData = {
      id: result.rows[0].emp_id,
      password: result.rows[0].password
    };
    const token = jwt.sign(jwtData, process.env.JWT_SECURE_KEY, { expiresIn: "5h" });

    console.log("✅ Data Posted", result.rows[0]);

    // Send token & employee data
    return res.status(200).json({
      message: "Login successful",
      token,
      user: result.rows[0]
    });

  } catch (error) {
    console.error("❌ Error Inserting Data:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
