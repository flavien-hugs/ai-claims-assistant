# Définir les schémas de sortie et le contrat provider IA
> Issue GitHub : [#21](https://github.com/flavien-hugs/ai-claims-assistant/issues/21)

    **Epic :** E05  
    **Priorité :** P0  
    **Labels :** type:feature,area:ai  
    **Dépendances :** #003

    ## Contexte

    Créer un contrat fournisseur-agnostique pour l’évaluation de sinistre.

    ## Sous-tâches

    - [ ] Créer modèles Pydantic
- [ ] ClaimAssessmentProvider Protocol
- [ ] champs sourcés
- [ ] confidence par champ
- [ ] versionner schema.

    ## Critères d’acceptation

    - [ ] Sortie invalide rejetée
- [ ] valeurs inconnues représentées explicitement
- [ ] contrat testable avec FakeProvider.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
