# E04 — Traitements asynchrones et fiabilité
> Issue GitHub : [#41](https://github.com/flavien-hugs/ai-claims-assistant/issues/41)

    **Type :** Epic  
    **Priorité :** P0  
    **Label :** `#E04`

    ## Objectif

    Orchestrer les traitements via Celery/Redis et garantir la publication fiable des événements.

    ## Issues enfants

    - [ ] #018 — Configurer Celery et les files de traitement
- [ ] #019 — Implémenter Transactional Outbox et dispatcher
- [ ] #020 — Orchestrer le pipeline de traitement d’un dossier

    ## Critères d’acceptation de l’Epic

    - [ ] Toutes les issues enfants prioritaires sont terminées et validées.
    - [ ] Les tests automatisés associés passent.
    - [ ] La documentation technique est mise à jour.
    - [ ] Aucun contrôle de sécurité critique n’est contourné.
