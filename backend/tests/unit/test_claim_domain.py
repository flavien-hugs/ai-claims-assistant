from uuid import uuid4

import pytest

from claims_assistant.claims.domain.entities import Claim, ClaimStatus


def test_claim_starts_as_draft() -> None:
    claim = Claim(claimant_id=uuid4(), description="Rear-end collision")
    assert claim.status is ClaimStatus.DRAFT


def test_claim_can_be_submitted() -> None:
    claim = Claim(claimant_id=uuid4(), description="Rear-end collision")
    claim.transition_to(ClaimStatus.SUBMITTED)
    assert claim.status is ClaimStatus.SUBMITTED


def test_invalid_transition_is_rejected() -> None:
    claim = Claim(claimant_id=uuid4(), description="Rear-end collision")
    with pytest.raises(ValueError):
        claim.transition_to(ClaimStatus.CLOSED)
