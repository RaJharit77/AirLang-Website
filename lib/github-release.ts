import { connection } from "next/server";

type GitHubRelease = {
  tag_name?: string;
  html_url?: string;
};

const fallbackRelease = {
  version: "v1.0.0",
  url: "https://github.com/RaJharit77/AirLang-Website/releases/tag/v1.0.0",
};

export async function getWebsiteRelease() {
  await connection();

  const token = process.env.GITHUB_TOKEN;

  try {
    const response = await fetch(
      "https://api.github.com/repos/RaJharit77/AirLang-Website/releases/latest",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": "AirLang-Website",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return fallbackRelease;
    }

    const release = (await response.json()) as GitHubRelease;

    if (!release.tag_name || !release.html_url) {
      return fallbackRelease;
    }

    return {
      version: release.tag_name,
      url: release.html_url,
    };
  } catch {
    return fallbackRelease;
  }
}
