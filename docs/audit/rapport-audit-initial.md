# Rapport d’audit initial — AI Claims Assistant

**Date :** 30 octobre 2026  
**Dépôt ciblé :** `flavien-hugs/ai-claims-assistant`

## Périmètre et références

- Cahier des charges fourni séparément et cahier du starter : contenu identique.
- Archive du backlog GitHub et backlog inclus dans le starter : mêmes Epics et Issues.
- Starter FastAPI, configuration, conteneurs, migrations, tests et documentation.
- Dépôt GitHub, branches et issues existantes.

## État initial

- Le checkout local était vide, sans commit ni remote Git configuré.
- Le dépôt GitHub était vide : aucune branche `main` ni autre branche n’existait, et aucune issue n’était publiée.
- Le starter constituait donc la base de référence à importer ; il n’y avait pas de code antérieur à remplacer.
- Le cahier des charges décrit un produit plus complet que le starter. Le README qualifie correctement ce dernier de squelette et liste les fonctions métier restant à réaliser.

## Cohérence architecture / backlog

Le starter respecte les décisions documentées : monolithe modulaire, worker séparé, couches Domain/Application/Infrastructure/Presentation, traitement asynchrone prévu par Celery/Redis et décisions d’indemnisation réservées aux gestionnaires.

Le code exécute uniquement le domaine `Claim`, un cas d’usage de création, l’application FastAPI et une tâche Celery de santé. L’authentification, la persistance métier, les migrations de données, le stockage documentaire, ClamAV, l’OCR, l’analyse LLM, l’outbox et la revue humaine restent à implémenter dans les Issues correspondantes. Le backlog décrit ces fonctions comme des travaux futurs ; aucun doublon d’Issue n’a été relevé.

Le fichier de l’Epic E08 contenait un slash dans son chemin (`ci/cd`), ce qui le plaçait dans un sous-répertoire et le rendait différent des neuf autres Epics dans les outils qui ne parcourent que le dossier immédiat.

## Défauts techniques constatés

1. La collecte pytest échouait depuis un checkout vierge : le package `src/` n’était pas sur le chemin d’import.
2. `/health/ready` répondait toujours `ready` et contenait un TODO pour PostgreSQL et Redis.
3. MinIO n’avait pas de healthcheck Docker Compose.
4. Alembic n’avait aucun modèle cible ni révision : aucune migration métier n’était attendue tant que le modèle relationnel n’était pas défini.
5. Les tests ne couvraient ni le cas d’usage existant de création de sinistre, ni le comportement d’indisponibilité de readiness.
6. Ruff signalait trois usages `datetime.timezone.utc` et un ordre d’import incorrect.
7. Dans un environnement isolé avec les dépendances fraîchement résolues, mypy strict signalait les importations/décorateurs Celery, non typés par la bibliothèque.

## Corrections et consolidation réalisées

- Import du starter et conservation des décisions, modèles de backlog et documentation d’origine.
- Configuration pytest du chemin `src/` et du scope de boucle asynchrone.
- Readiness asynchrone qui sonde PostgreSQL et Redis, retourne `503` si une dépendance échoue et n’expose pas le détail des erreurs internes.
- Image MinIO Community non récupérable remplacée dans le Compose local par Silo, fork maintenu compatible avec le protocole S3 et les variables MinIO ; image épinglée et contrôlée avec `mc ready local`. L’image officielle ClamAV fournit son propre contrôle de santé.
- Corrections Ruff, compatibilité mypy explicitée aux frontières Celery, et tests unitaires du cas d’usage de création.
- Workflow CI pour Python 3.12 : tests, Ruff, mypy, audit des dépendances et build Docker.
- Correction du chemin E08, création des 29 labels, des 36 Issues et des 10 Epics GitHub ; liens des issues vers leurs Epics et correspondance documentée dans le backlog.

## Résultats de vérification

- Installation editable réussie dans un venv Python 3.12 isolé.
- `pytest` : 8 tests passent.
- `ruff check .` : passe.
- `mypy src apps` : passe avec les dépendances isolées fraîchement résolues.
- `pip check` dans le venv : aucune dépendance cassée.
- `docker compose config -q` : passe avec les valeurs de `.env.example`.
- `docker compose up --build -d` : build API/worker réussi ; PostgreSQL, Redis, Silo et ClamAV `healthy` ; API et worker démarrés.
- `/health/ready` sur la stack : HTTP 200, PostgreSQL et Redis `ok`. La stack a ensuite été arrêtée en conservant les volumes.
- `alembic heads` : aucune révision ; le starter ne contient pas encore de migration métier.

## Points restant à traiter

- L’image `minio/minio:latest` n’est plus récupérable. Elle a été remplacée par Silo après vérification de compatibilité et test effectif de démarrage/healthchecks. Ce choix est documenté dans ADR-006.
- La branche distante `main` a été créée avec un commit d’initialisation vide ; aucun fichier du projet n’a été poussé directement sur `main`. La branche de travail la cible dans la PR [#47](https://github.com/flavien-hugs/ai-claims-assistant/pull/47).
- L’authentification, les endpoints de sinistre, les modèles SQLAlchemy et les migrations restent des fonctionnalités backlog, pas des fonctions opérationnelles.
