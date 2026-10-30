# Créer l’espace gestionnaire de revue et de décision
> Issue GitHub : [#54](https://github.com/flavien-hugs/ai-claims-assistant/issues/54)

**Epic :** E10<br>
**Priorité :** P1<br>
**Labels :** type:feature,area:frontend,priority:P1<br>
**Dépendances :** #009,#020,#023,#026,#027,#028,#043

## Contexte

Donner au gestionnaire un espace pour examiner les dossiers auxquels il a accès, comprendre l’analyse IA, corriger les données et enregistrer lui-même une décision.

## Sous-tâches

- [ ] Créer une file des dossiers accessibles avec statuts et filtres pris en charge par l’API.
- [ ] Afficher le détail du dossier, ses pièces, sa timeline et les analyses IA disponibles.
- [ ] Permettre l’écoute sécurisée des notes vocales originales et afficher la transcription liée avec sa provenance et son statut « à vérifier ».
- [ ] Permettre de corriger une transcription comme une autre donnée extraite, sans écraser le vocal source ni perdre la trace de la suggestion initiale.
- [ ] Présenter la provenance et les éléments de preuve des données extraites lorsque l’API les fournit.
- [ ] Permettre l’affectation et le démarrage de la revue selon les permissions.
- [ ] Présenter les notifications applicatives de revue et d’affectation liées aux dossiers lorsque le contrat backend les expose.
- [ ] Permettre la correction des données, la demande de complément, la décision humaine et la clôture via les cas d’usage backend.
- [ ] Afficher une analyse indisponible, échouée ou en attente sans bloquer la revue humaine.

## Critères d’acceptation

- [ ] Le gestionnaire ne voit que les dossiers autorisés par le backend.
- [ ] Les données extraites restent identifiées comme suggestions IA jusqu’à leur vérification humaine.
- [ ] Les actions indiquent le résultat confirmé par l’API et préviennent les doubles soumissions.
- [ ] Les notifications n’exposent aucun dossier en dehors du périmètre retourné par l’API.
- [ ] Aucune acceptation ou décision automatique fondée sur un score LLM n’est proposée.
- [ ] Toute transcription reste liée au document audio d’origine et visible comme suggestion IA jusqu’à validation humaine.

## Notes d’implémentation

- Ne jamais présenter une suggestion IA comme une décision ou une information vérifiée.
- Les autorisations sur les dossiers et les documents sont toujours imposées par le backend.
- Le gestionnaire peut instruire le dossier à partir de l’audio original même si la transcription échoue ou reste en attente.
- Le contrat API des notifications est à définir côté backend ; ne pas afficher de données simulées comme réelles.

---

**Epic GitHub :** [E10](https://github.com/flavien-hugs/ai-claims-assistant/issues/50)
