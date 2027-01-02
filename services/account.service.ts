import api from "@/lib/api";
import { PlanId } from "@/lib/plans";

export interface Payment {
  id: string;
  plan: PlanId;
  months: number;
  amount: number;
  phone: string;
  status: "PENDING" | "SUCCESS" | "FAILED";
  failure: string | null;
  createdAt: string;
  token?: string | null;
  redirectUrl?: string | null;
}

export interface Account {
  name: string | null;
  email: string;
  module: string[];
  plan: PlanId;
  planUntil: string | null;
  payments: Payment[];
  usage: { agents: number; contacts: number };
  limits: { agents: number; contacts: number };
}

export const AccountService = {
  get: async () => (await api.get<Account>("/account")).data,
  update: async (values: { name: string; modules: string[] }) => (await api.put("/account", values)).data,
  changePassword: async (current: string, password: string) => { await api.post("/account/password", { current, password }); },
  pay: async (plan: PlanId, months: number, phone: string) => (await api.post<Payment>("/account/payments", { plan, months, phone })).data,
  payment: async (id: string) => (await api.get<Payment>(`/account/payments/${id}`)).data,
};
