const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database(path.join(__dirname, 'database.sqlite'), (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
    }
});

// Get all parts
app.get('/api/parts', (req, res) => {
    const type = req.query.type;

    let query = "SELECT * FROM components";
    let params = [];

    if (type) {
        query += " WHERE type = ?";
        params.push(type);
    }

    db.all(query, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }

        const parts = rows.map(row => {
            try {
                return {
                    ...row,
                    specs: JSON.parse(row.specs)
                };
            } catch (e) {
                return row;
            }
        });

        res.json(parts);
    });
});

// Get parts by type (path param)
app.get('/api/parts/:type', (req, res) => {
    const type = req.params.type;
    const query = "SELECT * FROM components WHERE type = ?";

    db.all(query, [type], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }

        const parts = rows.map(row => {
            try {
                return {
                    ...row,
                    specs: JSON.parse(row.specs)
                };
            } catch (e) {
                return row;
            }
        });

        res.json(parts);
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
