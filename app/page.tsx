import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  Code,
  Cpu,
  FileCode,
  GitBranch,
  Package,
  Shield,
  Terminal,
  TestTube,
  Type,
  Wind,
} from "lucide-react";
import { AmbientBackground } from "@/components/ambient-background";
import { CopyButton } from "@/components/copy-button";
import { DocsVersions } from "@/components/docs-versions";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { ScrollPipeline } from "@/components/scroll-pipeline";
import { SitePage } from "@/components/site-page";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { getVersions } from "@/lib/airlang";

const stats = [
  { value: ".air", label: "fichiers sources" },
  { value: "C → natif", label: "chaîne de compilation" },
  { value: "100 %", label: "open source" },
];

const quickStart = [
  {
    icon: Terminal,
    title: "Installez AirLang",
    description: "Installez air, wind et gust, ainsi que blast pour les dépendances optionnelles, sans Git, Rust ni clone du dépôt.",
    href: "/installation",
    label: "Voir l’installation",
  },
  {
    icon: BookOpen,
    title: "Suivez le guide",
    description: "Apprenez la syntaxe pas à pas avec des exemples et des explications claires.",
    href: "/guide/demarrer",
    label: "Commencer le guide",
  },
  {
    icon: GitBranch,
    title: "Explorez les versions",
    description: "Consultez toutes les releases et tous les tags du langage AirLang.",
    href: "/versions",
    label: "Voir les versions",
  },
];

const features = [
  {
    icon: Type,
    title: "Typage progressif",
    description: "Commencez simplement, puis ajoutez des annotations quand vous en avez besoin.",
  },
  {
    icon: Code,
    title: "Blueprints & traits",
    description: "Modélisez vos données avec héritage, méthodes et types abstraits.",
  },
  {
    icon: Shield,
    title: "Erreurs pour les humains",
    description: "Fichier, ligne, colonne, extrait de code et une piste de correction.",
  },
  {
    icon: Package,
    title: "Modules & stdlib",
    description: "Importez vos modules et profitez de io, math, string et list.",
  },
  {
    icon: TestTube,
    title: "Tests intégrés",
    description: "Assertions, air test et formatage pour garder le cap dans la CI.",
  },
  {
    icon: Terminal,
    title: "CLI complète",
    description: "run, check, build, emit-c, fmt et repl dans un seul outil air.",
  },
];

const principles = [
  {
    number: "01",
    title: "Aucune conversion implicite",
    description: "Une chaîne et un entier ne se mélangent pas silencieusement. Dites ce que vous voulez écrire.",
  },
  {
    number: "02",
    title: "null ne traverse jamais un test",
    description: "Une valeur optionnelle est utilisée après avoir vérifié sa présence, pas au hasard.",
  },
  {
    number: "03",
    title: "Des erreurs lisibles",
    description: "Le compilateur vous montre le problème et vous aide à le corriger.",
  },
];

const requirements = [
  {
    icon: Package,
    title: "Binaires précompilés",
    description: "air, wind et gust installés sans Rust ni Cargo, avec blast optionnel pour [optional].",
  },
  {
    icon: Cpu,
    title: "gcc ou clang",
    description: "Pour générer et lier le binaire natif.",
  },
  {
    icon: GitBranch,
    title: "Aucun clone",
    description: "Git n’est pas nécessaire pour installer AirLang.",
  },
  {
    icon: FileCode,
    title: "Fichiers .air",
    description: "Le format source des programmes AirLang.",
  },
];

const commands = [
  { command: "air run", description: "compiler et exécuter" },
  { command: "air check", description: "vérifier sans compiler" },
  { command: "air build", description: "produire un binaire" },
  { command: "air emit-c", description: "afficher le C généré" },
  { command: "air test", description: "lancer les tests" },
  { command: "air fmt", description: "formater le code" },
  { command: "air repl", description: "explorer interactivement" },
];

const linuxInstallCommand = "curl -fsSL https://raw.githubusercontent.com/RaJharit77/AirLang/main/install.sh | sh";
const windowsInstallCommand = "iwr https://raw.githubusercontent.com/RaJharit77/AirLang/main/install.ps1 | iex";

export default async function Home() {
  const versions = await getVersions();
  const version = versions[0].label;

  return (
    <SitePage>
        <Hero version={version} />
        <section className="border-b border-border/70 bg-card/60" aria-label="Parcours de démarrage">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Badge variant="outline" className="border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300">
                  Parcours de démarrage
                </Badge>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-foreground sm:text-4xl">
                  De l’installation à votre premier programme.
                </h2>
              </div>
              <Link href="/guide" className="inline-flex items-center gap-2 text-sm font-medium text-sky-700 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200">
                Voir tout le guide
                <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {quickStart.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Link
                    key={step.title}
                    href={step.href}
                    className="group rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-slate-900/60"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-slate-950 text-white dark:bg-slate-800">
                        <Icon className="size-5" />
                      </span>
                      <span className="font-mono text-xs text-slate-400">0{index + 1}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold tracking-[-0.03em] text-foreground">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                      {step.label}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
        <section className="border-b border-border/70 bg-card" aria-label="AirLang en bref">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 py-8 sm:px-8 lg:grid-cols-4">
            {[{ value: version, label: "version stable" }, ...stats].map((stat) => (
              <div key={stat.label} className="border-border px-4 py-5 first:pl-0 last:pr-0 odd:border-r lg:border-r lg:last:border-r-0">
                <div className="text-2xl font-semibold tracking-[-0.04em] text-foreground">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>
        <section id="langage" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Badge variant="outline" className="border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300">
                  <Wind />
                  Le langage
                </Badge>
                <h2 className="mt-5 max-w-2xl text-3xl font-semibold tracking-[-0.045em] text-foreground sm:text-4xl">
                  Un langage complet, pas une usine à gaz.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                Assez de structure pour grandir, assez de souplesse pour rester agréable au quotidien.
              </p>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="gap-0 bg-card/70 py-0 ring-slate-200 dark:ring-slate-700 transition-shadow hover:shadow-lg hover:shadow-slate-200/60">
                  <CardHeader className="gap-4 p-6">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-slate-950 text-white">
                      <feature.icon className="size-5" />
                    </div>
                    <div className="space-y-2">
                      <CardTitle className="text-lg text-foreground">{feature.title}</CardTitle>
                      <CardDescription className="leading-6">{feature.description}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>
        <section id="documentation" className="scroll-mt-20 border-y border-border/70 bg-card py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <Badge variant="outline" className="border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300">
                <BookOpen />
                Documentation
              </Badge>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-foreground sm:text-4xl">
                Les versions, sans se perdre.
              </h2>
              <p className="mt-4 max-w-md leading-7 text-muted-foreground">
                Les six dernières versions, avec leurs nouveautés et leur compatibilité. L’historique complet est à un clic.
              </p>
              <Badge variant="outline" className="mt-6 border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                Mis à jour à chaque release
              </Badge>
            </div>
            <DocsVersions versions={versions.slice(0, 6)} />
          </div>
        </section>
        <section id="philosophie" className="scroll-mt-20 border-y border-border/70 bg-slate-100 dark:bg-slate-950 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <Badge variant="outline" className="border-sky-200 dark:border-sky-800 bg-card text-sky-700 dark:text-sky-300">
                Philosophie
              </Badge>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-foreground sm:text-4xl">
                Trois règles pour rester out of your way.
              </h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                AirLang privilégie la lisibilité et les garde-fous explicites, sans vous noyer dans la syntaxe.
              </p>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {principles.map((principle) => (
                <div key={principle.number} className="rounded-2xl border border-sky-100 dark:border-sky-900 bg-card p-6 shadow-sm">
                  <div className="font-mono text-xs font-medium text-sky-600 dark:text-sky-400">{principle.number}</div>
                  <h3 className="mt-8 text-lg font-medium text-foreground">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{principle.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="prerequis" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <Badge variant="outline" className="border-border bg-card text-muted-foreground">
                <Terminal />
                Prérequis & CLI
              </Badge>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-foreground sm:text-4xl">
                Tout ce qu’il faut pour écrire en AirLang.
              </h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                Les outils nécessaires, les formats de fichiers et les commandes du quotidien sont réunis ici.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {requirements.map((requirement) => (
                <div key={requirement.title} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <requirement.icon className="size-5 text-sky-600 dark:text-sky-400" />
                  <h3 className="mt-5 text-base font-medium text-foreground">{requirement.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{requirement.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-lg font-medium text-foreground">La CLI air</h3>
                <span className="font-mono text-xs text-slate-400">Commandes essentielles</span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {commands.map((command) => (
                  <div key={command.command} className="relative rounded-xl bg-slate-50 p-4 pr-12 dark:bg-slate-900">
                    <code className="font-mono text-sm font-medium text-sky-700 dark:text-sky-300">{command.command}</code>
                    <CopyButton value={command.command} className="absolute right-2 top-2" />
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">{command.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <ScrollPipeline />
        <section id="faq" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <Badge variant="outline" className="border-border bg-card text-muted-foreground">
                Questions fréquentes
              </Badge>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-foreground sm:text-4xl">
                Vous vous demandez peut-être.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
                Quelques réponses pour comprendre le projet avant d’écrire votre première ligne.
              </p>
              <a
                href="https://github.com/RaJharit77/AirLang/blob/main/docs/guide/README.md"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sky-700 dark:text-sky-300 hover:text-sky-900 dark:hover:text-sky-200"
              >
                <BookOpen className="size-4" />
                Lire le guide pas à pas
                <ArrowRight className="size-4" />
              </a>
            </div>
            <div className="rounded-2xl border border-border bg-card px-6 py-2 shadow-sm">
              <Faq />
            </div>
          </div>
        </section>
        <section className="border-b border-border/70 bg-emerald-50/60 px-5 py-12 dark:bg-emerald-950/20 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                <Check className="size-3.5" />
                AirLang LTS
              </Badge>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">Stabilité sans migration forcée.</h2>
              <p className="mt-3 leading-7 text-muted-foreground">
                Compatibilité 1.x, versions épinglables et exemples simple, moyen, complexe et annexe vérifiés.
              </p>
            </div>
            <Link href="/lts" className={cn(buttonVariants(), "h-10 rounded-full px-5")}>
              Découvrir LTS
              <ArrowRight />
            </Link>
          </div>
        </section>
        <section id="installation" className="scroll-mt-20 px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-white sm:px-12 sm:py-16">
            <AmbientBackground forceDark />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
              <div>
                <Badge variant="outline" className="border-slate-700 text-slate-300">
                  <FileCode className="size-3.5" />
                  Installation simplifiée
                </Badge>
                <h2 className="mt-5 max-w-xl text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
                  Installez AirLang en une commande.
                </h2>
                <p className="mt-4 max-w-lg leading-7 text-slate-400">
                  Un script Linux/macOS ou PowerShell installe air, wind et gust, avec blast optionnel pour les paquets [optional], sans Git, Rust ni clone, puis suivez le guide pas à pas.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/installation"
                    className={cn(buttonVariants({ size: "lg" }), "h-11 rounded-full bg-white px-5 text-slate-950 hover:bg-slate-200 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200")}
                  >
                    Voir les méthodes
                    <ArrowRight />
                  </Link>
                  <Link
                    href="/guide/demarrer"
                    className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 rounded-full border-slate-700 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white")}
                  >
                    <BookOpen />
                    Commencer le guide
                  </Link>
                </div>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/20 p-5 font-mono text-xs leading-7 sm:text-sm">
                <div className="mb-3 text-muted-foreground"># Installation rapide</div>
                <div className="flex items-center justify-between gap-3 text-slate-400">
                  <span>Linux/macOS</span>
                  <CopyButton value={linuxInstallCommand} label="Copier la commande Linux/macOS" className="text-slate-400 hover:bg-white/10 hover:text-white" />
                </div>
                <div className="break-all"><span className="text-sky-400">$</span> {linuxInstallCommand}</div>
                <div className="mt-3 flex items-center justify-between gap-3 text-slate-400">
                  <span>Windows (PowerShell)</span>
                  <CopyButton value={windowsInstallCommand} label="Copier la commande Windows PowerShell" className="text-slate-400 hover:bg-white/10 hover:text-white" />
                </div>
                <div className="break-all"><span className="text-sky-400">$</span> {windowsInstallCommand}</div>
                <div className="mt-3"><span className="text-sky-400">$</span> air run examples/hello.air</div>
                <div className="mt-3 flex items-center gap-2 text-emerald-400">
                  <Check className="size-4" />
                  Bonjour, Monde !
                </div>
              </div>
            </div>
          </div>
        </section>
    </SitePage>
  );
}
