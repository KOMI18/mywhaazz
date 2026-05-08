import api from '@/lib/api';
import { LoginDTO  , RegisterDTO} from '@/types/auth';

export const AuthServices   = {

  login: async (loginData: LoginDTO): Promise<RegisterDTO> => {
    const { data } = await api.post<RegisterDTO>("/auth/login" , loginData );
    return data;
  },
  logout: async () => {
    await api.post("/auth/logout");
  }
}