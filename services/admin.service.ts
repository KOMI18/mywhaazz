import api from "@/lib/api";
import { PlanId } from "@/lib/plans";
import { AgentStatus } from "@/types/agent";
import { Payment } from "@/services/account.service";
import { Payout } from "@/services/wallet.service";

type Compared = { value: number; previous: number };
export type StatDay = { day: string; signups: number; active: number; orders: number; revenue: number };

export interface AdminStats {
  days: number;
  users: { total: number; active: number; signups: Compared };
  revenue: Compared & { total: number };
  orders: Compared & { amount: number };
  online: Compared;
  bookings: Compared;
  agents: { total: number; connected: number };
  contactsThisMonth: number;
  owed: number;
  payoutsOpen: { count: number; amount: number };
  plans: Record<PlanId, number>;
  steps: { signedUp: number; withAgent: number; served: number; sold: number; paid: number };
  series: StatDay[];
}

export type UserFilter = "ALL" | "PAYING" | "NO_AGENT" | "OFFLINE" | "INACTIVE";

export interface AdminUserRow {
  id: string;
  name: string | null;
  email: string;
  createdAt: string;
  lastSeenAt: string | null;
  plan: PlanId;
  business: string | null;
  agents: number;
  connected: number;
  contacts: number;
  orders: number;
}

export interface AdminUser {
  id: string;
  name: string | null;
  email: string;
  modules: string[];
  createdAt: string;
  lastSeenAt: string | null;
  plan: PlanId;
  planUntil: string | null;
  onlinePayments: boolean;
  limits: { agents: number; contacts: number };
  contacts: number;
  months: { month: string; contacts: number }[];
  activeDays: number;
  products: number;
  totals: { orders: number; sold: number; bookings: number; paid: number };
  wallet: { total: number; available: number; held: number };
  agents: { id: string; name: string; businessName: string; domain: string; status: AgentStatus; createdAt: string }[];
  payments: Payment[];
  payouts: Omit<Payout, "phone">[];
  orders: { id: number; totalAmount: number; status: string; paidOnlineAt: string | null; createdAt: string }[];
  bookings: { id: string; title: string; status: string; createdAt: string }[];
}

export const AdminService = {
  stats: async (days: number) => (await api.get<AdminStats>("/admin/stats", { params: { days } })).data,
  users: async (params: { q: string; filter: UserFilter; page: number }) =>
    (await api.get<{ total: number; page: number; pages: number; users: AdminUserRow[] }>("/admin/users", { params })).data,
  user: async (id: string) => (await api.get<AdminUser>(`/admin/users/${encodeURIComponent(id)}`)).data,
};
