# Gérer les justificatifs et les demandes de complément côté assuré
> Issue GitHub : [#53](https://github.com/flavien-hugs/ai-claims-assistant/issues/53)

**Epic :** E10<br>
**Priorité :** P0<br>
**Labels :** type:feature,area:frontend,priority:P0<br>
**Dépendances :** #015,#016,#017,#020,#027,#043

## Contexte

Compléter le parcours mobile-first de l’assuré avec les pièces justificatives, la visibilité du traitement documentaire et les réponses aux demandes de complément. La capture photo peut utiliser l’appareil du téléphone ; les notes vocales sont téléversées comme pièces audio et liées à leur transcription asynchrone.

## Sous-tâches

- [ ] Permettre la prise de photo, le choix depuis la galerie/fichiers et la liste des documents selon les formats et limites de l’API.
- [ ] Téléverser les notes vocales dans les formats audio explicitement autorisés par le contrat d’upload.
- [ ] Présenter la progression, la reprise sur erreur réseau, l’analyse antivirus et l’état de transcription du vocal.
- [ ] Présenter le statut de traitement de chaque pièce et les erreurs de contrôle de fichier.
- [ ] Permettre le téléchargement autorisé des pièces avec le mécanisme fourni par le backend.
- [ ] Afficher les informations manquantes et demandes de complément sans exposer les notes internes du gestionnaire.
- [ ] Permettre à l’assuré de répondre et de transmettre les informations ou pièces demandées.
- [ ] Gérer les reprises après interruption ou erreur réseau sans dupliquer silencieusement les pièces.

## Critères d’acceptation

- [ ] L’assuré peut joindre et consulter les pièces de son dossier ainsi que leur statut.
- [ ] L’assuré peut répondre à une demande de complément et voit la confirmation ou l’erreur de l’API.
- [ ] Les fichiers refusés et erreurs sont présentés clairement ; l’interface ne prétend pas qu’un document a été analysé avant confirmation du statut.
- [ ] Les téléchargements restent soumis aux contrôles d’accès backend.
- [ ] La photo depuis l’appareil a un repli vers la galerie/fichiers ; un refus de permission ne bloque pas l’envoi de documents déjà disponibles.
- [ ] L’audio reste associé au dossier ; le statut de transcription et le lien vers le vocal source sont visibles.

## Notes d’implémentation

- Les restrictions de type, taille, analyse antivirus et accès aux documents sont appliquées par le backend.
- Ne pas supposer un format audio unique côté navigateur ; détecter le format enregistré et le vérifier avec l’allowlist du backend.
- Prévoir une progression d’envoi et un retour d’échec compréhensible.

---

**Epic GitHub :** [E10](https://github.com/flavien-hugs/ai-claims-assistant/issues/50)
