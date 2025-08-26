const express = require('express');
const router = express.Router();
const db = require('../models/db');

router.get('/', (req, res) => {
  db.query('SELECT * FROM entries', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

router.post('/', (req, res) => {
  const { date, description, type, amount } = req.body;
  const query = 'INSERT INTO entries (date, description, type, amount) VALUES (?, ?, ?, ?)';
  db.query(query, [date, description, type, amount], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Entry added successfully', id: result.insertId });
  });
});

router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { date, description, type, amount } = req.body;
  const query = 'UPDATE entries SET date=?, description=?, type=?, amount=? WHERE id=?';
  db.query(query, [date, description, type, amount, id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Entry updated successfully' });
  });
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM entries WHERE id=?';
  db.query(query, [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Entry deleted successfully' });
  });
});

module.exports = router;
