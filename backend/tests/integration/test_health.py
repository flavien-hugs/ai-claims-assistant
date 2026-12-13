from unittest.mock import AsyncMock

import httpx
import pytest

from apps.api import main
from apps.api.main import app


@pytest.mark.asyncio
async def test_liveness_endpoint() -> None:
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app=app), base_url="http://test"
    ) as client:
        response = await client.get("/health/live")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


@pytest.mark.asyncio
async def test_readiness_checks_required_dependencies(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    postgres = AsyncMock()
    redis = AsyncMock()
    monkeypatch.setattr(main, "check_postgres", postgres)
    monkeypatch.setattr(main, "check_redis", redis)

    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app=app), base_url="http://test"
    ) as client:
        response = await client.get("/health/ready")

    assert response.status_code == 200
    assert response.json() == {
        "status": "ready",
        "dependencies": {"postgres": "ok", "redis": "ok"},
    }
    postgres.assert_awaited_once()
    redis.assert_awaited_once()


@pytest.mark.asyncio
async def test_readiness_reports_unavailable_dependency(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    postgres = AsyncMock(side_effect=RuntimeError("database unavailable"))
    redis = AsyncMock()
    monkeypatch.setattr(main, "check_postgres", postgres)
    monkeypatch.setattr(main, "check_redis", redis)

    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app=app), base_url="http://test"
    ) as client:
        response = await client.get("/health/ready")

    assert response.status_code == 503
    assert response.json() == {
        "status": "not_ready",
        "dependencies": {"postgres": "error", "redis": "ok"},
    }
