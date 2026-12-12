const express = require('express');
const path = require('path');
const { PORT, DATABASE_URL } = require('./config');
const { qrRoute, pairRoute } = require('./routes');
const sessionStore = require('./panther/sessionStore');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/qr', qrRoute);
app.use('/code', pairRoute);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
app.get('/pair', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pair.html'));
});
app.get('/qr', (req, res) => {
    // Serve the QR page unless it's the /qr/session endpoint
    if (req.path === '/session') return;
    res.sendFile(path.join(__dirname, 'public', 'qr.html'));
});

// Initialise DB then start server
(async () => {
    await sessionStore.init({ DATABASE_URL });
    app.listen(PORT, () => {
        console.log(`⚡ AMON-XMD & JINU-II Session Server running on port ${PORT}`);
    });
})();