# Créer Dockerfile et Docker Compose de développement
> Issue GitHub : [#5](https://github.com/flavien-hugs/ai-claims-assistant/issues/5)

    **Epic :** E00  
    **Priorité :** P0  
    **Labels :** type:devops,area:infra  
    **Dépendances :** #001,#002

    ## Contexte

    Fournir un environnement local reproductible pour API, worker et dépendances.

    ## Sous-tâches

    - [ ] Créer Dockerfile
- [ ] configurer PostgreSQL, Redis, MinIO et ClamAV
- [ ] ajouter volumes, healthchecks et variables
- [ ] documenter le démarrage.

    ## Critères d’acceptation

    - [ ] `docker compose config` est valide
- [ ] `docker compose up --build` démarre les services
- [ ] API accessible sur le port documenté.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
