import {
  ArrowRight,
  BookOpen,
  Check,
  Code,
  Cpu,
  FileCode,
  GitBranch,
  Layers,
  Package,
  Shield,
  Terminal,
  TestTube,
  Type,
  Wind,
} from "lucide-react";
import { AirLangLogo, GitHubIcon } from "@/components/brand";
import { DocsVersions } from "@/components/docs-versions";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { ScrollPipeline } from "@/components/scroll-pipeline";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stats = [
  { value: "2.1.0", label: "version stable" },
  { value: ".air", label: "fichiers sources" },
  { value: "C → natif", label: "chaîne de compilation" },
  { value: "100 %", label: "open source" },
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
    title: "Rust 2021+ et Cargo",
    description: "Pour compiler la CLI air depuis les sources.",
  },
  {
    icon: Cpu,
    title: "gcc ou clang",
    description: "Pour générer et lier le binaire natif.",
  },
  {
    icon: GitBranch,
    title: "Git",
    description: "Pour cloner le dépôt et récupérer les sources.",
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

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <section className="border-b border-slate-200/70 bg-white" aria-label="AirLang en bref">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 py-8 sm:px-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border-slate-200 px-4 py-5 first:pl-0 last:pr-0 odd:border-r lg:border-r lg:last:border-r-0">
                <div className="text-2xl font-semibold tracking-[-0.04em] text-slate-950">{stat.value}</div>
                <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>
        <section id="langage" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Badge variant="outline" className="border-sky-200 bg-sky-50 text-sky-700">
                  <Wind />
                  Le langage
                </Badge>
                <h2 className="mt-5 max-w-2xl text-3xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-4xl">
                  Un langage complet, pas une usine à gaz.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-slate-600">
                Assez de structure pour grandir, assez de souplesse pour rester agréable au quotidien.
              </p>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="gap-0 bg-white/70 py-0 ring-slate-200 transition-shadow hover:shadow-lg hover:shadow-slate-200/60">
                  <CardHeader className="gap-4 p-6">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-slate-950 text-white">
                      <feature.icon className="size-5" />
                    </div>
                    <div className="space-y-2">
                      <CardTitle className="text-lg text-slate-950">{feature.title}</CardTitle>
                      <CardDescription className="leading-6">{feature.description}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>
        <section id="documentation" className="scroll-mt-20 border-y border-slate-200/70 bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <Badge variant="outline" className="border-sky-200 bg-sky-50 text-sky-700">
                <BookOpen />
                Documentation
              </Badge>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-4xl">
                Les versions, sans se perdre.
              </h2>
              <p className="mt-4 max-w-md leading-7 text-slate-600">
                Consultez la documentation actuelle, les changements de la 2.0, la stabilité de la 1.x et les archives.
              </p>
              <Badge variant="outline" className="mt-6 border-emerald-200 bg-emerald-50 text-emerald-700">
                Nouveauté du site · sélecteur interactif
              </Badge>
            </div>
            <DocsVersions />
          </div>
        </section>
        <section id="philosophie" className="scroll-mt-20 border-y border-slate-200/70 bg-sky-50/60 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <Badge variant="outline" className="border-sky-200 bg-white text-sky-700">
                Philosophie
              </Badge>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-4xl">
                Trois règles pour rester out of your way.
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                AirLang privilégie la lisibilité et les garde-fous explicites, sans vous noyer dans la syntaxe.
              </p>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {principles.map((principle) => (
                <div key={principle.number} className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm">
                  <div className="font-mono text-xs font-medium text-sky-600">{principle.number}</div>
                  <h3 className="mt-8 text-lg font-medium text-slate-950">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{principle.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="prerequis" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <Badge variant="outline" className="border-slate-200 bg-white text-slate-600">
                <Terminal />
                Prérequis & CLI
              </Badge>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-4xl">
                Tout ce qu’il faut pour écrire en AirLang.
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Les outils nécessaires, les formats de fichiers et les commandes du quotidien sont réunis ici.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {requirements.map((requirement) => (
                <div key={requirement.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <requirement.icon className="size-5 text-sky-600" />
                  <h3 className="mt-5 text-base font-medium text-slate-950">{requirement.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{requirement.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-lg font-medium text-slate-950">La CLI air</h3>
                <span className="font-mono text-xs text-slate-400">Commandes essentielles</span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {commands.map((command) => (
                  <div key={command.command} className="rounded-xl bg-slate-50 p-4">
                    <code className="font-mono text-sm font-medium text-sky-700">{command.command}</code>
                    <p className="mt-1 text-xs leading-5 text-slate-500">{command.description}</p>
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
              <Badge variant="outline" className="border-slate-200 bg-white text-slate-600">
                Questions fréquentes
              </Badge>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-4xl">
                Vous vous demandez peut-être.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
                Quelques réponses pour comprendre le projet avant d’écrire votre première ligne.
              </p>
              <a
                href="https://github.com/RaJharit77/AirLang/blob/main/docs/guide/README.md"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sky-700 hover:text-sky-900"
              >
                <BookOpen className="size-4" />
                Lire le guide pas à pas
                <ArrowRight className="size-4" />
              </a>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-2 shadow-sm">
              <Faq />
            </div>
          </div>
        </section>
        <section id="installation" className="scroll-mt-20 px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-white sm:px-12 sm:py-16">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
              <div>
                <Badge variant="outline" className="border-slate-700 text-slate-300">
                  <FileCode className="size-3.5" />
                  Prêt à commencer ?
                </Badge>
                <h2 className="mt-5 max-w-xl text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
                  Votre premier programme AirLang est tout proche.
                </h2>
                <p className="mt-4 max-w-lg leading-7 text-slate-400">
                  Clonez le projet, compilez le compilateur Rust et lancez votre premier fichier .air.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="https://github.com/RaJharit77/AirLang"
                    target="_blank"
                    rel="noreferrer"
                    className={cn(buttonVariants({ size: "lg" }), "h-11 rounded-full bg-white px-5 text-slate-950 hover:bg-slate-200")}
                  >
                    <GitHubIcon />
                    Voir sur GitHub
                  </a>
                  <a
                    href="https://github.com/RaJharit77/AirLang/blob/main/docs/guide/README.md"
                    target="_blank"
                    rel="noreferrer"
                    className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 rounded-full border-slate-700 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white")}
                  >
                    Documentation
                    <ArrowRight />
                  </a>
                </div>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/20 p-5 font-mono text-xs leading-7 sm:text-sm">
                <div className="mb-3 text-slate-500"># Installation</div>
                <div><span className="text-sky-400">$</span> git clone https://github.com/RaJharit77/AirLang.git</div>
                <div><span className="text-sky-400">$</span> cd AirLang/tools/air && cargo build --release</div>
                <div><span className="text-sky-400">$</span> air run examples/hello.air</div>
                <div className="mt-3 flex items-center gap-2 text-emerald-400">
                  <Check className="size-4" />
                  Bonjour, Monde !
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-200/70 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <AirLangLogo />
            <span className="hidden text-sm text-slate-500 sm:inline">Simple comme respirer. Léger comme l&apos;air.</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500">
            <a href="https://github.com/RaJharit77/AirLang" target="_blank" rel="noreferrer" className="hover:text-slate-950">
              GitHub
            </a>
            <a href="https://github.com/RaJharit77/AirLang/blob/main/docs/spec.md" target="_blank" rel="noreferrer" className="hover:text-slate-950">
              Spécification
            </a>
            <a href="#top" className="inline-flex items-center gap-1.5 hover:text-slate-950">
              <Layers className="size-4" />
              Haut de page
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
