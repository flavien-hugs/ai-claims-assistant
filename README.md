# AI Claims Assistant

Plateforme de déclaration et de préanalyse de sinistres d’assurance, avec extraction documentaire et assistance LLM. L’IA prépare les dossiers ; les décisions métier restent humaines.

## Stack

- Python 3.12 / FastAPI / Pydantic v2
- PostgreSQL / SQLAlchemy 2.x async / Alembic
- Redis / Celery
- Stockage S3 compatible MinIO (Silo en développement local) / ClamAV
- pytest / Ruff / mypy
- Docker Compose

## Démarrage local

```bash
cp .env.example .env
# Modifier les secrets locaux dans .env
docker compose up --build
```

API : http://localhost:8000  
OpenAPI : http://localhost:8000/docs  
Liveness : http://localhost:8000/health/live
Readiness : http://localhost:8000/health/ready (PostgreSQL et Redis)

> Les valeurs du fichier `.env.example` sont réservées au développement local. Ne pas les utiliser en staging ou production.

## Tests

Avec un environnement virtuel Python 3.12 :

```bash
python -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
pytest
ruff check .
mypy src
```

## Structure

- `src/claims_assistant/` : modules métier et couches DDD.
- `apps/api/` : composition FastAPI.
- `apps/worker/` : worker Celery.
- `migrations/` : migrations Alembic.
- `tests/` : tests unitaires et d’intégration.
- `docs/backlog/` : Epics, Issues, sous-tâches et critères d’acceptation.
- `docs/architecture/` : décisions et notes d’architecture.

## État du squelette

Ce dépôt est un point de départ exécutable, pas une application d’assurance terminée. Les endpoints métier, les modèles SQLAlchemy, les adaptateurs de stockage, l’authentification et l’intégration LLM restent à implémenter selon le backlog.

## Règles non négociables

1. Le LLM ne prend aucune décision d’acceptation ou de rejet.
2. Les documents et textes utilisateurs sont des entrées non fiables.
3. Chaque accès à un dossier vérifie le propriétaire ou le périmètre du gestionnaire.
4. Les données de démonstration sont synthétiques.
5. Les traitements asynchrones doivent être idempotents et traçables.
