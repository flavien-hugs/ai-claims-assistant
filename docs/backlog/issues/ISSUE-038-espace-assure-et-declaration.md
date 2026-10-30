# Créer l’espace assuré et le parcours de déclaration
> Issue GitHub : [#52](https://github.com/flavien-hugs/ai-claims-assistant/issues/52)

**Epic :** E10<br>
**Priorité :** P0<br>
**Labels :** type:feature,area:frontend,priority:P0<br>
**Dépendances :** #007,#008,#009,#012,#013,#014

## Contexte

Permettre à un assuré de créer et suivre ses déclarations dans l’interface web responsive, conformément aux cas d’usage et endpoints décrits pour l’espace assuré.

## Sous-tâches

- [ ] Créer les vues d’inscription, connexion et fermeture de session selon le contrat d’authentification.
- [ ] Afficher la liste des dossiers de l’assuré et leur statut, avec pagination lorsque l’API la fournit.
- [ ] Créer et modifier un brouillon avec les informations prévues au cahier des charges.
- [ ] Présenter les erreurs de validation sans perdre les saisies récupérables.
- [ ] Soumettre un dossier puis afficher son statut, sa timeline et les actions possibles.
- [ ] Afficher les notifications applicatives liées aux dossiers et leur état lu/non lu lorsque fourni par le contrat backend.
- [ ] Protéger les routes assuré contre les utilisateurs non connectés et les autres rôles.

## Critères d’acceptation

- [ ] Un assuré peut se connecter, créer un brouillon, le modifier, le soumettre et consulter son historique.
- [ ] Les dossiers affichés proviennent de l’API pour l’utilisateur connecté ; le contrôle d’accès ne repose pas seulement sur l’interface.
- [ ] Les états vide, chargement, validation et erreur sont couverts.
- [ ] Les notifications affichées viennent du backend et respectent les droits de l’utilisateur connecté.
- [ ] Les formulaires sont utilisables sur téléphone et ordinateur.

## Notes d’implémentation

- Ne pas dupliquer dans le navigateur les transitions et règles de validation métier.
- Se conformer aux contrats d’authentification et de déclaration du backend.
- Le contrat API des notifications est à définir côté backend ; ne pas utiliser de notifications fictives.

---

**Epic GitHub :** [E10](https://github.com/flavien-hugs/ai-claims-assistant/issues/50)
