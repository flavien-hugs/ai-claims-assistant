# Enregistrer une décision humaine et clôturer un dossier
> Issue GitHub : [#28](https://github.com/flavien-hugs/ai-claims-assistant/issues/28)

    **Epic :** E06  
    **Priorité :** P1  
    **Labels :** type:feature,area:review  
    **Dépendances :** #026,#027

    ## Contexte

    Permettre une décision explicite par un gestionnaire autorisé.

    ## Sous-tâches

    - [ ] Créer ClaimDecision
- [ ] raisons obligatoires selon décision
- [ ] endpoint decision/close
- [ ] audit
- [ ] tests de transition.

    ## Critères d’acceptation

    - [ ] Décision sans utilisateur humain rejetée
- [ ] l’IA ne peut pas appeler ce cas d’utilisation
- [ ] statut et historique cohérents.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
