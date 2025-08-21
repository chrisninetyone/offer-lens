import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// Simple stub: creates a signed upload URL to a Supabase Storage bucket
export async function POST() {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const bucket = "proofs";
  const filePath = `${user.id}/${Date.now()}-proof.pdf`;

  const { data: signed, error } = await supabase
    .storage
    .from(bucket)
    .createSignedUploadUrl(filePath);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ bucket, path: filePath, signedUrl: signed?.signedUrl, token: signed?.token });
}
