import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { SitePage } from "@/components/site-page";
import { VersionBadges } from "@/components/version-badges";
import { getDocsRef, getVersions } from "@/lib/airlang";

export async function generateStaticParams() {
  return (await getVersions()).map((version) => ({ version: version.id }));
}

async function VersionDetails({ params }: { params: Promise<{ version: string }> }) {
  const { version: id } = await params;
  const [versions, ref] = await Promise.all([getVersions(), getDocsRef()]);
  const index = versions.findIndex((item) => item.id === id);
  const version = versions[index];
  if (!version) notFound();
  const newer = versions[index - 1];
  const older = versions[index + 1];

  return (
    <article className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
      <Link href="/versions" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" />
        Toutes les versions
      </Link>
      <h1 className="mt-6 text-4xl font-semibold tracking-[-0.045em] text-foreground">AirLang {version.label}</h1>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <VersionBadges version={version} />
        {version.publishedAt && <span>Publiée le {version.publishedAt}</span>}
        {version.releaseUrl && (
          <a href={version.releaseUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline">
            Release et binaires <ArrowUpRight className="size-3.5" />
          </a>
        )}
        {version.tagUrl && (
          <a href={version.tagUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline">
            Code source <ArrowUpRight className="size-3.5" />
          </a>
        )}
      </div>
      <div className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <Markdown file="CHANGELOG.md" gitRef={ref}>{version.notes}</Markdown>
      </div>
      <nav className="mt-8 flex justify-between gap-4 text-sm" aria-label="Version précédente et suivante">
        {older ? (
          <Link href={`/versions/${older.id}`} className="inline-flex items-center gap-2"><ArrowLeft className="size-4" />{older.label}</Link>
        ) : <span />}
        {newer && (
          <Link href={`/versions/${newer.id}`} className="inline-flex items-center gap-2">{newer.label}<ArrowRight className="size-4" /></Link>
        )}
      </nav>
    </article>
  );
}

export default function VersionPage(props: { params: Promise<{ version: string }> }) {
  return (
    <SitePage>
      <Suspense fallback={<div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">Chargement…</div>}>
        <VersionDetails params={props.params} />
      </Suspense>
    </SitePage>
  );
}
