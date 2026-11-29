// WAD2026 pilot only. Mechanical evidence checks do not replace human
// assessment of usefulness, research relevance, safety or editorial quality.
import fs from "node:fs";

export const CRITERIA = Object.freeze([
  "specific_reuse_context", "practical_or_emotional_value", "traceable_research",
  "evergreen_value", "contextual_save_cta", "non_exploitative_safe_content"
]);
const defaultPlan = () => JSON.parse(fs.readFileSync(
  new URL("../../seasonal-color/2026-12-world-aids-day-editorial-draft.json", import.meta.url), "utf8"));
const require = (ok, message) => { if (!ok) throw new Error("SAVE_FIRST_GATE: " + message); };
const nonempty = x => typeof x === "string" && x.trim().length > 0;
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
export function assertSaveFirstDraft(item, plan) {
  require(nonempty(item.reuse_context) && nonempty(item.reusable_value) && nonempty(item.save_trigger), "Missing reuse context/value/trigger");
  require(Array.isArray(item.sources) && item.sources.length >= 2 &&
    item.sources.every(id => typeof plan.sources?.[id] === "string" && plan.sources[id].startsWith("https://")) &&
    item.sources.some(id => id !== "SAVE"), "Missing content research references");
  require(Array.isArray(item.slides) && item.slides.length === 5 &&
    item.slides.every((s,i) => s.slide === i+1 && nonempty(s.copy)), "Five ordered slides required");
  require(Array.isArray(item.caption_body_paragraphs) && item.caption_body_paragraphs.every(nonempty) &&
    item.caption_body_paragraphs.at(-1) === "World AIDS Day 2026", "Campaign caption incomplete");
  require(nonempty(item.save_cta) && /^simpan\b/i.test(item.save_cta) &&
    item.caption_body_paragraphs.includes(item.save_cta), "Contextual save CTA missing");
}
export function assertSaveFirstGate({copy, manifest, plan = defaultPlan()}) {
  const matches = plan.items.filter(item => item.content_id === copy.content_id);
  if (!manifest.seasonal && !matches.length) return null;
  require(manifest.seasonal?.campaign === "WAD2026", "Campaign binding missing");
  require(plan.strategy?.name === "SAVE_FIRST" && plan.quality_gate?.version === "1.0", "Pilot policy missing");
  require(matches.length === 1, "Exactly one registered content binding required");
  const item = matches[0];
  require(item.date === manifest.seasonal.publication_date && item.theme === copy.theme, "Date/theme mismatch");
  assertSaveFirstDraft(item, plan);
  require(copy.status === "COPY_APPROVED" && item.status === "COPY_APPROVED", "Copy approval required");
  const review = item.quality_review;
  require(review?.status === "OWNER_APPROVED" && nonempty(review.approval_ref), "Owner editorial review required");
  require(/^[a-f0-9]{64}$/.test(copy.copy_fingerprint ?? "") && review.copy_fingerprint === copy.copy_fingerprint,
    "Review fingerprint mismatch");
  require(review.criteria && same(Object.keys(review.criteria).sort(), [...CRITERIA].sort()) &&
    CRITERIA.every(key => review.criteria[key] === true), "All six editorial checks required");
  require(same(copy.slides,item.slides) && same(copy.caption_body_paragraphs,item.caption_body_paragraphs), "Draft/approved copy mismatch");
  return {version:"1.0",slot_id:item.slot_id,trigger:item.save_trigger,copy_fingerprint:copy.copy_fingerprint,criteria:review.criteria,approval_ref:review.approval_ref};
}
