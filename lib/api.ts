import axios from 'axios';

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

const api = axios.create({
  // Utilise l'URL du backend définie dans ton .env.local
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

/** Message d'erreur renvoyé par l'API, ou texte par défaut. */
export const apiErrorMessage = (error: unknown, fallback: string): string =>
  (axios.isAxiosError(error) && error.response?.data?.error) || fallback;

let redirecting = false;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Un 401 sur /auth/* est un mauvais mot de passe, pas une session expirée
    const isAuthCall = error.config?.url?.startsWith("/auth/");
    if (error.response?.status === 401 && !isAuthCall && typeof window !== "undefined" && !redirecting) {
      redirecting = true;
      // Efface d'abord le cookie, sinon proxy.ts renverrait aussitôt vers le dashboard
      await api.post("/auth/logout").catch(() => {});
      window.location.href = "/auth/login";
    }
    return Promise.reject(error);
  }
);

export default api;
