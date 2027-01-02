import {
  ArrowUpRight,
  BookOpen,
  FileCode,
  GitBranch,
  Layers,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { connection } from "next/server";
import Image from "next/image";
import { AirLangLogo, GitHubIcon } from "@/components/brand";
import { getWebsiteRelease } from "@/lib/github-release";
import { getLatestLabel } from "@/lib/airlang";

type FooterLink = {
  href: string;
  label: string;
  external?: boolean;
};

const footerGroups: { title: string; icon: LucideIcon; links: FooterLink[] }[] = [
  {
    title: "Langage",
    icon: Wind,
    links: [
      { href: "/versions", label: "Versions" },
      { href: "/lts", label: "AirLang LTS" },
      { href: "/guide", label: "Guide pas à pas" },
      { href: "/reference", label: "Référence" },
      { href: "/installation", label: "Installation" },
      { href: "/#philosophie", label: "Philosophie" },
      { href: "/#prerequis", label: "Prérequis" },
    ],
  },
  {
    title: "Documentation",
    icon: BookOpen,
    links: [
      { href: "/#documentation", label: "Documentation" },
      {
        href: "https://github.com/RaJharit77/AirLang/blob/main/docs/guide/README.md",
        label: "Guide",
        external: true,
      },
      {
        href: "https://github.com/RaJharit77/AirLang/blob/main/docs/spec.md",
        label: "Spécification",
        external: true,
      },
    ],
  },
  {
    title: "Ressources",
    icon: GitBranch,
    links: [
      { href: "https://github.com/RaJharit77/AirLang", label: "GitHub", external: true },
      { href: "https://airlang-official-website.vercel.app", label: "Site Vercel", external: true },
      { href: "https://github.com/RaJharit77/AirLang-Website/blob/main/CHANGELOG.md", label: "Changelog du site", external: true },
      { href: "/#installation", label: "Installer" },
    ],
  },
];

const siteCreationYear = 2026;

async function getCopyrightYears() {
  await connection();
  const currentYear = new Date().getFullYear();
  return currentYear > siteCreationYear
    ? `${siteCreationYear} - ${currentYear}`
    : `${siteCreationYear}`;
}

export async function SiteFooter() {
  const [websiteRelease, latest, copyrightYears] = await Promise.all([
    getWebsiteRelease(),
    getLatestLabel(),
    getCopyrightYears(),
  ]);

  return (
    <footer className="relative overflow-hidden border-t border-border/70 bg-card">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-500/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full bg-sky-500/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1.9fr]">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <AirLangLogo className="size-10" />
              <span className="text-lg font-semibold tracking-[-0.04em] text-foreground">AirLang</span>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              Simple comme respirer. Léger comme l’air.
            </p>
            <a
              href="https://github.com/RaJharit77"
              target="_blank"
              rel="noreferrer"
              className="group flex max-w-sm items-center gap-3 rounded-xl border border-border bg-background/60 p-3 transition-colors hover:border-sky-500/50 hover:bg-background"
            >
              <Image
                src="https://github.com/RaJharit77.png"
                alt="Photo de profil GitHub de RaJharit77"
                width={48}
                height={48}
                className="size-12 rounded-full"
                unoptimized
              />
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Créateur d’AirLang
                </span>
                <span className="mt-1 block text-sm font-semibold text-foreground">RaJharit77</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">Voir le profil GitHub</span>
              </span>
              <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-sky-600 dark:group-hover:text-sky-400" />
            </a>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-muted-foreground">
                <span className="size-2 rounded-full bg-emerald-500" />
                Open source · AirLang {latest}
              </div>
              <a
                href={websiteRelease.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <GitBranch className="size-3.5" />
                Site {websiteRelease.version}
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
          <nav aria-label="Navigation du footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div key={group.title}>
                  <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
                    <Icon className="size-4 text-sky-600 dark:text-sky-400" />
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noreferrer" : undefined}
                          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                          {link.external && (
                            <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-5 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {copyrightYears} AirLang · Conçu pour la lisibilité.
          </p>
          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <a
              href="https://github.com/RaJharit77/AirLang"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <GitHubIcon />
              GitHub
            </a>
            <a
              href="https://github.com/RaJharit77/AirLang/blob/main/docs/spec.md"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <FileCode className="size-4" />
              Spécification
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Layers className="size-4" />
              Haut de page
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
