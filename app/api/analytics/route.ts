import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Aggregate anonymized stats across all offers (no agent_id filtering)
  const { data, error } = await supabase.rpc("offers_analytics_by_zip");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ analytics: data ?? [] });
}
