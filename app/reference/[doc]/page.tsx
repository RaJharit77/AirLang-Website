import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { SitePage } from "@/components/site-page";
import { getDocument, getReferenceDocs } from "@/lib/airlang";

export async function generateStaticParams() {
  return (await getReferenceDocs()).map((doc) => ({ doc: doc.slug }));
}

async function ReferenceDetails({ params }: { params: Promise<{ doc: string }> }) {
  const { doc: slug } = await params;
  const doc = (await getReferenceDocs()).find((item) => item.slug === slug);
  if (!doc) notFound();
  const { ref, markdown } = await getDocument(doc.file);

  return (
    <article className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
      <Link href="/reference" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" />
        Référence
      </Link>
      <h1 className="mt-6 text-4xl font-semibold tracking-[-0.045em] text-foreground">{doc.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">Version {ref}</p>
      <div className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <Markdown file={doc.file} gitRef={ref}>{markdown}</Markdown>
      </div>
    </article>
  );
}

export default function ReferenceDocPage(props: { params: Promise<{ doc: string }> }) {
  return (
    <SitePage>
      <Suspense fallback={<div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">Chargement…</div>}>
        <ReferenceDetails params={props.params} />
      </Suspense>
    </SitePage>
  );
}
