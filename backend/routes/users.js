const express = require("express");
const router = express.Router();

const db = require("../database/db");

// REGISTER
router.post("/register", (req, res) => {

    const { fullname, email, password } = req.body;

    const sql = `
        INSERT INTO users(fullname, email, password)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [fullname, email, password], (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            message: "Register Success!"
        });

    });

});

module.exports = router;

// login

router.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql = `
        SELECT *
        FROM users
        WHERE email = ?
    `;

    db.query(sql, [email], (err, result) => {

        if (err) {

            return res.status(500).json({

                success: false,
                message: err.message

            });

        }

        if (result.length === 0) {

            return res.json({

                success: false,
                message: "Email not found."

            });

        }

        if (result[0].password !== password) {

            return res.json({

                success: false,
                message: "Wrong password."

            });

        }

        res.json({

            success: true,
            message: "Login Success!"

        });

    });

});