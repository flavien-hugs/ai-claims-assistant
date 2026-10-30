# Sécuriser l’upload et le téléchargement des documents
> Issue GitHub : [#16](https://github.com/flavien-hugs/ai-claims-assistant/issues/16)

    **Epic :** E03  
    **Priorité :** P0  
    **Labels :** type:security,area:documents  
    **Dépendances :** #009,#015,#005

    ## Contexte

    Implémenter upload contrôlé et téléchargement autorisé.

    ## Sous-tâches

    - [ ] Valider taille/extension/MIME réel
- [ ] générer storage key
- [ ] intégrer MinIO
- [ ] scan ClamAV avant traitement
- [ ] URL temporaire
- [ ] tests d’accès.

    ## Critères d’acceptation

    - [ ] PDF/JPEG/PNG autorisés selon configuration
- [ ] fichier malveillant ou type incohérent rejeté
- [ ] document d’un autre assuré inaccessible.

    ## Notes d’implémentation

    - Respecter les frontières DDD et les règles Clean Architecture.
    - Ajouter ou mettre à jour les tests pertinents.
    - Mettre à jour la documentation et les exemples de configuration.
