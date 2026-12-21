# Politique de sécurité

## Versions prises en charge

Seule la branche `main` du dépôt `RaJharit77/AirLang-Website` reçoit les correctifs de sécurité.

## Signaler une vulnérabilité

N’ouvrez pas d’issue publique pour une vulnérabilité. Utilisez la [publication privée de conseil de sécurité GitHub](https://github.com/RaJharit77/AirLang-Website/security/advisories/new).

Merci d’inclure :

- l’URL ou la version affectée ;
- les étapes de reproduction ;
- l’impact potentiel ;
- toute information utile pour reproduire le problème de manière contrôlée.

Les mainteneurs prendront contact pour coordonner la correction et la publication.

## Bonnes pratiques du site

- Les pull requests passent le lint et le build dans GitHub Actions.
- Le déploiement Vercel est conditionné au succès de la CI sur `main`.
- Des en-têtes de sécurité HTTP sont configurés dans `next.config.ts`.
- Les secrets Vercel sont stockés dans les secrets GitHub Actions et ne sont pas commités.

Pour toute question de sécurité non liée à une vulnérabilité, vous pouvez contacter les mainteneurs via [GitHub](https://github.com/RaJharit77).
