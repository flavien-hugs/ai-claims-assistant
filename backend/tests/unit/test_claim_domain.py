from datetime import datetime, timedelta
from uuid import uuid4

import pytest

from claims_assistant.claims.domain.entities import Claim, ClaimStatus, ClaimType
from claims_assistant.claims.domain.value_objects import ClaimReference


def test_claim_starts_as_draft() -> None:
    claim = Claim(claimant_id=uuid4(), description="Rear-end collision")
    assert claim.status is ClaimStatus.DRAFT


def test_claim_can_be_submitted() -> None:
    claim = Claim(claimant_id=uuid4(), description="Rear-end collision")
    previous_updated_at = claim.updated_at
    claim.transition_to(ClaimStatus.SUBMITTED)
    assert claim.status is ClaimStatus.SUBMITTED
    assert claim.submitted_at is not None
    assert claim.version == 2
    assert claim.updated_at >= previous_updated_at


def test_invalid_transition_is_rejected() -> None:
    claim = Claim(claimant_id=uuid4(), description="Rear-end collision")
    with pytest.raises(ValueError):
        claim.transition_to(ClaimStatus.CLOSED)


def test_transition_rejects_unknown_status() -> None:
    claim = Claim(claimant_id=uuid4(), description="Rear-end collision")

    with pytest.raises(ValueError, match="Unknown claim status"):
        claim.transition_to("ACCEPTED")


def test_transition_rejects_stale_version_without_mutating_claim() -> None:
    claim = Claim(claimant_id=uuid4(), description="Rear-end collision")
    original_updated_at = claim.updated_at

    with pytest.raises(ValueError, match="modified by another operation"):
        claim.transition_to(ClaimStatus.SUBMITTED, expected_version=0)

    assert claim.status is ClaimStatus.DRAFT
    assert claim.updated_at == original_updated_at
    assert claim.version == 1


def test_transition_timestamp_is_timezone_aware_and_versioned() -> None:
    claim = Claim(claimant_id=uuid4(), description="Rear-end collision")
    transition_time = claim.created_at + timedelta(minutes=1)

    claim.transition_to(ClaimStatus.SUBMITTED, at=transition_time)

    assert claim.updated_at == transition_time
    assert claim.submitted_at == transition_time
    assert claim.version == 2


def test_claim_normalizes_description_and_claim_type() -> None:
    claim = Claim(
        claimant_id=uuid4(), description="  Rear-end collision  ", claim_type="AUTO"
    )

    assert claim.description == "Rear-end collision"
    assert claim.claim_type is ClaimType.AUTO


@pytest.mark.parametrize("claim_type", ["UNKNOWN", "auto", ""])
def test_claim_rejects_unknown_claim_type(claim_type: str) -> None:
    with pytest.raises(ValueError, match="Claim type or status is invalid"):
        Claim(
            claimant_id=uuid4(),
            description="Accident description",
            claim_type=claim_type,
        )


def test_claim_rejects_naive_timestamps() -> None:
    with pytest.raises(ValueError, match="created_at must be timezone-aware"):
        Claim(
            claimant_id=uuid4(),
            description="Accident description",
            created_at=datetime(2026, 1, 1),
        )


def test_claim_reference_validates_and_formats_sequence() -> None:
    reference = ClaimReference.from_sequence(2026, 1)

    assert reference.value == "CLM-2026-000001"
    assert str(reference) == "CLM-2026-000001"


@pytest.mark.parametrize("value", ["CLM-26-1", "CLM-2026-000000", "clm-2026-000001"])
def test_claim_reference_rejects_invalid_values(value: str) -> None:
    with pytest.raises(ValueError, match="CLM-YYYY-NNNNNN"):
        ClaimReference(value)


def test_claim_reference_rejects_out_of_range_sequence() -> None:
    with pytest.raises(ValueError, match="sequence must be between"):
        ClaimReference.from_sequence(2026, 1_000_000)
