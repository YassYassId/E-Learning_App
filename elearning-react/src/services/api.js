import axios from "axios";
import keycloak from "../keycloak";

const api = axios.create({
  baseURL: "http://localhost:8081",
});

// Intercepteur pour ajouter le token JWT
api.interceptors.request.use(async (config) => {
  // Vérifier si le token expire bientôt, sinon le rafraîchir
  try {
    await keycloak.updateToken(10);  // rafraîchit si < 10s avant expiration
  } catch (err) {
    console.error("Token refresh failed");
    keycloak.login();
  }

  config.headers.Authorization = `Bearer ${keycloak.token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      console.warn("401 : Token invalide ou expiré → login");
      keycloak.login();
    }

    if (status === 403) {
      console.warn("403 : rôle insuffisant");
      alert("Erreur 403 : Vous n’avez pas les droits nécessaires.");
    }

    return Promise.reject(error);
  }
);


export default api;
