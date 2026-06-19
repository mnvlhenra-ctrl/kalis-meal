const express = require("express");

const router = express.Router();

const db = require("../database/db");

router.post("/contact", function (req, res) {

    console.log("================================");
    console.log("CONTACT ROUTE HIT");
    console.log(req.body);
    console.log("================================");

    const {
        fullname,
        email,
        subject,
        message
    } = req.body;

    const sql = `
        INSERT INTO contacts
        (fullname, email, subject, message)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql,
        [
            fullname,
            email,
            subject,
            message
        ],
        function (err, result) {

            if (err) {

                console.log("MYSQL ERROR:");
                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: err.message
                });

            }

            console.log("INSERT SUCCESS");

            return res.json({
                success: true,
                message: "Message sent successfully!"
            });

        });

});

module.exports = router;