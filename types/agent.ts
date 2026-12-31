export type AgentStatus = "CONNECTED" | "DISCONNECTED" | "CONNECTING";
export type ReplyMode = "ALL" | "ONLY" | "EXCEPT" | "PAUSED";

export interface Agent {
  id: string;
  name: string;
  instanceName: string;
  businessName: string;
  domain: string;
  businessGoal: string;
  systemPrompt?: string | null;
  paymentInfo?: string | null;
  replyMode: ReplyMode;
  contacts: string[];
  isActive: boolean;
  status: AgentStatus;
  userId: string;
  createdAt: string;
}

/** État affiché d'un agent, connexion et pause comprises. */
export const agentState = (a: Pick<Agent, "status" | "replyMode">): { label: string; tone: "good" | "wait" | "bad" } =>
  a.status === "CONNECTING" ? { label: "Connexion en cours", tone: "wait" }
  : a.status !== "CONNECTED" ? { label: "Hors ligne", tone: "bad" }
  : a.replyMode === "PAUSED" ? { label: "En pause", tone: "wait" }
  : { label: "En ligne", tone: "good" };

export interface CreateAgentDTO {
  name: string;
  businessName: string;
  domain: string;
  businessGoal: string;
  systemPrompt?: string;
  paymentInfo?: string;
}
