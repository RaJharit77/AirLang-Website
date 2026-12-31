import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, Download, GitBranch, Package, Terminal, type LucideIcon } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { SitePage } from "@/components/site-page";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getInstallationMethods, getLatestLabel } from "@/lib/airlang";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Installer AirLang",
};

const methodIcons: Record<string, LucideIcon> = {
  wind: Package,
  blast: Package,
  gust: Download,
  scripts: Terminal,
  archive: Download,
  sources: GitBranch,
};

export default async function InstallationPage() {
  const [installationMethods, latest] = await Promise.all([getInstallationMethods(), getLatestLabel()]);

  return (
    <SitePage>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-3xl">
          <Badge variant="outline" className="border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300">
            <Terminal />
            AirLang {latest} · stable
          </Badge>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl">
            Installez AirLang en quelques secondes.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Installez air, wind et gust avec un script, et blast lorsqu’il est disponible, sans Git, Rust ni clone du dépôt. La compilation de vos programmes nécessite gcc ou clang, ou MinGW-w64 sous Windows.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {installationMethods.map((method) => {
            const Icon = methodIcons[method.id] ?? Package;
            return (
              <article key={method.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-slate-950 text-white dark:bg-slate-800">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h2 className="text-lg font-semibold tracking-[-0.03em] text-foreground">{method.title}</h2>
                    <p className="text-xs text-muted-foreground">{method.subtitle}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{method.description}</p>
                <div className="mt-5 space-y-2">
                  {method.commands.map((command) => (
                    <div key={command} className="relative">
                      <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 pr-12 text-xs leading-6 text-slate-100">
                        <code>{command}</code>
                      </pre>
                      <CopyButton value={command} className="absolute right-2 top-2 text-slate-400 hover:bg-white/10 hover:text-white" />
                    </div>
                  ))}
                </div>
                {method.href && (
                  <a
                    href={method.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-sky-700 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200"
                  >
                    {method.hrefLabel}
                    <ArrowRight className="size-4" />
                  </a>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-2">
              <Check className="size-5 text-emerald-600" />
              <h2 className="text-xl font-semibold tracking-[-0.03em] text-foreground">Vérifiez l’installation</h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Créez un fichier bonjour.air avec le programme ci-dessous, puis lancez-le avec air run.
            </p>
            <pre className="mt-5 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-6 text-slate-100">
              <code>{`nom = "Monde"
output "Bonjour, {nom} !"`}</code>
            </pre>
            <div className="relative mt-3">
              <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 pr-12 text-sm leading-6 text-slate-100">
                <code>{`air version
air run bonjour.air`}</code>
              </pre>
              <CopyButton value={'air version\nair run bonjour.air'} className="absolute right-2 top-2 text-slate-400 hover:bg-white/10 hover:text-white" />
            </div>
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-border bg-card p-6">
            <h2 className="text-xl font-semibold tracking-[-0.03em] text-foreground">Prêt à continuer ?</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Suivez le guide pas à pas pour écrire votre premier programme et découvrir les fonctionnalités du langage.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/guide/demarrer" className={cn(buttonVariants({ size: "sm" }), "h-9 rounded-full")}>
                <BookOpen />
                Commencer le guide
              </Link>
              <Link href="/versions" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 rounded-full")}>
                Voir les versions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SitePage>
  );
}
