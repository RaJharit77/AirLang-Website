import { cacheLife, cacheTag } from "next/cache";

/**
 * Source unique de la documentation : le dépôt AirLang.
 * Rien n'est recopié dans ce site. Les données sont mises en cache une heure et
 * invalidées immédiatement par POST /api/revalidate à chaque release.
 */
export const REPO_URL = "https://github.com/RaJharit77/AirLang";
export const CACHE_TAG = "airlang";

const API = "https://api.github.com/repos/RaJharit77/AirLang";
const RAW = "https://raw.githubusercontent.com/RaJharit77/AirLang";

async function api<T>(path: string): Promise<T | null> {
  const token = process.env.GITHUB_TOKEN;
  try {
    const response = await fetch(`${API}${path}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "AirLang-Website",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}

async function raw(ref: string, path: string) {
  const response = await fetch(`${RAW}/${ref}/${path}`);
  if (!response.ok) {
    throw new Error(`AirLang ${path}@${ref} : ${response.status}`);
  }
  return response.text();
}

/** Tag de la dernière release, ou `main` si l'API GitHub est indisponible. */
export async function getDocsRef() {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });
  cacheTag(CACHE_TAG);
  const release = await api<{ tag_name: string }>("/releases/latest");
  return release?.tag_name ?? "main";
}

/* ---------------------------------------------------------------- Versions */

export type VersionKind = "Majeure" | "Nouveautés" | "Correctif" | "Préversion";
export type Compatibility = "incompatible" | "attention" | "compatible" | "non précisée";

export type LanguageVersion = {
  id: string;
  label: string;
  kind: VersionKind;
  compatibility: Compatibility;
  summary: string;
  highlights: string[];
  notes: string;
  publishedAt?: string;
  releaseUrl?: string;
  tagUrl?: string;
};

type Release = { tag_name: string; html_url: string; published_at: string; draft: boolean; body?: string };

const GENERIC_HEADING = /^(ajouts|corrections?( \(.*\))?|changements( incompatibles)?|interne|tests|limites connues|garanties conservées|incompatibilités)$/i;

function plain(value: string) {
  const codeSpans: string[] = [];
  const text = value
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/``([\s\S]*?)``/g, (_match: string, code: string) => {
      codeSpans.push(code.trim());
      return `@@AIRLANG_CODE_${codeSpans.length - 1}@@`;
    })
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`\n]*)`/g, "$1")
    .replace(/\*\*([\s\S]*?)\*\*/g, "$1")
    .replace(/__([\s\S]*?)__/g, "$1")
    .replace(/~~([\s\S]*?)~~/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  return text.replace(/@@AIRLANG_CODE_(\d+)@@/g, (_match, index) => codeSpans[Number(index)]);
}

/** Regroupe les lignes en paragraphes et puces (les retours à la ligne du CHANGELOG sont repliés). */
function blocks(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, "")
    .split(/\n\s*\n|\n(?=\s*[-*] )|\n(?=\*\*)|(?<=\*\*)\n/)
    .map((block) => block.trim())
    .filter(Boolean);
}

function kindOf(label: string): VersionKind {
  const [major, minor, patch] = label.split(".").map(Number);
  if (major === 0) return "Préversion";
  if (patch > 0) return "Correctif";
  return minor === 0 ? "Majeure" : "Nouveautés";
}

function compatibilityOf(notes: string): Compatibility {
  const section = notes.match(/\*\*(?:Changements incompatibles|Incompatibilités)\*\*\s*:?\s*([\s\S]*?)(?=\n\*\*|$)/i)?.[1];
  if (section) {
    return /^[-\s]*aucune?\b/i.test(section.trim()) ? "compatible" : "incompatible";
  }
  if (/mot réservé|mots réservés|désormais réservés/i.test(notes)) return "attention";
  if (/aucune incompatibilité|aucun changement de langage|aucune\s+incompatibilité/i.test(notes.replace(/\s+/g, " "))) {
    return "compatible";
  }
  return "non précisée";
}

export function parseChangelog(changelog: string) {
  const parts = changelog.replace(/\r/g, "").split(/^## +v?(\d+\.\d+\.\d+)[^\n]*$/m);
  const entries: { label: string; notes: string }[] = [];
  for (let i = 1; i < parts.length; i += 2) {
    entries.push({ label: parts[i], notes: parts[i + 1].trim() });
  }
  return entries;
}

function describe(label: string, notes: string) {
  const all = blocks(notes);
  const titles = all
    .filter((block) => /^\*\*[^*]+\*\*$/.test(block))
    .map(plain)
    .filter((title) => !GENERIC_HEADING.test(title));
  const bullets = all.filter((block) => /^[-*] /.test(block)).map((block) => plain(block.slice(2)));
  const intro = all[0] && !/^(\*\*(Ajouts|Corrections|Changements|Incompatibilités|Interne|Tests)|[-*] |#)/.test(all[0])
    && !/^\*\*[^*]+\*\*$/.test(all[0]) ? plain(all[0]) : "";

  return {
    summary: intro || titles[0] || bullets[0] || `Version ${label} du langage AirLang.`,
    highlights: (titles.length > 0 ? titles : bullets).slice(0, 4),
  };
}

function compareLabels(a: string, b: string) {
  const aParts = a.split(".").map(Number);
  const bParts = b.split(".").map(Number);
  for (let index = 0; index < 3; index += 1) {
    const difference = (bParts[index] ?? 0) - (aParts[index] ?? 0);
    if (difference) return difference;
  }
  return b.localeCompare(a, undefined, { numeric: true });
}

export async function getVersions(): Promise<LanguageVersion[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });
  cacheTag(CACHE_TAG);
  const ref = await getDocsRef();
  const [changelog, releases] = await Promise.all([
    raw(ref, "CHANGELOG.md"),
    api<Release[]>("/releases?per_page=100"),
  ]);
  const publishedReleases = (releases ?? []).filter((release) => !release.draft);
  const byTag = new Map<string, Release>(
    publishedReleases.map((release) => [release.tag_name, release] as const),
  );

  const entries = parseChangelog(changelog);
  const tagged = ref.match(/^v(\d+\.\d+\.\d+)$/)?.[1];
  if (tagged && !entries.some((entry) => entry.label === tagged)) {
    const unreleased = changelog.replace(/\r/g, "").match(/^## +\[?Unreleased\]?[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/im)?.[1].trim();
    entries.unshift({
      label: tagged,
      notes: unreleased || (publishedReleases.find((release) => release.tag_name === ref)?.body ?? "Notes de version à venir."),
    });
  }

  const labels = new Set(entries.map((entry) => entry.label));
  for (const release of publishedReleases) {
    const label = release.tag_name.replace(/^v/, "");
    if (labels.has(label)) continue;
    entries.push({ label, notes: release.body || "Notes de version à venir." });
    labels.add(label);
  }
  entries.sort((a, b) => compareLabels(a.label, b.label));

  return entries.map(({ label, notes }) => {
    const id = `v${label}`;
    const release = byTag.get(id);
    return {
      id,
      label,
      notes,
      kind: kindOf(label),
      compatibility: compatibilityOf(notes),
      ...describe(label, notes),
      publishedAt: release?.published_at.slice(0, 10),
      releaseUrl: release?.html_url,
      tagUrl: label.startsWith("0.") ? undefined : `${REPO_URL}/tree/${id}`,
    };
  });
}

export async function getLatestLabel() {
  return (await getVersions())[0]?.label ?? "inconnue";
}

/* ------------------------------------------------------------------- Guide */

export type GuideChapter = { slug: string; number: number; title: string; summary: string; file: string };

export async function getGuideChapters(): Promise<GuideChapter[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });
  cacheTag(CACHE_TAG);
  const readme = await raw(await getDocsRef(), "docs/guide/README.md");
  return [...readme.matchAll(/^\|\s*(\d+)\s*\|\s*\[([^\]]+)\]\(([^)]+)\.md\)\s*\|\s*(.+?)\s*\|\s*$/gm)].map(
    ([, number, title, name, summary]) => ({
      slug: name.replace(/^\d+-/, ""),
      number: Number(number),
      title: plain(title),
      summary: plain(summary),
      file: `docs/guide/${name}.md`,
    }),
  );
}

export async function getDocument(file: string) {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });
  cacheTag(CACHE_TAG);
  const ref = await getDocsRef();
  return { ref, markdown: await raw(ref, file) };
}

/* --------------------------------------------------------------- Référence */

export type ReferenceDoc = { slug: string; title: string; summary: string; file: string };

const mainDocs: ReferenceDoc[] = [
  { slug: "spec", title: "Spécification", summary: "La description complète du langage.", file: "docs/spec.md" },
  { slug: "syntax-freeze", title: "Compatibilité 1.x", summary: "Ce qui est figé, provisoire ou absent.", file: "docs/syntax-freeze.md" },
  { slug: "memory", title: "Mémoire", summary: "Le ramasse-miettes et ses réglages.", file: "docs/memory.md" },
];

// Affichés seulement s'ils existent dans la release documentée.
const optionalDocs: ReferenceDoc[] = [
  { slug: "stability", title: "Stabilité", summary: "La politique de stabilité du langage.", file: "docs/stability.md" },
  { slug: "dependencies", title: "Dépendances", summary: "Inventaire des dépendances et limites.", file: "docs/dependencies.md" },
  { slug: "cpp-feasibility", title: "Compatibilité C++", summary: "Pourquoi la chaîne de compilation reste en C11.", file: "docs/cpp-feasibility.md" },
];

export async function getReferenceDocs(): Promise<ReferenceDoc[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });
  cacheTag(CACHE_TAG);
  const ref = await getDocsRef();
  const listed = await api<{ name: string }[]>(`/contents/docs/stdlib?ref=${ref}`);
  // Liste de secours si l'API GitHub est indisponible ou limitée.
  const names = listed?.map((entry) => entry.name) ?? ["io.md", "list.md", "math.md", "string.md", "time.md"];
  const docs = (await api<{ name: string }[]>(`/contents/docs?ref=${ref}`))?.map((entry) => entry.name) ?? [];
  return [
    ...mainDocs,
    ...optionalDocs.filter((doc) => docs.includes(`${doc.slug}.md`)),
    ...names.filter((name) => name.endsWith(".md")).map((name) => {
      const moduleName = name.slice(0, -3);
      return {
        slug: `stdlib-${moduleName}`,
        title: `Module ${moduleName}`,
        summary: `Fonctions de la bibliothèque standard « ${moduleName} ».`,
        file: `docs/stdlib/${name}`,
      };
    }),
  ];
}

/* ------------------------------------------------------------ Installation */

export type InstallationMethod = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  commands: string[];
  href?: string;
  hrefLabel?: string;
};

export async function getInstallationMethods(): Promise<InstallationMethod[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });
  cacheTag(CACHE_TAG);
  const lines = (await raw(await getDocsRef(), "README.md")).split(/\r?\n/).map((line) => line.trim());
  const find = (pattern: RegExp, fallback: string) => lines.find((line) => pattern.test(line)) ?? fallback;

  return [
    {
      id: "scripts",
      title: "Installation en une commande",
      subtitle: "Recommandé · Linux, macOS et Windows",
      description: "Télécharge air, wind, gust et blast optionnel sans Git, Rust ni clone. Si une commande export PATH est affichée, ajoutez-la à votre shell.",
      commands: [
        find(/^curl -fsSL \S+install\.sh \| sh$/, `curl -fsSL ${RAW}/main/install.sh | sh`),
        find(/^iwr \S+install\.ps1 \| iex$/, `iwr ${RAW}/main/install.ps1 | iex`),
      ],
      href: `${REPO_URL}/releases/latest`,
      hrefLabel: "Voir les releases",
    },
    {
      id: "gust",
      title: "gust",
      subtitle: "Inclus · installation multiplateforme",
      description: "Vérifiez, épinglez, mettez à jour ou réparez l’installation du SDK.",
      commands: ["gust doctor", "gust install vX.Y.Z", "gust update", "gust fix"],
    },
    {
      id: "wind",
      title: "wind",
      subtitle: "Dépendances obligatoires du projet",
      description: "Installez les paquets de [packages] de project.air, tous les paquets embarqués ou gérez les dépendances une par une.",
      commands: ["wind install-deps --all", "wind add <paquet>", "wind remove <paquet>"],
    },
    {
      id: "blast",
      title: "blast",
      subtitle: "Optionnel · section [optional]",
      description: "Installez uniquement les paquets optionnels de project.air, sans modifier les dépendances obligatoires de wind.",
      commands: ["blast packages", "blast add <paquet>", "blast install-deps"],
    },
    {
      id: "archive",
      title: "Archive précompilée",
      subtitle: "Sans script",
      description: "Téléchargez l’archive de votre plateforme et gardez runtime, stdlib et packages ensemble ; blast est inclus lorsqu’il est disponible.",
      commands: [find(/^export PATH=.*airlang-/, 'export PATH="$PWD/airlang-linux-x86_64/bin:$PATH"')],
      href: `${REPO_URL}/releases/latest`,
      hrefLabel: "Voir les releases",
    },
    {
      id: "sources",
      title: "Depuis les sources",
      subtitle: "Contributeurs",
      description: "Clonez le dépôt et compilez le compilateur Rust. Git et Rust sont nécessaires.",
      commands: [
        find(/^git clone \S+AirLang\.git/, `git clone ${REPO_URL}.git && cd AirLang`),
        find(/^cd compiler && cargo build --release/, "cd compiler && cargo build --release --workspace && cd .."),
        find(/^export PATH=.*compiler\/target\/release/, 'export PATH="$PWD/compiler/target/release:$PATH"'),
      ],
    },
  ];
}
