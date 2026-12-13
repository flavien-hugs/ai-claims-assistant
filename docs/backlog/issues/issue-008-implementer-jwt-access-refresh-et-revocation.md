# Implémenter JWT access/refresh et révocation
> Issue GitHub : [#8](https://github.com/flavien-hugs/ai-claims-assistant/issues/8)

    **Epic :** E01  
    **Priorité :** P0  
    **Labels :** type:feature,area:identity  
    **Dépendances :** #007

    ## Contexte

    Gérer des access tokens courts et des refresh tokens rotatifs et révocables.

    ## Sous-tâches

    - [ ] Définir claims et validation iss/aud/exp/iat/jti
- [ ] stocker hash refresh
- [ ] rotation
- [ ] logout/révocation
- [ ] tests.

    ## Critères d’acceptation

    - [ ] Token expiré/invalide rejeté
- [ ] refresh réutilisé détecté
- [ ] logout invalide la session
- [ ] clés absentes empêchent le démarrage sécurisé hors mode local.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
