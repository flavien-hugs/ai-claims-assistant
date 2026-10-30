# Ajouter observabilité et readiness réelle
> Issue GitHub : [#33](https://github.com/flavien-hugs/ai-claims-assistant/issues/33)

    **Epic :** E08  
    **Priorité :** P1  
    **Labels :** type:feature,area:observability  
    **Dépendances :** #002,#018,#029

    ## Contexte

    Mesurer santé API, worker, DB, queue et appels IA.

    ## Sous-tâches

    - [ ] Logs JSON
- [ ] métriques latence/queue/LLM
- [ ] readiness PostgreSQL/Redis
- [ ] Sentry optionnel
- [ ] filtrage PII.

    ## Critères d’acceptation

    - [ ] Readiness échoue si dépendance critique indisponible
- [ ] logs corrélables
- [ ] données sensibles filtrées.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
