import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import {validateApprovedCopy,runApprovedCopyGates,sealCopyFingerprint,assertManifestMatchesCopy} from "./approved-copy-contract.mjs";
import {buildCarouselRenderManifest} from "./carousel-manifest.mjs";
import {assertSaveFirstDraft,assertSaveFirstGate,CRITERIA} from "./wad2026-save-first-gate.mjs";
const source=JSON.parse(fs.readFileSync(new URL("../../seasonal-color/2026-12-world-aids-day-editorial-draft.json",import.meta.url)));
test("all eight exact Owner-approved packages pass existing editorial and Save-First gates",()=>{
  assert.equal(source.strategy.name,"SAVE_FIRST");
  assert.equal(source.items.length,8);
  assert.equal(new Set(source.items.map(i=>i.save_trigger)).size,8);
  for(const item of source.items){
    assertSaveFirstDraft(item,source);
    assert.equal(item.status,"COPY_APPROVED");
    const file=new URL("../../../content/"+item.theme.toLowerCase()+"/carousel/"+item.content_id+".json",import.meta.url);
    // runtime/automated-content-production/scripts -> runtime -> sdoh content
    const copy=validateApprovedCopy(JSON.parse(fs.readFileSync(file,"utf8")),{expectedContentId:item.content_id});
    assert.equal(sealCopyFingerprint(copy),item.quality_review.copy_fingerprint);
    runApprovedCopyGates(copy);
    const authority=JSON.parse(fs.readFileSync(new URL("../render-runtime/carousel-v060-authority.json",import.meta.url),"utf8"));
    const manifest=buildCarouselRenderManifest({contentId:copy.content_id,theme:copy.theme,slides:copy.slides,authority});
    assertManifestMatchesCopy(manifest,copy);
    assert.equal(assertSaveFirstGate({copy,manifest,plan:source}).version,"1.0");
    assert.equal(item.quality_review.status,"OWNER_APPROVED");
    assert.equal(item.publication_authorized,false);
  }
});
function fixture(){
  const plan=structuredClone(source),item=plan.items[0];
  const copy={content_id:"SDOH-SAGE-CAR-9999",theme:"SAGE",status:"COPY_APPROVED",slides:structuredClone(item.slides),caption_body_paragraphs:[...item.caption_body_paragraphs],copy_fingerprint:"a".repeat(64)};
  item.content_id=copy.content_id;item.status="COPY_APPROVED";
  item.quality_review={status:"OWNER_APPROVED",approval_ref:"TEST FIXTURE",copy_fingerprint:copy.copy_fingerprint,criteria:Object.fromEntries(CRITERIA.map(c=>[c,true]))};
  return {plan,item,copy,manifest:{seasonal:{campaign:"WAD2026",publication_date:item.date}}};
}
test("legacy bypass and exact approved pilot binding",()=>{
  assert.equal(assertSaveFirstGate({copy:{content_id:"SDOH-SAGE-CAR-0001"},manifest:{},plan:source}),null);
  assert.equal(assertSaveFirstGate(fixture()).version,"1.0");
});
test("reject missing/changed approvals, evidence, source, CTA, copy or binding",()=>{
  const mutations=[
    f=>f.item.content_id=null,
    f=>f.item.status="COPY_DRAFT",
    f=>f.item.quality_review.status="PENDING_OWNER_COPY_APPROVAL",
    f=>f.item.quality_review.approval_ref="",
    f=>f.item.quality_review.copy_fingerprint="b".repeat(64),
    f=>f.item.quality_review.criteria.non_exploitative_safe_content=false,
    f=>delete f.item.quality_review.criteria.traceable_research,
    f=>f.item.sources=["MISSING","SAVE"],
    f=>f.item.save_cta="Like",
    f=>f.copy.slides[0].copy="Changed",
    f=>f.copy.caption_body_paragraphs[0]="Changed",
    f=>f.manifest.seasonal.publication_date="2026-12-15",
    f=>delete f.manifest.seasonal,
    f=>f.copy.theme="BURGUNDY",
    f=>f.copy.status="COPY_DRAFT"
  ];
  for(const mutate of mutations){const f=fixture();mutate(f);assert.throws(()=>assertSaveFirstGate(f),/SAVE_FIRST_GATE/);}
});
