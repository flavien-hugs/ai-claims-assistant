# Mettre en place les modules DDD et les règles de dépendance
> Issue GitHub : [#3](https://github.com/flavien-hugs/ai-claims-assistant/issues/3)

    **Epic :** E00  
    **Priorité :** P0  
    **Labels :** type:architecture,area:domain  
    **Dépendances :** #001

    ## Contexte

    Créer les bounded contexts et les couches domain/application/infrastructure/presentation.

    ## Sous-tâches

    - [ ] Créer les packages identity, claims, documents, ai_assessment, review, audit, notifications
- [ ] documenter les dépendances
- [ ] ajouter ADR initiales.

    ## Critères d’acceptation

    - [ ] Le domaine n’importe ni FastAPI ni SQLAlchemy
- [ ] chaque contexte a une responsabilité documentée
- [ ] les imports sont testables.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
