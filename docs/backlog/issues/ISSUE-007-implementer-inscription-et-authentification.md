# Implémenter inscription et authentification
> Issue GitHub : [#7](https://github.com/flavien-hugs/ai-claims-assistant/issues/7)

    **Epic :** E01  
    **Priorité :** P0  
    **Labels :** type:feature,area:identity  
    **Dépendances :** #006

    ## Contexte

    Fournir l’inscription et la connexion avec stockage sécurisé des mots de passe.

    ## Sous-tâches

    - [ ] Hacher Argon2id
- [ ] implémenter register/login
- [ ] normaliser email
- [ ] limiter les tentatives
- [ ] tester les erreurs.

    ## Critères d’acceptation

    - [ ] Aucun mot de passe en clair en base/log
- [ ] inscription dupliquée rejetée
- [ ] login valide délivre les tokens prévus.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
