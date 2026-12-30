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

export const languageVersions: LanguageVersion[] = [
  {
    "id": "v2.12.0",
    "label": "2.12.0",
    "status": "Version actuelle",
    "title": "AirLang 2.12.0",
    "description": "ci: corriger les builds macOS de la release",
    "highlights": [
      "Release GitHub la plus récente",
      "Release GitHub",
      "Publié le 2026-12-30"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.12.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.12.0",
    "publishedAt": "2026-12-30"
  },
  {
    "id": "v2.11.0",
    "label": "2.11.0",
    "status": "Release GitHub",
    "title": "AirLang 2.11.0",
    "description": "ci: split the darwin release build into two runner pools",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-28"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.11.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.11.0",
    "publishedAt": "2026-12-28"
  },
  {
    "id": "v2.10.0",
    "label": "2.10.0",
    "status": "Release GitHub",
    "title": "AirLang 2.10.0",
    "description": "Release 2.10.0: echo replaces print as the way to display output",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-28"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.10.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.10.0",
    "publishedAt": "2026-12-28"
  },
  {
    "id": "v2.9.0",
    "label": "2.9.0",
    "status": "Release GitHub",
    "title": "AirLang 2.9.0",
    "description": "Add automatic documentation updates after CI",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-27"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.9.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.9.0",
    "publishedAt": "2026-12-27"
  },
  {
    "id": "v2.8.0",
    "label": "2.8.0",
    "status": "Release GitHub",
    "title": "AirLang 2.8.0",
    "description": "Release 2.8.0: clean one-command install, no dependencies, no git clone",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-26"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.8.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.8.0",
    "publishedAt": "2026-12-26"
  },
  {
    "id": "v2.7.0",
    "label": "2.7.0",
    "status": "Release GitHub",
    "title": "AirLang 2.7.0",
    "description": "Release 2.7.0: close the README \"not yet there\" items (time module, GC beyond Linux)",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-25"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.7.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.7.0",
    "publishedAt": "2026-12-25"
  },
  {
    "id": "v2.6.3",
    "label": "2.6.3",
    "status": "Release GitHub",
    "title": "AirLang 2.6.3",
    "description": "Release 2.6.3: publish only archive files in the release upload step",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-25"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.6.3",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.6.3",
    "publishedAt": "2026-12-25"
  },
  {
    "id": "v2.6.2",
    "label": "2.6.2",
    "status": "Release GitHub",
    "title": "AirLang 2.6.2",
    "description": "Release 2.6.1: fix release workflow rejected by invalid replace() expression",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-25"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.6.2",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.6.2",
    "publishedAt": "2026-12-25"
  },
  {
    "id": "v2.6.1",
    "label": "2.6.1",
    "status": "Release GitHub",
    "title": "AirLang 2.6.1",
    "description": "Release 2.6.1: fix macOS release jobs failing on runner shortage",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-25"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.6.1",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.6.1",
    "publishedAt": "2026-12-25"
  },
  {
    "id": "v2.6.0",
    "label": "2.6.0",
    "status": "Release GitHub",
    "title": "AirLang 2.6.0",
    "description": "Release 2.6.0: professional repository layout, editors support, self-hosting",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-24"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.6.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.6.0",
    "publishedAt": "2026-12-24"
  },
  {
    "id": "v2.5.0",
    "label": "2.5.0",
    "status": "Release GitHub",
    "title": "AirLang 2.5.0",
    "description": "Release 2.5.0: fix GitHub Actions release workflow, cargo install support",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-24"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.5.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.5.0",
    "publishedAt": "2026-12-24"
  },
  {
    "id": "v2.4.0",
    "label": "2.4.0",
    "status": "Release GitHub",
    "title": "AirLang 2.4.0",
    "description": "v2.4.0 : installation en une ligne sans cloner le dépôt (Linux, macOS, Windows)",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-24"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.4.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.4.0",
    "publishedAt": "2026-12-24"
  },
  {
    "id": "v2.3.0",
    "label": "2.3.0",
    "status": "Release GitHub",
    "title": "AirLang 2.3.0",
    "description": "Update README.md to include AirLang logo",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-23"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.3.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.3.0",
    "publishedAt": "2026-12-23"
  },
  {
    "id": "v2.2.0",
    "label": "2.2.0",
    "status": "Release GitHub",
    "title": "AirLang 2.2.0",
    "description": "v2.2.0 : tests du compilateur portés en Rust, plus aucun Python dans build/test/CI",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-22"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.2.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.2.0",
    "publishedAt": "2026-12-22"
  },
  {
    "id": "v2.1.0",
    "label": "2.1.0",
    "status": "Release GitHub",
    "title": "AirLang 2.1.0",
    "description": "v2.1.0 : guide du langage pas à pas (docs/guide/)",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-22"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.1.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.1.0",
    "publishedAt": "2026-12-22"
  },
  {
    "id": "v2.0.0",
    "label": "2.0.0",
    "status": "Release GitHub",
    "title": "AirLang 2.0.0",
    "description": "Enhance fuzz testing and fix method call checker issues",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-15"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v2.0.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v2.0.0",
    "publishedAt": "2026-12-15"
  },
  {
    "id": "v1.0.1",
    "label": "1.0.1",
    "status": "Tag GitHub",
    "title": "AirLang 1.0.1",
    "description": "Version 1.0.1 du langage AirLang.",
    "highlights": [
      "Tag GitHub",
      "Tag uniquement",
      "Archive de version"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v1.0.1"
  },
  {
    "id": "v1.0.0",
    "label": "1.0.0",
    "status": "Release GitHub",
    "title": "AirLang 1.0.0",
    "description": "feat: Add news features for all syntaxe and update compiler",
    "highlights": [
      "Tag GitHub",
      "Release GitHub",
      "Publié le 2026-12-03"
    ],
    "tagUrl": "https://github.com/RaJharit77/AirLang/tree/v1.0.0",
    "releaseUrl": "https://github.com/RaJharit77/AirLang/releases/tag/v1.0.0",
    "publishedAt": "2026-12-03"
  }
];

export function getLanguageVersion(id: string) {
  return languageVersions.find((version) => version.id === id);
}
