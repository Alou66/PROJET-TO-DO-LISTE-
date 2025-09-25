import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TodoContext } from '../context/TodoContext';
import { useAuth } from '../context/AuthContext';
import { getTaches, addTache, deleteTache, updateTache, updateTacheStatus } from '../services/todoService';
import TodoItem from './TodoItem';

export default function TodoList() {
  const { todos, setTodos } = useContext(TodoContext);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newStatus, setNewStatus] = useState('A_FAIRE');
  const [editingTodo, setEditingTodo] = useState(null);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getTaches();
        // S'assurer que chaque tâche a un tableau de permissions
        const tasksWithPermissions = data.map(task => ({
          ...task,
          permissions: task.permissions || []
        }));
        setTodos(tasksWithPermissions);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [setTodos]);

  const handleAdd = async () => {
    if (!newTitle.trim()) {
      console.error("Le titre est requis");
      return;
    }
    try {
      const added = await addTache({
        titre: newTitle.trim(),
        description: newDescription.trim() || '',
        statut: newStatus
      });
      setTodos(prevTodos => [...prevTodos, added]);
      setNewTitle('');
      setNewDescription('');
      setNewStatus('A_FAIRE');
    } catch (err) {
      setError(err.message || "Erreur lors de l'ajout de la tâche");
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleDelete = async (id) => {
    await deleteTache(id);
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setNewTitle(todo.titre);
    setNewDescription(todo.description || '');
    setNewStatus(todo.statut);
  };

  const handleUpdate = async () => {
    if (!newTitle || !editingTodo) return;
    try {
      // Utilise updateTache pour modifier titre, description et statut
      const updated = await updateTache(editingTodo.id, {
        titre: newTitle.trim(),
        description: newDescription.trim(),
        statut: newStatus
      });
      setTodos(todos.map(todo => todo.id === editingTodo.id ? updated : todo));
      setNewTitle('');
      setNewDescription('');
      setNewStatus('A_FAIRE');
      setEditingTodo(null);
    } catch (err) {
      setError(err.message || "Erreur lors de la modification de la tâche");
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const updated = await updateTacheStatus(id, newStatus);
      setTodos(prev => prev.map(todo => todo.id === id ? updated : todo));
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Panneau gauche : Formulaire */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">Gestionnaire de Tâches</h1>
                  {/* {userName && (
                    <p className="text-sm text-gray-500 mt-1">Connecté en tant que : <strong>{userName}</strong></p>
                  )} */}
                </div>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition duration-200"
                >
                  Déconnexion
                </button>
              </div>

              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-700">
                  {editingTodo ? 'Modifier la tâche' : 'Nouvelle Tâche'}
                </h2>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Titre de la tâche *"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                />
                <textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Description (optionnel)"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition h-20 resize-none"
                />
                <button
                  onClick={editingTodo ? handleUpdate : handleAdd}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                >
                  {editingTodo ? 'Modifier' : 'Ajouter'}
                </button>

                {error && (
                  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
                    {error}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Panneau droit : Liste par colonnes */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-700 mb-6">
                Mes Tâches ({todos.length})
              </h2>

              {todos.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Aucune tâche pour le moment</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* À faire */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">À faire</h3>
                    <div className="space-y-3">
                      {todos.filter(t => t.statut === 'A_FAIRE').map(todo => (
                        <TodoItem 
                          key={todo.id} 
                          todo={todo} 
                          onDelete={handleDelete} 
                          onEdit={handleEdit} 
                          onStatusChange={handleStatusChange} 
                        />
                      ))}
                    </div>
                  </div>

                  {/* En cours */}
                  <div>
                    <h3 className="text-lg font-semibold text-yellow-700 mb-4">En cours</h3>
                    <div className="space-y-3">
                      {todos.filter(t => t.statut === 'EN_COURS').map(todo => (
                        <TodoItem 
                          key={todo.id} 
                          todo={todo} 
                          onDelete={handleDelete} 
                          onEdit={handleEdit} 
                          onStatusChange={handleStatusChange} 
                        />
                      ))}
                    </div>
                  </div>

                  {/* Terminées */}
                  <div>
                    <h3 className="text-lg font-semibold text-green-700 mb-4">Terminées</h3>
                    <div className="space-y-3">
                      {todos.filter(t => t.statut === 'TERMINER').map(todo => (
                        <TodoItem 
                          key={todo.id} 
                          todo={todo} 
                          onDelete={handleDelete} 
                          onEdit={handleEdit} 
                          onStatusChange={handleStatusChange} 
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}