# Backlog GitHub — AI Claims Assistant

Le backlog est organisé en **10 Epics et 36 Issues**. Chaque issue dispose d’un fichier détaillé avec sous-tâches, critères d’acceptation, labels et dépendances.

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
| E05 | Évaluation IA et LLM | P0 | 5 |
| E06 | Revue humaine et décisions | P1 | 3 |
| E07 | Audit, sécurité et confidentialité | P0 | 2 |
| E08 | Qualité, CI/CD et observabilité | P1 | 3 |
| E09 | Démonstration et portfolio | P2 | 3 |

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
| #036 | E09 | Enregistrer une démonstration et publier le rapport d’évaluation | P2 | type:docs,area:portfolio | #024,#034,#035 |

## Ordre de réalisation conseillé

- Sprint 0 : #001 à #005 — fondations.
- Sprint 1 : #006 à #014 — identité et claims.
- Sprint 2 : #015 à #020 — documents et asynchronisme.
- Sprint 3 : #021 à #025 — LLM et évaluation.
- Sprint 4 : #026 à #030 — revue humaine, audit et confidentialité.
- Sprint 5 : #031 à #036 — qualité, CI/CD et portfolio.

## Correspondance avec GitHub

Les identifiants locaux des issues correspondent aux issues GitHub `#1` à `#36` dans ce dépôt. Les Epics sont des issues GitHub séparées :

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
