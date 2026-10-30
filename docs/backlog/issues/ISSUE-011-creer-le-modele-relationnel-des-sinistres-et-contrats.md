# Créer le modèle relationnel des sinistres et contrats
> Issue GitHub : [#11](https://github.com/flavien-hugs/ai-claims-assistant/issues/11)

    **Epic :** E02  
    **Priorité :** P0  
    **Labels :** type:feature,area:database  
    **Dépendances :** #004,#010

    ## Contexte

    Persister contrats de démonstration, sinistres, participants et historique.

    ## Sous-tâches

    - [ ] Créer modèles SQLAlchemy
- [ ] FK/index/contraintes
- [ ] migrations
- [ ] seeds synthétiques.

    ## Critères d’acceptation

    - [ ] Relations et contraintes appliquées
- [ ] suppression référentielle explicite
- [ ] les données seed sont fictives.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
