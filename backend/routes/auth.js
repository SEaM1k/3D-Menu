const express = require("express");
const router = express.Router();
const db = require("../db");

// Проверка номера
router.post("/send-code", (req, res) => {
    const { phone } = req.body;

    db.query("SELECT * FROM users WHERE phone = ?", [phone], (err, result) => {
        if (err) return res.json({ error: true });

        if (result.length === 0) {
            return res.json({ status: "register" });
        } else {
            return res.json({ status: "login" });
        }
    });
});

// Подтверждение кода
router.post("/confirm", (req, res) => {
    const { phone, code } = req.body;

    if (code !== "1234") {
        return res.json({ success: false, message: "Неверный код" });
    }

    db.query("SELECT * FROM users WHERE phone = ?", [phone], (err, result) => {
        if (err) return res.json({ error: true });

        if (result.length === 0) {
            db.query("INSERT INTO users (phone) VALUES (?)", [phone]);
        }

        return res.json({ success: true, phone });
    });
});

module.exports = router;
