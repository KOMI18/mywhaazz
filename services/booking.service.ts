import api from "@/lib/api";
import { Availability, Resource , RessourceDTO } from "@/types/booking";
import { id } from "date-fns/locale";

export const BookingService = {
    create: async (agentData: Resource): Promise<Resource> => {
        const { data } = await api.post<Resource>("/booking/resource", agentData);
        return data;
    },
    getRessource : async (id: string): Promise<Resource[]> => {
        const { data } = await api.get<Resource[]>(`/booking/getall?agentId=${id}`);
        return data;
    },
    quickAddSlot : async (ressourceId: string , slotData:Partial<Availability>[] ) : Promise<Resource> => {
        const { data } = await api.put<Resource>(`/booking/resource/availabilities` , {id : ressourceId , availabilities:slotData})
        return data ;
    }
};