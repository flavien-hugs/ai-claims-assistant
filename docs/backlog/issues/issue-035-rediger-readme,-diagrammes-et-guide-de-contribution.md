# Rédiger README, diagrammes et guide de contribution
> Issue GitHub : [#35](https://github.com/flavien-hugs/ai-claims-assistant/issues/35)

    **Epic :** E09  
    **Priorité :** P2  
    **Labels :** type:docs,area:portfolio  
    **Dépendances :** #003,#005

    ## Contexte

    Documenter l’architecture, l’installation, les limites et les décisions.

    ## Sous-tâches

    - [ ] README
- [ ] C4/contexte
- [ ] ERD
- [ ] séquence LLM
- [ ] ADR
- [ ] guide tests
- [ ] limitations et sécurité.
- [ ] Frontend SvelteKit responsive mobile-first pour l’assuré (photos et notes vocales transcrites comme suggestions) et desktop-first pour le gestionnaire ; phase mobile Flutter ultérieure.

    ## Critères d’acceptation

    - [ ] Un développeur peut lancer le projet à partir du README
- [ ] Le README distingue l’expérience web mobile-first SvelteKit du client Flutter hors MVP et explique le statut non décisionnel des transcriptions audio.
- [ ] diagrammes à jour
- [ ] aucune fonctionnalité non implémentée annoncée comme terminée.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
