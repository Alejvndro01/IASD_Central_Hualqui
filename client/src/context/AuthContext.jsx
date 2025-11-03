import { createContext, useState, useEffect } from 'react';
import { getToken } from '../utils/token';
import axios from 'axios';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setLoading(false);
      return;
    }

    axios.get('http://localhost:3001/api/protected', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setUsuario(res.data.usuario);
      setLoading(false);
    })
    .catch(() => {
      setUsuario(null);
      setLoading(false);
    });
  }, []);

  return (
    <AuthContext.Provider value={{ usuario, setUsuario, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
