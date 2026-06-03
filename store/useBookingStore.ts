import { create } from "zustand";
import { RessourceDTO , Resource } from "@/types/booking";
import { BookingService } from "@/services/booking.service";
import { stat } from "fs";
interface BookingState {
    booking: Resource[];
    loading: boolean;
   
    create: (agentData: Resource) => Promise<boolean | undefined>;
    getRessource: (id: string) => Promise<Resource[] | undefined>;
}

export const useBookingStore = create<BookingState>((set, get) => ({
    booking: [],
    loading: false,
    create: async (agentData: Resource) => {
        try{
        set({ loading: true });
        const data  = await BookingService.create(agentData);
        set((state) => ({ booking: [...state.booking, data] }));
        return true;
        }catch(e){
            console.log(e);
        } finally{
            set({ loading: false });
        }
      
    },

    getRessource: async (id: string) => {
        try{
            set({ loading: true });
            const data  = await BookingService.getRessource(id);
            set({booking: data});
            return data;
        }catch(e){
            console.log(e);
        } finally {
            set({ loading: false });
        }
       
    },
}));