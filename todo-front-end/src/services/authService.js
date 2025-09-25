const API_URL = 'http://localhost:3000';

// Connexion
export const loginUser = async (credentials) => {
  try {
    // console.log('Tentative de connexion avec Alou:', credentials);

    const response = await fetch(`${API_URL}/auth/connexion`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();
    // console.log('Réponse du serveur Alou:', data);

    if (!response.ok) {
      throw {
        message: data.message || 'Erreur de connexion',
        details: data.details || null,
      };
    }

    localStorage.setItem('token', data.token);
    console.log('Réponse du serveur Alou1:', data);

    return data;
  } catch (error) {
    console.error('Erreur lors de la connexion:', error);
    throw error;
  }
};

// Déconnexion
export const logout = () => {
  try {
    localStorage.removeItem('token');
  } catch (error) {
    console.error('Erreur lors de la déconnexion:', error);
  }
};

// Récupérer le token
export const getToken = () => localStorage.getItem('token');

// Récupérer le nom de l'utilisateur depuis le token
export const getUserName = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    console.log("Payload du token Alou :", payload); // Debug : vérifier que 'nom' est bien là
    return payload || null; // récupère le nom
  } catch (error) {
    console.error('Erreur décodage token:', error);
    return null;
  }
};

// Inscription
export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_URL}/auth/inscription`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw {
        message: data.message || "Erreur lors de l'inscription",
        details: data.details || null, // détails de validation Zod
      };
    }

    return data;
  } catch (error) {
    console.error("Erreur lors de l'inscription:", error);
    throw error;
  }
};

// Vérifier si le token est encore valide
// export const isTokenValid = () => {
//   const token = getToken();
//   if (!token) return false;

//   try {
//     const payload = JSON.parse(atob(token.split('.')[1]));
//     return payload.exp * 1000 > Date.now();
//   } catch (error) {
//     return false;
//   }
// };

// Vérifier si le token a expiré et déconnecter
export const checkTokenExpiration = (error) => {
  if (error.response?.status === 401 || !isTokenValid()) {
    logout();
    return true;
  }
  return false;
};


export const isTokenValid = () => {
  const token = getToken();
  if (!token) return false;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    
    // Si le token n'a pas d'exp, on le considère comme toujours valide
    if (!payload.exp) {
      return true;
    }

    return payload.exp * 1000 > Date.now();
  } catch (error) {
    console.error("Erreur décodage token:", error);
    return false;
  }
};
