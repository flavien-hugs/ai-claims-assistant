# Configurer PostgreSQL, SQLAlchemy async et Alembic
> Issue GitHub : [#4](https://github.com/flavien-hugs/ai-claims-assistant/issues/4)

    **Epic :** E00  
    **Priorité :** P0  
    **Labels :** type:feature,area:database  
    **Dépendances :** #001

    ## Contexte

    Préparer la connexion asynchrone et les migrations de base.

    ## Sous-tâches

    - [ ] Créer Base/metadata
- [ ] configurer async engine et session factory
- [ ] connecter Alembic à la configuration
- [ ] ajouter healthcheck DB.

    ## Critères d’acceptation

    - [ ] L’application peut ouvrir une session async
- [ ] `alembic upgrade head` fonctionne sur une base vide
- [ ] aucun accès DB synchrone dans le chemin API.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
