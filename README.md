<p align="center">
  <img src="public/airlang-logo.svg" alt="Logo AirLang" width="96" height="96" />
</p>

# AirLang Website

Site vitrine du langage [AirLang](https://github.com/RaJharit77/AirLang), construit avec Next.js, Tailwind CSS v4, Shadcn UI, GSAP et Framer Motion.

> Simple comme respirer. Léger comme l’air.

## Documentation par version

- **2.1 — actuelle** : [guide en 10 chapitres](https://github.com/RaJharit77/AirLang/blob/main/docs/guide/README.md), [spécification](https://github.com/RaJharit77/AirLang/blob/main/docs/spec.md) et [bibliothèque standard](https://github.com/RaJharit77/AirLang/tree/main/docs/stdlib).
- **2.0** : [réécriture du compilateur en Rust et nouvelles commandes](https://github.com/RaJharit77/AirLang/blob/main/CHANGELOG.md).
- **1.0** : [politique de syntaxe gelée et compatibilité 1.x](https://github.com/RaJharit77/AirLang/blob/main/docs/syntax-freeze.md).
- **0.1 — archive** : [ancienne spécification](https://github.com/RaJharit77/AirLang/blob/main/docs/archive/spec_v0.1.md), conservée pour l’historique et les idées abandonnées.

Le site propose aussi un sélecteur interactif pour consulter ces versions sans quitter la page.

## Prérequis AirLang

- Rust 2021+ et Cargo pour compiler la CLI `air`.
- `gcc` ou `clang` pour générer et lier le binaire natif.
- Git pour cloner le dépôt source.
- Des fichiers sources au format `.air`.

Commandes essentielles : `air run`, `air check`, `air build`, `air emit-c`, `air test`, `air fmt` et `air repl`.

## Développement du site

Prérequis : Node.js 22 et pnpm 12.30.1.

```bash
pnpm install
pnpm dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Vérifications

```bash
pnpm lint
pnpm build
```

## CI/CD

- `ci.yml` exécute le lint et le build sur les PR et les push sur `main`.
- `cd-vercel.yml` déploie sur Vercel après une CI réussie sur `main`.

Pour activer le déploiement Vercel, ajoutez les secrets du dépôt `VERCEL_TOKEN`, `VERCEL_ORG_ID` et `VERCEL_PROJECT_ID` dans **Settings → Secrets and variables → Actions**. Le projet Vercel doit être lié au repository `RaJharit77/AirLang-Website`.
