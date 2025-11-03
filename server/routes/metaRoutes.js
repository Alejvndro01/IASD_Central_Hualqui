const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/roles', async (req, res) => {
  const [rows] = await pool.query('SELECT RolID, NombreRol FROM rol');
  res.json(rows);
});

router.get('/ministerios', async (req, res) => {
  const [rows] = await pool.query('SELECT MinisterioID, NombreMinisterio, ImagenURL FROM ministerio');
  res.json(rows);
});

module.exports = router;
