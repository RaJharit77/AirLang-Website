import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { SitePage } from "@/components/site-page";
import { Badge } from "@/components/ui/badge";
import { VersionBadges } from "@/components/version-badges";
import { getVersions } from "@/lib/airlang";

export const metadata: Metadata = {
  title: "Évolution du langage AirLang",
};

export default async function VersionsPage() {
  const versions = await getVersions();
  const majors = [...new Set(versions.map((version) => version.label.split(".")[0]))];

  return (
    <SitePage>
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <Badge variant="outline" className="border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300">
          <GitBranch />
          {versions.length} versions
        </Badge>
        <h1 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl">
          Toute l’évolution d’AirLang
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          De la {versions.at(-1)?.label} à la {versions[0].label} : ce que chaque version apporte, et ce qu’elle
          peut changer pour votre code.
        </p>
        <nav className="mt-6 flex gap-2" aria-label="Séries de versions">
          {majors.map((major) => (
            <a key={major} href={`#serie-${major}`} className="rounded-full border border-border bg-card px-4 py-1.5 text-sm">
              {major}.x
            </a>
          ))}
        </nav>

        {majors.map((major) => (
          <div key={major} id={`serie-${major}`} className="scroll-mt-24">
            <h2 className="mt-14 text-2xl font-semibold tracking-[-0.03em] text-foreground">Série {major}.x</h2>
            <ol className="mt-6 space-y-6 border-l border-border pl-6">
              {versions.filter((version) => version.label.startsWith(`${major}.`)).map((version) => (
                <li key={version.id} className="air-card-item relative rounded-2xl border border-border bg-card p-6">
                  <span aria-hidden="true" className="absolute top-7 -left-[29px] size-2.5 rounded-full bg-sky-500" />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-mono text-lg font-semibold text-foreground">{version.label}</h3>
                    <VersionBadges version={version} />
                  </div>
                  {version.publishedAt && <p className="mt-1 text-xs text-muted-foreground">Publiée le {version.publishedAt}</p>}
                  <p className="mt-3 text-sm leading-6 text-foreground">{version.summary}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
                    {version.highlights.filter((item) => item !== version.summary).map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <Link href={`/versions/${version.id}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 dark:text-sky-300">
                    Détails de la {version.label}
                    <ArrowUpRight className="size-4" />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>
    </SitePage>
  );
}
