# Changelog

<!-- AIRLANG-SYNC:START -->
## Synchronisation AirLang
- Release suivie : `v2.12.0`
- Commit suivi : `b8285b39aa9334d13ee8cd95d02899ee26f0eef0`
- Versions synchronisées : v2.12.0, v2.11.0, v2.10.0, v2.9.0, v2.8.0, v2.7.0, v2.6.3, v2.6.2, v2.6.1, v2.6.0, v2.5.0, v2.4.0, v2.3.0, v2.2.0, v2.1.0, v2.0.0, v1.0.1, v1.0.0
<!-- AIRLANG-SYNC:END -->

## [Unreleased]

### Added

- Méthode d’installation `wind` dans la page `/installation` et le guide de démarrage, avec gestion native des paquets AirLang embarqués.
- Installation épinglable et politique de stabilité sans expiration au 15 janvier 2027.
- Routes dynamiques `/versions/[version]` pour toutes les versions AirLang issues des tags et releases GitHub.
- Routes dynamiques `/guide/[chapter]` pour les 10 chapitres du guide pas à pas.
- Pages de liste `/versions` et `/guide`, avec liens vers les releases, les tags et la documentation source.
- Changelog du site disponible dans le footer.
- Page `/installation` avec les méthodes wind, Cargo, scripts, archive et sources.
- Navigation latérale et mobile améliorées dans les chapitres du guide.
- Fond animé global via `AmbientBackground` dans le layout racine, sur toutes les pages.
- Section « Parcours de démarrage » sur la page d’accueil avec liens vers l’installation, le guide et les versions.

### Changed

- Le sélecteur de versions du home utilise maintenant la source centrale `lib/language-versions.ts`.
- La navigation et le footer pointent vers les nouvelles routes de versions et de guide.
- Le home et les pages dynamique partagent le shell `SitePage` pour conserver le navbar et le footer.
- Le footer conserve la version du site récupérée dynamiquement depuis le release GitHub.
- Les versions affichées dans le hero, le home, le playground et le footer utilisent la version stable centrale.
