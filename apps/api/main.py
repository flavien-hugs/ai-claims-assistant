import asyncio
from collections.abc import Awaitable

from fastapi import FastAPI
from fastapi.responses import JSONResponse

from apps.api.health import check_postgres, check_redis
from claims_assistant.config import get_settings

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    description="Insurance claims intake and AI-assisted pre-assessment API.",
)


@app.get("/health/live", tags=["health"])
async def liveness() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/health/ready", tags=["health"])
async def readiness() -> JSONResponse:
    postgres_result, redis_result = await asyncio.gather(
        _probe(check_postgres(settings.database_url)),
        _probe(check_redis(settings.redis_url)),
    )
    dependencies = {"postgres": postgres_result, "redis": redis_result}
    is_ready = all(result == "ok" for result in dependencies.values())
    return JSONResponse(
        status_code=200 if is_ready else 503,
        content={
            "status": "ready" if is_ready else "not_ready",
            "dependencies": dependencies,
        },
    )


async def _probe(check: Awaitable[None]) -> str:
    try:
        await check
    except Exception:
        return "error"
    return "ok"


@app.get("/", include_in_schema=False)
async def root() -> dict[str, str]:
    return {"name": settings.app_name, "docs": "/docs"}
