import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/components/site-page";
import { getDocsRef, getReferenceDocs } from "@/lib/airlang";

export const metadata: Metadata = {
  title: "Référence du langage AirLang",
};

export default async function ReferencePage() {
  const [docs, ref] = await Promise.all([getReferenceDocs(), getDocsRef()]);

  return (
    <SitePage>
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <h1 className="text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl">Référence</h1>
        <p className="mt-5 text-lg text-muted-foreground">Spécification et bibliothèque standard, à jour avec {ref}.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {docs.map((doc) => (
            <Link key={doc.slug} href={`/reference/${doc.slug}`} className="air-card-link rounded-2xl border border-border bg-card p-6 hover:shadow-lg">
              <h2 className="text-lg font-semibold text-foreground">{doc.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{doc.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </SitePage>
  );
}
