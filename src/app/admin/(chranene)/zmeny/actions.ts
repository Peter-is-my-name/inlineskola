"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { requireUser } from "@/lib/auth/dal";
import { createClient } from "@/lib/supabase/server";
import {
  EDITOVATELNE,
  type EditovatelnaTabulka,
} from "@/lib/admin/content-actions";

/**
 * Vráti záznam do stavu, v akom bol pred konkrétnym publikovaním.
 *
 * Obnovenie samo o sebe vytvorí ďalšiu verziu, takže sa dá vrátiť aj
 * samotný návrat — klient sa nemá ako nezvratne pomýliť.
 */
export async function obnovVerziu(formData: FormData) {
  const user = await requireUser();
  const verziaId = String(formData.get("verziaId") ?? "");
  if (!verziaId) return;

  const db = await createClient();

  const { data: verzia } = await db
    .from("content_versions")
    .select("entity, entity_id, snapshot")
    .eq("id", verziaId)
    .maybeSingle();

  if (!verzia) return;

  const v = verzia as {
    entity: string;
    entity_id: string;
    snapshot: Record<string, unknown>;
  };

  // Tabuľka musí byť medzi editovateľnými — inak by sa dalo zapisovať inam
  if (!(v.entity in EDITOVATELNE)) return;
  const tabulka = v.entity as EditovatelnaTabulka;

  const { data: sucasny } = await db
    .from(tabulka)
    .select("*")
    .eq("id", v.entity_id)
    .maybeSingle();

  if (!sucasny) return;

  // Najprv odložiť súčasný stav, aby sa dal vrátiť aj tento krok
  const zaloha = { ...(sucasny as Record<string, unknown>) };
  delete zaloha.draft;
  await db.from("content_versions").insert({
    entity: tabulka,
    entity_id: v.entity_id,
    snapshot: zaloha,
    note: "před vrácením starší verze",
    created_by: user.id,
  });

  // Do záznamu vraciame len obsahové stĺpce — identifikátory a časové
  // razítka musia zostať, aké sú.
  const nemenne = new Set([
    "id",
    "created_at",
    "updated_at",
    "updated_by",
    "deleted_at",
    "draft",
    "is_system",
  ]);
  const obnovene = Object.fromEntries(
    Object.entries(v.snapshot).filter(([k]) => !nemenne.has(k)),
  );

  await db
    .from(tabulka)
    .update({ ...obnovene, draft: null, updated_by: user.id })
    .eq("id", v.entity_id);

  await db.from("audit_log").insert({
    user_id: user.id,
    entity: tabulka,
    entity_id: v.entity_id,
    action: "obnoveni",
    changes: obnovene,
  });

  revalidateTag(EDITOVATELNE[tabulka].tag, "max");
  revalidatePath("/admin/zmeny");
  revalidatePath(EDITOVATELNE[tabulka].cesta);
  revalidatePath("/admin");
}
