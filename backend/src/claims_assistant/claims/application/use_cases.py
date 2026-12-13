from dataclasses import dataclass
from uuid import UUID

from claims_assistant.claims.domain.entities import Claim
from claims_assistant.claims.domain.repositories import ClaimRepository


@dataclass(frozen=True)
class CreateClaimCommand:
    claimant_id: UUID
    description: str
    claim_type: str = "OTHER"


class CreateClaim:
    def __init__(self, repository: ClaimRepository) -> None:
        self._repository = repository

    async def execute(self, command: CreateClaimCommand) -> Claim:
        description = command.description.strip()
        if not description:
            raise ValueError("Claim description cannot be empty.")

        claim = Claim(
            claimant_id=command.claimant_id,
            description=description,
            claim_type=command.claim_type,
        )
        await self._repository.add(claim)
        return claim
