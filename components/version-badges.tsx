import { Badge } from "@/components/ui/badge";
import type { LanguageVersion } from "@/lib/airlang";

const compatibility = {
  incompatible: { label: "Changements incompatibles", className: "border-rose-300 text-rose-700 dark:border-rose-800 dark:text-rose-300" },
  attention: { label: "Nouveaux mots réservés", className: "border-amber-300 text-amber-700 dark:border-amber-800 dark:text-amber-300" },
  compatible: { label: "Compatible", className: "border-emerald-300 text-emerald-700 dark:border-emerald-800 dark:text-emerald-300" },
  "non précisée": null,
};

export function VersionBadges({ version }: { version: LanguageVersion }) {
  const compat = compatibility[version.compatibility];
  return (
    <span className="flex flex-wrap items-center gap-2">
      <Badge variant="outline">{version.kind}</Badge>
      {compat && <Badge variant="outline" className={compat.className}>{compat.label}</Badge>}
    </span>
  );
}
