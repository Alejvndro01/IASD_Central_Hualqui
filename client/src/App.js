import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Home from './pages/Home/Home';
import Sidebar from './components/Sidebar';

function App() {
  const { usuario, loading } = useContext(AuthContext);

  if (loading) return <p>Cargando autenticación...</p>;

  return (
    <Router>
      <div style={{ display: 'flex' }}>
        {usuario && <Sidebar />}
        <div style={{ marginLeft: usuario ? '250px' : '0', padding: '20px', width: '100%' }}>
          <Routes>
            <Route path="/" element={<Navigate to={usuario ? "/home" : "/login"} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/home" element={usuario ? <Home /> : <Navigate to="/login" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
