# Changelog

## [Unreleased]

### Added

- Routes dynamiques `/versions/[version]` pour les 9 versions AirLang issues des tags et releases GitHub.
- Routes dynamiques `/guide/[chapter]` pour les 10 chapitres du guide pas à pas.
- Pages de liste `/versions` et `/guide`, avec liens vers les releases, les tags et la documentation source.
- Changelog du site disponible dans le footer.

### Changed

- Le sélecteur de versions du home utilise maintenant la source centrale `lib/language-versions.ts`.
- La navigation et le footer pointent vers les nouvelles routes de versions et de guide.
- Le home et les pages dynamique partagent le shell `SitePage` pour conserver le navbar et le footer.
- Le footer conserve la version du site récupérée dynamiquement depuis le release GitHub.
