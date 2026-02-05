const express = require('express');
const router = express.Router();

// GET /api/match/card?title=...&image=...&streamKey=...
router.get('/card', (req, res) => {
    const { title, image, streamKey } = req.query;

    if (!title || !image || !streamKey) {
        return res.status(400).json({ error: 'Missing title, image, or streamKey parameters.' });
    }

    // Return the card HTML as part of a JSON response
    // or just render it directly
    if (req.query.format === 'json') {
        const cardHtml = `<div class="match-card">...</div>`; // We'll build this in EJS
        return res.json({ title, image, streamKey, cardHtml });
    }

    res.render('card', { title, image, streamKey });
});


// POST version for more complex data
router.post('/card', (req, res) => {
    const { title, image, streamKey } = req.body;
    res.render('card', { title, image, streamKey });
});

module.exports = router;
