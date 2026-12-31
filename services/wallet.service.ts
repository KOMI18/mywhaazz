import api from "@/lib/api";

export type Operator = "ORANGE_MONEY" | "MTN_MOMO";
export const OPERATORS: { value: Operator; label: string }[] = [
  { value: "ORANGE_MONEY", label: "Orange Money" }, { value: "MTN_MOMO", label: "MTN MoMo" },
];

export interface Payout {
  id: string;
  amount: number;
  phone: string;
  operator: Operator;
  status: "REQUESTED" | "AWAITING_APPROVAL" | "PROCESSING" | "SUCCESS" | "FAILED" | "CANCELLED";
  failure: string | null;
  createdAt: string;
}

export interface Wallet {
  total: number;
  available: number;
  held: number;
  nextRelease: string | null;
  onlinePayments: boolean;
  holdDays: number;
  minPayout: number;
  payouts: Payout[];
  credits: { id: number; totalAmount: number; netAmount: number; paidOnlineAt: string; customer_name: string | null; status: string }[];
}

export const WalletService = {
  get: async () => (await api.get<Wallet>("/account/wallet")).data,
  setOnlinePayments: async (enabled: boolean) => { await api.put("/account/wallet", { enabled }); },
  withdraw: async (values: { amount: number; phone: string; operator: Operator; holder: string; password: string }) => (await api.post<Payout>("/account/payouts", values)).data,
};
