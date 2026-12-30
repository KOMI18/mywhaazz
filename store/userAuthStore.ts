import { AuthServices } from "@/services/auth.service";
import { RegisterDTO, LoginDTO } from "@/types/auth";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { apiErrorMessage } from "@/lib/api";

interface UserAuthState {
    user: RegisterDTO | null;
    loading: boolean;
    
    /** Renvoient null en cas de succès, sinon le message à afficher. */
    login: (credentials: LoginDTO) => Promise<string | null>;
    register: (userData: RegisterDTO) => Promise<string | null>;
    logout: () => Promise<void>;
}

export const useUserAuthStore = create<UserAuthState>()(
    persist(
        (set) => ({
            user: null, 
            loading: false,

            login: async (credentials: LoginDTO) => {
                set({ loading: true });
                try {
                    const response = await AuthServices.login(credentials);
                    // Si ton back renvoie { message, user }, prends bien response.user
                    const userPayload = response.user || response;
                    
                    set({ user: userPayload, loading: false });
                    return null;
                } catch (e) {
                    set({ loading: false });
                    return apiErrorMessage(e, "Erreur lors de la connexion");
                }
            },

            register: async (userData: RegisterDTO) => {
                set({ loading: true });
                try {
                    const response = await AuthServices.register(userData);
                    set({ user: response.user, loading: false });
                    return null;
                } catch (e) {
                    set({ loading: false });
                    return apiErrorMessage(e, "Erreur lors de l'inscription");
                }
            },

            logout: async () => {
                // Supprime le cookie côté serveur ; en cas d'échec réseau, on sort quand même côté client
                await AuthServices.logout().catch(console.error);
                set({ user: null });  // Vide le localStorage automatiquement grâce au persist
            }
        }),
        {
            name: "whaazz-auth-storage", 
            storage: createJSONStorage(() => localStorage), // Utilise le localStorage du navigateur
            partialize: (state) => ({ user: state.user }), 
        }
    )
);