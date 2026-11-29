const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.static(__dirname));
const PORT = 3000;

const APIKEY = process.env.APIKEY;

app.use(cors());

app.get('/api/search', async (req, res) => {
    const query = (req.query.q || '').trim();
    if (!query) {
        return res.status(400).json({ error: 'Missing query parameter q' });
    }

    try {
        const url = `https://openpricengine.com/api/v1/Traderjoes/products/prices/query?productname=${encodeURIComponent(query)}&currency=USD`;
        const response = await fetch(url, {
            headers: {
                accept: 'application/json',
                Authorization: APIKEY,
            },
        });

        const body = await response.text();
        res.status(response.status).type('application/json').send(body);
    } catch (err) {
        res.status(502).json({ error: 'Upstream request failed', details: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});