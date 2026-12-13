# Créer l’affectation et la revue gestionnaire
> Issue GitHub : [#26](https://github.com/flavien-hugs/ai-claims-assistant/issues/26)

    **Epic :** E06  
    **Priorité :** P1  
    **Labels :** type:feature,area:review  
    **Dépendances :** #009,#014

    ## Contexte

    Permettre aux gestionnaires autorisés d’ouvrir et prendre en charge un dossier.

    ## Sous-tâches

    - [ ] Créer ClaimReview
- [ ] endpoints liste/détail/assign/start-review
- [ ] règles d’affectation
- [ ] audit.

    ## Critères d’acceptation

    - [ ] Seuls gestionnaires autorisés accèdent aux dossiers de leur périmètre
- [ ] affectation historisée
- [ ] revue liée à un utilisateur humain.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
