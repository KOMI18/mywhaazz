export type AgentStatus = "CONNECTED" | "DISCONNECTED" | "CONNECTING";

export interface Agent {
  id: string;
  name: string;
  instanceName: string;
  systemPrompt?: string | null;
  paymentInfo?: string | null;
  isActive: boolean;
  status: AgentStatus; 
  userId: string;
  createdAt: string;
}

export interface CreateAgentDTO {
  name: string;
  businessName: string;
  domain: string;
  businessGoal: string;
  systemPrompt?: string;
  paymentInfo?: string;
}