import { create } from "zustand";
import { Resource, Availability, Booking } from "@/types/booking";
import { BookingService } from "@/services/booking.service";
import { apiErrorMessage } from "@/lib/api";
import { toast } from "sonner";
interface BookingState {
    booking: Resource[];
    loading: boolean;
    event:Booking[];
    create: (agentData: Resource) => Promise<boolean | undefined>;
    getRessource: (id: string) => Promise<Resource[] | undefined>;
    quickAddSlot : (id : string , slotData:Partial<Availability>[]) => Promise<boolean>;
    getbooking : () => Promise<void>;
    updateBooking : (id: string, update: Partial<Pick<Booking, "status" | "paymentStatus">>) => Promise<void>;
}

export const useBookingStore = create<BookingState>((set) => ({
    booking: [],
    loading: false,
    event:[],
    create: async (agentData: Resource) => {
        try{
        set({ loading: true });
        const data  = await BookingService.create(agentData);
        set((state) => ({ booking: [...state.booking, data] }));
        return true;
        }catch(e){
            console.error(e);
            toast.error(apiErrorMessage(e, "Impossible de créer la prestation."));
            return false;
        } finally{
            set({ loading: false });
        }
      
    },
    getbooking: async () => {
        try{
            set({ loading: true });
            const data  = await BookingService.getbooking();
            set({event: data});
        }catch(e){
            console.error(e);
            toast.error("Impossible de charger les données.");
        } finally {
            set({ loading: false });
        }
        
    },
    updateBooking: async (id, update) => {
        try {
            await BookingService.updateStatus(id, update);
            set((state) => ({ event: state.event.map((b) => (b.id === id ? { ...b, ...update } : b)) }));
            toast.success("Réservation mise à jour.");
        } catch (e) {
            toast.error(apiErrorMessage(e, "Impossible de mettre à jour la réservation."));
        }
    },
    getRessource: async (id: string) => {
        try{
            set({ loading: true });
            const data  = await BookingService.getRessource(id);
            set({booking: data});
            return data;
        }catch(e){
            console.error(e);
            toast.error("Impossible de charger les données.");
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
          return true;
    } catch (error) {
        console.error("Erreur quickAddSlot store:", error);
        toast.error(apiErrorMessage(error, "Impossible d'ajouter les créneaux."));
        return false;
    } finally {
        set({ loading: false });
    }
}

}));