const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/categories", (req, res) => {
    db.query("SELECT * FROM categories", (err, categories) => {
        if (err) return res.json({ error: true });

        db.query("SELECT * FROM dishes", (err, dishes) => {
            if (err) return res.json({ error: true });

            const result = {};

            categories.forEach(cat => {
                result[cat.name] = dishes.filter(d => d.category_id === cat.id);
            });

            res.json(result);
        });
    });
});

module.exports = router;
