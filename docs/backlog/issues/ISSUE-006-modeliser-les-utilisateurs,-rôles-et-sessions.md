# Modéliser les utilisateurs, rôles et sessions
> Issue GitHub : [#6](https://github.com/flavien-hugs/ai-claims-assistant/issues/6)

    **Epic :** E01  
    **Priorité :** P0  
    **Labels :** type:feature,area:identity  
    **Dépendances :** #004

    ## Contexte

    Définir les entités et tables nécessaires à l’identité et aux sessions.

    ## Sous-tâches

    - [ ] Créer User, Role, UserRole
- [ ] définir enums/règles
- [ ] créer migrations
- [ ] ajouter contraintes uniques et index.

    ## Critères d’acceptation

    - [ ] Email unique
- [ ] compte désactivé non authentifiable
- [ ] rôles persistés
- [ ] migrations testées.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
