"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AirLangLogo, GitHubIcon } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#langage", label: "Langage" },
  { href: "/installation", label: "Installation" },
  { href: "/versions", label: "Versions" },
  { href: "/lts", label: "LTS" },
  { href: "/guide", label: "Guide" },
  { href: "/reference", label: "Référence" },
  { href: "/#prerequis", label: "Prérequis" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" as const }}
      className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="AirLang, retour à l’accueil">
          <AirLangLogo className="size-9" />
        </Link>
        <nav className="hidden items-center gap-5 md:flex" aria-label="Navigation principale">
          {links.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.2 }}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </motion.a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden items-center gap-2 md:flex">
            <a
              href="https://github.com/RaJharit77/AirLang"
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "h-9 rounded-full px-3")}
            >
              <GitHubIcon />
              GitHub
            </a>
            <Link
              href="/installation"
              className={cn(buttonVariants({ size: "sm" }), "h-9 rounded-full px-4")}
            >
              Installer
              <ArrowUpRight />
            </Link>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-10 md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4" aria-label="Navigation mobile">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/installation"
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ size: "sm" }), "mt-2 h-10 rounded-full")}
              >
                Installer AirLang
                <ArrowUpRight />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
