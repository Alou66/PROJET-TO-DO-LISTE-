import React, { useState } from 'react';
import { Pencil, Trash2, Share2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { grantPermission } from '../services/todoService';


export default function TodoItem({ todo, onDelete, onEdit, onError, onStatusChange }) {
   const { user } = useAuth();
   const [sharing, setSharing] = useState(false);
   const [shareError, setShareError] = useState('');

   // Ajouter cette ligne pour définir isOwner
   const isOwner = user?.id === todo.id_user;

  // Modifier la partie de vérification des permissions
  const checkPermissions = () => {
    if (!todo || !user) return { canEdit: false, canDelete: false };
    
    // Si c'est le propriétaire, il a tous les droits
    if (isOwner) { // Utiliser isOwner ici aussi
      return { canEdit: true, canDelete: true };
    }
    
    // Vérifier les permissions dans le tableau des permissions
    const userPermissions = todo.permissions?.find(p => p.userId === user.id);
    return {
      canEdit: userPermissions?.canEdit || false,
      canDelete: userPermissions?.canDelete || false
    };
  };

// Utiliser la fonction pour définir les permissions
const { canEdit, canDelete } = checkPermissions();

  const getStatusColor = (status) => {
    switch (status) {
      case 'A_FAIRE': return 'text-gray-600';
      case 'EN_COURS': return 'text-yellow-600';
      case 'TERMINER': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const handleShare = async () => {
    const userId = prompt("Entrez l'ID de l'utilisateur à partager :");
    if (!userId) return;

    try {
      setSharing(true);
      const result = await grantPermission(todo.id, userId);
      
      // Initialiser le tableau des permissions s'il n'existe pas
      if (!todo.permissions) {
        todo.permissions = [];
      }

      // Vérifier si l'utilisateur a déjà des permissions
      const existingPermissionIndex = todo.permissions.findIndex(
        p => p.userId === parseInt(userId)
      );

      if (existingPermissionIndex !== -1) {
        // Mettre à jour les permissions existantes
        todo.permissions[existingPermissionIndex] = {
          userId: parseInt(userId),
          canEdit: true,
          canDelete: true
        };
      } else {
        // Ajouter de nouvelles permissions
        todo.permissions.push({
          userId: parseInt(userId),
          canEdit: true,
          canDelete: true
        });
      }

      console.log("Permissions mises à jour :", todo.permissions);
      alert('Tâche partagée avec succès ! L\'utilisateur a maintenant tous les droits sur cette tâche.');
    } catch (error) {
      setShareError(error.message);
      alert(`Erreur lors du partage : ${error.message}`);
    } finally {
      setSharing(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow hover:shadow-md transition">
      <div className="flex flex-col gap-2">
        {/* En-tête avec titre et boutons */}
        <div className="flex justify-between items-start">
          <h3 className="text-base font-semibold text-gray-800">
            {todo.titre}
          </h3>
          <div className="flex items-center gap-2">
            {/* {canEdit && (
              <button 
                onClick={() => onEdit(todo)}
                className="p-1.5 text-blue-500 hover:bg-blue-500 hover:text-white rounded-full transition"
              >
                <Pencil size={16} />
              </button>
            )} */}

            <button
              onClick={() => canEdit && onEdit(todo)} // Changé de canDelete à canEdit
              className={`p-1.5 rounded-full transition ${
                canEdit
                  ? 'text-blue-500 hover:bg-blue-500 hover:text-white cursor-pointer'
                  : 'text-blue-500 opacity-50 cursor-not-allowed'
              }`}
            >
              <Pencil size={16} />
            </button>
  


            <button
              onClick={() => canDelete && onDelete(todo.id)} // ne fait rien si canDelete = false
              className={`p-1.5 rounded-full transition ${
              canDelete
                ? 'text-red-500 hover:bg-red-500 hover:text-white cursor-pointer'
                : 'text-red-500 opacity-50 cursor-not-allowed'
            }`}
            >
              <Trash2 size={16} />
            </button>

            {isOwner && (
              <button 
                onClick={handleShare}
                disabled={sharing}
                className={`p-1.5 text-green-500 hover:bg-green-500 hover:text-white rounded-full transition 
                  ${getStatusColor(todo.statut)} 
                  ${!canEdit ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                  ${sharing ? 'opacity-50' : ''}`}
              >
                <Share2 size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Description */}
        {todo.description && (
          <p className="text-sm text-gray-600">
            {todo.description}
          </p>
        )}

        {/* Sélecteur de statut */}
        <select
          value={todo.statut}
          onChange={(e) => onStatusChange(todo.id, e.target.value)}
          disabled={!canEdit}
          className={`self-start px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(todo.statut)} 
            ${!canEdit ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        >
          <option value="A_FAIRE">À faire</option>
          <option value="EN_COURS">En cours</option>
          <option value="TERMINER">Terminé</option>
        </select>
      </div>
    </div>
  );
}

