import { useState, useEffect } from 'react';
import axios from 'axios';

function Register() {
  const [form, setForm] = useState({ nombre: '', email: '', contraseña: '', rolID: '', ministerioID: '' });
  const [adminMode, setAdminMode] = useState(false);
  const [roles, setRoles] = useState([]);
  const [ministerios, setMinisterios] = useState([]);

  // Detectar combinación de teclas (Ctrl + M) para alternar modo admin
  useEffect(() => {
    const handleKey = async e => {
      if (e.ctrlKey && e.key === 'm') {
        if (!adminMode) {
          const clave = prompt('Ingrese contraseña de administrador');
          if (clave === 'admin123') {
            try {
              const [rolesRes, ministeriosRes] = await Promise.all([
                axios.get('http://localhost:3001/api/meta/roles'),
                axios.get('http://localhost:3001/api/meta/ministerios')
              ]);
              setRoles(rolesRes.data);
              setMinisterios(ministeriosRes.data);
              setAdminMode(true);
            } catch (err) {
              alert('Error al cargar datos');
            }
          } else {
            alert('Contraseña incorrecta');
          }
        } else {
          setAdminMode(false); // ✅ Desactiva sin pedir contraseña
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [adminMode]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/api/auth/register', form);
      alert('Registro exitoso');
    } catch (err) {
      alert(err.response?.data?.message || 'Error al registrar');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="nombre" placeholder="Nombre" onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
      <input name="contraseña" type="password" placeholder="Contraseña" onChange={handleChange} required />

      {adminMode && (
        <>
          <select name="rolID" onChange={handleChange} required>
            <option value="">Selecciona un rol</option>
            {roles.map(r => (
              <option key={r.RolID} value={r.RolID}>{r.NombreRol}</option>
            ))}
          </select>

          <select name="ministerioID" onChange={handleChange} required>
            <option value="">Selecciona un ministerio</option>
            {ministerios.map(m => (
              <option key={m.MinisterioID} value={m.MinisterioID}>{m.NombreMinisterio}</option>
            ))}
          </select>
        </>
      )}

      <button type="submit">Registrarse</button>
    </form>
  );
}

export default Register;
