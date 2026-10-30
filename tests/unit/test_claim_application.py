from uuid import UUID, uuid4

import pytest

from claims_assistant.claims.application.use_cases import (
    CreateClaim,
    CreateClaimCommand,
)
from claims_assistant.claims.domain.entities import Claim


class InMemoryClaimRepository:
    def __init__(self) -> None:
        self.claims: list[Claim] = []

    async def get_by_id(self, claim_id: UUID) -> Claim | None:
        return next((claim for claim in self.claims if claim.id == claim_id), None)

    async def add(self, claim: Claim) -> None:
        self.claims.append(claim)

    async def save(self, claim: Claim) -> None:
        self.claims = [item for item in self.claims if item.id != claim.id]
        self.claims.append(claim)


@pytest.mark.asyncio
async def test_create_claim_trims_description_and_persists() -> None:
    repository = InMemoryClaimRepository()
    claimant_id = uuid4()

    claim = await CreateClaim(repository).execute(
        CreateClaimCommand(claimant_id=claimant_id, description="  Accident  ")
    )

    assert claim.claimant_id == claimant_id
    assert claim.description == "Accident"
    assert repository.claims == [claim]


@pytest.mark.asyncio
async def test_create_claim_rejects_blank_description() -> None:
    repository = InMemoryClaimRepository()

    with pytest.raises(ValueError, match="cannot be empty"):
        await CreateClaim(repository).execute(
            CreateClaimCommand(claimant_id=uuid4(), description="  ")
        )

    assert repository.claims == []
