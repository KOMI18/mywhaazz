import api from "@/lib/api";
import { Availability, Booking, Resource, RessourceDTO } from "@/types/booking";

export const BookingService = {
    create: async (agentData: Resource): Promise<Resource> => {
        const { data } = await api.post<RessourceDTO>("/booking/resource", agentData);
        return data.resource;
    },
    getRessource : async (id: string): Promise<Resource[]> => {
        const { data } = await api.get<Resource[]>(`/booking/getall?agentId=${id}`);
        return data;
    },
    quickAddSlot : async (ressourceId: string , slotData:Partial<Availability>[] ) : Promise<Resource> => {
        const { data } = await api.put<Resource>(`/booking/resource/availabilities` , {id : ressourceId , availabilities:slotData})
        return data ;
    },
    getbooking : async () : Promise<Booking[]> => {
        const { data } = await api.get<Booking[]>(`/booking/get-booking`);
        return data;
    },
    updateStatus : async (id: string, update: Partial<Pick<Booking, "status" | "paymentStatus">>) : Promise<void> => {
        await api.put(`/booking/${id}/status`, update);
    }
};