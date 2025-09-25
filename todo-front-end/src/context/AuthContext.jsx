// import React, { createContext, useState, useContext, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { isTokenValid, logout } from '../services/authService';

// const AuthContext = createContext(null);

// export const AuthProvider = ({ children }) => {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const navigate = useNavigate();

//   // Vérifie l'authentification au démarrage et configure la vérification périodique
//   useEffect(() => {
//     const checkAuth = () => {
//       const tokenValid = isTokenValid();
//       setIsAuthenticated(tokenValid);
      
//       if (!tokenValid && window.location.pathname !== '/login' && window.location.pathname !== '/register') {
//         logout();
//         navigate('/login');
//       }
//     };

//     checkAuth();
//     // Vérifie toutes les minutes
//     const interval = setInterval(checkAuth, 60000);

//     return () => clearInterval(interval);
//   }, [navigate]);

//   const login = (token) => {
//     localStorage.setItem('token', token);
//     setIsAuthenticated(true);
//   };

//   const logoutHandler = () => {
//     logout();
//     setIsAuthenticated(false);
//     navigate('/login');
//   };

//   return (
//     <AuthContext.Provider value={{ isAuthenticated, l,login, logout: logoutHandler }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);

import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getToken, isTokenValid, logout, getUserName } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null); // <-- utilisateur connecté
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      const valid = isTokenValid();
      setIsAuthenticated(valid);

      if (valid) {
        setUser(getUserName()); // récupère le user depuis le token
      } else {
        setUser(null);
        if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
          logout();
          navigate('/login');
        }
      }
    };

    checkAuth();
    const interval = setInterval(checkAuth, 60000); // vérification toutes les 60s
    return () => clearInterval(interval);
  }, [navigate]);

  const loginHandler = (token) => {
    localStorage.setItem('token', token);
    setIsAuthenticated(true);
    setUser(getUserName());
  };

  const logoutHandler = () => {
    logout();
    setIsAuthenticated(false);
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login: loginHandler, logout: logoutHandler }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
