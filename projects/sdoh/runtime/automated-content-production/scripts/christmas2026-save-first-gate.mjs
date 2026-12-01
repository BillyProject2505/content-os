// Christmas-specific review authority; WAD gate remains unchanged.
import fs from "node:fs";
import {assertSaveFirstGate as wadGate, CRITERIA} from "./wad2026-save-first-gate.mjs";
const load = name => JSON.parse(fs.readFileSync(new URL("../../seasonal-color/"+name,import.meta.url),"utf8"));
const req=(ok,msg)=>{if(!ok)throw new Error("CHRISTMAS_SAVE_FIRST_GATE: "+msg)};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export function assertChristmasGate({copy,manifest,plan=load("2026-12-christmas-editorial-draft.json"),config=load("2026-12-christmas.json")}) {
  const matches=plan.items.filter(i=>i.content_id===copy.content_id);
  req(matches.length===1,"Exactly one approved item");
  const i=matches[0], a=config.activation;
  req(config.campaign==="CHRISTMAS2026" && config.schema==="sdoh-christmas2026-seasonal-background-v1" && config.status==="OWNER_APPROVED_CANONICAL_SEASONAL","Canonical configuration required");
  req(a.runtime_integration_enabled===true && a.editorial_approved===true && a.content_ids_allocated===true && a.mode==="EXPLICIT_CONTENT_BINDING_REQUIRED" && a.publication_authorized===false && a.scheduling_authorized===false,"Review-only activation required");
  req(plan.campaign==="CHRISTMAS2026" && plan.status==="OWNER_COPY_APPROVED_PENDING_VISUAL_REVIEW" && plan.strategy.name==="SAVE_FIRST" && plan.strategy.status==="OWNER_APPROVED" && plan.quality_gate.version==="1.0" && plan.render_authorized===true && plan.publication_authorized===false && plan.scheduling_authorized===false && plan.duplicate_audit.status==="REGISTER_LEVEL_DUPLICATION_PASS","Approved editorial scope required");
  req(manifest.seasonal?.campaign==="CHRISTMAS2026" && manifest.seasonal.publication_date===i.date && i.theme===copy.theme && /^2026-12-(1[5-9]|2[0-8])$/.test(i.date),"Date/theme/campaign mismatch");
  const bindings=a.content_bindings.filter(b=>b.content_id===copy.content_id);
  req(bindings.length===1 && bindings[0].publication_date===i.date && bindings[0].theme===copy.theme && bindings[0].copy_fingerprint===copy.copy_fingerprint,"Explicit copy binding mismatch");
  req(i.status==="COPY_APPROVED" && copy.status==="COPY_APPROVED" && i.publication_authorized===false,"Copy approval required");
  const review=i.quality_review;
  req(review?.status==="OWNER_APPROVED" && typeof review.approval_ref==="string" && review.approval_ref.trim() && /^[a-f0-9]{64}$/.test(copy.copy_fingerprint) && review.copy_fingerprint===copy.copy_fingerprint,"Owner fingerprint binding missing");
  req(same(Object.keys(review.criteria).sort(),[...CRITERIA].sort()) && CRITERIA.every(k=>review.criteria[k]===true),"Six checks required");
  req([i.reuse_context,i.reusable_value,i.save_trigger].every(x=>typeof x==="string"&&x.trim()),"Reuse evidence missing");
  req(i.sources.length>=2 && i.sources.some(k=>k!=="SAVE") && i.sources.every(k=>typeof plan.sources[k]==="string"&&plan.sources[k].startsWith("https://")),"Research references missing");
  req(i.caption_body_paragraphs.at(-1)===config.signature.text && /^simpan\b/i.test(i.save_cta) && i.caption_body_paragraphs.includes(i.save_cta),"Caption/CTA mismatch");
  req(same(copy.slides,i.slides)&&same(copy.caption_body_paragraphs,i.caption_body_paragraphs),"Approved text mismatch");
  return {version:"1.0",slot_id:i.slot_id,trigger:i.save_trigger,copy_fingerprint:copy.copy_fingerprint,criteria:review.criteria,approval_ref:review.approval_ref};
}
export function assertSaveFirstGate({copy,manifest}) {
  const plan=load("2026-12-christmas-editorial-draft.json");
  if(manifest.seasonal?.campaign==="CHRISTMAS2026" || plan.items.some(i=>i.content_id===copy.content_id))return assertChristmasGate({copy,manifest,plan});
  return wadGate({copy,manifest});
}
