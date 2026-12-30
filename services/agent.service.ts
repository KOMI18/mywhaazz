import api from '@/lib/api';
import { Agent, CreateAgentDTO } from "@/types/agent";

export const AgentService = {
  
  getAll: async (): Promise<Agent[]> => {
    const { data } = await api.get<Agent[]>("/agents");
    return data;
  },

  
  getOne: async (agentId: string): Promise<Agent> => {
    const { data } = await api.get<Agent>(`/agents/${agentId}`);
    return data;
  },

  
  create: async (agentData: CreateAgentDTO): Promise<Agent> => {
    const { data } = await api.post<Agent>("/agents/create", agentData);
    return data;
  },

 
  update: async (agentId: string, updateData: Partial<Agent>): Promise<Agent> => {
    const { data } = await api.put<Agent>(`/agents/${agentId}`, updateData);
    return data;
  },

  getQRCode: async (agentId: string): Promise<{ base64: string; pairingCode?: string }> => {
    const { data } = await api.get(`/agents/${agentId}/qrcode`);
    return data;
  },

  /** Demande un code à saisir dans WhatsApp, à la place du QR code. */
  pair: async (agentId: string, number: string): Promise<{ pairingCode: string | null }> => {
    const { data } = await api.post(`/agents/${agentId}/pair`, { number });
    return data;
  },

  delete: async (agentId: string): Promise<void> => {
    await api.delete(`/agents/delete/${agentId}`);
  },
  logout: async (agentId: string): Promise<void> => {
    await api.delete(`/agents/logout/${agentId}`);
  },
};