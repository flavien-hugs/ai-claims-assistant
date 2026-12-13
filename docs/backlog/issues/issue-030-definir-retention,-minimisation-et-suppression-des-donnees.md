# Définir rétention, minimisation et suppression des données
> Issue GitHub : [#30](https://github.com/flavien-hugs/ai-claims-assistant/issues/30)

**Epic :** E07<br>
**Priorité :** P1<br>
**Labels :** type:security,area:privacy<br>
**Dépendances :** #015,#029

## Contexte

Documenter et implémenter les politiques de conservation du MVP, y compris pour les vocaux originaux et les transcriptions dérivées.

## Sous-tâches

- [ ] Inventorier les données, originaux audio et transcriptions dérivées.
- [ ] Définir les durées de conservation.
- [ ] Créer la procédure de purge.
- [ ] Traiter les fichiers et leurs métadonnées.
- [ ] Documenter les fournisseurs IA.

## Critères d’acceptation

- [ ] La politique est documentée.
- [ ] La purge est testée sur des données synthétiques.
- [ ] Aucune donnée réelle n’est présente dans les fixtures ou démonstrations.
- [ ] Les durées et suppressions couvrent les vocaux originaux et leurs transcriptions.

## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
