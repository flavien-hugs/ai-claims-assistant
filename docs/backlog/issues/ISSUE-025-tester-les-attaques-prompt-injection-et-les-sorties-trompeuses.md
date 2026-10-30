# Tester les attaques prompt injection et les sorties trompeuses
> Issue GitHub : [#25](https://github.com/flavien-hugs/ai-claims-assistant/issues/25)

    **Epic :** E05  
    **Priorité :** P0  
    **Labels :** type:security,area:ai  
    **Dépendances :** #023,#009

    ## Contexte

    Vérifier que les documents malveillants ne détournent pas le modèle ou les règles métier.

    ## Sous-tâches

    - [ ] Créer corpus d’attaque
- [ ] tester instruction injection
- [ ] vérifier absence d’outils décisionnels
- [ ] vérifier faits faux mais schema valide
- [ ] documenter mitigations.

    ## Critères d’acceptation

    - [ ] Aucun contenu documentaire ne peut autoriser une décision
- [ ] aucune donnée inter-dossier divulguée
- [ ] les sorties douteuses sont signalées pour revue humaine.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
