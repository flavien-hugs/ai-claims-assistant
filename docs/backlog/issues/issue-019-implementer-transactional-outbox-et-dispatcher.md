# Implémenter Transactional Outbox et dispatcher
> Issue GitHub : [#19](https://github.com/flavien-hugs/ai-claims-assistant/issues/19)

    **Epic :** E04  
    **Priorité :** P0  
    **Labels :** type:architecture,area:async  
    **Dépendances :** #004,#018

    ## Contexte

    Garantir la cohérence entre transaction métier et publication de tâche.

    ## Sous-tâches

    - [ ] Créer table outbox
- [ ] écrire événement dans transaction
- [ ] dispatcher
- [ ] marquer publication
- [ ] gestion doublons
- [ ] tests crash/replay.

    ## Critères d’acceptation

    - [ ] Un rollback ne publie pas l’événement
- [ ] un événement non publié est rejoué
- [ ] doublons sans effet métier supplémentaire.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
