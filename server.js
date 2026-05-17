const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());

// 1. Specifically serve your index.html at the home address
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. Serve the public folder for your video
app.use('/public', express.static(path.join(__dirname, 'public')));

// 3. Serve other files (like CSS or JS if you ever add them) from the root
app.use(express.static(__dirname));

// 4. The API to save your client data
app.post('/register', (req, res) => {
    const newData = req.body;
    const filePath = path.join(__dirname, 'data.json');

    fs.readFile(filePath, 'utf8', (err, data) => {
        let json = {};
        if (!err && data) {
            try { json = JSON.parse(data); } catch (e) { json = {}; }
        }
        
        const timestamp = new Date().toISOString();
        json[timestamp] = newData;

        fs.writeFile(filePath, JSON.stringify(json, null, 2), (err) => {
            if (err) return res.status(500).send({ message: "Error saving data" });
            res.send({ status: "Success", message: "Registration Successful!" });
        });
    });
});

app.listen(PORT, () => {
    console.log(`\n🚀 ==========================================`);
    console.log(`🚀 SUCCESS: Server is running!`);
    console.log(`🚀 VIEW SITE: http://localhost:${PORT}`);
    console.log(`🚀 ==========================================\n`);
});