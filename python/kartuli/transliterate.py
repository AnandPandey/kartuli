from .alphabet import NATIONAL

_TABLE = str.maketrans(NATIONAL)


def to_latin(text: str) -> str:
    """Georgian to Latin, national system: "წყალი" becomes "ts'q'ali"."""
    return text.lower().translate(_TABLE)
