# Créer les entités Claim, statuts et transitions métier
> Issue GitHub : [#10](https://github.com/flavien-hugs/ai-claims-assistant/issues/10)

    **Epic :** E02  
    **Priorité :** P0  
    **Labels :** type:feature,area:claims  
    **Dépendances :** #003

## Contexte

Implémenter l’agrégat Claim et les transitions autorisées.

## Sous-tâches

- [x] Créer `Claim`, `ClaimStatus`, `ClaimType` et `ClaimReference`.
- [x] Implémenter `transition_to` avec contrôle de version optimiste.
- [x] Définir les invariants d’état, de type, de description et d’horodatage.
- [x] Ajouter les tests unitaires des invariants et transitions.

## Critères d’acceptation

- [x] Transitions valides acceptées.
- [x] Transitions interdites et statuts inconnus rejetés.
- [x] Horodatage de soumission et version mis à jour à chaque transition.
- [x] Aucun statut ou type de sinistre arbitraire accepté.
- [x] Référence validée au format `CLM-YYYY-NNNNNN`.

## Notes d’implémentation

- Respecter les frontières DDD/Clean Architecture.
- Ajouter ou mettre à jour les tests pertinents.
- Mettre à jour la documentation et les exemples de configuration.
