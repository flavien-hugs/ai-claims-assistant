from dataclasses import dataclass, field
from datetime import UTC, datetime
from enum import StrEnum
from uuid import UUID, uuid4


class ClaimStatus(StrEnum):
    DRAFT = "DRAFT"
    SUBMITTED = "SUBMITTED"
    PROCESSING = "PROCESSING"
    INFORMATION_REQUIRED = "INFORMATION_REQUIRED"
    READY_FOR_REVIEW = "READY_FOR_REVIEW"
    UNDER_REVIEW = "UNDER_REVIEW"
    DECISION_RECORDED = "DECISION_RECORDED"
    CLOSED = "CLOSED"


ALLOWED_TRANSITIONS: dict[ClaimStatus, set[ClaimStatus]] = {
    ClaimStatus.DRAFT: {ClaimStatus.SUBMITTED},
    ClaimStatus.SUBMITTED: {ClaimStatus.PROCESSING},
    ClaimStatus.PROCESSING: {
        ClaimStatus.INFORMATION_REQUIRED,
        ClaimStatus.READY_FOR_REVIEW,
    },
    ClaimStatus.INFORMATION_REQUIRED: {ClaimStatus.SUBMITTED},
    ClaimStatus.READY_FOR_REVIEW: {ClaimStatus.UNDER_REVIEW},
    ClaimStatus.UNDER_REVIEW: {
        ClaimStatus.INFORMATION_REQUIRED,
        ClaimStatus.DECISION_RECORDED,
    },
    ClaimStatus.DECISION_RECORDED: {ClaimStatus.CLOSED},
    ClaimStatus.CLOSED: set(),
}


@dataclass
class Claim:
    claimant_id: UUID
    description: str
    claim_type: str = "OTHER"
    id: UUID = field(default_factory=uuid4)
    reference: str | None = None
    status: ClaimStatus = ClaimStatus.DRAFT
    created_at: datetime = field(default_factory=lambda: datetime.now(UTC))
    updated_at: datetime = field(default_factory=lambda: datetime.now(UTC))

    def transition_to(self, target: ClaimStatus) -> None:
        if target not in ALLOWED_TRANSITIONS[self.status]:
            raise ValueError(
                f"Transition not allowed: {self.status.value} -> {target.value}"
            )
        self.status = target
        self.updated_at = datetime.now(UTC)
