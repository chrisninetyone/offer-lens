/*
  Seed script for local/dev usage.
  Requires SUPABASE_SERVICE_ROLE_KEY and NEXT_PUBLIC_SUPABASE_URL in env.
*/
import { createClient } from "@supabase/supabase-js";

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  if (!url || !serviceKey) throw new Error("Missing Supabase envs");
  const supabase = createClient(url, serviceKey);

  // Create an auth user (if not exists) and let trigger create the agent row
  const email = "agent@example.com";
  const password = "Password123!"; // dev only
  const { data: created, error: createErr } = await supabase.auth.admin.createUser({ email, password, email_confirm: true });
  if (createErr && !createErr.message.includes("already registered")) {
    throw createErr;
  }

  // Fetch user id
  const { data: users } = await supabase.auth.admin.listUsers();
  const user = users?.users?.find((u: any) => u.email === email);
  const agentId: string = user?.id ?? crypto.randomUUID();

  const statuses = ["accepted","rejected","countered","pending"] as const;
  const zips = ["94103","10001","30301","80202","78701"];

  const offers = Array.from({ length: 15 }).map(() => {
    const list = Math.floor(400000 + Math.random() * 600000);
    const offer = Math.floor(list * (0.95 + Math.random() * 0.15));
    const daysBack = Math.floor(Math.random() * 90);
    const d = new Date(); d.setDate(d.getDate() - daysBack);
    return {
      agent_id: agentId,
      address: `${Math.floor(Math.random()*9999)} Main St`,
      zip_code: zips[Math.floor(Math.random()*zips.length)],
      list_price: list,
      offer_price: offer,
      offer_date: d.toISOString().slice(0,10),
      status: statuses[Math.floor(Math.random()*statuses.length)],
      notes: null,
    };
  });

  await supabase.from("offers").insert(offers);
  console.log(`Seed complete. Test agent: ${email} / ${password}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
