const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// welcome  route
app.get('/', (req, res) => {
    fs.readFile(path.join(__dirname, 'pages', 'welcome.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Welcome Page');
        }
        res.send(data);
    });
});

// service route
app.get('/services', (req, res) => {
    fs.readFile(path.join(__dirname, 'pages', 'services.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Services Page');
        }
        res.send(data);
    });
});

// Gallery route
app.get('/gallery', (req, res) => {
    fs.readFile(path.join(__dirname, 'pages', 'gallery.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Gallery Page');
        }
        res.send(data);
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
