from typing import Protocol
from uuid import UUID

from .entities import Claim


class ClaimRepository(Protocol):
    async def get_by_id(self, claim_id: UUID) -> Claim | None: ...

    async def add(self, claim: Claim) -> None: ...

    async def save(self, claim: Claim) -> None: ...
