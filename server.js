// get all of the neccesary parts for node and express
const express = require('express');
const path = require('path');
const cors = require('cors');
// lets it read from the env file
require('dotenv').config();

const app = express();
// let's it access the other files in the folder
app.use(express.static(__dirname));
const PORT = 3000;

// get the apikey from the env file
const APIKEY = process.env.APIKEY;

app.use(cors());

// call to get the api data
app.get('/api/search', async (req, res) => {
    const query = (req.query.q || '').trim();
    // if the product name is missing
    if (!query) {
        return res.status(400).json({ error: 'Missing query parameter q' });
    }

    // uses the product name in the url to search for products with the name in it specifically, encodeURIComponent accounts for special characters
    try {
        const url = `https://openpricengine.com/api/v1/Traderjoes/products/prices/query?productname=${encodeURIComponent(query)}&currency=USD`;
        // send the information neccesary to get the data from the api
        const response = await fetch(url, {
            headers: {
                accept: 'application/json',
                Authorization: APIKEY,
            },
        });

        // get the response and send it back
        const body = await response.text();
        res.status(response.status).type('application/json').send(body);
    } catch (err) {
        res.status(502).json({ error: 'Upstream request failed', details: err.message });
    }
});

// listens for the port so that it can run the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});