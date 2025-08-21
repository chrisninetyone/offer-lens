import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// Simple rule-based AI stub
// Input: { zip_code, list_price, offer_price }
// Output: { likelihood: High|Medium|Low, rationale }
export async function POST(req: NextRequest) {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { zip_code, list_price, offer_price } = body ?? {};

  // Fetch aggregated acceptance ratio for this zip (if available)
  let zipBoost = 0;
  if (zip_code) {
    const { data } = await supabase.rpc("offers_analytics_by_zip");
    const row = (data ?? []).find((r: any) => r.zip_code === zip_code);
    if (row && row.accepted_count + row.rejected_count + row.countered_count + row.pending_count > 0) {
      const acceptanceRate = row.accepted_count / (row.accepted_count + row.rejected_count + row.countered_count + row.pending_count);
      zipBoost = acceptanceRate > 0.5 ? 0.1 : acceptanceRate < 0.2 ? -0.1 : 0;
    }
  }

  const pctOfList = list_price > 0 ? offer_price / list_price : 1;
  let score = 0;
  // Base on how strong the offer is relative to list
  if (pctOfList >= 1.05) score += 0.6;
  else if (pctOfList >= 1.0) score += 0.4;
  else if (pctOfList >= 0.95) score += 0.2;
  else score -= 0.2;

  score += zipBoost;

  let likelihood: "High" | "Medium" | "Low" = "Medium";
  if (score >= 0.6) likelihood = "High";
  else if (score < 0.3) likelihood = "Low";

  const rationale = `Offer is ${Math.round(pctOfList * 100)}% of list${zipBoost !== 0 ? `; zip adjustment ${zipBoost > 0 ? "+" : ""}${(zipBoost*100).toFixed(0)}bps` : ""}.`;
  return NextResponse.json({ likelihood, rationale });
}
