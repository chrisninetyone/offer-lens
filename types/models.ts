export type OfferStatus = "accepted" | "rejected" | "countered" | "pending";

export interface Agent {
  id: string;
  name: string;
  email: string;
  agency?: string;
  created_at: string; // ISO
}

export interface Offer {
  id: string;
  agent_id: string;
  address?: string;
  zip_code?: string;
  list_price: number;
  offer_price: number;
  offer_date: string; // ISO date
  status: OfferStatus;
  notes?: string;
  proof_file_url?: string | null;
  created_at: string; // ISO
}

export interface AnalyticsSummary {
  zip_code: string;
  avg_pct_of_list_price: number; // e.g., 102.3
  accepted_count: number;
  rejected_count: number;
  countered_count: number;
  pending_count: number;
  avg_days_on_market?: number | null;
}

export interface AIInsight {
  likelihood: "High" | "Medium" | "Low";
  rationale: string;
}
