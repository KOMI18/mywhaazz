import { AuthServices } from "@/services/auth.service";
import { RegisterDTO, LoginDTO } from "@/types/auth";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { toast } from "sonner";
import { apiErrorMessage } from "@/lib/api";

interface UserAuthState {
    user: RegisterDTO | null;
    loading: boolean;
    
    login: (credentials: LoginDTO) => Promise<boolean>;
    register: (userData: RegisterDTO, confirmPassword: string) => Promise<boolean>;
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
                    return true;
                } catch (e) {
                    console.error(e);
                    toast.error(apiErrorMessage(e, "Erreur lors de la connexion"));
                    set({ loading: false });
                    return false;
                }
            },

            register: async (userData: RegisterDTO, confirmPassword: string) => {
                set({ loading: true });
                try {
                    const response = await AuthServices.register(userData, confirmPassword);
                    set({ user: response.user, loading: false });
                    return true;
                } catch (e) {
                    console.error(e);
                    toast.error(apiErrorMessage(e, "Erreur lors de l'inscription"));
                    set({ loading: false });
                    return false;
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