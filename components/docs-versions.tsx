"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { languageVersions } from "@/lib/language-versions";
import { cn } from "@/lib/utils";

export function DocsVersions() {
  const [activeId, setActiveId] = useState(languageVersions[0].id);
  const active = languageVersions.find((version) => version.id === activeId) ?? languageVersions[0];
  const panelId = `docs-panel-${active.id}`;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Versions de la documentation">
        {languageVersions.map((version) => (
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
            <Link
              href={`/versions/${active.id}`}
              className={cn(buttonVariants({ variant: "default", size: "sm" }), "h-9 rounded-full")}
            >
              Voir la version
              <ArrowUpRight />
            </Link>
            {active.releaseUrl && (
              <a
                href={active.releaseUrl}
                target="_blank"
                rel="noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 rounded-full")}
              >
                Release GitHub
                <ArrowUpRight />
              </a>
            )}
            <a
              href={active.tagUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 rounded-full")}
            >
              Code source
              <ArrowUpRight />
            </a>
          </div>
          <Link href="/versions" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200">
            Toutes les versions
            <ArrowUpRight className="size-4" />
          </Link>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
