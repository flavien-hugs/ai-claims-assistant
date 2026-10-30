# Backlog GitHub — AI Claims Assistant

Le backlog est organisé en **11 Epics et 43 Issues**. Il inclut l’application web responsive SvelteKit, mobile-first pour l’assuré (photos et notes vocales transcrites comme suggestions) et desktop-first pour le gestionnaire. L’application native Flutter reste hors MVP. Chaque issue dispose d’un fichier détaillé avec sous-tâches, critères d’acceptation, labels et dépendances.

## Mode d’utilisation GitHub

1. Créer les labels listés dans `labels.md`.
2. Créer un GitHub Project avec les champs `Status`, `Priority`, `Epic`, `Iteration`.
3. Créer les Epics depuis `epics/` (ou utiliser les GitHub Issues avec le label `type:epic`).
4. Créer les issues depuis `issues/` et rattacher chacune à son Epic.
5. Reproduire les dépendances dans le Project ou dans les descriptions d’issues.
6. Utiliser les critères d’acceptation comme checklist de validation avant fermeture.

> Les fichiers Markdown restent la référence détaillée. Les labels et issues ont été synchronisés avec `flavien-hugs/ai-claims-assistant` le 30 octobre 2026.

## Epics

| ID | Epic | Priorité | Issues |
|---|---|---:|---:|
| E00 | Fondations du projet et architecture | P0 | 5 |
| E01 | Identité et contrôle d’accès | P0 | 4 |
| E02 | Déclarations et workflow des sinistres | P0 | 5 |
| E03 | Documents et extraction de texte | P0 | 3 |
| E04 | Traitements asynchrones et fiabilité | P0 | 3 |
| E05 | Évaluation IA et LLM | P0 | 6 |
| E06 | Revue humaine et décisions | P1 | 3 |
| E07 | Audit, sécurité et confidentialité | P0 | 2 |
| E08 | Qualité, CI/CD et observabilité | P1 | 3 |
| E09 | Démonstration et portfolio | P2 | 3 |
| E10 | Frontend web responsive SvelteKit | P0 | 6 |

## Issues

| Issue locale | Epic | Titre | Priorité | Labels | Dépendances |
|---|---|---|---|---|---|
| #001 | E00 | Initialiser le dépôt, le packaging Python et les conventions | P0 | type:chore,area:foundation | — |
| #002 | E00 | Créer l’application FastAPI et les endpoints de santé | P0 | type:feature,area:api | #001 |
| #003 | E00 | Mettre en place les modules DDD et les règles de dépendance | P0 | type:architecture,area:domain | #001 |
| #004 | E00 | Configurer PostgreSQL, SQLAlchemy async et Alembic | P0 | type:feature,area:database | #001 |
| #005 | E00 | Créer Dockerfile et Docker Compose de développement | P0 | type:devops,area:infra | #001,#002 |
| #006 | E01 | Modéliser les utilisateurs, rôles et sessions | P0 | type:feature,area:identity | #004 |
| #007 | E01 | Implémenter inscription et authentification | P0 | type:feature,area:identity | #006 |
| #008 | E01 | Implémenter JWT access/refresh et révocation | P0 | type:feature,area:identity | #007 |
| #009 | E01 | Implémenter RBAC et contrôle de propriété des ressources | P0 | type:security,area:identity | #006,#007 |
| #010 | E02 | Créer les entités Claim, statuts et transitions métier | P0 | type:feature,area:claims | #003 |
| #011 | E02 | Créer le modèle relationnel des sinistres et contrats | P0 | type:feature,area:database | #004,#010 |
| #012 | E02 | Implémenter les cas d’utilisation de création et consultation | P0 | type:feature,area:claims | #009,#011 |
| #013 | E02 | Implémenter modification de brouillon et soumission | P0 | type:feature,area:claims | #012 |
| #014 | E02 | Implémenter timeline et historique des statuts | P1 | type:feature,area:claims | #013,#009 |
| #015 | E03 | Créer le modèle Document et le port de stockage objet | P0 | type:feature,area:documents | #004,#003 |
| #016 | E03 | Sécuriser l’upload et le téléchargement des documents | P0 | type:security,area:documents | #009,#015,#005 |
| #017 | E03 | Extraire le texte des PDF et images | P1 | type:feature,area:documents | #016 |
| #018 | E04 | Configurer Celery et les files de traitement | P0 | type:feature,area:async | #005 |
| #019 | E04 | Implémenter Transactional Outbox et dispatcher | P0 | type:architecture,area:async | #004,#018 |
| #020 | E04 | Orchestrer le pipeline de traitement d’un dossier | P1 | type:feature,area:async | #017,#019,#023 |
| #021 | E05 | Définir les schémas de sortie et le contrat provider IA | P0 | type:feature,area:ai | #003 |
| #022 | E05 | Implémenter l’adaptateur OpenAI Structured Outputs | P0 | type:feature,area:ai | #021 |
| #023 | E05 | Implémenter classification, extraction et synthèse | P0 | type:feature,area:ai | #017,#022 |
| #024 | E05 | Créer le dataset synthétique et l’évaluation IA | P1 | type:test,area:ai | #023 |
| #025 | E05 | Tester les attaques prompt injection et les sorties trompeuses | P0 | type:security,area:ai | #023,#009 |
| #043 | E05 | Transcrire les notes vocales comme suggestions IA vérifiables | P0 | type:feature,area:ai,area:documents | #016,#018,#019,#021 |
| #026 | E06 | Créer l’affectation et la revue gestionnaire | P1 | type:feature,area:review | #009,#014 |
| #027 | E06 | Permettre correction des données extraites et demande de complément | P1 | type:feature,area:review | #023,#026 |
| #028 | E06 | Enregistrer une décision humaine et clôturer un dossier | P1 | type:feature,area:review | #026,#027 |
| #029 | E07 | Mettre en place audit applicatif et corrélation | P0 | type:security,area:audit | #002,#009 |
| #030 | E07 | Définir rétention, minimisation et suppression des données | P1 | type:security,area:privacy | #015,#029 |
| #031 | E08 | Construire la suite de tests unitaires, intégration et API | P0 | type:test,area:quality | #002,#004,#009,#013 |
| #032 | E08 | Ajouter CI GitHub Actions et scans de dépendances | P1 | type:devops,area:ci | #001,#031 |
| #033 | E08 | Ajouter observabilité et readiness réelle | P1 | type:feature,area:observability | #002,#018,#029 |
| #034 | E09 | Préparer les données de démonstration et comptes de démo | P2 | type:docs,area:portfolio | #011,#026 |
| #035 | E09 | Rédiger README, diagrammes et guide de contribution | P2 | type:docs,area:portfolio | #003,#005 |
| `#036` | E09 | Enregistrer une démonstration et publier le rapport d’évaluation | P2 | type:docs,area:portfolio | #024,#034,#035,`#042` |
| `#037` | E10 | Initialiser le frontend SvelteKit responsive et son contrat API | P0 | type:feature,area:frontend | #001,#005 |
| `#038` | E10 | Créer l’espace assuré et le parcours de déclaration | P0 | type:feature,area:frontend | #007,#008,#009,#012,#013,#014 |
| `#039` | E10 | Gérer les justificatifs et les demandes de complément côté assuré | P0 | type:feature,area:frontend | #015,#016,#017,#020,#027 |
| `#040` | E10 | Créer l’espace gestionnaire de revue et de décision | P1 | type:feature,area:frontend | #009,#020,#023,#026,#027,#028 |
| `#041` | E10 | Fournir l’administration minimale dans le frontend | P1 | type:feature,area:frontend | #002,#006,#009,#029,#033 |
| `#042` | E10 | Valider la responsivité, l’accessibilité et les parcours web de bout en bout | P1 | type:test,area:frontend | #031,#032,`#037`,`#038`,`#039`,`#040`,`#041` |

## Ordre de réalisation conseillé

- Sprint 0 : #001 à #005 — fondations.
- Sprint 1 : #006 à #014 — identité et claims.
- Sprint 2 : #015 à #020 — documents et asynchronisme.
- Sprint 3 : #021 à #025 et #043 — LLM, transcription audio et évaluation.
- Sprint 4 : #026 à #030 — revue humaine, audit et confidentialité.
- Sprint 5 : #031 à #033 — tests backend, CI/CD et observabilité.
- Sprint 6 : #037 à #039 — socle SvelteKit et parcours assuré, en s’appuyant sur les contrats backend disponibles.
- Sprint 7 : #040 et #041 — revue gestionnaire et administration minimale.
- Sprint 8 : #042 puis #034 à #036 — validation responsive/E2E et démonstration de l’application complète.

## Correspondance avec GitHub

Les identifiants locaux `#001` à `#036` correspondent aux issues GitHub `#1` à `#36`. Les issues frontend locales `#037` à `#042` correspondent aux issues GitHub `#51` à `#56`, et la nouvelle issue locale #043 de transcription audio correspond à l’issue GitHub #59. Les numéros GitHub `#47` à `#49` sont des Pull Requests ; les PR #57 et #58 suivent la numérotation GitHub partagée. L’Epic E10 est l’issue `#50`. Les Epics sont des issues séparées :

| Epic | Issue GitHub |
|---|---:|
| E00 | [#37](https://github.com/flavien-hugs/ai-claims-assistant/issues/37) |
| E01 | [#38](https://github.com/flavien-hugs/ai-claims-assistant/issues/38) |
| E02 | [#39](https://github.com/flavien-hugs/ai-claims-assistant/issues/39) |
| E03 | [#40](https://github.com/flavien-hugs/ai-claims-assistant/issues/40) |
| E04 | [#41](https://github.com/flavien-hugs/ai-claims-assistant/issues/41) |
| E05 | [#42](https://github.com/flavien-hugs/ai-claims-assistant/issues/42) |
| E06 | [#43](https://github.com/flavien-hugs/ai-claims-assistant/issues/43) |
| E07 | [#44](https://github.com/flavien-hugs/ai-claims-assistant/issues/44) |
| E08 | [#46](https://github.com/flavien-hugs/ai-claims-assistant/issues/46) |
| E09 | [#45](https://github.com/flavien-hugs/ai-claims-assistant/issues/45) |
| E10 | [#50](https://github.com/flavien-hugs/ai-claims-assistant/issues/50) |

Les issues frontend sont [#51](https://github.com/flavien-hugs/ai-claims-assistant/issues/51) à [#56](https://github.com/flavien-hugs/ai-claims-assistant/issues/56), dans le même ordre que les identifiants locaux #037 à #042. L’issue de transcription audio est [#59](https://github.com/flavien-hugs/ai-claims-assistant/issues/59) (locale #043).
