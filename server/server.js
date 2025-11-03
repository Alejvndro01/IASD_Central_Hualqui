const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
const protectedRoutes = require('./routes/protectedRoutes');
const metaRoutes = require('./routes/metaRoutes');
app.use('/api/auth', authRoutes);
app.use('/api/protected', protectedRoutes);
app.use('/api/meta', metaRoutes);

app.listen(3001, () => {
  console.log('Servidor backend corriendo en puerto 3001');
});
