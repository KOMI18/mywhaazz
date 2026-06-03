import api from "@/lib/api";
import { Resource , RessourceDTO } from "@/types/booking";

export const BookingService = {
    create: async (agentData: Resource): Promise<Resource> => {
        const { data } = await api.post<Resource>("/booking/resource", agentData);
        return data;
    },
    getRessource : async (id: string): Promise<Resource[]> => {
        const { data } = await api.get<Resource[]>(`/booking/getall?agentId=${id}`);
        return data;
    },

};