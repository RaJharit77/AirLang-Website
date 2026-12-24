import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowUpRight, BookOpen, Check, GitBranch } from "lucide-react";
import { SitePage } from "@/components/site-page";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getLanguageVersion, languageVersions } from "@/lib/language-versions";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return languageVersions.map((version) => ({ version: version.id }));
}

async function VersionDetails({ params }: { params: Promise<{ version: string }> }) {
  const { version: id } = await params;
  const version = getLanguageVersion(id);

  if (!version) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
      <Link href="/versions" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="size-4" />
        Toutes les versions
      </Link>
      <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="outline" className="border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300">
            {version.status}
          </Badge>
          <span className="font-mono text-sm text-slate-400">{version.id}</span>
        </div>
        <h1 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
          {version.title}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">{version.description}</p>
        {version.publishedAt && (
          <p className="mt-3 text-xs text-muted-foreground">Release publiée le {version.publishedAt}</p>
        )}
        <ul className="mt-7 grid gap-3 sm:grid-cols-2">
          {version.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2 text-sm text-muted-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-2">
          {version.releaseUrl && (
            <a
              href={version.releaseUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "default", size: "sm" }), "h-9 rounded-full")}
            >
              <GitBranch />
              Release GitHub
              <ArrowUpRight />
            </a>
          )}
          <a
            href={version.tagUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 rounded-full")}
          >
            Code source au tag
            <ArrowUpRight />
          </a>
          <Link
            href="/guide"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 rounded-full")}
          >
            <BookOpen />
            Guide pas à pas
          </Link>
        </div>
      </div>
    </section>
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
