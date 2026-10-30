from celery import Celery  # type: ignore[import-untyped]

from claims_assistant.config import get_settings

settings = get_settings()

celery_app = Celery(
    "claims_assistant",
    broker=settings.redis_url,
    backend=settings.redis_url,
    include=["apps.worker.tasks"],
)
celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
    task_acks_late=True,
    worker_prefetch_multiplier=1,
)
