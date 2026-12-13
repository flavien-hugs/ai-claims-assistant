from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "AI Claims Assistant"
    app_env: str = "local"
    api_v1_prefix: str = "/api/v1"
    database_url: str = "postgresql+asyncpg://claims:claims@postgres:5432/claims"
    redis_url: str = "redis://redis:6379/0"
    jwt_issuer: str = "ai-claims-assistant"
    jwt_audience: str = "ai-claims-api"
    jwt_private_key: str | None = None
    jwt_public_key: str | None = None
    openai_api_key: str | None = None
    openai_model: str = "configure-me"
    s3_endpoint: str = "http://minio:9000"
    s3_access_key: str = "minio"
    s3_secret_key: str = "miniosecret"
    s3_bucket: str = "claim-documents"
    clamav_host: str = "clamav"
    clamav_port: int = 3310

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()
