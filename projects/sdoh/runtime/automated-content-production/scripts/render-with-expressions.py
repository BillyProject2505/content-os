"""Opt-in expression adapter for checksum-pinned BUS-49 v0.6.0.
No source snapshot or official pose is modified. Original renderer QA remains active.
"""
import argparse
import hashlib
import io
import json
from pathlib import Path
import zipfile
from PIL import Image, ImageChops

def require(condition, message):
    if not condition:
        raise RuntimeError(message)

def digest(data):
    return hashlib.sha256(data).hexdigest()

def load(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))

def main():
    parser = argparse.ArgumentParser()
    for name in ("renderer", "authority", "bundle", "content", "font", "out", "character-dir"):
        parser.add_argument("--" + name, required=True)
    a = parser.parse_args()
    pin = load(a.authority)["expression_overlays"]
    require(pin["version"] == "1.0" and pin["asset_id"] == "SDOH-OBJ-000014", "Unapproved expression authority")
    bundle = Path(a.bundle).read_bytes()
    require(digest(bundle) == pin["sha256"], "Expression bundle SHA mismatch")
    with zipfile.ZipFile(io.BytesIO(bundle)) as z:
        manifest = json.loads(z.read("manifest.json"))
        require(manifest["status"] == pin["source_manifest_status"], "Unexpected immutable source manifest status")
        records = {r["id"]: r for r in manifest["expressions"]}
        require(set(records) == set(pin["expressions"]) and len(manifest["expressions"]) == 8, "Expression inventory mismatch")
        masks = {}
        for eid, rec in records.items():
            data = z.read(rec["filename"])
            require(digest(data) == rec["sha256"] == pin["expressions"][eid], "Expression SHA mismatch: " + eid)
            im = Image.open(io.BytesIO(data))
            require(im.mode == "RGBA" and im.size == (512, 512), "Expression format mismatch: " + eid)
            mask = im.getchannel("A")
            require(list(mask.getbbox()) == rec["alpha_bbox"], "Expression bounds mismatch: " + eid)
            masks[eid] = mask
    mapping = {r["pose"]: r for r in manifest["pose_mapping"]}
    require(set(mapping) == {"P%02d" % i for i in range(1, 9)}, "Pose mapping mismatch")
    content = load(a.content)
    require(content["layout_mode"] == "illustrated_single_character", "Expression route requires illustrated mode")
    route = [s["character"].get("expression_id") for s in content["slides"]]
    require(len(route) == 5 and any(eid is not None for eid in route), "No explicit expression route")
    require(all(eid is None or eid in masks for eid in route), "Unknown expression ID")

    def compose_expression(cp, pose_id, ch, fg):
        raw = Image.open(cp).convert("RGBA")
        eid = ch.get("expression_id")
        if eid is None:
            return raw
        rec = mapping[pose_id]
        require(digest(Path(cp).read_bytes()) == rec["sha256"], "Pose mapping SHA mismatch: " + pose_id)
        x, y, w, h = rec["overlay_rect"]
        require(0 <= x and 0 <= y and w > 0 and h > 0 and x+w <= raw.width and y+h <= raw.height, "Overlay outside pose")
        mask = masks[eid].resize((w, h), Image.Resampling.LANCZOS)
        original = raw.getchannel("A")
        placed = Image.new("L", raw.size, 0)
        placed.paste(mask, (x, y))
        overlap = ImageChops.multiply(placed.point(lambda v: 255 if v > 15 else 0), original.point(lambda v: 255 if v > 90 else 0))
        require(overlap.getbbox() is None, "Overlay/pose overlap: " + pose_id + "/" + eid)
        combined = ImageChops.lighter(original, placed)
        require(combined.getbbox() == original.getbbox(), "Outer pose bounds changed")
        # Preserve original RGBA pixels exactly wherever the original alpha is nonzero.
        # The base renderer tints all alpha with its active theme foreground.
        safe = placed.copy()
        safe.paste(0, mask=original.point(lambda v: 255 if v else 0))
        layer = Image.new("RGBA", raw.size, (*fg, 0))
        layer.putalpha(safe)
        raw.alpha_composite(layer)
        require(raw.getchannel("A").getbbox() == original.getbbox(), "Composite bounds changed")
        return raw

    def expression_evidence(eid):
        return {"asset_id": pin["asset_id"], "version": pin["version"], "expression_id": eid,
                "sha256": pin["expressions"][eid], "bundle_sha256": pin["sha256"]}

    path = Path(a.renderer).resolve()
    source = path.read_bytes()
    require(digest(source) == pin["renderer_source_sha256"], "Renderer source SHA mismatch")
    code = source.decode("utf-8")
    old = "raw=crop_alpha(Image.open(cp))"
    new = "raw=crop_alpha(compose_expression(cp, pose_id, ch, fg))"
    marker = "        cv.alpha_composite(logo,"
    require(code.count(old) == 1 and code.count(marker) == 1, "Renderer adapter anchor mismatch")
    code = code.replace(old, new).replace(marker,
        "            if ch.get('expression_id') is not None: char_rec['expression']=expression_evidence(ch['expression_id'])\n" + marker)
    namespace = {"__file__": str(path), "__name__": "sdoh_bus49_expression_adapter",
                 "compose_expression": compose_expression, "expression_evidence": expression_evidence}
    exec(compile(code, str(path), "exec"), namespace)
    report = namespace["render"](a.content, a.font, a.out, a.character_dir)
    for i, output in enumerate(report["outputs"]):
        expected = expression_evidence(route[i]) if route[i] is not None else None
        require(output["character"].get("expression") == expected, "Expression evidence mismatch")
    print("Expression adapter render PASS; original renderer technical checks retained")

if __name__ == "__main__":
    main()
