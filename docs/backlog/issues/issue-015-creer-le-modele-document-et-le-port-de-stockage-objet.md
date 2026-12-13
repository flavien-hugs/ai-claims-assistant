# Créer le modèle Document et le port de stockage objet
> Issue GitHub : [#15](https://github.com/flavien-hugs/ai-claims-assistant/issues/15)

**Epic :** E03<br>
**Priorité :** P0<br>
**Labels :** type:feature,area:documents<br>
**Dépendances :** #004,#003

## Contexte

Définir les métadonnées et l’abstraction de stockage des pièces (images, documents et vocaux), sans écraser les originaux par les extractions ou transcriptions dérivées.

## Sous-tâches

    - [ ] Créer Document et DocumentRepository/StoragePort
- [ ] checksum SHA-256
- [ ] statuts de traitement
- [ ] migrations.

## Critères d’acceptation

    - [ ] Les métadonnées référencent une clé privée
- [ ] checksum calculé
- [ ] aucune URL publique permanente stockée.

## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
