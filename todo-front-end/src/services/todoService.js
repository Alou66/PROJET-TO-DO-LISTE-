import { getToken, checkTokenExpiration } from './authService';

const API_URL = 'http://localhost:3000';

const getHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`
});

// ✅ Récupérer toutes les tâches
export const getTaches = async () => {
  try {
    const response = await fetch(`${API_URL}/taches`, {
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des tâches');
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];

  } catch (error) {
    console.error('Erreur getTaches:', error);
    return [];
  }
};

// ✅ Ajouter une tâche
export const addTache = async (tache) => {
  // Validation du titre
  if (!tache.titre || typeof tache.titre !== 'string') {
    throw new Error('Le titre est requis');
  }

  if (tache.titre.length < 2) {
    throw new Error('Le titre doit contenir au moins 2 caractères');
  }

  if (tache.titre.length > 20) {
    throw new Error('Le titre ne doit pas dépasser 20 caractères');
  }

  try {
    const response = await fetch(`${API_URL}/taches`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(tache),
    });

    if (!response.ok) {
      if (response.status === 401) {
        checkTokenExpiration(new Error('Token expiré'));
        throw new Error('Session expirée. Veuillez vous reconnecter.');
      }
      const error = await response.json();
      throw new Error(error.message || 'Erreur lors de l\'ajout de la tâche');
    }

    return await response.json();
  } catch (error) {
    if (checkTokenExpiration(error)) {
      throw new Error('Session expirée. Veuillez vous reconnecter.');
    }
    throw error;
  }
};

// ✅ Supprimer une tâche
export const deleteTache = async (id) => {
  try {
    const response = await fetch(`${API_URL}/taches/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });

    if (!response.ok) {
      if (response.status === 401) {
        checkTokenExpiration(new Error('Token expiré'));
        throw new Error('Session expirée. Veuillez vous reconnecter.');
      }
      const error = await response.json();
      throw new Error(error.message || 'Erreur lors de la suppression de la tâche');
    }

    return await response.json();
  } catch (error) {
    if (checkTokenExpiration(error)) {
      throw new Error('Session expirée. Veuillez vous reconnecter.');
    }
    throw error;
  }
};

// ✅ Modifier une tâche
export const updateTache = async (id, updatedTache) => {
  // Validation du titre
  if (!updatedTache.titre || typeof updatedTache.titre !== 'string') {
    throw new Error('Le titre est requis');
  }

  if (updatedTache.titre.length < 2) {
    throw new Error('Le titre doit contenir au moins 2 caractères');
  }

  if (updatedTache.titre.length > 20) {
    throw new Error('Le titre ne doit pas dépasser 20 caractères');
  }

  try {
    const response = await fetch(`${API_URL}/taches/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(updatedTache),
    });

    if (!response.ok) {
      if (response.status === 401) {
        checkTokenExpiration(new Error('Token expiré'));
        throw new Error('Session expirée. Veuillez vous reconnecter.');
      }
      const error = await response.json();
      throw new Error(error.message || 'Erreur lors de la modification de la tâche');
    }

    return await response.json();
  } catch (error) {
    if (checkTokenExpiration(error)) {
      throw new Error('Session expirée. Veuillez vous reconnecter.');
    }
    throw error;
  }
};

// ✅ Mettre à jour uniquement le statut d’une tâche
export const updateTacheStatus = async (id, status) => {
  try {
    const response = await fetch(`${API_URL}/taches/${id}/statut`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ statut: status })
    });

    if (!response.ok) {
      if (response.status === 401) {
        checkTokenExpiration(new Error('Token expiré'));
        throw new Error('Session expirée. Veuillez vous reconnecter.');
      }
      const error = await response.json();
      throw new Error(error.message || 'Erreur lors de la modification du statut');
    }

    return await response.json();
  } catch (error) {
    if (checkTokenExpiration(error)) {
      throw new Error('Session expirée. Veuillez vous reconnecter.');
    }
    throw error;
  }
};

// ✅ Attribuer des permissions à un utilisateur sur une tâche
export const grantPermission = async (taskId, targetUserId, canEdit = true, canDelete = true) => {
  try {
    if (!taskId || !targetUserId) {
      throw new Error('ID de tâche et ID utilisateur requis');
    }

    const response = await fetch(`${API_URL}/taches/${taskId}/autoriser`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ 
        targetUserId: parseInt(targetUserId), 
        canEdit: true,      // Forcer à true pour donner tous les droits
        canDelete: true     // Forcer à true pour donner tous les droits
      })
    });

    const data = await response.json();
    // console.log("data Alou", data);

    if (!response.ok) {
      throw new Error(data.message || "Erreur lors du partage de la tâche");
    }
   console.log("data Alou", data);

    return data;

  } catch (error) {
    if (checkTokenExpiration(error)) {
      throw new Error('Session expirée. Veuillez vous reconnecter.');
    }
    throw new Error(error.message || "Erreur lors du partage de la tâche");
  }
};