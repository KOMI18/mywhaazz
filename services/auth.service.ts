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

  logout: async () => {
    await api.post("/auth/logout");
  }
};