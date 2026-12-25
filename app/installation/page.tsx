import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, Download, GitBranch, Package, Terminal, type LucideIcon } from "lucide-react";
import { SitePage } from "@/components/site-page";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { languageVersions } from "@/lib/language-versions";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Installer AirLang",
};

type InstallationMethod = {
  id: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
  commands: string[];
  href?: string;
  hrefLabel?: string;
};

const methods: InstallationMethod[] = [
  {
    id: "cargo",
    icon: Package,
    title: "Cargo",
    subtitle: "Tous OS · façon Rust",
    description: "Installe le binaire autonome avec Rust. Le runtime, la stdlib et les paquets sont extraits dans ~/.airlang au premier lancement.",
    commands: [`cargo install --git https://github.com/RaJharit77/AirLang air`],
  },
  {
    id: "scripts",
    icon: Terminal,
    title: "Scripts d’installation",
    subtitle: "Linux, macOS et Windows",
    description: "Les scripts utilisent les binaires précompilés des releases et ajoutent air au PATH. Ils installent aussi l’extension VS Code si code est détecté.",
    commands: [
      `curl -fsSL https://raw.githubusercontent.com/RaJharit77/AirLang/main/install.sh | sh`,
      `iwr https://raw.githubusercontent.com/RaJharit77/AirLang/main/install.ps1 | iex`,
    ],
  },
  {
    id: "archive",
    icon: Download,
    title: "Archive précompilée",
    subtitle: "Sans script",
    description: "Téléchargez l’archive de votre plateforme depuis les releases, décompressez-la et gardez les dossiers runtime, stdlib et packages ensemble.",
    commands: [`export PATH="$PWD/airlang-linux-x86_64/bin:$PATH"`],
    href: "https://github.com/RaJharit77/AirLang/releases/latest",
    hrefLabel: "Voir les releases",
  },
  {
    id: "sources",
    icon: GitBranch,
    title: "Depuis les sources",
    subtitle: "Contributeurs",
    description: "Clonez le repository et compilez le compilateur Rust. Git et Rust sont nécessaires.",
    commands: [
      `git clone https://github.com/RaJharit77/AirLang.git && cd AirLang`,
      `cd compiler && cargo build --release && cd ..`,
      `export PATH="$PWD/compiler/target/release:$PATH"`,
    ],
  },
];

export default function InstallationPage() {
  return (
    <SitePage>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-3xl">
          <Badge variant="outline" className="border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300">
            <Terminal />
            AirLang {languageVersions[0].label} · stable
          </Badge>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl">
            Installez AirLang en quelques secondes.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Choisissez votre méthode d’installation. La compilation de vos programmes nécessite gcc ou clang, ou MinGW-w64 sous Windows.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {methods.map((method) => {
            const Icon = method.icon;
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
                    <pre key={command} className="overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs leading-6 text-slate-100">
                      <code>{command}</code>
                    </pre>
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
print("Bonjour, {nom} !")`}</code>
            </pre>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-6 text-slate-100">
              <code>{`air version
air run bonjour.air`}</code>
            </pre>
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
