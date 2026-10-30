# Orchestrer le pipeline de traitement d’un dossier
> Issue GitHub : [#20](https://github.com/flavien-hugs/ai-claims-assistant/issues/20)

    **Epic :** E04  
    **Priorité :** P1  
    **Labels :** type:feature,area:async  
    **Dépendances :** #017,#019,#023

    ## Contexte

    Relier scan, extraction documentaire et analyse IA via des tâches idempotentes.

    ## Sous-tâches

    - [ ] Créer orchestrateur
- [ ] statuts de traitement
- [ ] corrélation
- [ ] gestion échec/reprise
- [ ] tests de bout en bout worker.

    ## Critères d’acceptation

    - [ ] La soumission répond sans attendre OCR/LLM
- [ ] état consultable
- [ ] échec IA ne rend pas le dossier inaccessible
- [ ] rejeu idempotent.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
