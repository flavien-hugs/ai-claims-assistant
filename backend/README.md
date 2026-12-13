# Backend AI Claims Assistant

API FastAPI, worker Celery, domaine métier et migrations Alembic.

## Structure

- `modules/` : modules métier (bounded contexts) et couches DDD.
- `apps/api/` : composition et démarrage de l’API FastAPI.
- `apps/worker/` : application et tâches Celery.
- `migrations/` : migrations Alembic.
- `tests/` : tests unitaires et d’intégration.

## Tests et contrôles

Avec Python 3.12, depuis ce dossier :

```bash
python -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
pytest
ruff check .
mypy modules apps
```

## Lancement hors Docker

La configuration est lue depuis les variables d’environnement ou un fichier `.env` placé dans le dossier courant.

```bash
uvicorn apps.api.main:app --reload
celery -A apps.worker.celery_app worker --loglevel=INFO
alembic upgrade head
```
