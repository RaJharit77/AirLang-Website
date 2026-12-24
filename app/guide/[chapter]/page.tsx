import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import { SitePage } from "@/components/site-page";
import { Badge } from "@/components/ui/badge";
import { getGuideChapter, guideChapters } from "@/lib/guide";

export function generateStaticParams() {
  return guideChapters.map((chapter) => ({ chapter: chapter.slug }));
}

async function ChapterDetails({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter: slug } = await params;
  const chapter = getGuideChapter(slug);

  if (!chapter) {
    notFound();
  }

  const index = guideChapters.findIndex((item) => item.slug === chapter.slug);
  const previous = guideChapters[index - 1];
  const next = guideChapters[index + 1];

  return (
    <article className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
      <Link href="/guide" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="size-4" />
        Tous les chapitres
      </Link>
      <header className="mt-8">
        <Badge variant="outline" className="border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300">
          <BookOpen />
          Chapitre {chapter.number}
        </Badge>
        <h1 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl">
          {chapter.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">{chapter.summary}</p>
      </header>
      <ol className="mt-10 space-y-8">
        {chapter.steps.map((step, stepIndex) => (
          <li key={step.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-slate-950 font-mono text-xs text-white dark:bg-slate-800">
                {stepIndex + 1}
              </span>
              <h2 className="text-xl font-semibold tracking-[-0.03em] text-foreground">{step.title}</h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.description}</p>
            {step.code && (
              <pre className="mt-5 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-6 text-slate-100">
                <code>{step.code}</code>
              </pre>
            )}
          </li>
        ))}
      </ol>
      <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-4">
          {previous && (
            <Link href={`/guide/${previous.slug}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="size-4" />
              {previous.title}
            </Link>
          )}
          {next && (
            <Link href={`/guide/${next.slug}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              {next.title}
              <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
        <a
          href={chapter.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-sky-700 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200"
        >
          Chapitre complet sur GitHub
          <ArrowUpRight className="size-4" />
        </a>
      </div>
    </article>
  );
}

export default function ChapterPage(props: { params: Promise<{ chapter: string }> }) {
  return (
    <SitePage>
      <Suspense fallback={<div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">Chargement…</div>}>
        <ChapterDetails params={props.params} />
      </Suspense>
    </SitePage>
  );
}
