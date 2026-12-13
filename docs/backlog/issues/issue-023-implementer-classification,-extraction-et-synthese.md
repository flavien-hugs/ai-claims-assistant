# Implémenter classification, extraction et synthèse
> Issue GitHub : [#23](https://github.com/flavien-hugs/ai-claims-assistant/issues/23)

    **Epic :** E05  
    **Priorité :** P0  
    **Labels :** type:feature,area:ai  
    **Dépendances :** #017,#022

    ## Contexte

    Extraire les informations de déclaration et de documents et générer une synthèse.

    ## Sous-tâches

    - [ ] Créer use case AssessClaim
- [ ] fournir contexte minimal
- [ ] distinguer explicite/inféré
- [ ] findings manquants/incohérences
- [ ] persister assessment.

    ## Critères d’acceptation

    - [ ] Aucune information absente n’est inventée
- [ ] ambiguïté conservée
- [ ] résultat lié à modèle/prompt/schema
- [ ] pas de décision d’indemnisation.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
