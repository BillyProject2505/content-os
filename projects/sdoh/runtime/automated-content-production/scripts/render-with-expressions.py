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
    parser.add_argument("--seasonal-config")
    parser.add_argument("--seasonal-background")
    a = parser.parse_args()
    authority = load(a.authority)
    pin = authority["expression_overlays"]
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
    require(len(route) == 5 and (any(eid is not None for eid in route) or content.get("seasonal")), "No explicit expression or seasonal route")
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
    seasonal = content.get("seasonal")
    seasonal_globals = {}
    seasonal_evidence = None
    require(bool(seasonal) == bool(a.seasonal_config) == bool(a.seasonal_background), "Seasonal input mismatch")
    if seasonal:
        campaign = load(a.seasonal_config)
        require(campaign["status"] == "OWNER_APPROVED_CANONICAL_SEASONAL", "Seasonal authority missing")
        expected = authority["content_visual_plans"][content["content_id"]]["seasonal"]
        require(seasonal == expected and seasonal["campaign"] == campaign["campaign"], "Seasonal content binding mismatch")
        christmas = campaign["campaign"] == "CHRISTMAS2026"
        review_only = seasonal.get("review_only") is True
        activation = campaign["activation"]
        if christmas:
            require(campaign["schema"] == "sdoh-christmas2026-seasonal-background-v1", "Christmas schema mismatch")
            require(activation["mode"] == "EXPLICIT_CONTENT_BINDING_REQUIRED" and activation["runtime_integration_enabled"] is True and activation["content_ids_allocated"] is True and activation["editorial_approved"] is True and activation["publication_authorized"] is False and activation["scheduling_authorized"] is False, "Christmas review-only activation drift")
            if review_only:
                require(content["content_id"] == "SDOH-SAGE-CAR-0030" and content["theme"] == "SAGE", "Review-only exception content mismatch")
                bindings = [b for b in activation.get("review_only_bindings", []) if b["authorization_id"] == seasonal.get("authorization_id")]
                require(len(bindings) == 1 and bindings[0]["content_id"] == content["content_id"] and
                    bindings[0]["theme"] == content["theme"] and bindings[0]["review_date"] == seasonal.get("review_date") and
                    bindings[0]["copy_fingerprint"] == seasonal.get("copy_fingerprint") and
                    bindings[0]["owner_decision"] == "APPROVED_FOR_REVIEW_RENDER_ONLY" and
                    bindings[0]["publication_authorized"] is False and bindings[0]["scheduling_authorized"] is False and
                    activation["publication_authorized"] is False and activation["scheduling_authorized"] is False,
                    "Christmas review-only binding mismatch")
                require(seasonal.get("publication_date") is None, "Review-only authorization cannot contain a publication date")
            else:
                bindings = [b for b in activation["content_bindings"] if b["content_id"] == content["content_id"]]
                require(len(bindings) == 1 and bindings[0]["theme"] == content["theme"] and bindings[0]["publication_date"] == seasonal["publication_date"], "Christmas explicit binding mismatch")
        else:
            require(not review_only and campaign["campaign"] == "WAD2026" and campaign["schema"] == "sdoh-wad2026-seasonal-background-v1", "Unsupported seasonal campaign")
            require(activation == {"mode": "EXPLICIT_CONTENT_BINDING", "publication_authorized": False}, "WAD activation drift")
        from datetime import date
        if review_only:
            target = date.fromisoformat(seasonal["review_date"])
            require(target == date.fromisoformat("2027-01-01"), "Review-only date mismatch")
        else:
            target = date.fromisoformat(seasonal["publication_date"])
            require(date.fromisoformat(campaign["period"]["start"]) <= target <= date.fromisoformat(campaign["period"]["end"]), "Seasonal date outside window")
        require(campaign["period"]["timezone"] == "Asia/Makassar", "Seasonal timezone mismatch")
        rec = campaign["themes"][content["theme"]]
        bg_path = Path(a.seasonal_background)
        require(digest(bg_path.read_bytes()) == rec["sha256"], "Seasonal background SHA mismatch")
        with Image.open(bg_path) as im:
            require(im.format == "PNG" and list(im.size) == rec["source_size"] and rec["ornaments_embedded" if christmas else "ribbon_embedded"] is True, "Seasonal background geometry drift")
        def background(W,H):
            with Image.open(bg_path) as im:
                return im.convert("RGB").resize((W,H), Image.Resampling.LANCZOS)
        def active_fg():
            return tuple(bytes.fromhex(rec["foreground"].lstrip("#")))
        def signature(cv,fg,S):
            from PIL import ImageFont, ImageDraw
            f=ImageFont.truetype(a.font,38*S)
            ImageDraw.Draw(cv).text((540*S,355*S),campaign["signature"]["text"],font=f,fill=(*fg,255),anchor="mm")
        require(campaign["signature"] == {"text":("A Season of Gentle Hope" if christmas else "World AIDS Day 2026"),"center":[540,355],"font_px":38}, "Signature drift")
        replacements = {
            "bg,fg=hex_rgb(th['background']),hex_rgb(th['foreground'])": "bg,fg=hex_rgb(th['background']),active_fg(); th['foreground']=campaign_foreground",
            "base=soft_light(Image.new('RGB',(W,H),bg),grain,sh['texture']['opacity'])": "base=background(W,H)",
            "logo=resize_width(crop_alpha(Image.open(logop)),sh['logo']['width']*S)": "logo=resize_width(tint_rgba(crop_alpha(Image.open(logop)),fg),sh['logo']['width']*S)",
            "        final=cv.convert('RGB').resize((W,H),Image.Resampling.LANCZOS)": "        signature(cv,fg,S)\n        final=cv.convert('RGB').resize((W,H),Image.Resampling.LANCZOS)"
        }
        for old,new in replacements.items():
            require(code.count(old)==1,"Seasonal adapter anchor mismatch")
            code=code.replace(old,new)
        seasonal_globals = {"background":background, "active_fg":active_fg, "campaign_foreground":rec["foreground"], "signature":signature}
        seasonal_evidence = {**seasonal, "background_sha256":rec["sha256"], "background_drive_file_id":rec["drive_file_id"], "foreground":rec["foreground"], "signature":campaign["signature"]["text"]}
    namespace = {"__file__": str(path), "__name__": "sdoh_bus49_expression_adapter",
                 "compose_expression": compose_expression, "expression_evidence": expression_evidence, **seasonal_globals}
    exec(compile(code, str(path), "exec"), namespace)
    report = namespace["render"](a.content, a.font, a.out, a.character_dir)
    for i, output in enumerate(report["outputs"]):
        expected = expression_evidence(route[i]) if route[i] is not None else None
        require(output["character"].get("expression") == expected, "Expression evidence mismatch")
    if seasonal_evidence is not None:
        # Conservative full-zone contrast: test every source-background pixel
        # beneath main copy, character, and the approved campaign signature.
        bg_image = background(1080,1350)
        lut = [(v/255/12.92 if v/255<=0.04045 else ((v/255+0.055)/1.055)**2.4) for v in range(256)]
        def lum(rgb):
            return 0.2126*lut[rgb[0]]+0.7152*lut[rgb[1]]+0.0722*lut[rgb[2]]
        fg_lum=lum(active_fg())
        def contrast(rect):
            area=bg_image.crop(tuple(round(v) for v in rect))
            values=set(area.getdata())
            require(bool(values), "Empty seasonal contrast zone")
            return min((max(fg_lum,lum(p))+.05)/(min(fg_lum,lum(p))+.05) for p in values)
        for output in report["outputs"]:
            zones=[output["main_text_bounds_px"], output["character"]["bounds_px"], [320,330,760,380]]
            ratio=min(contrast(rect) for rect in zones)
            require(ratio>=4.5, "Seasonal contrast below 4.5:1")
            output["seasonal_min_contrast"]=round(ratio,2)
        report["seasonal"] = seasonal_evidence
        (Path(a.out) / "render_report.json").write_text(json.dumps(report, indent=2)+"\n", encoding="utf-8")
    print("Expression/seasonal adapter render PASS; original renderer technical checks retained")

if __name__ == "__main__":
    main()
