import api from '@/lib/api';
import { LoginDTO, RegisterDTO } from '@/types/auth';

export const AuthServices = {
  login: async (loginData: LoginDTO): Promise<any> => {
    const { data } = await api.post("/auth/login", loginData);
    return data; 
  },

  register: async (registerData: RegisterDTO): Promise<any> => {
    const { data } = await api.post("/auth/register", {
      name: registerData.name,
      email: registerData.email,
      password: registerData.password,
      confirmPassword: registerData.password,
      modules: registerData.module
    });
    return data;
  },

  passwordResetEnabled: async (): Promise<boolean> => {
    const { data } = await api.get<{ passwordReset: boolean }>("/auth/options");
    return data.passwordReset;
  },

  forgotPassword: async (email: string): Promise<void> => {
    await api.post("/auth/forgot-password", { email });
  },

  resetPassword: async (token: string, password: string): Promise<void> => {
    await api.post("/auth/reset-password", { token, password });
  },

  logout: async () => {
    await api.post("/auth/logout");
  }
};