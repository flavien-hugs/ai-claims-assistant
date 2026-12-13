# Implémenter modification de brouillon et soumission
> Issue GitHub : [#13](https://github.com/flavien-hugs/ai-claims-assistant/issues/13)

    **Epic :** E02  
    **Priorité :** P0  
    **Labels :** type:feature,area:claims  
    **Dépendances :** #012

    ## Contexte

    Permettre de modifier un brouillon et de le soumettre avec idempotence.

    ## Sous-tâches

    - [ ] Créer PATCH
- [ ] use case SubmitClaim
- [ ] valider préconditions
- [ ] clé Idempotency-Key
- [ ] écrire historique de statut.

    ## Critères d’acceptation

    - [ ] Seul un brouillon modifiable l’est
- [ ] soumission répétée idempotente
- [ ] statut et historique cohérents
- [ ] réponse 202 si traitement différé.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
