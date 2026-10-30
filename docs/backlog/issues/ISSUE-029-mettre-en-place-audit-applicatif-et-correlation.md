# Mettre en place audit applicatif et corrélation
> Issue GitHub : [#29](https://github.com/flavien-hugs/ai-claims-assistant/issues/29)

    **Epic :** E07  
    **Priorité :** P0  
    **Labels :** type:security,area:audit  
    **Dépendances :** #002,#009

    ## Contexte

    Tracer les actions sensibles sans journaliser les secrets ou contenus sensibles inutiles.

    ## Sous-tâches

    - [ ] Créer AuditLog
- [ ] middleware correlation ID
- [ ] événements métier
- [ ] filtrage PII/secrets
- [ ] accès admin contrôlé.

    ## Critères d’acceptation

    - [ ] Actions sensibles traçables
- [ ] tokens/mots de passe absents des logs
- [ ] chaque requête a un identifiant de corrélation.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
