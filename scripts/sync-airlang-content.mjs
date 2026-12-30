import { appendFileSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";

const owner = "RaJharit77";
const repo = "AirLang";
const apiRoot = "https://api.github.com";
const rawRoot = `https://raw.githubusercontent.com/${owner}/${repo}`;

const apiHeaders = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "airlang-website-sync",
  ...(process.env.GH_TOKEN ? { Authorization: `Bearer ${process.env.GH_TOKEN}` } : {}),
};

const rawHeaders = { "User-Agent": "airlang-website-sync" };

async function api(path) {
  const response = await fetch(`${apiRoot}${path}`, { headers: apiHeaders });
  if (!response.ok) {
    throw new Error(`GitHub API ${path} : ${response.status} ${response.statusText}`);
  }
  return response.json();
}

async function raw(path, ref = "main") {
  const response = await fetch(`${rawRoot}/${ref}/${path}`, { headers: rawHeaders });
  if (!response.ok) {
    throw new Error(`Fichier AirLang ${path} : ${response.status} ${response.statusText}`);
  }
  return response.text();
}

function plainText(value) {
  return value
    .replace(/```[\s\S]*?```/g, " ")
    .split(/\r?\n/)
    .map((line) => {
      if (/^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(line)) return "";
      return line
        .replace(/^\s{0,3}#{1,6}\s+/, "")
        .replace(/^\s*[-*+]\s+/, "")
        .replace(/^\s*\d+\.\s+/, "")
        .replace(/^\s*>\s?/, "")
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/(\*\*|__|~~|`)/g, "")
        .replace(/<[^>]+>/g, "")
        .replace(/https?:\/\/\S+/g, "")
        .replace(/\|/g, " : ");
    })
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function truncate(value, max = 400) {
  return value.length > max ? `${value.slice(0, max - 1).trimEnd()}…` : value;
}

function releaseDescription(body = "") {
  const bullet = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line.startsWith("* ") || line.startsWith("- "));
  return bullet
    ? truncate(
        plainText(
          bullet
            .replace(/^[*-]\s+/, "")
            .replace(/\s+by\s+@\S+\s+in\s+https?:\/\/\S+$/i, ""),
        ),
        300,
      )
    : "";
}

function slugFromFilename(name) {
  return name.replace(/^\d+-/, "").replace(/\.md$/, "");
}

function parseSummaries(readme) {
  const summaries = new Map();
  for (const line of readme.split(/\r?\n/)) {
    const match = line.match(/^\|\s*\d+\s*\|\s*\[[^\]]+\]\(([^)]+)\)\s*\|\s*([^|]+)\|/);
    if (!match) continue;
    const slug = slugFromFilename(match[1].split("/").pop());
    summaries.set(slug, plainText(match[2]));
  }
  return summaries;
}

function extractCodeBlocks(section) {
  return [...section.matchAll(/```([^\n]*)\n([\s\S]*?)```/g)]
    .filter((match) => !["text", "output", "console", "markdown", "md"].includes(match[1].trim().toLowerCase()))
    .map((match) => match[2].trim());
}

function parseSteps(markdown) {
  const headings = [...markdown.matchAll(/^##\s+(.+)$/gm)];
  if (headings.length === 0) {
    const codeBlocks = extractCodeBlocks(markdown);
    return [
      {
        title: "Contenu du chapitre",
        description: truncate(plainText(markdown), 400),
        ...(codeBlocks.length > 0 ? { code: codeBlocks.join("\n\n") } : {}),
      },
    ];
  }

  return headings.map((heading, index) => {
    const start = (heading.index ?? 0) + heading[0].length;
    const end = headings[index + 1]?.index ?? markdown.length;
    const section = markdown.slice(start, end);
    const title = heading[1].trim();
    const description = truncate(plainText(section.split("```")[0]) || plainText(section), 400) || title;
    const codeBlocks = extractCodeBlocks(section);
    return {
      title,
      description,
      ...(codeBlocks.length > 0 ? { code: codeBlocks.join("\n\n") } : {}),
    };
  });
}

function generateGuide(chapters) {
  return `export type GuideStep = {
  title: string;
  description: string;
  code?: string;
};

export type GuideChapter = {
  slug: string;
  number: number;
  title: string;
  summary: string;
  sourceUrl: string;
  steps: GuideStep[];
};

export const guideChapters: GuideChapter[] = ${JSON.stringify(chapters, null, 2)};

export function getGuideChapter(slug: string) {
  return guideChapters.find((chapter) => chapter.slug === slug);
}
`;
}

function generateVersions(versions) {
  return `export type LanguageVersion = {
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

export const languageVersions: LanguageVersion[] = ${JSON.stringify(versions, null, 2)};

export function getLanguageVersion(id: string) {
  return languageVersions.find((version) => version.id === id);
}
`;
}

function applyInstallationQuickstart(chapters, releaseTag) {
  const chapter = chapters.find((item) => item.slug === "demarrer");
  const step = chapter?.steps.find((item) => item.title === "Installer");
  if (!step) return;
  step.description =
    "Installez wind avec Rust, puis installez le SDK AirLang. gcc ou clang sera nécessaire uniquement pour compiler vos programmes.";
  step.code = [
    "cargo install --git https://github.com/RaJharit77/AirLang wind",
    "wind install",
    "wind doctor",
    "",
    "air version",
    `# air ${releaseTag.replace(/^v/, "")}`,
  ].join("\n");
}

function generateInstallation(methods) {
  return `export type InstallationMethod = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  commands: string[];
  href?: string;
  hrefLabel?: string;
};

export const installationMethods: InstallationMethod[] = ${JSON.stringify(methods, null, 2)};
`;
}

function findLine(text, pattern, fallback) {
  return text.split(/\r?\n/).map((line) => line.trim()).find((line) => pattern.test(line)) || fallback;
}

async function main() {
  const force = process.argv.includes("--force");
  const changelog = await readFile("CHANGELOG.md", "utf8");
  const latestRelease = await api(`/repos/${owner}/${repo}/releases/latest`);
  const releaseTag = latestRelease.tag_name;
  const syncedRelease = changelog.match(/Release suivie : `([^`]+)`/)?.[1];

  if (!force && syncedRelease === releaseTag) {
    console.log(`La release ${releaseTag} est déjà synchronisée.`);
    return;
  }

  const releaseCommit = await api(
    `/repos/${owner}/${repo}/commits/${encodeURIComponent(releaseTag)}`,
  );
  const sha = releaseCommit.sha;

  if (!force) {
    const [checkRuns, status] = await Promise.all([
      api(`/repos/${owner}/${repo}/commits/${sha}/check-runs?per_page=100`),
      api(`/repos/${owner}/${repo}/commits/${sha}/status`),
    ]);
    const checks = [
      ...(checkRuns.check_runs ?? []).map((run) => ({
        name: run.name,
        state: run.status === "completed" ? run.conclusion : "pending",
      })),
      ...(status.statuses ?? []).map((item) => ({ name: item.context, state: item.state })),
    ];
    const ready = checks.length > 0 && checks.every((check) => check.state === "success");
    if (!ready) {
      const pending = checks
        .filter((check) => check.state !== "success")
        .map((check) => `${check.name}: ${check.state}`)
        .join(", ");
      console.log(
        `CI AirLang non verte pour la release ${releaseTag} (${sha})${pending ? ` (${pending})` : ""}.`,
      );
      return;
    }
    console.log(`CI AirLang verte pour la release ${releaseTag} (${sha}).`);
  }

  const [tags, releases, guideDirectory, guideReadme, rootReadme] = await Promise.all([
    api(`/repos/${owner}/${repo}/tags?per_page=100`),
    api(`/repos/${owner}/${repo}/releases?per_page=100`),
    api(
      `/repos/${owner}/${repo}/contents/docs/guide?ref=${encodeURIComponent(releaseTag)}`,
    ),
    raw("docs/guide/README.md", releaseTag),
    raw("README.md", releaseTag),
  ]);

  const chapterFiles = guideDirectory
    .filter((entry) => entry.type === "file" && entry.name.endsWith(".md") && entry.name !== "README.md")
    .sort((a, b) => a.name.localeCompare(b.name));
  const chapterMarkdown = await Promise.all(
    chapterFiles.map((file) => raw(`docs/guide/${file.name}`, releaseTag)),
  );
  const summaries = parseSummaries(guideReadme);

  const chapters = chapterFiles.map((file, index) => {
    const markdown = chapterMarkdown[index];
    const slug = slugFromFilename(file.name);
    const number = Number(file.name.match(/^(\d+)/)?.[1] ?? index + 1);
    const titleMatch = markdown.match(/^#\s+(.+)$/m);
    const title = titleMatch
      ? titleMatch[1].replace(/^\d+\.\s*/, "").trim()
      : slug;
    const summary = summaries.get(slug) || truncate(plainText(markdown), 200);
    return {
      slug,
      number,
      title,
      summary,
      sourceUrl: `https://github.com/${owner}/${repo}/blob/${releaseTag}/docs/guide/${file.name}`,
      steps: parseSteps(markdown),
    };
  });
  applyInstallationQuickstart(chapters, releaseTag);
  await writeFile("lib/guide.ts", generateGuide(chapters));

  const releasesByTag = new Map(releases.map((release) => [release.tag_name, release]));
  const versions = tags.map((tag, index) => {
    const tagName = typeof tag === "string" ? tag : tag.name;
    const release = releasesByTag.get(tagName);
    const label = tagName.replace(/^v/, "");
    return {
      id: tagName,
      label,
      status: index === 0 ? "Version actuelle" : release ? "Release GitHub" : "Tag GitHub",
      title: `AirLang ${label}`,
      description: releaseDescription(release?.body) || `Version ${label} du langage AirLang.`,
      highlights: [
        index === 0 ? "Release GitHub la plus récente" : "Tag GitHub",
        release ? "Release GitHub" : "Tag uniquement",
        release?.published_at ? `Publié le ${release.published_at.slice(0, 10)}` : "Archive de version",
      ],
      tagUrl: `https://github.com/${owner}/${repo}/tree/${tagName}`,
      ...(release
        ? { releaseUrl: release.html_url, publishedAt: release.published_at.slice(0, 10) }
        : {}),
    };
  });
  await writeFile("lib/language-versions.ts", generateVersions(versions));

  const cargo = findLine(
    rootReadme,
    /cargo install --git/,
    "cargo install --git https://github.com/RaJharit77/AirLang air",
  );
  const linux = findLine(
    rootReadme,
    /curl -fsSL/,
    "curl -fsSL https://raw.githubusercontent.com/RaJharit77/AirLang/main/install.sh | sh",
  );
  const windows = findLine(
    rootReadme,
    /iwr https:\/\/raw\.githubusercontent\.com/,
    "iwr https://raw.githubusercontent.com/RaJharit77/AirLang/main/install.ps1 | iex",
  );
  const archivePath = findLine(
    rootReadme,
    /export PATH=.*airlang-/,
    'export PATH="$PWD/airlang-linux-x86_64/bin:$PATH"',
  );
  const clone = findLine(
    rootReadme,
    /git clone https:\/\/github\.com\/RaJharit77\/AirLang\.git/,
    "git clone https://github.com/RaJharit77/AirLang.git && cd AirLang",
  );
  const build = findLine(
    rootReadme,
    /cd compiler && cargo build --release/,
    "cd compiler && cargo build --release --workspace && cd ..",
  ).replace("cargo build --release &&", "cargo build --release --workspace &&");
  const sourcePath = findLine(
    rootReadme,
    /export PATH=.*compiler\/target\/release/,
    'export PATH="$PWD/compiler/target/release:$PATH"',
  );

  const installationMethods = [
    {
      id: "wind",
      title: "wind",
      subtitle: "Tous OS · gestionnaire AirLang",
      description:
        "Installez wind avec Cargo, puis installez ou épinglez le SDK AirLang. La gestion des paquets est native et les sources AirLang sont embarquées dans wind.",
      commands: [
        "cargo install --git https://github.com/RaJharit77/AirLang wind",
        "wind install",
      ],
      href: `https://github.com/${owner}/${repo}/releases/latest`,
      hrefLabel: "Voir les releases",
    },
    {
      id: "cargo",
      title: "Cargo",
      subtitle: "Tous OS · façon Rust",
      description:
        "Installe le binaire autonome avec Rust. Le runtime, la stdlib et les paquets sont extraits dans ~/.airlang au premier lancement.",
      commands: [cargo],
    },
    {
      id: "scripts",
      title: "Scripts d’installation",
      subtitle: "Linux, macOS et Windows",
      description:
        "Les scripts installent air et wind depuis les binaires précompilés des releases et donnent la marche à suivre pour le PATH. Ils installent aussi l’extension VS Code si code est détecté.",
      commands: [linux, windows],
    },
    {
      id: "archive",
      title: "Archive précompilée",
      subtitle: "Sans script",
      description:
        "Téléchargez l’archive de votre plateforme depuis les releases, décompressez-la et gardez les dossiers runtime, stdlib et packages ensemble.",
      commands: [archivePath],
      href: `https://github.com/${owner}/${repo}/releases/latest`,
      hrefLabel: "Voir les releases",
    },
    {
      id: "sources",
      title: "Depuis les sources",
      subtitle: "Contributeurs",
      description: "Clonez le repository et compilez le compilateur Rust. Git et Rust sont nécessaires.",
      commands: [clone, build, sourcePath],
    },
  ];
  await writeFile("lib/installation.ts", generateInstallation(installationMethods));

  const syncSection = [
    "<!-- AIRLANG-SYNC:START -->",
    "## Synchronisation AirLang",
    `- Release suivie : \`${releaseTag}\``,
    `- Commit suivi : \`${sha}\``,
    `- Versions synchronisées : ${versions.map((version) => version.id).join(", ")}`,
    "<!-- AIRLANG-SYNC:END -->",
  ].join("\n");
  const updatedChangelog = changelog.includes("<!-- AIRLANG-SYNC:START -->")
    ? changelog.replace(
        /<!-- AIRLANG-SYNC:START -->[\s\S]*?<!-- AIRLANG-SYNC:END -->/,
        syncSection,
      )
    : changelog.replace(/^# Changelog\s*\n/, `# Changelog\n\n${syncSection}\n\n`);
  await writeFile("CHANGELOG.md", updatedChangelog);

  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      `source_sha=${sha}\nrelease_tag=${releaseTag}\n`,
    );
  }
  console.log(`Contenu AirLang synchronisé pour la release ${releaseTag} (${sha}).`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
