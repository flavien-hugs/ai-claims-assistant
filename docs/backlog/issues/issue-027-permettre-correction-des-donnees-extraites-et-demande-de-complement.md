# Permettre correction des données extraites et demande de complément
> Issue GitHub : [#27](https://github.com/flavien-hugs/ai-claims-assistant/issues/27)

    **Epic :** E06  
    **Priorité :** P1  
    **Labels :** type:feature,area:review  
    **Dépendances :** #023,#026

    ## Contexte

    Permettre la correction humaine avec conservation de la provenance.

    ## Sous-tâches

    - [ ] Créer modèle de correction
- [ ] conserver avant/après
- [ ] endpoints patch et request-information
- [ ] notifications
- [ ] tests.

    ## Critères d’acceptation

    - [ ] Toute correction identifie acteur, date, ancienne/nouvelle valeur
- [ ] demande de complément change le statut
- [ ] l’assuré peut répondre.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
