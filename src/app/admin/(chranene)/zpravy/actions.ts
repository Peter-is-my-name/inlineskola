"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth/dal";
import { createClient } from "@/lib/supabase/server";

/*
  Označení zprávy jako vyřízené.

  Zprávy se nemažou — jsou to poptávky, ke kterým se klient může chtít
  vrátit i po měsících. Jen se odsunou z nevyřízených.
*/
export async function oznacVyrizene(formData: FormData) {
  await requireUser();
  const id = String(formData.get("id") ?? "");
  const vyrizena = formData.get("vyrizena") === "1";
  if (!id) return;

  const db = await createClient();
  await db
    .from("messages")
    .update({ handled_at: vyrizena ? new Date().toISOString() : null })
    .eq("id", id);

  revalidatePath("/admin/zpravy");
  revalidatePath("/admin");
}
