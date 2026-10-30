# Extraire le texte des PDF et images
> Issue GitHub : [#17](https://github.com/flavien-hugs/ai-claims-assistant/issues/17)

    **Epic :** E03  
    **Priorité :** P1  
    **Labels :** type:feature,area:documents  
    **Dépendances :** #016

    ## Contexte

    Préparer les textes documentaires pour le pipeline IA.

    ## Sous-tâches

    - [ ] Intégrer PyMuPDF
- [ ] intégrer OCR configurable
- [ ] conserver page/source
- [ ] gérer documents vides/illisibles
- [ ] tests fixtures synthétiques.

    ## Critères d’acceptation

    - [ ] Le texte extrait est rattaché au document et aux pages
- [ ] erreurs documentaires explicites
- [ ] contenu non fiable jamais exécuté.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
