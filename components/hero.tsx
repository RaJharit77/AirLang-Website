"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { GitHubIcon } from "@/components/brand";
import { CodePlayground } from "@/components/code-playground";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  return (
    <section id="top" className="relative overflow-hidden border-b border-border dark:bg-slate-950">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 dark:opacity-30 bg-[radial-gradient(circle_at_top_left,rgba(186,230,253,0.65),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(199,210,254,0.45),transparent_38%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.35] dark:opacity-20 [background-image:linear-gradient(to_right,rgba(100,116,139,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(100,116,139,0.12)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-32">
        <div>
          <motion.div {...reveal(0)}>
            <Badge variant="outline" className="h-7 rounded-full border-sky-200 bg-card/70 px-3 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300">
              <Sparkles />
              AirLang 2.1.0 · stable
            </Badge>
          </motion.div>
          <motion.h1
            {...reveal(0.08)}
            className="mt-6 max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.065em] text-foreground sm:text-6xl lg:text-7xl"
          >
            Simple comme respirer.
            <br />
            <span className="text-sky-600 dark:text-sky-400">Léger comme l&apos;air.</span>
          </motion.h1>
          <motion.p {...reveal(0.16)} className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
            AirLang est un langage lisible, à typage progressif, qui se compile en C puis en binaire natif.
            Moins de friction, plus de clarté.
          </motion.p>
          <motion.div {...reveal(0.24)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#installation"
              className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}
            >
              Installer AirLang
              <ArrowRight />
            </a>
            <a
              href="https://github.com/RaJharit77/AirLang"
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-full border-border bg-card/70 px-6 text-base hover:bg-card",
              )}
            >
              <GitHubIcon />
              Voir le projet
            </a>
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
