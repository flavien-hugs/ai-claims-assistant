# E05 — Évaluation IA et LLM
> Issue GitHub : [#42](https://github.com/flavien-hugs/ai-claims-assistant/issues/42)

**Type :** Epic<br>
**Priorité :** P0<br>
**Label :** `#E05`

## Objectif

Classifier et extraire des informations structurées depuis les documents et les récits, identifier les manques et produire des suggestions traçables. Les transcriptions vocales sont une fonctionnalité séparée de l’évaluation du sinistre et restent à vérifier par un humain.

## Issues enfants

- [ ] #021 — Définir les schémas de sortie et le contrat provider IA
- [ ] #022 — Implémenter l’adaptateur OpenAI Structured Outputs
- [ ] #023 — Implémenter classification, extraction et synthèse
- [ ] #024 — Créer le dataset synthétique et l’évaluation IA
- [ ] #025 — Tester les attaques prompt injection et les sorties trompeuses
- [ ] #043 — Transcrire les notes vocales avec une sortie traçable et vérifiable

## Critères d’acceptation de l’Epic

- [ ] Toutes les issues enfants prioritaires sont terminées et validées.
- [ ] Les tests automatisés associés passent.
- [ ] La documentation technique est mise à jour.
- [ ] Aucun contrôle de sécurité critique n’est contourné.
