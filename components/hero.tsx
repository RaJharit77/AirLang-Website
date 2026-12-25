"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { AmbientBackground } from "@/components/ambient-background";
import { CodePlayground } from "@/components/code-playground";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { languageVersions } from "@/lib/language-versions";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-border dark:bg-slate-950">
      <AmbientBackground />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-32">
        <div>
          <motion.div {...reveal(0)}>
            <Badge variant="outline" className="h-7 rounded-full border-sky-200 bg-card/70 px-3 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300">
              <Sparkles />
              AirLang {languageVersions[0].label} · stable
            </Badge>
          </motion.div>
          <motion.h1
            {...reveal(0.08)}
            className="mt-6 max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.065em] text-foreground sm:text-6xl lg:text-7xl"
          >
            Simple comme respirer.
            <br />
            <span className="bg-gradient-to-r from-sky-600 via-indigo-500 to-sky-400 bg-clip-text text-transparent dark:from-sky-400 dark:via-indigo-300 dark:to-sky-200">
              Léger comme l&apos;air.
            </span>
          </motion.h1>
          <motion.p {...reveal(0.16)} className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
            AirLang est un langage lisible, à typage progressif, qui se compile en C puis en binaire natif.
            Découvrez le guide pas à pas et installez-le en une commande.
          </motion.p>
          <motion.div {...reveal(0.24)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/installation"
              className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}
            >
              Installer AirLang
              <ArrowRight />
            </Link>
            <Link
              href="/guide"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-full border-border bg-card/70 px-6 text-base hover:bg-card",
              )}
            >
              <BookOpen />
              Lire le guide
            </Link>
          </motion.div>
          <motion.div {...reveal(0.32)} className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Compilateur Rust
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-sky-500" />
              Runtime C
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-indigo-500" />
              Open source
            </span>
          </motion.div>
        </div>
        <motion.div {...reveal(0.18)} className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-sky-200/70 via-card to-indigo-200/60 blur-2xl"
          />
          <CodePlayground />
        </motion.div>
      </div>
    </section>
  );
}
