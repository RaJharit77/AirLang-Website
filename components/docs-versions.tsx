"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const repository = "https://github.com/RaJharit77/AirLang";

const versions = [
  {
    id: "2.1",
    label: "2.1",
    status: "Version actuelle",
    title: "Guide et documentation de référence",
    description:
      "La documentation 2.1 ne change pas la syntaxe : elle ajoute un guide complet en dix chapitres, vérifié avec le compilateur.",
    highlights: [
      "Guide pas à pas en dix chapitres",
      "Spécification et bibliothèque standard",
      "Aucun changement de langage",
    ],
    links: [
      { label: "Guide actuel", href: `${repository}/blob/main/docs/guide/README.md` },
      { label: "Spécification", href: `${repository}/blob/main/docs/spec.md` },
      { label: "Bibliothèque standard", href: `${repository}/tree/main/docs/stdlib` },
    ],
  },
  {
    id: "2.0",
    label: "2.0",
    status: "Compilateur Rust",
    title: "La réécriture du compilateur",
    description:
      "La CLI air passe à Rust, avec les mêmes programmes valides et la même sémantique que la 1.x.",
    highlights: [
      "air emit-c pour afficher le C généré",
      "air test et air version",
      "Compatibilité 1.x conservée",
    ],
    links: [
      { label: "Changelog 2.0", href: `${repository}/blob/main/CHANGELOG.md` },
      { label: "Syntaxe gelée", href: `${repository}/blob/main/docs/syntax-freeze.md` },
    ],
  },
  {
    id: "1.0",
    label: "1.0",
    status: "Syntaxe gelée",
    title: "La stabilité de la 1.x",
    description:
      "La syntaxe 1.0 est gelée : les corrections ultérieures préservent les programmes valides et les messages d’erreur restent lisibles.",
    highlights: [
      "Extension VS Code pour les fichiers .air",
      "Tests de non-régression et fuzzing",
      "Politique de compatibilité 1.x",
    ],
    links: [
      { label: "Politique de compatibilité", href: `${repository}/blob/main/docs/syntax-freeze.md` },
      { label: "Changelog 1.0", href: `${repository}/blob/main/CHANGELOG.md` },
    ],
  },
  {
    id: "0.1",
    label: "0.1",
    status: "Archive",
    title: "L’ancienne spécification",
    description:
      "Archive historique à consulter pour comprendre les idées initiales, pas comme référence pour écrire du code actuel.",
    highlights: [
      "Spécification historique",
      "Idées abandonnées signalées",
      "À ne pas utiliser comme référence actuelle",
    ],
    links: [
      { label: "Archive v0.1", href: `${repository}/blob/main/docs/archive/spec_v0.1.md` },
      { label: "Archive du modèle", href: `${repository}/blob/main/docs/archive/spec_model.md` },
    ],
  },
] as const;

export function DocsVersions() {
  const [activeId, setActiveId] = useState<(typeof versions)[number]["id"]>("2.1");
  const active = versions.find((version) => version.id === activeId) ?? versions[0];
  const panelId = `docs-panel-${active.id}`;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Versions de la documentation">
        {versions.map((version) => (
          <button
            key={version.id}
            id={`docs-tab-${version.id}`}
            type="button"
            role="tab"
            aria-selected={active.id === version.id}
            aria-controls={`docs-panel-${version.id}`}
            onClick={() => setActiveId(version.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active.id === version.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-slate-400 hover:text-foreground dark:hover:border-slate-600",
            )}
          >
            {version.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active.id}
          id={panelId}
          role="tabpanel"
          aria-labelledby={`docs-tab-${active.id}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <Badge variant="outline" className="border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300">
                {active.status}
              </Badge>
              <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-foreground">
                {active.title}
              </h3>
            </div>
            <span className="font-mono text-sm text-slate-400">v{active.label}</span>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">{active.description}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {active.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-2">
            {active.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 rounded-full")}
              >
                {link.label}
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
