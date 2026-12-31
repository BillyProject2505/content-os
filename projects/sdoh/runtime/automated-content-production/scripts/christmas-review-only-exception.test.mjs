import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { buildCarouselRenderManifest } from "./carousel-manifest.mjs";

const authority=JSON.parse(fs.readFileSync(new URL("../render-runtime/carousel-v060-authority.json",import.meta.url),"utf8"));
const copy=JSON.parse(fs.readFileSync(new URL("../../../content/sage/carousel/SDOH-SAGE-CAR-0030.json",import.meta.url),"utf8"));
const config=JSON.parse(fs.readFileSync(new URL("../../seasonal-color/2026-12-christmas.json",import.meta.url),"utf8"));

test("SDOH-SAGE-CAR-0030 has a single Christmas review-only authorization",()=>{
  const plan=authority.content_visual_plans["SDOH-SAGE-CAR-0030"];
  assert.equal(plan.seasonal.review_only,true);
  assert.equal(plan.seasonal.authorization_id,"SDOH-CHRISTMAS-REVIEW-2027-001");
  assert.equal(plan.seasonal.review_date,"2027-01-01");
  assert.equal(plan.seasonal.copy_fingerprint,copy.copy_fingerprint);
  assert.equal(plan.seasonal.publication_date,undefined);
  const matches=config.activation.review_only_bindings.filter(x=>x.authorization_id===plan.seasonal.authorization_id);
  assert.equal(matches.length,1);
  assert.equal(matches[0].content_id,copy.content_id);
  assert.equal(matches[0].theme,"SAGE");
  assert.equal(matches[0].copy_fingerprint,copy.copy_fingerprint);
  assert.equal(matches[0].owner_authorization_evidence.date,"2027-01-01");
  assert.equal(matches[0].owner_authorization_evidence.recorded_response,"ya");
  assert.equal(matches[0].publication_authorized,false);
  assert.equal(matches[0].scheduling_authorized,false);
  assert.equal(config.activation.publication_authorized,false);
  assert.equal(config.activation.scheduling_authorized,false);
});

test("review-only manifest carries no publication date and preserves approved copy",()=>{
  const manifest=buildCarouselRenderManifest({
    contentId:copy.content_id,theme:copy.theme,slides:copy.slides,authority
  });
  assert.deepEqual(manifest.seasonal,authority.content_visual_plans[copy.content_id].seasonal);
  assert.equal(manifest.seasonal.publication_date,undefined);
  assert.deepEqual(manifest.slides.map(s=>s.copy.replaceAll("\n"," ")),copy.slides.map(s=>s.copy));
  assert.deepEqual(manifest.slides.map(s=>s.character.pose_id),["P02","P03","P05","P06","P07"]);
});

test("review-only authorization rejects altered dates, fingerprints and unrelated IDs",()=>{
  const badDate=structuredClone(authority);
  badDate.content_visual_plans[copy.content_id].seasonal.review_date="2027-01-02";
  assert.throws(()=>buildCarouselRenderManifest({contentId:copy.content_id,theme:copy.theme,slides:copy.slides,authority:badDate}),/review-only/);
  const badFingerprint=structuredClone(authority);
  badFingerprint.content_visual_plans[copy.content_id].seasonal.copy_fingerprint="0".repeat(64);
  assert.throws(()=>buildCarouselRenderManifest({contentId:copy.content_id,theme:copy.theme,slides:copy.slides,authority:badFingerprint}),/review-only/);
  const badId=structuredClone(authority);
  badId.content_visual_plans[copy.content_id].seasonal.authorization_id="OTHER";
  assert.throws(()=>buildCarouselRenderManifest({contentId:copy.content_id,theme:copy.theme,slides:copy.slides,authority:badId}),/review-only/);
});
