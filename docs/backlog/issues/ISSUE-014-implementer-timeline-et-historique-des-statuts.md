# Implémenter timeline et historique des statuts
> Issue GitHub : [#14](https://github.com/flavien-hugs/ai-claims-assistant/issues/14)

    **Epic :** E02  
    **Priorité :** P1  
    **Labels :** type:feature,area:claims  
    **Dépendances :** #013,#009

    ## Contexte

    Exposer la chronologie des événements visibles par l’utilisateur autorisé.

    ## Sous-tâches

    - [ ] Créer ClaimStatusHistory
- [ ] écrire à chaque transition
- [ ] endpoint timeline
- [ ] filtrer les données internes.

    ## Critères d’acceptation

    - [ ] Chaque transition produit une entrée
- [ ] ordre chronologique stable
- [ ] contrôle d’accès appliqué.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
