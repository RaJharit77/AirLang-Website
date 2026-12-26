# Changelog

## [Unreleased]

### Added

- Routes dynamiques `/versions/[version]` pour les 9 versions AirLang issues des tags et releases GitHub.
- Routes dynamiques `/guide/[chapter]` pour les 10 chapitres du guide pas à pas.
- Pages de liste `/versions` et `/guide`, avec liens vers les releases, les tags et la documentation source.
- Changelog du site disponible dans le footer.
- Page `/installation` avec les méthodes Cargo, scripts, archive et sources.
- Navigation latérale et mobile améliorées dans les chapitres du guide.
- Fond animé global via `AmbientBackground` dans le layout racine, sur toutes les pages.
- Section « Parcours de démarrage » sur la page d’accueil avec liens vers l’installation, le guide et les versions.

### Changed

- Le sélecteur de versions du home utilise maintenant la source centrale `lib/language-versions.ts`.
- La navigation et le footer pointent vers les nouvelles routes de versions et de guide.
- Le home et les pages dynamique partagent le shell `SitePage` pour conserver le navbar et le footer.
- Le footer conserve la version du site récupérée dynamiquement depuis le release GitHub.
- Les versions affichées dans le hero, le home, le playground et le footer utilisent la version stable centrale.
