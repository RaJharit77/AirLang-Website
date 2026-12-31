import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { SitePage } from "@/components/site-page";
import { Badge } from "@/components/ui/badge";
import { getGuideChapters } from "@/lib/airlang";

export const metadata: Metadata = {
  title: "Guide pas à pas d’AirLang",
};

export default async function GuidePage() {
  const guideChapters = await getGuideChapters();

  return (
    <SitePage>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <Badge variant="outline" className="border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300">
            <BookOpen />
            Documentation
          </Badge>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl">
            Apprendre AirLang pas à pas
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            {guideChapters.length} chapitres courts pour découvrir le langage, avec des exemples et les liens vers la documentation source.
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-gradient-to-r from-sky-50 to-indigo-50 p-6 dark:from-sky-950/40 dark:to-indigo-950/40 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-[-0.03em] text-foreground">Commencez par l’installation</h2>
            <p className="mt-1 text-sm text-muted-foreground">Script Linux/macOS ou PowerShell pour installer air, wind et gust, avec blast optionnel pour [optional], sans Git ni Rust.</p>
          </div>
          <Link
            href="/installation"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
          >
            Installer AirLang
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {guideChapters.map((chapter) => (
            <Link
              key={chapter.slug}
              href={`/guide/${chapter.slug}`}
              className="group flex gap-4 rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-slate-900/60"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-950 font-mono text-sm text-white dark:bg-slate-800">
                {String(chapter.number).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="flex items-center justify-between gap-3">
                  <span className="text-lg font-semibold tracking-[-0.03em] text-foreground">{chapter.title}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-2 block text-sm leading-6 text-muted-foreground">{chapter.summary}</span>
              </span>
            </Link>
          ))}
        </div>
        <a
          href="https://github.com/RaJharit77/AirLang/blob/main/docs/guide/README.md"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-sky-700 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200"
        >
          Consulter le guide complet sur GitHub
          <ArrowUpRight className="size-4" />
        </a>
      </section>
    </SitePage>
  );
}
