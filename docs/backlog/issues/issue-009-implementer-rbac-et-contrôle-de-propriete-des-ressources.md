# Implémenter RBAC et contrôle de propriété des ressources
> Issue GitHub : [#9](https://github.com/flavien-hugs/ai-claims-assistant/issues/9)

    **Epic :** E01  
    **Priorité :** P0  
    **Labels :** type:security,area:identity  
    **Dépendances :** #006,#007

    ## Contexte

    Vérifier rôle, affectation et propriétaire au niveau des cas d’utilisation.

    ## Sous-tâches

    - [ ] Créer policies/permissions
- [ ] helpers d’autorisation
- [ ] tests IDOR
- [ ] tests gestionnaire affecté/non affecté.

    ## Critères d’acceptation

    - [ ] Un assuré ne lit jamais le dossier d’un autre
- [ ] un gestionnaire est limité à son périmètre
- [ ] les contrôles ne reposent pas uniquement sur les routes.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
