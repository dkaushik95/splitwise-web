import { getSupabase } from "@/lib/core/supabaseClient";
import { Receipt, ReceiptInsert } from "@/lib/database";

export async function createReceipt(ownerId: string, partial?: ReceiptInsert) {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("receipts")
    .insert([{ owner_id: ownerId, ...partial }])
    .select()
    .single();
  if (error) throw error;
  return data as Receipt;
}

export async function listReceipts() {
  const supabase = getSupabase();
  const { data, error } = await supabase.from("receipts").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data as Receipt[];
}


