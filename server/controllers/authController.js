const pool = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
  const { nombre, email, contraseña, rolID, ministerioID } = req.body;
  try {
    const [existing] = await pool.query('SELECT * FROM usuario WHERE Email = ?', [email]);
    if (existing.length > 0) return res.status(400).json({ message: 'Email ya registrado' });

    const hashedPassword = await bcrypt.hash(contraseña, 10);
    await pool.query(
      'INSERT INTO usuario (Nombre, Email, Contraseña, RolID, MinisterioID) VALUES (?, ?, ?, ?, ?)',
      [nombre, email, hashedPassword, rolID || null, ministerioID || null]
    );
    res.status(201).json({ message: 'Usuario registrado con éxito' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const loginUser = async (req, res) => {
  const { email, contraseña } = req.body;
  try {
    const [rows] = await pool.query('SELECT * FROM usuario WHERE Email = ?', [email]);
    if (rows.length === 0) return res.status(400).json({ message: 'Usuario no encontrado' });

    const usuario = rows[0];
    const match = await bcrypt.compare(contraseña, usuario.Contraseña);
    if (!match) return res.status(401).json({ message: 'Contraseña incorrecta' });

    const token = jwt.sign({ id: usuario.UsuarioID, rol: usuario.RolID }, 'secreto', { expiresIn: '1h' });
    res.json({ token, usuario: { nombre: usuario.Nombre, email: usuario.Email, rol: usuario.RolID } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { registerUser, loginUser };
