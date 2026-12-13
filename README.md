# AI Claims Assistant

**AI Claims Assistant** est un projet de MVP visant à rendre la déclaration et la préanalyse d’un sinistre plus structurées et plus faciles à suivre. Il s’adresse à deux acteurs : l’assuré, qui décrit l’incident et transmet ses justificatifs, et le gestionnaire, qui examine le dossier et reste responsable de la décision.

> Le projet est actuellement un socle technique en cours de construction. Le parcours métier complet, l’interface web, l’authentification, les modèles de données, le stockage documentaire et l’intégration IA ne sont pas encore implémentés. Le backlog dans [`docs/backlog/`](docs/backlog/readme.md) décrit le périmètre à réaliser.

## Le contexte et le problème

Une déclaration de sinistre rassemble plusieurs types d’informations : le récit de l’assuré, les éléments de contrat et des justificatifs souvent transmis sous forme de PDF ou de photos. Pour instruire le dossier, un gestionnaire doit rapprocher ces éléments, retrouver les informations utiles, repérer ce qui manque ou semble incohérent, puis demander si nécessaire des compléments.

Quand ces éléments sont dispersés ou présentés dans des formats différents, leur mise en ordre peut demander des échanges et des vérifications manuelles. Le dossier risque alors d’être difficile à parcourir et son état moins lisible pour l’assuré comme pour l’équipe qui l’instruit. Le projet cherche à mieux organiser cette première étape, sans automatiser le jugement métier.

## La solution proposée

L’application doit guider l’assuré dans la déclaration, recueillir son récit et lui permettre de joindre les pièces utiles. Des traitements asynchrones analyseront ces documents et prépareront une première lecture structurée du dossier : informations extraites, type de pièces, points à compléter, éventuelles incohérences et synthèse à examiner.

Le gestionnaire retrouvera ces éléments dans un espace de revue. Il pourra vérifier et corriger les données, demander des compléments à l’assuré, puis enregistrer lui-même la décision. L’assuré pourra suivre l’avancement de sa déclaration. Les actions et analyses seront historisées pour rendre le traitement traçable.

Le LLM sert donc d’assistant de préparation : il aide à lire et organiser l’information. Il ne décide jamais d’accepter ou de rejeter un sinistre, ne calcule pas l’indemnisation et ne remplace pas le gestionnaire. Les sorties d’IA restent à vérifier par une personne.

### Parcours cible

1. L’assuré décrit le sinistre et transmet ses justificatifs.
2. Le système contrôle les fichiers et lance leur traitement en tâche de fond.
3. L’analyse extrait et structure les informations, puis signale les éléments manquants ou à vérifier.
4. Le gestionnaire relit le dossier, corrige les informations et peut demander des pièces complémentaires.
5. Le gestionnaire prend et enregistre la décision ; l’assuré suit le statut du dossier.

Ce parcours décrit la cible fonctionnelle. Il ne signifie pas que ces fonctionnalités sont déjà disponibles dans le dépôt.

## Périmètre

Le MVP vise la déclaration et le suivi d’un dossier, la gestion des documents, l’extraction et la synthèse assistées par IA, la revue humaine, les demandes de complément et l’historique des actions. Il comprend une application web responsive en **SvelteKit** qui consomme l’API FastAPI, avec une expérience **mobile-first pour l’assuré** et une revue **desktop-first pour le gestionnaire**. Depuis son téléphone, l’assuré pourra joindre des photos prises avec l’appareil ou choisies dans sa galerie, puis enregistrer une note vocale. Le vocal original sera conservé comme pièce et sa transcription automatique apparaîtra comme une suggestion IA à vérifier par le gestionnaire. L’écriture restera disponible en alternative, et caméra/microphone ne seront sollicités qu’après un geste explicite, avec un parcours de repli si le navigateur ou la permission ne le permet pas. Un client mobile natif **Flutter** reste prévu dans une phase ultérieure ; il ne fait pas partie du MVP.

Le calcul d’indemnisation, l’acceptation ou le rejet automatique, les paiements, la détection décisionnelle de fraude, l’intégration à un véritable système d’assurance et l’application mobile native publiée sont hors du périmètre initial. Les exemples et jeux de démonstration doivent utiliser des données synthétiques.

## Architecture et technologies

Le projet suit une architecture de **monolithe modulaire** : l’API et les workers sont des processus distincts qui partagent le modèle métier et les ports nécessaires. Ce choix garde une séparation nette des responsabilités sans introduire prématurément la complexité de microservices.

- **Domain** : règles métier, entités, objets-valeurs et transitions des dossiers.
- **Application** : cas d’usage, orchestration et contrats (ports) nécessaires au métier.
- **Infrastructure** : adaptateurs pour la base de données, le stockage, les tâches et les fournisseurs externes.
- **Presentation** : API FastAPI, validation des entrées et traduction des requêtes en cas d’usage.

Les dépendances vont vers le cœur métier : le domaine ne dépend ni de FastAPI, ni de SQLAlchemy, ni d’un fournisseur d’IA. Les décisions sensibles restent sous contrôle humain et les traitements asynchrones doivent être traçables et idempotents.

| Besoin | Technologie retenue |
|---|---|
| API et validation | Python 3.12, FastAPI, Pydantic v2 |
| Frontend web responsive | SvelteKit, mobile-first assuré et desktop-first gestionnaire, consommant l’API FastAPI |
| Persistance et migrations | PostgreSQL, SQLAlchemy async, Alembic |
| Tâches asynchrones | Redis, Celery |
| Documents et sécurité | Stockage S3 compatible (MinIO en cible), ClamAV |
| Client mobile natif | Flutter, phase ultérieure au MVP |
| Qualité | pytest, Ruff, mypy |
| Environnement local | Docker, Docker Compose |

Les décisions d’architecture détaillées sont consignées dans [`docs/architecture/decisions.md`](docs/architecture/decisions.md), et les exigences de référence dans le [cahier des charges technique](docs/cahier-des-charges-technique.md).

## Démarrage local

Prérequis : Docker avec le plugin Compose. Le fichier `.env.example` fournit les valeurs nécessaires au développement local.

```bash
cp .env.example .env
# Modifier les secrets locaux dans .env si nécessaire
docker compose up --build
```

- API : <http://localhost:8000>
- Documentation OpenAPI : <http://localhost:8000/docs>
- Liveness : <http://localhost:8000/health/live>
- Readiness (PostgreSQL et Redis) : <http://localhost:8000/health/ready>
- Frontend SvelteKit : <http://localhost:3000>

Les identifiants et secrets de `.env.example` sont réservés au développement local. Ne pas les réutiliser en staging ou en production.

Le frontend peut aussi être lancé indépendamment de Docker depuis `frontend/` : copier `.env.example` vers `.env`, exécuter `npm ci`, puis `npm run dev`. L’URL de l’API (`API_BASE_URL`) reste une configuration serveur et n’est pas incluse dans le bundle navigateur.

## Tests et contrôles

Backend, avec Python 3.12 :

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
pytest
ruff check .
mypy modules apps
```

Frontend, avec Node.js 24 :

```bash
cd frontend
npm ci
npm run check
npm test
npm run build
```

## Structure du dépôt

- `backend/` : API FastAPI, worker Celery, domaine et migrations (voir `backend/README.md`).
  - `backend/modules/` : modules métier (bounded contexts) et couches DDD.
  - `backend/apps/api/` : composition et démarrage de l’API FastAPI.
  - `backend/apps/worker/` : application et tâches Celery.
  - `backend/migrations/` : migrations Alembic.
  - `backend/tests/` : tests unitaires et d’intégration existants.
- `frontend/` : application SvelteKit avec passerelle serveur same-origin et interfaces assuré/gestionnaire (voir `frontend/README.md`).
- `docker-compose.yml` : orchestration locale du frontend, du backend et des services d’infrastructure.
- `docs/product.md` : contexte produit (utilisateurs, objectif, personnalité, accessibilité).
- `docs/design.md` : principes de design de l’interface.
- `docs/backlog_github.md` : point d’entrée du backlog GitHub.
- `docs/backlog/` : Epics, Issues, sous-tâches et critères d’acceptation.
- `docs/architecture/` : décisions et notes d’architecture.
- `docs/audit/` : rapport d’audit initial.

## Principes de sécurité et de responsabilité

1. Le LLM ne prend aucune décision d’acceptation ou de rejet.
2. Les documents et textes fournis par les utilisateurs sont des entrées non fiables.
3. Chaque accès à un dossier doit vérifier les droits de son propriétaire ou du gestionnaire concerné.
4. Les données de démonstration sont synthétiques.
5. Les traitements asynchrones doivent être idempotents et traçables.

## Contribuer

Le backlog de référence est maintenu dans [`docs/backlog/`](docs/backlog/readme.md). Les demandes de changement doivent être proposées par Pull Request vers `develop` ; `main` reste la branche par défaut du dépôt.

Conventions :

- Seul le propriétaire du dépôt peut fusionner une Pull Request dans `main` ou y effectuer un push forcé.
- Les fichiers Markdown de `docs/` sont nommés en minuscules ; la CI rejette tout fichier qui ne respecte pas cette règle.
- Les documents transverses (`product.md`, `design.md`, `backlog_github.md`) sont placés à la racine de `docs/`.
