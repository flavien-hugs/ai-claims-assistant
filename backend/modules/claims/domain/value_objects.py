import re
from dataclasses import dataclass

_REFERENCE_PATTERN = re.compile(r"CLM-(?P<year>\d{4})-(?P<sequence>\d{6})")


@dataclass(frozen=True, slots=True)
class ClaimReference:
    """Human-readable claim identifier; uniqueness is enforced by persistence."""

    value: str

    def __post_init__(self) -> None:
        match = _REFERENCE_PATTERN.fullmatch(self.value)
        if (
            match is None
            or int(match.group("year")) == 0
            or int(match.group("sequence")) == 0
        ):
            raise ValueError("Claim reference must match CLM-YYYY-NNNNNN.")

    @classmethod
    def from_sequence(cls, year: int, sequence: int) -> "ClaimReference":
        if year < 1 or year > 9999:
            raise ValueError("Claim reference year must be between 0001 and 9999.")
        if sequence < 1 or sequence > 999_999:
            raise ValueError("Claim reference sequence must be between 1 and 999999.")
        return cls(f"CLM-{year:04d}-{sequence:06d}")

    def __str__(self) -> str:
        return self.value
