import React, { createContext, useState } from 'react';

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);

  return (
    <TodoContext.Provider value={{ todos, setTodos }}>
      {children}
    </TodoContext.Provider>
  );
};





// import React, { createContext, useState, useEffect } from 'react';
// import { getTaches } from '../services/todoService';

// export const TodoContext = createContext();

// export const TodoProvider = ({ children }) => {
//   const [todos, setTodos] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Charger les tâches au démarrage
//   useEffect(() => {
//     const loadTodos = async () => {
//       try {
//         const data = await getTaches();
//         setTodos(Array.isArray(data) ? data : []);
//       } catch (err) {
//         console.error('Erreur lors du chargement des tâches:', err);
//         setTodos([]);
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadTodos();
//   }, []);

//   return (
//     <TodoContext.Provider value={{ todos, setTodos, loading }}>
//       {children}
//     </TodoContext.Provider>
//   );
// };








// import React, { createContext, useState, useEffect } from 'react';
// import { getTaches } from '../services/todoService';
// import { useAuth } from './AuthContext';

// export const TodoContext = createContext();

// export const TodoProvider = ({ children }) => {
//   const [todos, setTodos] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const { user } = useAuth();

//   // Charger les tâches au démarrage et filtrer par utilisateur
//   useEffect(() => {
//     const loadTodos = async () => {
//       setLoading(true);
//       try {
//         const data = await getTaches();
//         if (Array.isArray(data)) {
//           const userTasks = user
//             ? data.filter(
//                 todo =>
//                   todo.id_user === user.id ||
//                   todo.permissions?.some(p => p.userId === user.id)
//               )
//             : [];
//           setTodos(userTasks);
//         } else {
//           setTodos([]);
//         }
//       } catch (err) {
//         console.error('Erreur lors du chargement des tâches:', err);
//         setTodos([]);
//         setError(err.message || 'Erreur lors du chargement des tâches');
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (user) loadTodos();
//   }, [user]);

//   return (
//     <TodoContext.Provider value={{ todos, setTodos, loading, error, setError }}>
//       {children}
//     </TodoContext.Provider>
//   );
// };
