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
- Sélecteur de documentation pour toutes les versions publiées et l’archive 0.1.
- Animations au scroll avec GSAP ScrollTrigger et transitions avec Framer Motion.
- Backgrounds adaptatifs avec grille 3D, halos et formes flottantes, désactivés en cas de `prefers-reduced-motion`.
- Composants accessibles construits avec Shadcn UI et Base UI.
- Navigation mobile, FAQ, prérequis et commandes CLI réunis sur une page.
- Installation recommandée avec `wind`, avec versions épinglables, archives multiplateformes et gestion native des paquets AirLang embarqués.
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

## Documentation AirLang par version

- **2.12 — actuelle** : [guide en 10 chapitres](https://github.com/RaJharit77/AirLang/blob/main/docs/guide/README.md), [spécification](https://github.com/RaJharit77/AirLang/blob/main/docs/spec.md) et [bibliothèque standard](https://github.com/RaJharit77/AirLang/tree/main/docs/stdlib).
- **2.0** : [réécriture du compilateur en Rust et nouvelles commandes](https://github.com/RaJharit77/AirLang/blob/main/CHANGELOG.md).
- **1.0** : [politique de syntaxe gelée et compatibilité 1.x](https://github.com/RaJharit77/AirLang/blob/main/docs/syntax-freeze.md).
- **0.1 — archive** : [ancienne spécification](https://github.com/RaJharit77/AirLang/blob/main/docs/archive/spec_v0.1.md), conservée pour l’historique et les idées abandonnées.

## Prérequis pour AirLang

- Rust 2021+ et Cargo uniquement pour installer `wind` depuis les sources.
- `wind install` pour installer le SDK depuis les archives, sans Rust ni Git.
- `gcc` ou `clang` pour générer et lier le binaire natif (MinGW-w64 sous Windows).
- Des fichiers sources au format `.air`.

Commandes essentielles : `wind install`, `wind update`, `air run`, `air check`, `air build`, `air emit-c`, `air test`, `air fmt` et `air repl`.

## Stabilité

Les releases stables d’AirLang ne sont pas limitées au 15 janvier 2027. `wind install vX.Y.Z` permet d’épingler une version et `wind update` de choisir explicitement la mise à jour.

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
