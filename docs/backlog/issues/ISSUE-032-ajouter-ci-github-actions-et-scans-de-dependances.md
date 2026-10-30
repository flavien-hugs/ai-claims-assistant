# Ajouter CI GitHub Actions et scans de dépendances
> Issue GitHub : [#32](https://github.com/flavien-hugs/ai-claims-assistant/issues/32)

    **Epic :** E08  
    **Priorité :** P1  
    **Labels :** type:devops,area:ci  
    **Dépendances :** #001,#031

    ## Contexte

    Automatiser lint, typecheck, tests et build d’image.

    ## Sous-tâches

    - [ ] Workflow PR
- [ ] Ruff
- [ ] mypy
- [ ] pytest
- [ ] build Docker
- [ ] scan dépendances
- [ ] cache pip.

    ## Critères d’acceptation

    - [ ] PR bloquée en cas d’échec
- [ ] image construite
- [ ] secrets fournis via GitHub Secrets
- [ ] pas de déploiement depuis fork non fiable.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
