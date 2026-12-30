import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { SitePage } from "@/components/site-page";
import { Badge } from "@/components/ui/badge";
import { languageVersions } from "@/lib/language-versions";

export const metadata: Metadata = {
  title: "Versions du langage AirLang",
};

export default function VersionsPage() {
  return (
    <SitePage>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <Badge variant="outline" className="border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300">
            <GitBranch />
            Référentiel GitHub
          </Badge>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl">
            Toutes les versions d’AirLang
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Les tags et releases du repo AirLang, du correctif 1.x à la version actuelle {languageVersions[0].label}.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {languageVersions.map((version, index) => (
            <Link
              key={version.id}
              href={`/versions/${version.id}`}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-slate-900/60"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-sm text-sky-600 dark:text-sky-400">{version.id}</span>
                {index === 0 ? (
                  <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                    Latest
                  </Badge>
                ) : (
                  <span className="text-xs text-muted-foreground">{version.status}</span>
                )}
              </div>
              <h2 className="mt-4 text-lg font-semibold tracking-[-0.03em] text-foreground">
                {version.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                {version.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                Voir la version
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </SitePage>
  );
}
