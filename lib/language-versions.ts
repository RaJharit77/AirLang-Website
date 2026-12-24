export type LanguageVersion = {
  id: string;
  label: string;
  status: string;
  title: string;
  description: string;
  highlights: string[];
  tagUrl: string;
  releaseUrl?: string;
  publishedAt?: string;
};

const repository = "https://github.com/RaJharit77/AirLang";

export const languageVersions: LanguageVersion[] = [
  {
    id: "v2.6.0",
    label: "2.6.0",
    status: "Version actuelle",
    title: "AirLang 2.6",
    description:
      "Disposition professionnelle du repository, support des éditeurs et auto-hébergement.",
    highlights: [
      "Release GitHub la plus récente",
      "Support des éditeurs",
      "Auto-hébergement",
    ],
    tagUrl: `${repository}/tree/v2.6.0`,
    releaseUrl: `${repository}/releases/tag/v2.6.0`,
    publishedAt: "2026-12-24",
  },
  {
    id: "v2.5.0",
    label: "2.5.0",
    status: "Installation et releases",
    title: "AirLang 2.5",
    description:
      "Correction du workflow GitHub Actions et support de cargo install.",
    highlights: [
      "cargo install",
      "Workflow de release corrigé",
      "Release GitHub",
    ],
    tagUrl: `${repository}/tree/v2.5.0`,
    releaseUrl: `${repository}/releases/tag/v2.5.0`,
    publishedAt: "2026-12-24",
  },
  {
    id: "v2.4.0",
    label: "2.4.0",
    status: "Installation simplifiée",
    title: "AirLang 2.4",
    description:
      "Installation en une ligne sans cloner le dépôt sur Linux, macOS et Windows.",
    highlights: [
      "Installation en une ligne",
      "Linux, macOS et Windows",
      "Release GitHub",
    ],
    tagUrl: `${repository}/tree/v2.4.0`,
    releaseUrl: `${repository}/releases/tag/v2.4.0`,
    publishedAt: "2026-12-24",
  },
  {
    id: "v2.3.0",
    label: "2.3.0",
    status: "Gestionnaire de paquets",
    title: "AirLang 2.3",
    description:
      "Gestionnaire de paquets intégré avec air init, air add et air install, plus quatre paquets par défaut.",
    highlights: [
      "air init / add / install",
      "4 paquets par défaut",
      "Release GitHub",
    ],
    tagUrl: `${repository}/tree/v2.3.0`,
    releaseUrl: `${repository}/releases/tag/v2.3.0`,
    publishedAt: "2026-12-23",
  },
  {
    id: "v2.2.0",
    label: "2.2.0",
    status: "Tests Rust",
    title: "AirLang 2.2",
    description:
      "Tests du compilateur portés en Rust, sans Python dans build, test et CI.",
    highlights: [
      "Tests du compilateur en Rust",
      "Build, test et CI sans Python",
      "Release GitHub",
    ],
    tagUrl: `${repository}/tree/v2.2.0`,
    releaseUrl: `${repository}/releases/tag/v2.2.0`,
    publishedAt: "2026-12-22",
  },
  {
    id: "v2.1.0",
    label: "2.1.0",
    status: "Guide de référence",
    title: "Guide et documentation de référence",
    description:
      "La documentation 2.1 ne change pas la syntaxe : elle ajoute un guide complet en dix chapitres, vérifié avec le compilateur.",
    highlights: [
      "Guide pas à pas en dix chapitres",
      "Spécification et bibliothèque standard",
      "Aucun changement de langage",
    ],
    tagUrl: `${repository}/tree/v2.1.0`,
    releaseUrl: `${repository}/releases/tag/v2.1.0`,
    publishedAt: "2026-12-22",
  },
  {
    id: "v2.0.0",
    label: "2.0.0",
    status: "Compilateur Rust",
    title: "La réécriture du compilateur",
    description:
      "La CLI air passe à Rust, avec les mêmes programmes valides et la même sémantique que la 1.x.",
    highlights: [
      "air emit-c pour afficher le C généré",
      "air test et air version",
      "Compatibilité 1.x conservée",
    ],
    tagUrl: `${repository}/tree/v2.0.0`,
    releaseUrl: `${repository}/releases/tag/v2.0.0`,
    publishedAt: "2026-12-15",
  },
  {
    id: "v1.0.1",
    label: "1.0.1",
    status: "Tag 1.x",
    title: "Correctif 1.0.1",
    description:
      "Tag de correctif de la branche 1.x, disponible dans le repository GitHub.",
    highlights: [
      "Tag GitHub",
      "Branche 1.x",
      "Archive de version",
    ],
    tagUrl: `${repository}/tree/v1.0.1`,
  },
  {
    id: "v1.0.0",
    label: "1.0.0",
    status: "Syntaxe gelée",
    title: "La stabilité de la 1.x",
    description:
      "La syntaxe 1.0 est gelée : les corrections ultérieures préservent les programmes valides et les messages d’erreur restent lisibles.",
    highlights: [
      "Extension VS Code pour les fichiers .air",
      "Tests de non-régression et fuzzing",
      "Politique de compatibilité 1.x",
    ],
    tagUrl: `${repository}/tree/v1.0.0`,
    releaseUrl: `${repository}/releases/tag/v1.0.0`,
    publishedAt: "2026-12-03",
  },
];

export function getLanguageVersion(id: string) {
  return languageVersions.find((version) => version.id === id);
}
