# E10 — Frontend web responsive SvelteKit

> Issue GitHub : [#50](https://github.com/flavien-hugs/ai-claims-assistant/issues/50)

**Type :** Epic<br>
**Priorité :** P0<br>
**Labels :** `type:epic`, `area:frontend`, `priority:P0`

## Objectif

Livrer l’interface web responsive prévue pour le MVP, en SvelteKit et connectée à l’API FastAPI. Elle couvre les parcours de l’assuré et du gestionnaire ainsi que l’administration minimale prévue au cahier des charges.

Le frontend présente et orchestre les cas d’usage backend ; il ne réimplémente pas les règles métier et ne remplace pas les contrôles d’autorisation côté serveur. Le parcours assuré est conçu mobile-first pour permettre la déclaration sur le téléphone le plus directement accessible à la personne ; caméra et microphone servent à joindre photos et notes vocales après un geste explicite. La revue gestionnaire privilégie le desktop. Le client natif Flutter reste prévu dans une phase ultérieure.

## Issues enfants

- [ ] [#037 — Initialiser le frontend SvelteKit responsive et son contrat API](../issues/ISSUE-037-initialiser-frontend-sveltekit-responsive.md) · GitHub [#51](https://github.com/flavien-hugs/ai-claims-assistant/issues/51)
- [ ] [#038 — Créer l’espace assuré et le parcours de déclaration](../issues/ISSUE-038-espace-assure-et-declaration.md) · GitHub [#52](https://github.com/flavien-hugs/ai-claims-assistant/issues/52)
- [ ] [#039 — Gérer les justificatifs et les demandes de complément côté assuré](../issues/ISSUE-039-documents-et-complements-assure.md) · GitHub [#53](https://github.com/flavien-hugs/ai-claims-assistant/issues/53)
- [ ] [#040 — Créer l’espace gestionnaire de revue et de décision](../issues/ISSUE-040-espace-gestionnaire-revue-decision.md) · GitHub [#54](https://github.com/flavien-hugs/ai-claims-assistant/issues/54)
- [ ] [#041 — Fournir l’administration minimale dans le frontend](../issues/ISSUE-041-administration-minimale-frontend.md) · GitHub [#55](https://github.com/flavien-hugs/ai-claims-assistant/issues/55)
- [ ] [#042 — Valider la responsivité, l’accessibilité et les parcours web de bout en bout](../issues/ISSUE-042-responsivite-accessibilite-e2e.md) · GitHub [#56](https://github.com/flavien-hugs/ai-claims-assistant/issues/56)

## Critères d’acceptation de l’Epic

- Le parcours assuré mobile-first et le parcours gestionnaire desktop-first sont accessibles dans l’application SvelteKit responsive.
- Un assuré peut joindre un vocal et retrouver sa transcription comme suggestion traçable ; le gestionnaire peut écouter la pièce audio originale et vérifier/corriger la transcription.
- L’administration minimale documentée est disponible pour les rôles autorisés.
- Le frontend consomme les contrats HTTP documentés et couvre les états de chargement, erreur, vide et indisponibilité de l’IA.
- Les règles de rôle de l’interface ne remplacent jamais les autorisations vérifiées par l’API.
- Les justificatifs et données sensibles restent soumis aux contrôles d’accès backend.
- Les parcours principaux sont vérifiés par des tests frontend/E2E reproductibles.
- La documentation explique la configuration et le démarrage du frontend.
- Aucune fonctionnalité cible n’est présentée comme livrée avant son implémentation.
