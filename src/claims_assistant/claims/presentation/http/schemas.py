from uuid import UUID

from pydantic import BaseModel, Field


class ClaimCreateRequest(BaseModel):
    description: str = Field(min_length=5, max_length=10_000)
    claim_type: str = Field(default="OTHER", max_length=30)


class ClaimResponse(BaseModel):
    id: UUID
    claimant_id: UUID
    description: str
    claim_type: str
    status: str
