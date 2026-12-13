# Créer l’application FastAPI et les endpoints de santé
> Issue GitHub : [#2](https://github.com/flavien-hugs/ai-claims-assistant/issues/2)

    **Epic :** E00  
    **Priorité :** P0  
    **Labels :** type:feature,area:api  
    **Dépendances :** #001

    ## Contexte

    Créer le point d’entrée API et les endpoints de liveness/readiness.

    ## Sous-tâches

    - [ ] Créer `apps/api/main.py`
- [ ] configurer le titre/version OpenAPI
- [ ] ajouter `/health/live` et `/health/ready`
- [ ] ajouter tests HTTP.

    ## Critères d’acceptation

    - [ ] L’API démarre
- [ ] `/health/live` retourne 200
- [ ] OpenAPI est disponible
- [ ] tests passent.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
