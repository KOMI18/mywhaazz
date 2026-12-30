import { create } from "zustand";
import { Agent, CreateAgentDTO } from "@/types/agent";
import { AgentService } from "@/services/agent.service";
import { toast } from "sonner";
import { apiErrorMessage } from "@/lib/api";

interface AgentState {
  agents: Agent[];
  loading: boolean;
  
  // Actions
  fetchAgents: () => Promise<void>;
  getOnAgent: (id:string) => Promise<Agent | undefined>;
  addAgent: (agentData: CreateAgentDTO) => Promise<boolean>;
  updateAgent: (id: string, updateData: Partial<Agent>) => Promise<boolean>;
  deleteAgent: (id: string) => Promise<void>;
}

export const useAgentStore = create<AgentState>((set, get) => ({
  agents: [],
  loading: false,

  // Récupère la liste globale et gère le chargement
  fetchAgents: async () => {
    // Si on a déjà des agents, on évite le flash de chargement (optionnel)
    set({ loading: get().agents.length === 0 });
    try {
      const data = await AgentService.getAll();
      set({ agents: data });
    } catch (error) {
      console.error(error);
      toast.error("Impossible de charger les agents.");
    } finally {
      set({ loading: false });
    }
  },
  getOnAgent : async (id:string)  => {
    try {
        set({ loading: true });
      const data = await AgentService.getOne(id);
      set({ loading: false });
      return data;
    } catch (error) {
      console.error(error);
      set({ loading: false });
      toast.error("Impossible de charger l'agent.");
    }
  },  
  addAgent: async (agentData) => {
    try {
    set({ loading: true });
        
      const newAgent = await AgentService.create(agentData);
      set((state) => ({ agents: [...state.agents, newAgent] }));
      toast.success("Agent créé avec succès !");
      set({ loading: false });
      return true;
    } catch (error) {
      set({ loading: false });
      console.error(error);
      toast.error("Erreur lors de la création de l'agent.");
      return false;
    }
  },

  // Modifie un agent localement après confirmation de l'API
  updateAgent: async (id, updateData) => {
    try {
     set({ loading: true });
      const updated = await AgentService.update(id, updateData);
      set((state) => ({
        agents: state.agents.map((agent) => (agent.id === id ? updated : agent)),
      }));
      toast.success("Agent mis à jour.");
       set({ loading: false });

      return true;
    } catch (error) {
    set({ loading: false });

      console.error(error);
      toast.error("Erreur lors de la mise à jour.");
      return false;
    }
  },

  // Supprime directement l'agent de l'UI de manière réactive
  deleteAgent: async (id) => {
    set({ loading: true });
    try {
      await AgentService.delete(id);
      set((state) => ({
        agents: state.agents.filter((agent) => agent.id !== id),
      }));
      toast.success("Agent supprimé avec succès.");
      set({loading : false});
    } catch (error) {
     set({loading : false});
      console.error(error);
      toast.error(apiErrorMessage(error, "Impossible de supprimer cet agent."));
    }
  },
}));