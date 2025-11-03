import { useNavigate, Link  } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { removeToken } from '../utils/token';
import './Sidebar.css';

function Sidebar() {
  const navigate = useNavigate();
  const { setUsuario } = useContext(AuthContext); 

  const logout = () => {
    removeToken();         
    setUsuario(null);     
    navigate('/login');    
  };

  return (
    <aside className="sidebar">
      <h2>Iglesia Hualqui</h2>
      <nav>
        <ul>
          <li><Link to="/home">Inicio</Link></li>
          <li><Link to="/register">Registrar Usuario</Link></li>
        </ul>
      </nav>
      <button onClick={logout}>Cerrar sesión</button>
    </aside>
  );
}

export default Sidebar;
