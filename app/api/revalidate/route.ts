import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { CACHE_TAG } from "@/lib/airlang";

const digest = (value: string) => createHash("sha256").update(value).digest();

/** Appelé par le dépôt AirLang à chaque release : invalide toute la documentation. */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ error: "REVALIDATE_SECRET non configuré" }, { status: 503 });
  }
  const given = request.headers.get("authorization") ?? "";
  if (!timingSafeEqual(digest(given), digest(`Bearer ${secret}`))) {
    return Response.json({ error: "Non autorisé" }, { status: 401 });
  }
  revalidateTag(CACHE_TAG, { expire: 0 });
  return Response.json({ revalidated: true });
}
