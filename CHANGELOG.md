# Changelog

## [Unreleased]

## 1.2.0

### Documentation automatique

- La documentation est lue directement depuis le dépôt AirLang à la dernière release (cache de 15 minutes à une heure, invalidation par `POST /api/revalidate`).
- Page `/versions` en chronologie par série, avec type de version, compatibilité et notes complètes, y compris les préversions 0.x.
- Guide rendu en entier (tableaux, exemples et sorties) et nouvelle section `/reference` (spécification, bibliothèque standard).
- Suppression du script de synchronisation et des fichiers générés.
- Appel de `/api/revalidate` par la release AirLang, avec fallback de cache de 15 minutes à une heure.
- Ajout des releases absentes du changelog à partir de leurs notes GitHub et tri numérique des versions.
- Préservation de la syntaxe AirLang dans les résumés.

### Added

- Transitions de page, animations des cartes et fond SVG animé sur tout le site, avec respect de `prefers-reduced-motion`.
- Page `/lts` avec politique de compatibilité, navigation et section LTS sur l’accueil.
- Catalogue d’exemples LTS simple, moyen, complexe et annexe, niveaux dans le playground et validation `pnpm validate:lts`.
- Documentation de `wind`, des versions épinglables et de la politique de stabilité d’AirLang.
- Routes dynamiques `/versions/[version]` pour toutes les versions AirLang issues du changelog, des tags et des releases GitHub.
- Routes dynamiques `/guide/[chapter]` pour les 10 chapitres du guide pas à pas.
- Pages de liste `/versions` et `/guide`, avec liens vers les releases, les tags et la documentation source.
- Changelog du site disponible dans le footer.
- Page `/installation` avec les méthodes wind, Cargo, scripts, archive et sources.
- Navigation latérale et mobile améliorées dans les chapitres du guide.
- Fond animé global via `AmbientBackground` dans le layout racine, sur toutes les pages.
- Section « Parcours de démarrage » sur la page d’accueil avec liens vers l’installation, le guide et les versions.

### Changed

- Le sélecteur de versions du home utilise maintenant la source centrale `lib/airlang.ts`.
- La navigation et le footer pointent vers les nouvelles routes de versions et de guide.
- Le home et les pages dynamique partagent le shell `SitePage` pour conserver le navbar et le footer.
- Le footer conserve la version du site récupérée dynamiquement depuis le release GitHub.
- Les versions affichées dans le hero, le home, le playground et le footer utilisent la version stable centrale.
