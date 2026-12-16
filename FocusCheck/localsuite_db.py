"""
localsuite_db.py — the shared photo database of the ImageStream Local Suite.

One small SQLite file, Documents/LocalSuite/index.db, and one shared folder of
thumbnails, Documents/LocalSuite/thumbnails. Every tool that learns something about
a photo writes it here; every tool can read what the others wrote. Nothing leaves the
computer. It can be searched with any SQLite tool, or with Python, for example:

    SELECT filename, sharpness_verdict, stars FROM photos
    WHERE sharpness_verdict = 'sharp' AND stars >= 4 ORDER BY taken_at;

Version 2 keeps the version-1 table and columns (FocusCheck 0.x, AthleteTagger) and
adds: stars, colour label, face sharpness, shutter, capture time, camera, folder, who
wrote it last and when, and whether the group was chosen by hand.
"""
import hashlib
import io
import sqlite3
from datetime import datetime
from pathlib import Path

try:
    from PIL import Image
except ImportError:          # the tools that use this all have Pillow; stay importable anyway
    Image = None

SUITE_DIR = Path.home() / "Documents" / "LocalSuite"
DB_PATH = SUITE_DIR / "index.db"
THUMB_DIR = SUITE_DIR / "thumbnails"
THUMB_SIZE = 512

RAW_EXT = (".cr2", ".cr3", ".nef", ".nrw", ".arw", ".dng", ".orf", ".rw2", ".raf", ".pef", ".srw")

# column -> SQL type, added to an older database when missing
EXTRA_COLUMNS = {
    "stars": "INTEGER",
    "color_label": "TEXT",
    "group_by_hand": "INTEGER DEFAULT 0",
    "face_score": "REAL",
    "focus_behind": "INTEGER",
    "best_of_burst": "INTEGER",
    "shutter": "TEXT",
    "taken_at": "TEXT",
    "camera": "TEXT",
    "folder": "TEXT",
    "updated_by": "TEXT",
    "updated_at": "TEXT",
}


def _ensure_dirs():
    SUITE_DIR.mkdir(parents=True, exist_ok=True)
    THUMB_DIR.mkdir(parents=True, exist_ok=True)


def get_connection():
    """Open the shared database, creating or upgrading the table on first use."""
    _ensure_dirs()
    conn = sqlite3.connect(str(DB_PATH), timeout=10)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS photos (
            id TEXT PRIMARY KEY,
            filepath TEXT UNIQUE NOT NULL,
            filename TEXT,
            date_added TEXT,
            format TEXT,
            sharpness_verdict TEXT,
            sharpness_score REAL,
            athlete_tag TEXT,
            edited INTEGER DEFAULT 0,
            thumbnail_path TEXT
        )
    """)
    have = {row[1] for row in conn.execute("PRAGMA table_info(photos)")}
    for col, kind in EXTRA_COLUMNS.items():
        if col not in have:
            conn.execute(f"ALTER TABLE photos ADD COLUMN {col} {kind}")
    conn.execute("CREATE INDEX IF NOT EXISTS photos_folder ON photos(folder)")
    conn.execute("CREATE INDEX IF NOT EXISTS photos_verdict ON photos(sharpness_verdict)")
    conn.commit()
    return conn


def _make_id(filepath):
    """Stable ID derived from the file's absolute path."""
    abs_path = str(Path(filepath).resolve())
    return hashlib.sha1(abs_path.encode("utf-8")).hexdigest()[:16]


# ───────────────────────── thumbnails ─────────────────────────

def _thumb_from_raw(filepath):
    try:
        import rawpy
        with rawpy.imread(str(filepath)) as raw:
            th = raw.extract_thumb()
            if th.format == rawpy.ThumbFormat.JPEG:
                img = Image.open(io.BytesIO(bytes(th.data)))
                flip = raw.sizes.flip
                if flip == 3:
                    img = img.rotate(180, expand=True)
                elif flip == 5:
                    img = img.rotate(90, expand=True)
                elif flip == 6:
                    img = img.rotate(-90, expand=True)
                return img
    except Exception:
        return None
    return None


def get_or_create_thumbnail(filepath, image=None):
    """
    Path of this photo's shared thumbnail, made the first time any tool sees the photo.
    `image` may be given by a tool that already has the picture (a PIL image, or an
    OpenCV BGR array), which saves reading the file again. Returns None if impossible.
    """
    _ensure_dirs()
    thumb_path = THUMB_DIR / f"{_make_id(filepath)}.jpg"
    if thumb_path.exists():
        return str(thumb_path)
    if Image is None:
        return None
    try:
        img = None
        if image is not None:
            if hasattr(image, "shape"):                       # OpenCV BGR array
                img = Image.fromarray(image[:, :, ::-1].copy() if image.ndim == 3 else image)
            else:
                img = image
        elif str(filepath).lower().endswith(RAW_EXT):
            img = _thumb_from_raw(filepath)
        if img is None:
            from PIL import ImageOps
            img = ImageOps.exif_transpose(Image.open(filepath))
        img = img.convert("RGB")
        img.thumbnail((THUMB_SIZE, THUMB_SIZE), Image.LANCZOS)
        img.save(str(thumb_path), "JPEG", quality=85)
        return str(thumb_path)
    except Exception:
        return None


# ───────────────────────── writing ─────────────────────────

def _write(conn, filepath, fields, tool=None, image=None, make_thumb=True):
    photo_id = _make_id(filepath)
    fields = {k: v for k, v in fields.items() if v is not None or k in ("stars", "color_label")}
    if tool:
        fields["updated_by"] = tool
    fields["updated_at"] = datetime.now().isoformat(timespec="seconds")
    if make_thumb:
        thumb = get_or_create_thumbnail(filepath, image)
        if thumb:
            fields["thumbnail_path"] = thumb
    if conn.execute("SELECT 1 FROM photos WHERE id=?", (photo_id,)).fetchone():
        if fields:
            conn.execute(f"UPDATE photos SET {', '.join(f'{k}=?' for k in fields)} WHERE id=?",
                         (*fields.values(), photo_id))
    else:
        p = Path(filepath).resolve()
        base = {"id": photo_id, "filepath": str(p), "filename": p.name, "folder": str(p.parent),
                "format": p.suffix.lower().lstrip("."), "date_added": datetime.now().isoformat(timespec="seconds")}
        base.update(fields)
        conn.execute(f"INSERT INTO photos ({', '.join(base)}) VALUES ({', '.join('?' for _ in base)})",
                     tuple(base.values()))
    return photo_id


def upsert_photo(filepath, **fields):
    """
    Insert or update one photo. Pass only what your tool knows; what other tools wrote is
    left untouched. Optional: tool="LocalRAW", image=<picture already in memory>.
    Example: upsert_photo(path, sharpness_verdict="sharp", sharpness_score=142.7, tool="FocusCheck")
    """
    tool = fields.pop("tool", None)
    image = fields.pop("image", None)
    conn = get_connection()
    try:
        photo_id = _write(conn, filepath, fields, tool, image)
        conn.commit()
    finally:
        conn.close()
    return photo_id


def upsert_many(rows, tool=None, make_thumbs=True):
    """rows: iterable of (filepath, {fields}). One connection for a whole folder: fast."""
    conn = get_connection()
    n = 0
    try:
        for filepath, fields in rows:
            try:
                _write(conn, filepath, dict(fields), tool, None, make_thumbs)
                n += 1
            except Exception:
                continue
        conn.commit()
    finally:
        conn.close()
    return n


def rename_photo(old_filepath, new_filepath, **fields):
    """
    Use this instead of upsert_photo() when a tool renames or moves a file, so what earlier
    tools recorded follows the photo instead of being lost.
    """
    tool = fields.pop("tool", None)
    conn = get_connection()
    try:
        old_id = _make_id(old_filepath)
        if conn.execute("SELECT 1 FROM photos WHERE id=?", (old_id,)).fetchone():
            p = Path(new_filepath).resolve()
            updates = dict(fields)
            updates.update({"id": _make_id(new_filepath), "filepath": str(p), "filename": p.name,
                            "folder": str(p.parent), "updated_at": datetime.now().isoformat(timespec="seconds")})
            if tool:
                updates["updated_by"] = tool
            thumb = get_or_create_thumbnail(new_filepath)
            if thumb:
                updates["thumbnail_path"] = thumb
            conn.execute(f"UPDATE photos SET {', '.join(f'{k}=?' for k in updates)} WHERE id=?",
                         (*updates.values(), old_id))
            conn.commit()
            return updates["id"]
    finally:
        conn.close()
    return upsert_photo(new_filepath, tool=tool, **fields)


# ───────────────────────── reading ─────────────────────────

def read_folder(folder):
    """{filepath: row as dict} for every photo the suite knows in this folder."""
    folder = str(Path(folder).resolve())
    conn = get_connection()
    conn.row_factory = sqlite3.Row
    try:
        rows = conn.execute("SELECT * FROM photos WHERE folder=?", (folder,)).fetchall()
        return {r["filepath"]: dict(r) for r in rows}
    finally:
        conn.close()


def forget(filepaths):
    """Remove photos the person deleted (sent to the Trash) from the database."""
    conn = get_connection()
    try:
        conn.executemany("DELETE FROM photos WHERE id=?", [(_make_id(p),) for p in filepaths])
        conn.commit()
    finally:
        conn.close()
