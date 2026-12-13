# Configurer Celery et les files de traitement
> Issue GitHub : [#18](https://github.com/flavien-hugs/ai-claims-assistant/issues/18)

    **Epic :** E04  
    **Priorité :** P0  
    **Labels :** type:feature,area:async  
    **Dépendances :** #005

    ## Contexte

    Exécuter les traitements longs hors du cycle HTTP.

    ## Sous-tâches

    - [ ] Configurer app Celery
- [ ] queues document/ai
- [ ] retries/backoff
- [ ] timeouts
- [ ] task health check
- [ ] tests worker.

    ## Critères d’acceptation

    - [ ] Le worker démarre
- [ ] une tâche de test s’exécute
- [ ] erreurs et retries sont observables
- [ ] tâches sérialisées en JSON.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
