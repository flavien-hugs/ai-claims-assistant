# Transcrire les notes vocales comme suggestions IA vérifiables
> Issue GitHub : [#59](https://github.com/flavien-hugs/ai-claims-assistant/issues/59)


**Epic :** E05<br>
**Priorité :** P0<br>
**Labels :** type:feature,area:ai,area:documents,priority:P0<br>
**Dépendances :** #016,#018,#019,#021

## Contexte

Le parcours mobile-first permet à l’assuré d’enregistrer une note vocale comme récit du sinistre. Le système conserve le média original et produit une transcription asynchrone pour aider l’assuré et le gestionnaire à relire les faits. Cette transcription est une sortie IA incertaine, jamais une donnée validée ni une décision d’assurance.

## Sous-tâches

- [ ] Définir un port fournisseur-agnostique de transcription audio dans la couche Application, sans dépendance du domaine à un fournisseur.
- [ ] Comparer les options compatibles avec le contrat de données, la confidentialité, le coût, la disponibilité et les langues visées ; implémenter un adaptateur après décision documentée.
- [ ] Vérifier le format, la durée, la taille et le statut antivirus du vocal avant traitement.
- [ ] Déclencher le traitement par Celery/Outbox, avec idempotence, retry borné et statuts explicites en attente, terminé ou en erreur.
- [ ] Conserver la transcription avec un lien obligatoire vers le document audio source, le fournisseur/modèle, la langue si connue et la version de schéma.
- [ ] Rendre le texte et son statut disponibles au gestionnaire avec provenance et possibilité de correction sans altérer l’original.
- [ ] Prévoir des tests synthétiques multilingues, bruités, silencieux, trop longs et en échec, sans voix réelle dans les fixtures.

## Critères d’acceptation

- [ ] Aucun vocal n’est traité avant validation d’upload et de sécurité ; l’original est conservé selon la politique de rétention.
- [ ] Chaque transcription est traçable jusqu’au document source et à sa version de traitement.
- [ ] Les erreurs, absences de parole et ambiguïtés sont représentées explicitement ; aucun contenu manquant n’est inventé.
- [ ] La transcription est présentée comme suggestion à vérifier et ne déclenche ni acceptation, ni rejet, ni montant d’indemnisation.
- [ ] Une indisponibilité du service n’empêche ni la conservation du vocal ni la revue humaine de l’original.
- [ ] Les événements de traitement et corrections humaines sont auditables.

## Notes d’implémentation

- Respecter DDD/Clean Architecture ; le port de transcription est indépendant du port d’évaluation de sinistre.
- Ne pas supposer un MIME navigateur unique. Vérifier formats, limites, HTTPS et permissions caméra/microphone aux frontières d’API.
- Appliquer les décisions de minimisation, conservation et suppression définies dans #030 au vocal et à sa transcription.
- Mettre à jour le contrat OpenAPI, les tests d’intégration et la documentation au moment de l’implémentation.
- L’ADR [ADR-002](../../architecture/decisions/adr-002-transcription-provider.md) cadre le POC comparatif Azure AI Speech / OpenAI et les validations préalables ; aucun fournisseur n’est autorisé en production par ce cadrage seul.

---

**Epic GitHub :** [E05](https://github.com/flavien-hugs/ai-claims-assistant/issues/42)
