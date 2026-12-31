import api from "@/lib/api";
import { PlanId } from "@/lib/plans";

export interface Account {
  name: string | null;
  email: string;
  module: string[];
  plan: PlanId;
  planUntil: string | null;
  planRequested: PlanId | null;
  usage: { agents: number; contacts: number };
  limits: { agents: number; contacts: number };
}

export const AccountService = {
  get: async () => (await api.get<Account>("/account")).data,
  update: async (values: { name: string; modules: string[] }) => (await api.put("/account", values)).data,
  changePassword: async (current: string, password: string) => { await api.post("/account/password", { current, password }); },
  requestPlan: async (plan: PlanId) => { await api.post("/account/plan", { plan }); },
};
