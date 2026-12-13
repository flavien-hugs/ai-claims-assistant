# Implémenter l’adaptateur OpenAI Structured Outputs
> Issue GitHub : [#22](https://github.com/flavien-hugs/ai-claims-assistant/issues/22)

    **Epic :** E05  
    **Priorité :** P0  
    **Labels :** type:feature,area:ai  
    **Dépendances :** #021

    ## Contexte

    Appeler le LLM avec sortie structurée et prompt versionné.

    ## Sous-tâches

    - [ ] Créer OpenAI provider
- [ ] config modèle
- [ ] Structured Outputs
- [ ] timeouts
- [ ] gestion refus/erreurs
- [ ] tests avec mock transport.

    ## Critères d’acceptation

    - [ ] Aucune clé API codée en dur
- [ ] réponse validée par Pydantic
- [ ] prompt/schema versionnés
- [ ] appels simulables en tests.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
