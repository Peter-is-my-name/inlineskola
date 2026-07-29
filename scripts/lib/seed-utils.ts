/*
  Pomocné funkcie pre seed — načítanie env, Supabase klient, upload obrázkov.
*/
import { readFileSync } from "node:fs";
import { join, dirname, extname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
export const ROOT = join(__dirname, "..", "..");

export function loadEnv() {
  const raw = readFileSync(join(ROOT, ".env.local"), "utf8");
  for (const line of raw.split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    process.env[t.slice(0, eq)] = t.slice(eq + 1);
  }
}

export function admin(): SupabaseClient {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}

export type MediaFolder =
  | "team"
  | "gallery"
  | "sports"
  | "camps"
  | "careers"
  | "pages";

/** Max dĺžka dlhšej strany. Nad tým sa fotka zmenší — 2400px pokryje aj retina displeje. */
const MAX_EDGE = 2400;

/**
 * Načíta obrázok z /public, zmenší a skomprimuje ho, nahrá do Storage
 * a založí záznam v tabuľke `media`. Vracia id záznamu.
 */
export async function uploadImage(
  db: SupabaseClient,
  opts: {
    /** cesta v /public, napr. "team/vojtech-skop.jpg" */
    publicPath: string;
    folder: MediaFolder;
    alt: string;
    title?: string;
  },
): Promise<string> {
  const abs = join(ROOT, "public", opts.publicPath);
  const original = readFileSync(abs);

  const ext = extname(opts.publicPath).toLowerCase();
  const isPng = ext === ".png";

  let pipeline = sharp(original).rotate(); // rotate() rešpektuje EXIF orientáciu
  const meta = await pipeline.metadata();

  if ((meta.width ?? 0) > MAX_EDGE || (meta.height ?? 0) > MAX_EDGE) {
    pipeline = pipeline.resize(MAX_EDGE, MAX_EDGE, {
      fit: "inside",
      withoutEnlargement: true,
    });
  }

  // PNG s priehľadnosťou (napr. výrez inštruktorky) musí zostať PNG,
  // inak by sa priehľadné pozadie zmenilo na čierne.
  const keepPng = isPng && meta.hasAlpha;
  const buffer = keepPng
    ? await pipeline.png({ compressionLevel: 9 }).toBuffer()
    : await pipeline.jpeg({ quality: 82, mozjpeg: true }).toBuffer();

  const outExt = keepPng ? "png" : "jpg";
  const mime = keepPng ? "image/png" : "image/jpeg";
  const name = basename(opts.publicPath, extname(opts.publicPath));
  const storagePath = `${opts.folder}/${name}.${outExt}`;

  const { error: upErr } = await db.storage
    .from("media")
    .upload(storagePath, buffer, { contentType: mime, upsert: true });
  if (upErr) throw new Error(`Upload ${storagePath}: ${upErr.message}`);

  const { data: pub } = db.storage.from("media").getPublicUrl(storagePath);
  const final = await sharp(buffer).metadata();

  const { data, error } = await db
    .from("media")
    .upsert(
      {
        storage_path: storagePath,
        public_url: pub.publicUrl,
        alt: opts.alt,
        title: opts.title ?? null,
        folder: opts.folder,
        width: final.width ?? null,
        height: final.height ?? null,
        size_bytes: buffer.length,
        mime_type: mime,
      },
      { onConflict: "storage_path" },
    )
    .select("id")
    .single();

  if (error) throw new Error(`Media riadok ${storagePath}: ${error.message}`);

  const savedPct = Math.round((1 - buffer.length / original.length) * 100);
  const sizeMb = (buffer.length / 1048576).toFixed(2);
  console.log(
    `   ${storagePath}  ${sizeMb} MB` +
      (savedPct > 0 ? `  (−${savedPct}% oproti originálu)` : ""),
  );

  return data.id as string;
}
