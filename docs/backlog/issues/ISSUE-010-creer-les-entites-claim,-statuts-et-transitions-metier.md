# Créer les entités Claim, statuts et transitions métier
> Issue GitHub : [#10](https://github.com/flavien-hugs/ai-claims-assistant/issues/10)

    **Epic :** E02  
    **Priorité :** P0  
    **Labels :** type:feature,area:claims  
    **Dépendances :** #003

    ## Contexte

    Implémenter l’agrégat Claim et les transitions autorisées.

    ## Sous-tâches

    - [ ] Créer Claim, ClaimStatus, ClaimReference
- [ ] implémenter transition_to
- [ ] définir invariants
- [ ] tests unitaires.

    ## Critères d’acceptation

    - [ ] Transitions valides acceptées
- [ ] transitions interdites rejetées
- [ ] horodatage et version mis à jour
- [ ] aucun statut arbitraire accepté.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
