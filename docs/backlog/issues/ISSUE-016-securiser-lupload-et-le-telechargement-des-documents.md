# Sécuriser l’upload et le téléchargement des documents
> Issue GitHub : [#16](https://github.com/flavien-hugs/ai-claims-assistant/issues/16)

**Epic :** E03<br>
**Priorité :** P0<br>
**Labels :** type:security,area:documents<br>
**Dépendances :** #009,#015,#005

## Contexte

Implémenter l’upload contrôlé et le téléchargement autorisé de PDF, images et notes vocales.

## Sous-tâches

- [ ] Valider taille, extension et MIME réel pour PDF, images et formats audio autorisés.
- [ ] Générer une clé de stockage privée.
- [ ] Intégrer MinIO.
- [ ] Scanner avec ClamAV avant traitement.
- [ ] Fournir une URL temporaire après contrôle d’accès.
- [ ] Ajouter les tests d’accès.

## Critères d’acceptation

- [ ] PDF/JPEG/PNG et formats audio explicitement autorisés selon la configuration.
- [ ] Les fichiers malveillants ou de type incohérent sont rejetés.
- [ ] Le document d’un autre assuré reste inaccessible.

## Notes d’implémentation

- Respecter les frontières DDD et les règles Clean Architecture.
- Définir l’allowlist audio en cohérence avec les formats réellement produits par les navigateurs supportés ; ne jamais faire confiance au seul MIME déclaré par le client.
- Ajouter ou mettre à jour les tests pertinents.
- Mettre à jour la documentation et les exemples de configuration.
