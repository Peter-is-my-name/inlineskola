import "server-only";
import { cacheTag, cacheLife } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { TAGS } from "./tags";
import type {
  ContactSettings,
  LegalEntity,
  SocialSettings,
  Supporter,
} from "./types";

/** Rozumné hodnoty pre prípad, že by nastavenie v DB chýbalo — web nesmie spadnúť. */
const FALLBACK = {
  contact: { email: "info@inlineskola.cz", phones: [] as string[] },
  socials: {} as SocialSettings,
  legal_entities: [] as LegalEntity[],
  supporters: [] as Supporter[],
};

async function getSetting<T>(key: string, fallback: T): Promise<T> {
  const db = createPublicClient();
  const { data, error } = await db
    .from("settings")
    .select("value")
    .eq("key", key)
    .maybeSingle();

  if (error) throw new Error(`getSetting(${key}): ${error.message}`);
  return (data?.value as T) ?? fallback;
}

export async function getContact(): Promise<ContactSettings> {
  "use cache";
  cacheTag(TAGS.settings);
  cacheLife("max");
  return getSetting("contact", FALLBACK.contact);
}

export async function getSocials(): Promise<SocialSettings> {
  "use cache";
  cacheTag(TAGS.settings);
  cacheLife("max");
  return getSetting("socials", FALLBACK.socials);
}

export async function getLegalEntities(): Promise<LegalEntity[]> {
  "use cache";
  cacheTag(TAGS.settings);
  cacheLife("max");
  return getSetting("legal_entities", FALLBACK.legal_entities);
}

export async function getSupporters(): Promise<Supporter[]> {
  "use cache";
  cacheTag(TAGS.settings);
  cacheLife("max");
  return getSetting("supporters", FALLBACK.supporters);
}
