import { create } from "zustand";
import { RessourceDTO , Resource, Availability } from "@/types/booking";
import { BookingService } from "@/services/booking.service";
import { stat } from "fs";
interface BookingState {
    booking: Resource[];
    loading: boolean;
   
    create: (agentData: Resource) => Promise<boolean | undefined>;
    getRessource: (id: string) => Promise<Resource[] | undefined>;
    quickAddSlot : (id : string , slotData:Partial<Availability>[]) => void;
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
    quickAddSlot : async (ressourceId:string , slotDta:Partial<Availability>[]) => {
        try{
            set({loading:true})
          const data = await BookingService.quickAddSlot(ressourceId , slotDta);
          set((state) => {
                return {
                booking: state.booking.map((resource) =>
                    resource.id === ressourceId ? data : resource
                ),
            };          
        });
    } catch (error) {
        console.error("Erreur quickAddSlot store:", error);
    } finally {
        set({ loading: false });
    }
}
}));