from dataclasses import dataclass, field
from datetime import UTC, datetime
from enum import StrEnum
from uuid import UUID, uuid4

from .value_objects import ClaimReference


class ClaimType(StrEnum):
    AUTO = "AUTO"
    PROPERTY = "PROPERTY"
    HEALTH = "HEALTH"
    OTHER = "OTHER"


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
    claim_type: ClaimType | str = ClaimType.OTHER
    id: UUID = field(default_factory=uuid4)
    reference: ClaimReference | None = None
    status: ClaimStatus = ClaimStatus.DRAFT
    policy_id: UUID | None = None
    incident_date: datetime | None = None
    incident_location: str | None = None
    submitted_at: datetime | None = None
    assigned_to: UUID | None = None
    created_at: datetime = field(default_factory=lambda: datetime.now(UTC))
    updated_at: datetime = field(default_factory=lambda: datetime.now(UTC))
    version: int = 1

    def __post_init__(self) -> None:
        self.description = self.description.strip()
        if not self.description:
            raise ValueError("Claim description cannot be empty.")
        try:
            self.claim_type = ClaimType(self.claim_type)
            self.status = ClaimStatus(self.status)
        except ValueError as error:
            raise ValueError("Claim type or status is invalid.") from error
        if (
            isinstance(self.version, bool)
            or not isinstance(self.version, int)
            or self.version < 1
        ):
            raise ValueError("Claim version must be a positive integer.")
        self._validate_timestamp(self.created_at, "created_at")
        self._validate_timestamp(self.updated_at, "updated_at")
        if self.incident_date is not None:
            self._validate_timestamp(self.incident_date, "incident_date")
        if self.submitted_at is not None:
            self._validate_timestamp(self.submitted_at, "submitted_at")

    @staticmethod
    def _validate_timestamp(value: datetime, field_name: str) -> None:
        if value.tzinfo is None or value.utcoffset() is None:
            raise ValueError(f"{field_name} must be timezone-aware.")

    def transition_to(
        self,
        target: ClaimStatus | str,
        *,
        expected_version: int | None = None,
        at: datetime | None = None,
    ) -> None:
        try:
            target_status = ClaimStatus(target)
        except ValueError as error:
            raise ValueError(f"Unknown claim status: {target}") from error

        if expected_version is not None and expected_version != self.version:
            raise ValueError("Claim was modified by another operation.")
        if target_status not in ALLOWED_TRANSITIONS[self.status]:
            raise ValueError(
                f"Transition not allowed: {self.status.value} -> {target_status.value}"
            )
        transition_time = at or datetime.now(UTC)
        self._validate_timestamp(transition_time, "transition timestamp")
        self.status = target_status
        if target_status is ClaimStatus.SUBMITTED:
            self.submitted_at = transition_time
        self.updated_at = max(transition_time, self.updated_at)
        self.version += 1
