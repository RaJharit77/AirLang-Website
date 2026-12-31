import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, Code, Terminal } from "lucide-react";
import { SitePage } from "@/components/site-page";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ltsExamples, ltsPolicy } from "@/lib/lts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "AirLang LTS",
  description: "Compatibilité longue durée, syntaxe stable et exemples AirLang vérifiés.",
};

export default function LtsPage() {
  return (
    <SitePage>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-3xl">
          <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
            <Check />
            AirLang LTS · compatibilité 1.x
          </Badge>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl">
            Stabilité sans complexité.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Une ligne de versions longue durée pour apprendre, construire et maintenir des programmes AirLang sans migration forcée.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {ltsPolicy.map((item) => (
            <article key={item.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <Check className="size-5 text-emerald-600" />
              <h2 className="mt-4 text-lg font-semibold tracking-[-0.03em]">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <div className="flex items-center gap-2">
            <Code className="size-5 text-sky-600" />
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">Exemples LTS</h2>
          </div>
          {ltsExamples.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">Les exemples sont en cours d’ajout.</p>
          ) : (
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {ltsExamples.map((example) => (
                <article key={example.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <Badge variant="outline">{example.level}</Badge>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em]">{example.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{example.description}</p>
                  <div className="mt-4 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                    <Terminal className="size-4" />
                    {example.filename}
                  </div>
                  <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs leading-6 text-slate-100">
                    <code>{example.code}</code>
                  </pre>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/guide" className={cn(buttonVariants(), "rounded-full")}>
            <BookOpen />
            Commencer le guide
          </Link>
          <Link href="/installation" className={cn(buttonVariants({ variant: "outline" }), "rounded-full")}>
            Installer AirLang
            <ArrowRight />
          </Link>
        </div>
      </section>
    </SitePage>
  );
}
