<div align="center">
  <img src="public/airlang-logo.svg" alt="Logo AirLang" width="192" height="192" />
  <h1 style="font-size: 3rem; margin-top: 1rem;">AirLang Website</h1>
</div>

> Simple comme respirer. Léger comme l’air.

Site vitrine officiel du langage [AirLang](https://github.com/RaJharit77/AirLang), construit avec Next.js, Tailwind CSS v4, Shadcn UI, GSAP et Framer Motion.

[Site officiel sur Vercel](https://airlang-official-website.vercel.app) · [Dépôt AirLang](https://github.com/RaJharit77/AirLang) · [Guide du langage](https://github.com/RaJharit77/AirLang/blob/main/docs/guide/README.md)

## À propos

AirLang est un langage lisible, à typage progressif, qui se compile en C puis en binaire natif. Ce site présente le langage, ses outils, sa documentation et ses exemples.

## Fonctionnalités du site

- Thèmes clair, sombre et système avec persistance du choix grâce à `next-themes`.
- Design responsive pour ordinateur, tablette et mobile.
- Démonstrations de code AirLang interactives avec copie dans le presse-papiers.
- Historique détaillé de toutes les versions, guide et référence, mis à jour à chaque release.
- Installation recommandée par scripts pour Linux, macOS et Windows avec `gust`, sans Git ni Rust, versions épinglables, paquets AirLang embarqués via `wind` et dépendances optionnelles via `blast`.
- Page [AirLang LTS](/lts) avec compatibilité 1.x et exemples simple, moyen, complexe et annexe.
- Animations au scroll avec GSAP ScrollTrigger et transitions avec Framer Motion.
- Transitions de page, apparition des cartes et lignes de fond animées sur toutes les pages, désactivées avec `prefers-reduced-motion`.
- Backgrounds adaptatifs avec grille 3D, halos et formes flottantes, désactivés en cas de `prefers-reduced-motion`.
- Composants accessibles construits avec Shadcn UI et Base UI.
- Navigation mobile, FAQ, prérequis et commandes CLI réunis sur une page.
- CI GitHub Actions et déploiement Vercel après une CI réussie.

## Stack technique

| Couche | Technologies |
| --- | --- |
| Framework | Next.js 16, React 19, TypeScript |
| Styles | Tailwind CSS v4, shadcn/ui, Base UI |
| Icônes | Lucide React |
| Animations | GSAP, ScrollTrigger, Framer Motion |
| Thème | next-themes |
| Gestion des paquets | pnpm 12.30.1 |
| CI/CD | GitHub Actions, Vercel |

## Documentation automatique

Le site ne recopie rien : versions, guide, spécification, bibliothèque standard et installation sont lus dans
[AirLang](https://github.com/RaJharit77/AirLang) au tag de la dernière release (`lib/airlang.ts`).

- Après la publication des archives, le workflow `Release` d’AirLang appelle `POST /api/revalidate` avec le tag.
- Pour une invalidation immédiate, définissez la même valeur `REVALIDATE_SECRET` dans les variables d’environnement
  Vercel et dans les secrets Actions du dépôt AirLang. Sans ce secret, l’API répond `503`.
- Sans invalidation, le cache se recharge en arrière-plan après 15 minutes et expire au plus tard après une heure.
  Les docs sont ainsi actualisées sans push sur `main` ni nouveau déploiement Vercel pour un simple changement de docs.
- Si une release est absente du `CHANGELOG.md`, ses notes GitHub sont utilisées pour ne pas la faire disparaître.
- `GITHUB_TOKEN` (facultatif, variable Vercel) évite les limites de l’API GitHub.

Pour une documentation complète, ajoutez une section `## X.Y.Z` au `CHANGELOG.md` d’AirLang avant de poser le tag.
Les changements de code du site suivent, eux, le chemin CI/CD Vercel classique.

## Prérequis pour AirLang

- `install.sh` (Linux/macOS) ou `install.ps1` (Windows) pour installer `air`, `wind` et `gust`, avec `blast` optionnel pour `[optional]`, sans Rust, Cargo, Git ni clone du dépôt.
- `gcc` ou `clang` pour générer et lier le binaire natif (MinGW-w64 sous Windows).
- Git et Rust uniquement pour compiler depuis les sources.
- Des fichiers sources au format `.air`.

Commandes essentielles : `gust doctor`, `gust update`, `gust fix`, `wind install-deps --all`, `blast packages`, `blast install-deps`, `air run`, `air check`, `air build`, `air emit-c`, `air test`, `air fmt`, `air lint` et `air repl`.

## Paquets optionnels avec blast

`wind` gère `[packages]` ; `blast` gère `[optional]` dans `project.air` sans modifier les dépendances obligatoires.

```text
[optional]
mathx = "1.0.0"
csv = "1.0.0"
```

Utilisez `blast packages`, `blast add <paquet>` et `blast install-deps`.

## Stabilité et versions

Les releases stables d’AirLang n’ont pas de date d’expiration et n’imposent pas de mise à jour au 15 janvier 2027. Utilisez `gust install vX.Y.Z` pour figer une version, `gust update` pour choisir explicitement la release suivante ou `gust fix` pour réparer le SDK.

## AirLang LTS

La version **1.2.0** du site présente la politique LTS, les versions épinglables avec `gust` et les exemples vérifiés sur la page `/lts`. Le catalogue est validé avec `pnpm validate:lts`.

## Développement du site

Prérequis : Node.js 22 et pnpm 12.30.1.

```bash
pnpm install
pnpm dev
```

Le site publié est disponible sur [AirLang Official Website](https://airlang-official-website.vercel.app).

## Vérifications

```bash
pnpm lint
pnpm build
```

## CI/CD

- `ci.yml` exécute le lint et le build sur les PR et les push sur `main`.
- `cd-vercel.yml` déploie sur Vercel après une CI réussie sur `main`.

Pour activer le déploiement Vercel, ajoutez les secrets du dépôt `VERCEL_TOKEN`, `VERCEL_ORG_ID` et `VERCEL_PROJECT_ID` dans **Settings → Secrets and variables → Actions**. Le projet Vercel doit être lié au repository `RaJharit77/AirLang-Website`.

## Contribution et communauté

- [Code de conduite](./CODE_OF_CONDUCT.md)
- [Politique de sécurité](./SECURITY.md)
- [Signaler un problème](https://github.com/RaJharit77/AirLang-Website/issues)

## Licence

Ce site est publié sous [licence MIT](./LICENSE).
