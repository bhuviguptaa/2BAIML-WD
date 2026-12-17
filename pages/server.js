const express = require('express');
const fs = require('fs');
const app = express();
app.get('/home', (req, res) => {
    fs.readFile('./pages/home.html', 'utf8', (err, data) => {
        res.send(data);
    });
});
app.get('/about', (req, res) => {
    fs.readFile('./pages/about.html', 'utf8', (err, data) => {
        res.send(data);
    });
});
app.get('/contact', (req, res) => {
    fs.readFile('./pages/contact.html', 'utf8', (err, data) => {
        res.send(data);
    });
});
app.listen(4000, () => {
    console.log("Server running at 4000");
});