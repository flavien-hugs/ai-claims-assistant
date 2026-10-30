from apps.worker.celery_app import celery_app


@celery_app.task(name="claims.health_check")  # type: ignore[untyped-decorator]
def health_check() -> str:
    return "worker-ok"


# Document processing and AI assessment tasks are implemented in their respective epics.
