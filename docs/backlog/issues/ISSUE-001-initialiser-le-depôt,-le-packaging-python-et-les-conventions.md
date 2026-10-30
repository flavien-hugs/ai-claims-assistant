# Initialiser le dépôt, le packaging Python et les conventions
> Issue GitHub : [#1](https://github.com/flavien-hugs/ai-claims-assistant/issues/1)

    **Epic :** E00  
    **Priorité :** P0  
    **Labels :** type:chore,area:foundation  
    **Dépendances :** Aucune

    ## Contexte

    Créer le package `src/`, configurer Python 3.12, les dépendances et les outils de qualité.

    ## Sous-tâches

    - [ ] Créer `pyproject.toml`
- [ ] configurer Ruff et mypy
- [ ] ajouter `.gitignore` et `.env.example`
- [ ] documenter les commandes locales.

    ## Critères d’acceptation

    - [ ] `pip install -e '.[dev]'` fonctionne
- [ ] `ruff check .` et `mypy src` sont configurés
- [ ] aucun secret réel n’est committé.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
