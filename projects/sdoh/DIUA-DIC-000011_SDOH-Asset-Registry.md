---
document_name: "Satu Dosis Obat Hati — Asset Registry"
document_class: "Domain/Project-Level Identity Registry Document"
structural_classification: "Tiered — Document Tier: Domain/Project (Tier 2) — Satu Dosis Obat Hati"
system: "Content OS → Satu Dosis Obat Hati (SDOH)"
owner: "[OPERATIONAL DEFAULT] (Root Documentation Structure §5.1) Not yet formally assigned. Defaults to the document's creator."
related_issue: "BUS-28"
universal_identifier: "DIUA-DIC-000011"
version: "1.29"
status: "CANONICAL"
depends_on:
  - id: "DIUA-DIC-000007"
    name: "Satu Dosis Obat Hati — Project Architecture"
    version: "1.13"
    status: "CANONICAL"
source_representation:
  platform: "Linear"
  locator: "https://linear.app/bussiness-content-os/document/sdoh-asset-registry-v128-canonical-653952e26540"
representation_profile: "DIUA-DIC-000026@1.3"
---
## Document Identity

| Field | Value |
| -- | -- |
| Document Name | Satu Dosis Obat Hati — Asset Registry |
| Document Class | Domain/Project-Level Identity Registry Document |
| System | Content OS → Satu Dosis Obat Hati (SDOH) |
| Version | 1.29 |
| Status | **CANONICAL** — amended to v1.29 (2026-11-29): Owner approved and registered `SDOH-OBJ-000014`, the Moderate Facial Expression (Option B) master reference sheet, with Google Drive raw-byte SHA-256 verification. The canonical pose system and production rules remain unchanged; expression overlays E01–E08 v1.0 subsequently received explicit Owner Visual Approval; lane-level rendering and QA remain separate. Prior state: **CANONICAL** — amended to v1.28 (2026-09-20): Owner migrated active SDOH production binary storage to **Google Drive only**. All active reusable production binaries were resolved from existing Google Drive mirrors and raw-byte SHA-256 verified against the previously canonical checksums before locator promotion. The current canonical governed-text surface under Storage Authority Profile SAP1 remains the identity/governance/checksum authority; Google Drive is the sole active persistent binary store. All Dropbox locators/content hashes are retained as historical provenance only and no longer authorize active production. No reusable object identity, semantic scope, theme pairing, artwork geometry, or canonical SHA-256 changed. Prior state: **CANONICAL** — amended to v1.27 (2026-09-14): registered `SDOH-OBJ-000013` — Inner-State Visual Cue — Residual Emotional Trace as an Owner-approved reusable asset after direct production development and technical cleanup. The canonical 1254×1254 RGBA PNG is persisted in Google Drive, uses exact Sage `#94AC9C` for every visible pixel while preserving the original alpha mask, and was raw-downloaded after upload with SHA-256 verified byte-identical. Semantic scope is explicitly distinct from `SDOH-OBJ-000011` Tangled Scribble: `000013` represents a past event that still leaves an emotional residue, not confusion, tangled thought, dialogue, or a literal wound. Current validation scope is Burgundy Reels; other theme/format deployment requires separate validation. Prior state: **CANONICAL** — amended to v1.26 (2026-09-13): synchronized `Depends On` and Governance to SDOH Project Architecture v1.13 after System-tier conformance repair. Reusable asset identity, active binary provenance, theme pairing, checksums, persistent-store locators, and format-specific ownership boundaries are unchanged. Prior state: **CANONICAL** — amended to v1.25 (2026-09-13): re-verified and synchronized `Depends On` to SDOH Project Architecture v1.12 after TikTok Poster activation; result CONFORMANT. Reusable asset identity, active binary provenance, theme pairing, checksums, and format-specific ownership boundaries are unchanged. Prior state: **CANONICAL** — amended to v1.24 (2026-09-12): cross-document conformance sync after [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) v0.6.0 canonical promotion. Carousel deployment now points to [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) v0.6.0; both former Carousel botanical roles (top-left and footer) are retired in favor of the registered `SDOH-OBJ-000012` Theme Emblem System. No reusable asset identity, binary, theme pairing, or checksum changed. Prior state: **CANONICAL** — amended to v1.23 (2026-09-12): registered `SDOH-OBJ-000012` — Theme Emblem System — Sun / Moon as an Owner-approved reusable asset family after direct Sage/Burgundy Carousel layout validation. The family locks theme pairing (`Sage → Sun`, `Burgundy → Moon`) while leaving placement, scale, crop, and renderer geometry to the applicable production lane. The canonical source binaries are persisted in Google Drive and raw-byte SHA-256 verified. §2.1 is generalized from Dropbox-only wording to a registry-recorded persistent-store model; existing Dropbox-backed objects remain valid and Path B remains a legacy Dropbox connector-verification mechanism. Prior state: **CANONICAL** — amended to v1.22 (2026-09-12): Owner retired the Carousel bottom/footer ornament production role. `SDOH-OBJ-000005` remains the reusable botanical identity, but new Carousel production uses only the top-left botanical role; the former bottom-ornament role is no longer required or resolved. The standalone Google Drive mirror `bottom_ornament_from_poster_transparent.png` was deleted by Owner instruction. Historical [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) v0.4.0 and older packages retain the former binary solely as immutable historical evidence. Prior state: **CANONICAL** — amended to v1.21 (2026-09-12): introduced a dual-path production verification model so environments with raw-byte access use fresh SHA-256 verification, while connector-isolated environments may use a canonical provenance-backed Dropbox identity verification path. SHA-256 remains the canonical cryptographic checksum; Path B does not replace canonicalization-time byte verification and is permitted only when the active registry already records a verified SHA-256 ↔ Dropbox content-hash relationship for the exact file ID/path. Prior state: **CANONICAL** — amended to v1.20 (2026-09-11): expanded the existing `SDOH-OBJ-000006` deployment scope to include deterministic Carousel use under [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) v0.4.0. The reusable object identity, P01–P08 binaries, checksums, and Dropbox locations are unchanged; Carousel pose selection and geometry remain owned by [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) / the applicable production lane, and generated or reconstructed poses remain non-canonical. Prior state: **CANONICAL** — amended to v1.19 (2026-09-11): Owner-locked the canonical binary storage and resolution authority for reusable SDOH assets. Linear / this Asset Registry remains the authority for asset identity, active provenance, canonical SHA-256, semantic scope, and durable Dropbox locator; Dropbox is the durable canonical binary store. Production must resolve the active asset record in Linear, fetch the exact binary from Dropbox, independently verify SHA-256 against the active registry/provenance record, and fail closed on missing/mismatched bytes rather than substituting chat-runtime copies, File Library copies, Linear attachments, regenerated approximations, or visually similar files. No object identity, theme semantics, pairing constraint, or active binary changed. Prior state: **CANONICAL** — amended to v1.18 (2026-09-11): controlled re-canonicalization and durable Dropbox materialization of the active source binary for existing object `SDOH-OBJ-000002` — Logo — Sage-on-Burgundy variant. The currently accepted 1254×1254 Burgundy source already used as the working source for the current [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) transparent derivative is now the active reusable source, with byte-verified SHA-256/content-hash evidence. Object identity, Sage-on-Burgundy palette intent, logo/surface pairing, and production-lane ownership are unchanged. The earlier v1.13 source record remains historical provenance in §3.1. Prior state: **CANONICAL** — amended to v1.17 (2026-09-11): controlled re-canonicalization of the source binary for existing object `SDOH-OBJ-000008` — Background Texture — Burgundy Paper. The current Owner-supplied Burgundy paper texture is now the active canonical source and is durably materialized in Dropbox with byte-verified SHA-256/content-hash evidence. Object identity, canonical Burgundy token `#5C1B29`, semantic scope, and production-lane ownership are unchanged. Prior state: **CANONICAL** — amended to v1.16 (2026-09-11): controlled re-canonicalization of the source binary for existing object `SDOH-OBJ-000007` — Background Texture — Sage Paper. The current Owner-supplied Sage paper texture is now the active canonical source and is durably materialized in Dropbox with byte-verified SHA-256/content-hash evidence. Object identity, canonical Sage token `#94AC9C`, semantic scope, and production-lane ownership are unchanged. Prior state: **CANONICAL** — amended to v1.15 (2026-09-11): controlled re-canonicalization of the source binary for existing object `SDOH-OBJ-000006`, plus registration of eight transparent pose derivatives under the same object identity. The Owner-approved current pose sheet is now the active construction reference and is durably materialized in Dropbox together with P01–P08 derivatives. No new object ID is allocated; pose choice and deployment remain production-lane decisions. Prior state: **CANONICAL** — amended to v1.14 (2026-09-11): controlled re-canonicalization of the source binary for existing object `SDOH-OBJ-000009` after the previously locked PNG source could not be recovered from File Library, Linear, Dropbox history, or connected GitHub repositories. Object identity, semantic scope, reusable subset, and downstream ownership boundaries are unchanged. New byte-verified source is recorded in §3.4 and durably materialized in Dropbox. Prior state: v1.13, CANONICAL — amended to v1.13: registered the Owner-created, accepted and locked Burgundy logo source for existing object SDOH-OBJ-000002, following [BUS-48](https://linear.app/bussiness-content-os/issue/BUS-48/satu-dosis-obat-hati-burgundy-carousel-production) Carousel v2 approval. Source identity/provenance update; no new object ID or shared geometry change. Prior state: **CANONICAL** — amended to v1.12 (2026-09-10): reconciled the character's blank-face reference baseline with the approved Minimal Facial Cue Standard v1.0 in [BUS-45](https://linear.app/bussiness-content-os/issue/BUS-45/satu-dosis-obat-hati-sage-reels-production); clarified reusable identity versus format-specific expression ownership; synchronized the Architecture dependency to v1.11. Editorial/conformance correction under Owner's sequential-remediation instruction, with no new character asset or visual-validation claim. Prior state: v1.11, CANONICAL — amended to v1.11: registered `SDOH-OBJ-000011` — Inner-State Visual Cue — Tangled Scribble after Sage Reels v0.3/v0.4 validation and user lock. The registry owns the reusable visual identity/master geometry; semantic deployment, per-frame placement, scale, orientation, and cue necessity remain format-production decisions. Current validation scope is Sage Reels only; Burgundy use requires separate validation. Prior state: v1.10, CANONICAL — amended to v1.10: added the shared SDOH Stickman Character System, canonical Sage/Burgundy paper-texture backgrounds, the hand-drawn supporting-elements set, and the cross-format Caveat Medium typeface identity after demonstrated production need. Reusable pose identity is separated from one-off pose choice; optional expressive motifs remain non-canonical unless semantically justified. Prior state: v1.9, CANONICAL — amended to v1.9: synchronized `Depends On` to SDOH Project Architecture v1.10 after the active production-format set was narrowed to Carousel + Reels only. Reusable asset identities and specs are unchanged. Prior state: v1.8, CANONICAL — narrowed reusable ornament ownership so the Asset Registry identifies the botanical ornament asset but does not prescribe universal placement or mandatory use across every format. Placement, crop, scale, frequency, and requirement are owned by the applicable format-specific production rules. Prior state: v1.7, CANONICAL — resolved typography ownership drift and synced `Depends On` to Project Architecture v1.9. Typography remains outside Asset Registry scope because it is owned by format-specific production rules, not because SDOH has one universal project typeface. Prior state: v1.6, CANONICAL — replaced the obsolete Sage/Burgundy surface values with the approved project-level tokens derived from the canonical visual reference: Sage `#94AC9C`, Burgundy `#5C1B29`; synced `Depends On` to Project Architecture v1.8. Prior state: v1.5, CANONICAL — synced `Depends On` to Project Architecture v1.5→v1.6, stale due to that document being amended in the current workspace-wide stale-Depends-On sweep ([BUS-25](https://linear.app/bussiness-content-os/issue/BUS-25/satu-dosis-obat-hati-production-sop) extended stale-reference check, full-sweep pass). Compliance update, no substantive content changed. Prior state: v1.4, CANONICAL — amended to v1.4: synced `Depends On` to Project Architecture v1.4→v1.5, stale due to that document being amended in this review cycle (adversarial governance review of [BUS-25](https://linear.app/bussiness-content-os/issue/BUS-25/satu-dosis-obat-hati-production-sop), which also newly established the Production SOP's reference to this registry's objects, per this document's own §4). Compliance update, no substantive content changed. Prior state: v1.3, CANONICAL — amended to v1.3: (1) synced `Depends On` to Project Architecture v1.3→v1.4; (2) removed stale version-pin from `Universal Identifier` field (was citing Registry v1.3, now v1.10), changed to unversioned form matching CWC's pattern. Found via governance audit (Issue #16) extended stale-reference sweep. Compliance update, no substantive content changed. Prior state: v1.2, CANONICAL synced `Depends On` (SDOH Project Architecture v1.1→v1.3), stale due to that document being amended in this audit session (Issue #16 follow-on, system-wide stale-Depends-On sweep). Compliance update, no substantive content changed. Prior state: v1.1, CANONICAL re-tagged `Owner` field from `[ASSUMPTION]` to `[OPERATIONAL DEFAULT]` per Root Documentation Structure §5.1, introduced via governance audit (Issue #16) P1 remediation. Compliance update, no substantive content changed. Prior state: v1.0, CANONICAL — created and approved 2026-09-03 via SDOH's provisionally-adopted §6 change-control process (see SDOH — Project Architecture §0). |
| Related Issue | [BUS-28](https://linear.app/bussiness-content-os/issue/BUS-28/sdoh-asset-registry) — SDOH — Asset Registry |
| Owner | \[OPERATIONAL DEFAULT\] (Root Documentation Structure §5.1) Not yet formally assigned. Defaults to the document's creator. |
| Structural Classification | Tiered — Document Tier: Domain/Project (Tier 2) — Satu Dosis Obat Hati |
| Universal Identifier (UNIS/DIC) | `DIUA-DIC-000011` — ALLOCATED, per Content OS's own registry ([BUS-16](../../system/Content-OS-Universal-Identifier-Registry.md) §4) |
| Depends On | SDOH — Project Architecture (v1.13, CANONICAL) §6 (Visual System), which this document supersedes for reusable asset-identity purposes without owning format-specific typography metrics, layout, pacing, motion, sequencing, or production geometry. |
| Governance | Follows the SDOH-wide provisional adoption of Root Governance's change-control model, declared in SDOH — Project Architecture v1.13 §0. |

---

## 1. Purpose

This document is SDOH's authoritative identity registry for reusable visual assets — objects that appear repeatedly across content and must stay identifiable and consistent, as distinct from one-off content decisions. It assigns a permanent Canonical Object Identifier (`SDOH-OBJ-<6DigitSequence>`) to each asset.

This document registers identity and core spec together (name, values, usage rule) in one place — a lighter-weight model than CWC's separate Identity/Specification/Visual-Reference split (CAR/CAB/CRS), scoped to SDOH's simpler asset count. If SDOH's assets grow substantially in number or complexity (e.g. a recurring character needing a detailed locked visual spec), splitting into separate documents following CWC's pattern should be reconsidered at that point — not before.

## 2. Scope

**In scope:** reusable visual objects — logo variants, surface/background colors, recurring graphic ornaments, recurring character identity, canonical background textures, reusable supporting marks, and any genuinely cross-format typeface identity — that appear across multiple pieces of content and need one stable definition.

**Out of scope:** one-off content decisions; pose choice for a specific piece; format-specific typography metrics (size, leading, tracking, text width, coordinates); layout mechanics; pacing; motion; sequencing; content pillars/copy (Project Architecture §5); production process (Production SOP).

## 2.1 Canonical Binary Storage & Resolution Authority

**Canonical short form:** `Resolve the current authoritative governed record → fetch its exact Google Drive binary → compute SHA-256 independently → compare to the active checksum → Produce; otherwise FAIL CLOSED.`

This short form is normative for all new SDOH production runs.

**OWNER-LOCKED — 2026-09-20 — GOOGLE DRIVE ONLY.**

SDOH now uses one active persistent-binary provider:

* **SDOH Asset Registry governed text** = authority for reusable asset identity, semantic scope, canonical SHA-256, provenance state, and active Google Drive locator. After the per-document cutover, read this canonical text from GitHub `main`; Linear remains the execution/work-management and migrated-reference surface.
* **Google Drive** = the sole active persistent binary store for SDOH production assets and current canonical implementation packages.
* Dropbox locators/content hashes retained elsewhere in this document or historical issues are **historical provenance only** after this migration. They must not be used to source active production binaries.
* File Library, chat/runtime copies, historical Linear attachments, previews, local caches, and visually similar replacements are not production authority.

### Production Resolution Contract — Google Drive Only

For every reusable asset or implementation binary required by a production job:

1. Resolve the active asset/object/implementation record from its current governed-text authority: GitHub `main` after that document's cutover, or Linear for a document not yet cut over.
2. Resolve the exact Google Drive file ID recorded by the active authority.
3. Fetch the exact raw bytes from that Google Drive file.
4. Compute SHA-256 independently over the raw bytes.
5. Compare the computed SHA-256 with the active canonical SHA-256 recorded in that authoritative governed record.
6. **MATCH → PASS / PRODUCE.**
7. **MISSING / MISMATCH / UNVERIFIABLE → FAIL CLOSED / NON-PRODUCTION.**

No provider fallback is permitted for active production. Do not redraw, regenerate, approximate, reconstruct, recompress, or substitute a visually similar file and call it canonical.

A single byte-identical physical source may intentionally satisfy multiple registered roles/object identities when this registry records that relationship. Duplicate storage is not required merely to mirror object numbering.

This rule governs binary resolution only. Format-specific placement, crop, scale, motion, timing, sequencing, and semantic deployment remain owned by the applicable production lane.

## 2.2 Google Drive-Only Active Locator Index

**Migration evidence — 2026-09-20.** Existing Google Drive mirrors were raw-fetched and independently SHA-256 checked before this locator migration was activated. All entries below matched the previously active canonical SHA-256 values. This table is the active production locator authority and supersedes any older Dropbox locator language in later historical/source sections.

**Canonical asset root:** Google Drive folder `SDOH/Assets/Canonical` — folder ID `1pN9ZyxrQrafikZF2-WZ3bN2RGu3zst7f`.

| Object / role | Active Google Drive locator | Canonical SHA-256 |
| -- | -- | -- |
| `SDOH-OBJ-000001` source relationship | shared file ID `1ILffYsuN4OpwLln05ZRqE3WfnUJG-DOg` — `92824ec9-32e8-42e6-8f0b-728a6847acc5.jpeg` | `9b25cbfd85217d970b1485484b833d1de46be607e27d4f33a23e157d21da12de` |
| `SDOH-OBJ-000002` source | file ID `1r9czZtlcyXyXuK6xW_pLMUpTap7ySOxq` — `SDOH-OBJ-000002_Sage-on-Burgundy_Source_v1.0.png` | `0beaac948b0dbb61966829686d8001c826396213232719f5cb9864f7fc3df811` |
| `SDOH-OBJ-000003` source relationship | shared file ID `1ILffYsuN4OpwLln05ZRqE3WfnUJG-DOg` | `9b25cbfd85217d970b1485484b833d1de46be607e27d4f33a23e157d21da12de` |
| `SDOH-OBJ-000004` source relationship | shared file ID `1ILffYsuN4OpwLln05ZRqE3WfnUJG-DOg` | `9b25cbfd85217d970b1485484b833d1de46be607e27d4f33a23e157d21da12de` |
| `SDOH-OBJ-000005` active top botanical | file ID `1T-hEmxjwWDtxskB5NYfG-2u4xQy030eQ` — `botanical_from_poster_transparent.png` | `36f2adf59b198e35b28425ba731528d7c259d8ccb1ad20639e8c9774bd99b7c6` |
| `SDOH-OBJ-000007` Sage paper | file ID `1A9h7CJoslQCozGiT3KNN3WVNfwKHOEGU` | `6af10312dcc320064702229dacf0b1507eb49bf9d931c4e8617edb234acd3f42` |
| `SDOH-OBJ-000008` Burgundy paper | file ID `1VhD-Hn7bTty0-qkyhg1TklvloDnI5G9-` | `f399c700769c56cb3fedda2c7d8771438884fe4b9dbbda0a145dcb8a25a5d752` |
| `SDOH-OBJ-000009` supporting-elements sheet | file ID `1FWSgs0IU591Xb3geS7L5Iuh9au63ERRj` | `bc450055865585e232ad260e379b6ec32996afaec0fc103b1122b156fcd7f5e1` |
| `SDOH-OBJ-000010` Caveat Medium | file ID `1_PcYi3FdilxATZqPBYXh2cJElMueFQ1x` | `2003781246d27c3ea281fb2e7dbd98e9d6ce22baae7ee5e60f35d5969e918a4a` |
| `SDOH-OBJ-000011` Tangled Scribble | file ID `1ImauX-Ufmd5Ax6pMcE750Ze0FPClYhgN` | `f1ddf3e5811b7e1e2aab5e05a81474aebf8f160fe7163b59a3106f6b1d6e2334` |
| `SDOH-OBJ-000012-E01` Sun | file ID `1_zUzwly6AF5U5X2RhSKdHM2Qj34iHTRz` | `4c1b8f8cb108d8b9ee25e4a67e028b5dfd42e513870c78c5420f65a3e35110db` |
| `SDOH-OBJ-000012-E02` Moon | file ID `1r9dNbXC_UowatNBW3LFXWCNrImwBeyuN` | `1f117f301dec6f9450b3dd951dcacf4ba0b87b321814e5114abceaace5c8bb45` |
| `SDOH-OBJ-000013` Residual Emotional Trace | file ID `1pO4z67OKya62DNDERof0iVCBliwoZarx` | `78bd94ab0d8103d5124c1aee985880fa9ecee42ffac3e2e599845623ba0c615a` |
| `SDOH-OBJ-000014` Stickman Expression Sheet (reference only) | file ID `1oEyjAWJJACpG590qcWj8LSdkFYjLZmvs` | `bb4120f57844dfd0103275978c1361713609ab1a006dc776dd4f4a4d5d68ce7b` |

### SDOH-OBJ-000006 — Google Drive Production Family

Folder ID: `1-Jz2j5dm_ccvpSiRJDOBmCf-PB-ZcNFT`.

| Role | Google Drive file ID | Canonical SHA-256 |
| -- | -- | -- |
| master pose sheet | `1wz0yUUCgEP1vnZ0iwFvpy_Yh1C9nVtI7` | `e26cf02cd710a00d4b89954df04d4df555349718fa2f4d4280ee60eef16a30a0` |
| P01 | `1LkA4exwl7JjZm50WOrvvTYpakGyKq0cF` | `a4349032e6e999da8e3ce101fb20465d674da6afebecf4dc844eaf055a4be795` |
| P02 | `1Lb_KClGLZjoL4kRrfD7PVwc1-FTZmfOY` | `e1f1a8aabf6635fd6c93647cc2a98e43cfb71f831ac8939612750e8c27be89af` |
| P03 | `1ynEyajFUVIxtTVCVt2-oaOEOMNNVk5d7` | `cfd7967008255b3f362aba91c392095a32721ac15280c11631a7015735986428` |
| P04 | `1ePWShLdqd1pnHQqdoKAzKKBrnIQzwDMn` | `58920f556a9095be3588f6560de5d523c907689e474835db31f79c4952edf5a3` |
| P05 | `1J6AMlTghdqCa-pdQhRYRaGyJ-UjzmiOT` | `2038488ffd557300b8b53adaaac8bc5aa1441e67ec876c5eaf8666e8a591bc2b` |
| P06 | `1aegN6Z0h6a8HvGtcM73nB-Vf2tiNshps` | `362a872cbd83f55a760d515afeec80c3296adff1431f7908a554e2a59c645e7b` |
| P07 | `12pf1kdqyF-I5ok-buD9hE6CNiPRMtEln` | `5dd9d8449fcdcc48245b71183c27d193f85e3884fc3c5fe2b8beb485fa058a0f` |
| P08 | `1SS7g2UsVKYWGx7zs5UHV6DpgTD9Vj8sL` | `51547e6b877edd8de24e6893b8eb2807ec7779047020feda96d4140c045bd015` |

**Historical-provider rule:** Dropbox paths, Dropbox file IDs, and Dropbox content hashes retained in §3.x are immutable provenance evidence only. They no longer authorize active production after 2026-09-20.

## 3. Registered Objects

**Color-source rule:** the approved Sage-background/Burgundy-linework reference image is the canonical visual source for `SDOH-OBJ-000003` and `SDOH-OBJ-000004`. Texture, grain, anti-aliasing, and compression may produce local rendered pixel variations; the flat project tokens remain Sage `#94AC9C` and Burgundy `#5C1B29`.

| ID | Asset | Spec | Usage Rule |
| -- | -- | -- | -- |
| `SDOH-OBJ-000001` | Logo — Burgundy-on-Sage variant | Pill/capsule monoline mark with small heart, burgundy line on sage fill | Used when the surface is Sage (Seri Peluk) |
| `SDOH-OBJ-000002` | Logo — Sage-on-Burgundy variant | Owner-approved OD+heart logo with Sage linework on Burgundy background. Authoritative source: §3.1. | Used when the surface is Burgundy (Seri Jujur). Format-specific crop/placement remains owned by its production lane. |
| `SDOH-OBJ-000003` | Surface — Sage | `#94AC9C` | Canonical Sage token; background for Seri Peluk content |
| `SDOH-OBJ-000004` | Surface — Burgundy | `#5C1B29` | Canonical Burgundy token; background for Seri Jujur content |
| `SDOH-OBJ-000005` | Ornamen — Ranting/Beri (botanical branch/berry sprig) | Reusable line-art botanical sprig | Available for Sage and Burgundy surfaces where required by the applicable format-specific production rules. For Carousel, both former botanical roles are retired from new production: the former bottom/footer role was retired first, and the former top-left role was subsequently superseded by `SDOH-OBJ-000012` Theme Emblem System. The botanical asset remains available where another applicable production lane explicitly requires it. Placement, crop, scale, frequency, and whether it appears at all are not owned by this registry. |
| `SDOH-OBJ-000006` | Character — SDOH Stickman Character System | Canonical hand-drawn minimal character identity: organic/imperfect contour, simple but non-diagrammatic body construction, posture-led emotional expression, handmade multi-stroke line character. Canonical construction reference: **SDOH Stickman Character Pose Sheet**. Authoritative source and registered transparent pose-derivative family: §3.5. Its blank-face baseline does not prohibit approved minimal facial cues in a production lane. | Shared character identity for SDOH Reels and for Carousel where the applicable canonical production authority explicitly enables stickman storytelling. Carousel deployment is restricted to the deterministic `illustrated_single_character` mode implemented by the active [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) v0.6.0 master using registered P01–P08 production derivatives; generated/reconstructed poses are not canonical. Pose, gesture, scale, crop, placement, motion, and approved facial-cue deployment remain production-lane decisions. Sage Reels static/slideshow frames follow [BUS-45](https://linear.app/bussiness-content-os/issue/BUS-45/satu-dosis-obat-hati-sage-reels-production) **§5 — Minimal Facial Cue Standard v1.0**, including its omission conditions; the registry does not require those frames to remain faceless. Other lanes follow their explicit inheritance and exceptions. Preserve posture-led expression; do not make the character cute, meme-like, vector-clean, or dominated by facial acting. |
| `SDOH-OBJ-000007` | Background Texture — Sage Paper | Reusable paper-textured Sage background; base identity remains canonical Sage `#94AC9C`. Authoritative source: §3.6. | Used as the reusable textured Sage surface where the applicable production lane calls for paper texture. Texture must not redefine or materially drift the canonical Sage token. |
| `SDOH-OBJ-000008` | Background Texture — Burgundy Paper | Reusable paper-textured Burgundy background; base identity remains canonical Burgundy `#5C1B29`. Authoritative source: §3.7. | Used as the reusable textured Burgundy surface where the applicable production lane calls for paper texture. Texture must not redefine or materially drift the canonical Burgundy token. |
| `SDOH-OBJ-000009` | Supporting Elements — Hand-Drawn Marks Set | Reusable family of restrained ground strokes, seated ground marks, pause lines, and hatching patches in the SDOH hand-drawn language. Canonical visual reference: **SDOH Hand-Drawn Supporting Elements Sheet**. Authoritative source: §3.4. | May support composition when functionally justified. The botanical specimen shown in the sheet remains `SDOH-OBJ-000005`, not a new object. `SDOH-OBJ-000011` owns the canonical Tangled Scribble Inner-State Visual Cue. Scribble/worry and uncertainty-ring motifs shown in this supporting-elements sheet remain non-canonical expressive examples and must not be treated as substitutes for `SDOH-OBJ-000011`. |
| `SDOH-OBJ-000010` | Typeface — Caveat Medium | Exact shared SDOH handwritten typeface/weight: **Caveat Medium**. Character: organic, slightly imperfect, intimate, restrained, human, legible. | Shared across Sage/Burgundy Reels and Sage/Burgundy Carousel. Format-specific size, leading, tracking, width, placement, and renderer metrics remain owned by the applicable production lane. |
| `SDOH-OBJ-000011` | Inner-State Visual Cue — Tangled Scribble | Reusable non-verbal inner-state cue derived from the approved Sage Reels v0.4 treatment: organic tangled scribble within an abstract/open irregular halo, with optional 2–3-step irregular thought-trail. Canonical transparent master: **SDOH-OBJ-000011_Inner-State-Visual-Cue_Tangled-Scribble_v1.0.png**. | Validated for Sage Reels under [BUS-45](https://linear.app/bussiness-content-os/issue/BUS-45/satu-dosis-obat-hati-sage-reels-production) as `ISV-01`. Render in Burgundy `#5C1B29` on Sage. It represents an unnamed/tangled internal state, emotional noise, or confusion — never dialogue. Use only when semantically justified. Per-frame position, scale, orientation, trail necessity, and frequency remain production-lane decisions. Burgundy-theme use is not yet canonical and requires separate validation. |

| `SDOH-OBJ-000012` | Theme Emblem System — Sun / Moon | Paired reusable hand-drawn celestial theme-emblem family. `E01` = Sun Theme Emblem; `E02` = Moon Theme Emblem. Canonical source and provenance: §3.8. | **Theme pairing is locked:** Sage → `E01 Sun`, rendered in Burgundy `#5C1B29`; Burgundy → `E02 Moon`, rendered in Sage `#94AC9C`. Asset Registry owns identity, source binary, checksum, and theme pairing. Placement, scale, crop, rotation, and format-specific deployment remain owned by the applicable production lane/master template. |
| `SDOH-OBJ-000013` | Inner-State Visual Cue — Residual Emotional Trace | Reusable abstract open/irregular inner-state bubble with 3-step thought trail and one broken oblique residual trace plus 1–2 nearby offset fragments. Canonical transparent master and provenance: §3.9. | Represents **“bekas lama yang masih tertinggal”** — an old event that still leaves emotional residue. Distinct from `SDOH-OBJ-000011` Tangled Scribble: it must not represent confusion, tangled thinking, motion/waves, dialogue, a face, or a literal wound. Current validation scope: **Burgundy Reels**, rendered in Sage `#94AC9C`. Position, scale, orientation, timing, and whether the cue appears remain production-lane decisions. |
| `SDOH-OBJ-000014` | Stickman Expression Sheet — Moderate Facial Expression (Option B) | Owner-approved master reference for eight facial expressions; see §3.10. | Reference identity only; not a replacement pose binary, validated production overlay, palette source, or automatic production authorization. |

**\[CONSTRAINT\]** Logo and Surface are paired: `SDOH-OBJ-000001` only appears on `SDOH-OBJ-000003`; `SDOH-OBJ-000002` only appears on `SDOH-OBJ-000004`. Mismatched pairing (e.g. burgundy-on-sage logo used on a burgundy surface) is a QA defect — cross-reference SDOH — QA Document's visual check.

Next available sequence: `SDOH-OBJ-000015`.

### 3.1. Re-Canonicalized Burgundy Logo Source — SDOH-OBJ-000002

**Status: CANONICAL SOURCE — Owner-approved controlled re-canonicalization, 2026-09-11.** This change replaces only the active reusable source-binary record for the existing object `SDOH-OBJ-000002`; it does not allocate a new object ID, alter the Sage-on-Burgundy identity, change the `SDOH-OBJ-000002` ↔ `SDOH-OBJ-000004` pairing constraint, or change production-lane ownership.

**Active canonical source**

* Canonical stored filename: `SDOH-OBJ-000002_Sage-on-Burgundy_Source_v1.0.png`.
* Owner-supplied/current working-source filename: `ChatGPT Image 10 Sep 2026, 15.31.48(1).png`.
* Dimensions: 1254×1254 px.
* Mode: RGBA.
* Size: 2,537,328 bytes.
* Active SHA-256: `0beaac948b0dbb61966829686d8001c826396213232719f5cb9864f7fc3df811`.
* Dropbox path: `/SDOH/Assets/Canonical/SDOH-OBJ-000002/SDOH-OBJ-000002_Sage-on-Burgundy_Source_v1.0.png`.
* Dropbox file ID: `id:MLuXXUZckz8AAAAAAAAAOQ`.
* Dropbox content hash: `2cbe96de580fa7192285369d7093cefea14fc9f3dee29f81e847df3833533626`, independently computed from the local source bytes and verified MATCH after upload.
* Palette intent: Sage `#94AC9C` linework on Burgundy `#5C1B29` textured background; local texture/antialiasing variations are part of the raster source and do not redefine the project tokens.
* Current implementation relationship: this exact source is the working source provenance for the Owner-approved [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) `SDOH-OBJ-000002` transparent derivative v0.2. Carousel production uses the [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) transparent derivative, not a direct crop of this background-bearing source.

**Historical v1.13 source record**

* Former source image: `exec-180af351-9c49-4b8b-aa51-cd5ab09ac2df.png`.
* Former source SHA-256: `c67cfc21fe3ea259b6d3098fb79620747efd62e6f38f0fa8cfacb4e03f0a8747`.
* Historical provenance container: `Burgundy_Carousel_Logo_v2.html`, Library file `Burgundy_Carousel_Logo_v2.html`, which preserves the prior source as an embedded PNG under **Gambar sumber logo yang diterima** together with the historical Burgundy Carousel v2 proof. This container remains historical evidence and is not the active source-binary authority after v1.18.
* Historical source application: [BUS-48](https://linear.app/bussiness-content-os/issue/BUS-48/satu-dosis-obat-hati-burgundy-carousel-production) Burgundy Carousel v2 content proof.
* Historical source status: **SUPERSEDED HISTORICAL PROVENANCE**; it is retained for traceability and is not deleted or retroactively rewritten.

**Identity and usage continuity:** `SDOH-OBJ-000002` remains the Sage-on-Burgundy logo identity. Reusable asset identity belongs to this registry; production crop, placement, size, derivative mechanics and renderer provenance remain owned by the applicable production lane and [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) where relevant. Do not regenerate/redraw a substitute and call it the canonical source. Further source replacement requires controlled re-canonicalization and checksum verification.

### 3.2. Carousel Master Implementation Reference

[BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) is the canonical reusable Carousel master-template authority: manifest-driven Python/Pillow renderer, shared configuration, Sage/Burgundy manifests, protected/editable boundaries, implementation assets, provenance lock and pinned environment. [BUS-24](DIUA-DIC-000007_SDOH-Project-Architecture.md) owns project/theme semantics; [BUS-28](https://linear.app/bussiness-content-os/issue/BUS-28/satu-dosis-obat-hati-asset-registry) owns reusable asset identities and canonical source records; [BUS-47](https://linear.app/bussiness-content-os/issue/BUS-47/satu-dosis-obat-hati-sage-carousel-production) owns shared Carousel mechanics; [BUS-48](https://linear.app/bussiness-content-os/issue/BUS-48/satu-dosis-obat-hati-burgundy-carousel-production) owns Burgundy deltas. These rulebooks constrain [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system); their content-proof HTML files do not replace its reusable master. Production starts from [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system)'s current canonical source snapshot and checksum-resolved assets, not from an earlier proof or manual reconstruction.

The background-bearing sources in this registry retain identity/provenance authority. Their direct paste/crop implementation in older proof HTML is superseded for reusable master rendering by [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system)'s approved transparent derivatives. These are production derivatives of existing objects, not new object IDs.

| Renderer input role | [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) locked derivative/source SHA-256 |
| -- | -- |
| Burgundy logo linework for Sage; SDOH-OBJ-000001 | `1d7ca8638cccadae53a8d15f716097e538f208e36c4e371e2f12e598a8dd6e21` |
| Sage logo linework for Burgundy; SDOH-OBJ-000002 | `6d5108ad2b5d54218982daba0fa8545c19cba9e4828672fab0a0b8f3f98861df` |
| B Balanced Carousel grain implementation | `c1fe0315cb3dc0bd723640f71571f4ea5412afc7d236dd74ce5425c03309cea1` |

**Editorial checksum reconciliation — 2026-11-29 (v1.29, no architectural change).** The active entries above are the exact v0.2 bundled derivatives/grain carried forward from the Owner-approved 2026-09-11 BUS-49 v0.3.2 re-canonicalization into v0.6.0. The [active Drive snapshot](https://drive.google.com/file/d/1pge6BzRfvEK-ixVqB6Zx0Diaj-JYfp1M/view) SHA-256 `7bc6ffd0acf56b487e2eb88e55127d383e3e9b1709921f9af16a0e04519afb9f`, all 29 manifest members, and the three raw bundled inputs were independently verified against `SOURCE_SNAPSHOT_SHA256.json`, `provenance/assets.lock.json`, and `provenance/recanonicalization.record.v0.3.2.json`. Former v0.1 hashes remain historical evidence under `superseded_historical_hashes` in the immutable snapshot lock: Sage logo `359affc5fe8021b36fa66bf2e8ba29f7decf8afe8b1e1af517f4f2751f83c617`, Burgundy logo `c324feca9c36c8e775a1fdb62c371d547b461b08986db2ff1e18469213fb5712`, grain `494125e7fec9fb9afc2367a4496e179839e08992186f3deca3cc6d4b8c42952f`. This correction repairs a stale reference only; no canonical source, binary, identity, renderer, geometry, palette, or approval state changes. Root Governance §6 permits editorial maintenance without a version increment.

These are references to [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system)'s current implementation lock, not a separate editable master specification. Historical [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) v0.4.0 and older role-based provenance records distinguished top botanical from bottom ornament despite shared object-family identity. For new Carousel production, both former botanical roles are retired. The active top-left frame role is now the registered `SDOH-OBJ-000012` Theme Emblem System implemented by [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) v0.6.0. The Burgundy derivative's approved working-source hash (`0beaac948b0dbb61966829686d8001c826396213232719f5cb9864f7fc3df811`) remains distinct from §3.1's original canonical source hash; neither approval nor this sweep asserts byte equivalence or silently replaces the registered original.

For future Carousel production, materialize the current [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) source snapshot and checksum-resolved inputs. Retain §3.1's original embedded PNG container solely for canonical-source provenance; do not treat that HTML as the reusable master.

### 3.3. Verified Tangled Scribble Source — SDOH-OBJ-000011

Provenance completion — 2026-09-10, within v1.13. The existing canonical master was located and byte-verified; this is not a new asset, source replacement, geometry change, or extension of validation scope.

* Canonical file: [SDOH-OBJ-000011_Inner-State-Visual-Cue_Tangled-Scribble_v1.0.png](<https://uploads.linear.app/6995c1a5-7ded-4029-87ee-f3355e74e291/d041c994-67e2-4ed1-81e0-54f7803b2bc0/c717b75c-444b-4f47-87c3-71076c29818f?signature=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJwYXRoIjoiLzY5OTVjMWE1LTdkZWQtNDAyOS04N2VlLWYzMzU1ZTc0ZTI5MS9kMDQxYzk5NC02N2UyLTRlZDEtODFlMC01NGY3ODAzYjJiYzAvYzcxN2I3NWMtNDQ0Yi00ZjQ3LTg3YzMtNzEwNzZjMjk4MThmIiwiaWF0IjoxNzg5MTIxNDU0LCJleHAiOjE3ODkxMjE3NTR9.5cyl0PqHbUYicplsidhr-5FH-3qFJXyquIJrxuwvRFQ>).
* Existing persistent Linear source: the Tangled Scribble inline image in [BUS-28](https://linear.app/bussiness-content-os/issue/BUS-28/satu-dosis-obat-hati-asset-registry); the link above resolves that same source.
* Library source: `libfile_0e4b3b32bbbc81918f3d93d6014564b1`, path `/Satu Dosis Obat Hati/SDOH-OBJ-000011_Inner-State-Visual-Cue_Tangled-Scribble_v1.0.png`.
* SHA-256: `f1ddf3e5811b7e1e2aab5e05a81474aebf8f160fe7163b59a3106f6b1d6e2334`.
* PNG, 600×600 px, RGBA, 5,672 bytes; alpha range 0–255 confirms transparency.
* The retrieved Linear inline PNG and Library master have identical byte length and SHA-256.
* Visual inspection confirms the tangled scribble, open irregular halo and three-step thought-trail. No redraw, recoloring, cropping or transcoding was performed.
* Existing validation remains Sage Reels only under [BUS-45](https://linear.app/bussiness-content-os/issue/BUS-45/satu-dosis-obat-hati-sage-reels-production) / ISV-01. Burgundy use still requires separate validation.
* Audit correction: an empty issue attachment array does not imply absent inline images. [BUS-28](https://linear.app/bussiness-content-os/issue/BUS-28/satu-dosis-obat-hati-asset-registry) currently contains eight retrievable inline images. This record verifies source identity for object 000011 only, not completeness/checksums for every registered object.

### 3.4. Re-Canonicalized Supporting Elements Source — SDOH-OBJ-000009

**Status: CANONICAL SOURCE — Owner-approved re-canonicalization, 2026-09-11.** This change replaces only the source binary record for the existing object `SDOH-OBJ-000009`; it does not allocate a new object ID, alter the reusable subset, or expand semantic scope.

* Canonical stored filename: `lembar_elemen_pendukung_sdoh.png`.
* Owner-supplied source filename at re-canonicalization: `lembar_elemen_pendukung_sdoh(3).png`.
* PNG dimensions: `1448×1086` px.
* File size: `2,333,960` bytes.
* Canonical SHA-256: `bc450055865585e232ad260e379b6ec32996afaec0fc103b1122b156fcd7f5e1`.
* Durable Dropbox path: `/SDOH/Assets/Canonical/SDOH-OBJ-000009/lembar_elemen_pendukung_sdoh.png`.
* Dropbox file ID: `id:MLuXXUZckz8AAAAAAAAAJQ`.
* Dropbox content hash: `ed786dd2776d705fddace87ad22855797462e2959e61b953554c4c1bf49d0398`.
* Independently computed Dropbox content hash from the owner-supplied binary: `ed786dd2776d705fddace87ad22855797462e2959e61b953554c4c1bf49d0398` — **MATCH**.
* The Dropbox filename normalization is a storage-name change only; the uploaded bytes were not re-rendered, recompressed, cropped, or otherwise transformed.

**Superseded historical source record:**

* Former canonical filename: `lembar_elemen_pendukung_sdoh.png`.
* Former SHA-256: `e9b20990fec9eb7959867220de341fb28dd9445481262a145fe0e14340650aba`.
* Former source status: **SUPERSEDED / UNRECOVERABLE**. The exact binary could not be recovered after a source-recovery sweep across File Library, Linear, Dropbox active/history, and connected GitHub repositories.
* The former checksum remains historical provenance and must not be treated as the active production checksum.

**Identity and usage continuity:** the canonical reusable subset remains restrained ground strokes, seated ground marks, pause lines, and hatching patches. The botanical specimen remains `SDOH-OBJ-000005`. `SDOH-OBJ-000011` remains the canonical Tangled Scribble Inner-State Visual Cue; scribble/worry and uncertainty-ring examples in this sheet remain non-canonical expressive examples.

### 3.5. Re-Canonicalized Stickman Character Source and Pose Derivatives — SDOH-OBJ-000006

**Status: CANONICAL SOURCE + REGISTERED PRODUCTION DERIVATIVE FAMILY — Owner-approved, 2026-09-11.** This change replaces the active source-binary record for the existing object `SDOH-OBJ-000006` and registers eight pose derivatives under the same identity. It does not allocate new object IDs. The pose sheet remains the identity/construction authority; individual transparent PNGs are production derivatives for reuse where the applicable production lane selects that pose.

**Active canonical master reference sheet**

* Stored filename: `lembar_pose_stickman_sdoh_gaya_sketsa.png`.
* Owner-supplied filename: `lembar_pose_stickman_sdoh_gaya_sketsa(3).png`.
* Dimensions: 1448×1086 px; RGBA.
* Size: 2,616,140 bytes.
* SHA-256: `e26cf02cd710a00d4b89954df04d4df555349718fa2f4d4280ee60eef16a30a0`.
* Dropbox: `/SDOH/Assets/Canonical/SDOH-OBJ-000006/lembar_pose_stickman_sdoh_gaya_sketsa.png`.
* Dropbox file ID: `id:MLuXXUZckz8AAAAAAAAALg`.
* Dropbox content hash: `87985d0e3eccd2d4e7909e769c41280005b72ae476167f064aa015e28fedc719` — independently matched against the local source bytes.

**Registered transparent pose derivatives**

| Pose | Filename | Dimensions | SHA-256 | Dropbox file ID | Dropbox content hash |
| -- | -- | -- | -- | -- | -- |
| P01 — Neutral Standing | `SDOH-OBJ-000006-P01_Neutral-Standing.png` | 1122×1402 | `a4349032e6e999da8e3ce101fb20465d674da6afebecf4dc844eaf055a4be795` | `id:MLuXXUZckz8AAAAAAAAALw` | `c7b41da789d5036e68dd9cff04339f2aaaac7f18d6a0f355cbaeec80794f6a0f` |
| P02 — Inward-Leaning Standing | `SDOH-OBJ-000006-P02_Inward-Leaning-Standing.png` | 1122×1402 | `e1f1a8aabf6635fd6c93647cc2a98e43cfb71f831ac8939612750e8c27be89af` | `id:MLuXXUZckz8AAAAAAAAAMA` | `a119bd7bf54467f0f772aab9997f6a2113308f9b1c495fd62cac80ebef9852e1` |
| P03 — Hand on Opposite Forearm | `SDOH-OBJ-000006-P03_Hand-on-Opposite-Forearm.png` | 1122×1402 | `cfd7967008255b3f362aba91c392095a32721ac15280c11631a7015735986428` | `id:MLuXXUZckz8AAAAAAAAAMQ` | `bd95d6a26e2afd0b9da65ed4b8ff4804849a42eff48d2224791bf12b3a791fd4` |
| P04 — Hand Near Torso | `SDOH-OBJ-000006-P04_Hand-Near-Torso.png` | 1122×1402 | `58920f556a9095be3588f6560de5d523c907689e474835db31f79c4952edf5a3` | `id:MLuXXUZckz8AAAAAAAAAMg` | `536bb0eac0b42cd7d989e4d89cbe9e7411aaab6f9ed9ecbc6bdc4dbb3585755e` |
| P05 — Seated Hugging Knees | `SDOH-OBJ-000006-P05_Seated-Hugging-Knees.png` | 1254×1254 | `2038488ffd557300b8b53adaaac8bc5aa1441e67ec876c5eaf8666e8a591bc2b` | `id:MLuXXUZckz8AAAAAAAAAMw` | `a69ac1433b04fe3f88f504c84c9f7835605bf8d279203d05147bd05afbfdd5f9` |
| P06 — Seated, Head Slightly Lowered | `SDOH-OBJ-000006-P06_Seated-Head-Slightly-Lowered.png` | 1254×1254 | `362a872cbd83f55a760d515afeec80c3296adff1431f7908a554e2a59c645e7b` | `id:MLuXXUZckz8AAAAAAAAANA` | `4db927566dee94e511bdf321525aeee66bc100565d8e74b8ebac9ebe608ffd4d` |
| P07 — Slow-Walk Stance | `SDOH-OBJ-000006-P07_Slow-Walk-Stance.png` | 1122×1402 | `5dd9d8449fcdcc48245b71183c27d193f85e3884fc3c5fe2b8beb485fa058a0f` | `id:MLuXXUZckz8AAAAAAAAANQ` | `a44f15108b4f740d0574f7963f753989d41af71691100f01dd69d6a66e4746db` |
| P08 — Hands in Pockets | `SDOH-OBJ-000006-P08_Hands-in-Pockets.png` | 1122×1402 | `51547e6b877edd8de24e6893b8eb2807ec7779047020feda96d4140c045bd015` | `id:MLuXXUZckz8AAAAAAAAANg` | `74aa0d9010dbe76e64807ae7e8d97f0e69b13b2f6d64896b766fab2784d8e839` |

All nine stored files were checked against locally computed Dropbox content hashes and matched. The eight derivatives were generated from the approved pose-sheet identity as isolated transparent PNGs; the sheet, not any single derivative, remains the identity authority.

**Historical checksum:** former source SHA-256 `3569ec517d1270181990e60f4ebabdca7ce7707bd7762eea8fa1f2f8349f488c` is retained as superseded historical provenance and is no longer the active source checksum. This record does not assert that the former binary is unrecoverable.

### 3.6. Re-Canonicalized Sage Paper Texture Source — SDOH-OBJ-000007

**Status: CANONICAL SOURCE — Owner-approved re-canonicalization, 2026-09-11.** This change replaces only the active source-binary record for the existing object `SDOH-OBJ-000007`; it does not allocate a new object ID, alter the canonical Sage token, or change format-specific deployment ownership.

* Canonical stored filename: `tekstur_kertas_sage_hijau_lembut.png`.
* Owner-supplied source filename at re-canonicalization: `tekstur_kertas_sage_hijau_lembut(2).png`.
* Dimensions: 941×1672 px.
* Pixel mode: RGBA.
* Size: 2,345,051 bytes.
* Active SHA-256: `6af10312dcc320064702229dacf0b1507eb49bf9d931c4e8617edb234acd3f42`.
* Dropbox path: `/SDOH/Assets/Canonical/SDOH-OBJ-000007/tekstur_kertas_sage_hijau_lembut.png`.
* Dropbox file ID: `id:MLuXXUZckz8AAAAAAAAANw`.
* Dropbox content hash: `0d67f91f4870af86a3e7f10491de6bbab7df17d99b7641f508b3f573d87d692e`; independently computed from the local source and MATCHED.
* Visual role: reusable lightly paper-textured Sage surface. The base identity remains project token Sage `#94AC9C`; the texture is not a replacement color definition.
* Former locked source SHA-256: `49220d368df5ff5391fc71032791306f0bfe2be722cc80b3cb76ece3c9adffea`.
* Former source status: **SUPERSEDED HISTORICAL PROVENANCE**. The exact legacy binary is not the active materialized source and must not be used as the production checksum after this re-canonicalization.

**Identity and usage continuity:** `SDOH-OBJ-000007` remains the Sage paper-texture identity. Whether a production lane uses this texture, its crop/scale/opacity, and format-specific rendering behavior remain owned by that lane; this registry only establishes reusable source identity and provenance.

### 3.7. Re-Canonicalized Burgundy Paper Texture Source — SDOH-OBJ-000008

**Status: CANONICAL SOURCE — Owner-approved re-canonicalization, 2026-09-11.** This change replaces only the active source-binary record for the existing object `SDOH-OBJ-000008`; it does not allocate a new object ID, alter the canonical Burgundy token, or change format-specific deployment ownership.

* Canonical stored filename: `latar_burgundi_bertekstur_minimalis.png`.
* Owner-supplied source filename at re-canonicalization: `latar_burgundi_bertekstur_minimalis(2).png`.
* Dimensions: 941×1672 px.
* Image mode: RGBA.
* Size: 2,355,994 bytes.
* Active SHA-256: `f399c700769c56cb3fedda2c7d8771438884fe4b9dbbda0a145dcb8a25a5d752`.
* Durable Dropbox path: `/SDOH/Assets/Canonical/SDOH-OBJ-000008/latar_burgundi_bertekstur_minimalis.png`.
* Dropbox file ID: `id:MLuXXUZckz8AAAAAAAAAOA`.
* Dropbox content hash: `a68bd4555ca034b8f5c6a98591d59d54833103d89fadf1100982c573f1307eed`; independently computed from the local source bytes and verified MATCH.
* Former locked source SHA-256: `d9425a3124e5ff410f48c8d1ce2336d7c47d41a309c01aac7481660332cad789`.
* Former source status: **SUPERSEDED HISTORICAL PROVENANCE**. The exact legacy binary is not the active materialized source and must not be used as the production checksum after this re-canonicalization.

**Identity and usage continuity:** `SDOH-OBJ-000008` remains the Burgundy paper-texture identity. Whether a production lane uses this texture, its crop/scale/opacity, and format-specific rendering behavior remain owned by that lane; this registry only establishes reusable source identity and provenance.

### 3.8. Theme Emblem System — SDOH-OBJ-000012

**Status: CANONICAL ASSET FAMILY — Owner-approved, 2026-09-12.** Registered after direct layout testing on both active Carousel themes. This registration establishes reusable asset identity and theme pairing; it does not lock Carousel placement geometry.

**E01 — Sun Theme Emblem**

* Canonical filename: `SDOH-OBJ-000012-E01_Sun-Theme-Emblem_v1.0.png`
* Theme mapping: **Sage only**
* Production color: Burgundy `#5C1B29` on Sage surface
* PNG, 1254×1254 px, RGBA, 305,453 bytes
* SHA-256: `4c1b8f8cb108d8b9ee25e4a67e028b5dfd42e513870c78c5420f65a3e35110db`
* Google Drive file ID: `1_zUzwly6AF5U5X2RhSKdHM2Qj34iHTRz`

**E02 — Moon Theme Emblem**

* Canonical filename: `SDOH-OBJ-000012-E02_Moon-Theme-Emblem_v1.0.png`
* Theme mapping: **Burgundy only**
* Production color: Sage `#94AC9C` on Burgundy surface
* PNG, 1254×1254 px, RGBA, 505,510 bytes
* SHA-256: `1f117f301dec6f9450b3dd951dcacf4ba0b87b321814e5114abceaace5c8bb45`
* Google Drive file ID: `1r9dNbXC_UowatNBW3LFXWCNrImwBeyuN`

**Persistent folder:** Google Drive `SDOH/Assets/Canonical/SDOH-OBJ-000012`, folder ID `1zSOoTM3KDcVYC5l3SSnW-vZfCklGwHBw`.

**Provenance record:** `SDOH-OBJ-000012_Theme-Emblem-System_v1.0_PROVENANCE.json`, Google Drive file ID `1abozMMoWB5uSYEOsHa-3TOs2C_vafF7C`, SHA-256 `feb17585c2acdd4ac89ff99d32828e270109251ab448ef8240e9f398d78bda98`.

**Verification:** each canonical PNG was uploaded to Google Drive, raw-downloaded again, and independently SHA-256 verified byte-identical to the Owner-approved source used in the accepted Carousel layout test.

**Semantic boundary:** Sun/Moon act as theme identity emblems, not mood clichés. Sun does not mean forced happiness; Moon does not mean sadness. Their project semantics remain Sage = safety/warmth/presence and Burgundy = honesty/depth/introspection. Format-specific positioning and visual prominence remain outside this registry.

### 3.9. Residual Emotional Trace Source — SDOH-OBJ-000013

**Status: CANONICAL ASSET — Owner-approved, 2026-09-14.** Registered from the accepted Residual Wound / Residual Emotional Trace Bubble v0.3 after exact pixel-level Sage cleanup. This registration establishes reusable visual identity and canonical source provenance; it does not prescribe per-frame placement geometry.

* Canonical filename: `SDOH-OBJ-000013_Inner-State-Visual-Cue_Residual-Emotional-Trace_v1.0.png`
* Working alias: **Residual Wound Bubble / Residual Emotional Trace Bubble v0.3**
* Semantic intent: **“bekas lama yang masih tertinggal”** — something that happened in the past still leaves an emotional residue.
* Semantic exclusion: not confusion, not tangled thought, not motion/waves, not dialogue, not a face/second character, not a literal physical wound, and not a dramatic crack symbol.
* Visual construction: open/irregular hand-drawn bubble; 3-step irregular thought trail at lower-left; one broken diagonal/oblique residual trace positioned off-center; only 1–2 short nearby offset fragments; restrained handmade stroke character.
* Production color: exact Sage `#94AC9C` / RGB `148, 172, 156` on every pixel with alpha > 0.
* PNG, 1254×1254 px, RGBA, 71,392 bytes.
* SHA-256: `78bd94ab0d8103d5124c1aee985880fa9ecee42ffac3e2e599845623ba0c615a`
* Alpha-mask SHA-256: `9a60c8bfcb51ec232bef01534c6057c90d38571a084be00898940a9f56decd18`
* Google Drive file ID: `1pO4z67OKya62DNDERof0iVCBliwoZarx`
* Persistent folder: Google Drive `SDOH/Assets/Canonical/SDOH-OBJ-000013`, folder ID `1BcesdJ73OHOZNCu_uPuFRwtbl5FBVxu1`.
* Provenance record: `SDOH-OBJ-000013_Inner-State-Visual-Cue_Residual-Emotional-Trace_v1.0_PROVENANCE.json`, Google Drive file ID `1Z1DUMMmajfeNVgPDrom9Mk8Rjwb8kIES`, SHA-256 `df3bb977808d8fd3245a447e3d9b6c4242ac4685866547f66e4feb4fe07ea21e`.

**Verification:** the canonical PNG was uploaded to Google Drive, raw-downloaded again, and independently SHA-256 verified byte-identical to the accepted production source. Drive metadata also reports the expected 71,392-byte file size.

**Geometry lock:** the canonical v1.0 binary preserves the exact v0.3 alpha mask and therefore the exact visible geometry, stroke silhouette, proportions, composition, and native hand-drawn anti-aliasing. The cleanup changed RGB only for pixels with alpha > 0; alpha values were not modified.

**Deployment boundary:** current semantic/visual validation is **Burgundy Reels**, where Sage linework is appropriate against the Burgundy theme. The Asset Registry owns reusable identity, canonical geometry/source binary, checksum, color lock, and semantic distinction from `SDOH-OBJ-000011`. Placement, scale, orientation, animation/timing, frequency, and cue necessity remain owned by the applicable production lane. Sage-theme or other-format deployment requires separate validation before being treated as canonical.

### 3.10. Stickman Expression Sheet — SDOH-OBJ-000014

**Status: CANONICAL REFERENCE ASSET — Owner-approved, 2026-11-29.** Owner selected Option B (Moderate Facial Expression), approved asset creation, and explicitly instructed that the final sheet be saved and made canonical. This is an additive reference-identity registration.

* Canonical filename: `SDOH-OBJ-000014_Stickman-Expression-Sheet_Option-B_v1.0.png`
* PNG, 1448×1086 px, RGBA, 2,057,598 bytes.
* SHA-256: `bb4120f57844dfd0103275978c1361713609ab1a006dc776dd4f4a4d5d68ce7b`
* Google Drive file ID: `1oEyjAWJJACpG590qcWj8LSdkFYjLZmvs`; [source file](https://drive.google.com/file/d/1oEyjAWJJACpG590qcWj8LSdkFYjLZmvs/view).
* Persistent folder: Google Drive `SDOH/Assets/Canonical/SDOH-OBJ-000014`, folder ID `1-x5jJnTLBslfYSeTs7Fkxm2CVUKz2SSV`.
* Provenance: final AI-generated stickman-line-art sheet shown in the Owner conversation on 2026-11-29; Owner instruction: “simpan dan jadikan aset canonical”. Source and independent Drive raw-download SHA-256 matched exactly; byte comparison passed.

**Expression vocabulary:** Netral/Tenang; Sedih; Cemas; Lelah; Malu/Ragu; Berharap; Lega; Bahagia Lembut. Moderate expressive eyes, mouths, optional eyebrows and restrained emotional cues; no nose, no full-face redesign. Preserve the warm, empathetic, reflective tone.

**Scope and deployment boundary:** this sheet owns approved expression reference artwork only. The generated sheet's head/body geometry, labels, fills, and illustrative accent colors are not production geometry or palette tokens. The official `SDOH-OBJ-000006` pose binaries P01–P08, their checksums, theme foreground rules, existing format-specific facial-cue controls, and production QA gates remain unchanged. The approved face-only overlays below are aligned to the eight official poses and recolored under the applicable theme; the sheet must not be pasted directly into production as a substitute for canonical poses. World AIDS Day 2026 is the intended pilot, not automatic authorization to render or publish. Expression overlay artwork is Owner-approved as recorded below; deployment still follows format-specific gates.

#### 3.10.1. Expression Overlay System v1.0 — approved reusable derivative family

**Owner Visual Approval: GRANTED — 2026-11-29.** Owner explicitly approved v0.1, requested promotion to v1.0, canonical registration and workflow integration. Approved artwork bytes remain unchanged. Scope: face-only alpha masks E01–E08, official P01–P08 head-placement mapping, theme monochrome tint. All 64 pose/expression combinations passed prior mechanical clearance QA and both theme contact sheets were approved. External accent marks remain excluded.

* Canonical derivative source: `SDOH-OBJ-000014_Expression-Overlays_v1.0_SOURCE.zip`; Google Drive file ID `1Nmb6-_MtesWEMlxf_aUDvOc8H15XPo0E`, SHA-256 `e550d3a5d8635f93bc892d4fb8ae9d579e4a9eea9ad5d3c30e5a4cf49c0ca38c`, 691,431 bytes. Independent Drive raw readback matches the approved review ZIP byte-for-byte.
* Original embedded manifest and filenames retain v0.1 / REVIEW_ONLY_NOT_CANONICAL as immutable historical evidence. This dated Owner approval and registry entry establish v1.0 derivative authority for exactly those eight PNGs and mapping. The ZIP is not rewritten. Review sheet PNGs are evidence only.
* `E01` Netral/Tenang; `E02` Sedih; `E03` Cemas; `E04` Lelah; `E05` Malu/Ragu; `E06` Berharap; `E07` Lega; `E08` Bahagia Lembut. Runtime pins per-expression SHA-256 and bundle hash.
* Original pose PNGs must be independently verified against registry before compositing. Expression overlays must remain inside the registered head placement, must not replace original pose pixels, change outer alpha bounds or substitute character identity. Existing format-level geometry, foreground colors and Owner review remain authoritative.
* Deployment is explicitly opt-in per content instance, with expression IDs (or no expression) assigned to each applicable slide/scene. No retroactive changes to published/locked content, no forced facial expressions, no publication authorization. Carousel runtime integration is subject to end-to-end QA; Reels and Poster remain under their existing lane-specific validation controls.

## 4. Relationship to Other Documents

* Supersedes the asset descriptions previously inline in SDOH — Project Architecture §6 for identity purposes; §6 remains the narrative overview, this document is the canonical lookup table.
* SDOH — QA Document's asset-identity and surface-pairing checks should be read against this registry's pairing constraint (§3). Ornament placement and template consistency must be checked against the applicable format-specific production lane rather than inferred from this registry.
* SDOH — Production SOP's Tahap 4 (Visual) generation should reference these registered assets rather than re-describing them.
* [BUS-45](https://linear.app/bussiness-content-os/issue/BUS-45/satu-dosis-obat-hati-sage-reels-production) §5 owns the approved Sage Reels facial-cue vocabulary, deployment rules, and QA. This registry recognizes its compatibility with `SDOH-OBJ-000006` without duplicating that standard or extending its validation to untested uses.

## 5. Open Questions

1. The SDOH Stickman Character System is currently light enough to be represented by this registry plus its canonical pose/reference sheet. If character identity, pose taxonomy, motion anatomy, or rendering constraints become substantially more complex, split the character specification into a dedicated Character Bible / Reference Sheet rather than overloading this registry.
2. Caveat Medium is now registered only as shared typeface identity. All format-specific typography metrics remain outside this registry.
3. No object relationships beyond the Logo↔Surface pairing (§3) have been identified yet.

## Carousel Authority Conformance Maintenance

References aligned to the already-canonical [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) master under the Owner-requested sweep. This is a reference/ownership clarification within v1.13; no new reusable object allocation, source replacement, palette or geometry change. Implementation changes remain governed by [BUS-49](https://linear.app/bussiness-content-os/issue/BUS-49/satu-dosis-obat-hati-carousel-master-template-system) change control.