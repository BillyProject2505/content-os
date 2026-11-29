import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import { buildCarouselRenderManifest } from "./carousel-manifest.mjs";
const config=JSON.parse(fs.readFileSync(new URL("../../seasonal-color/2026-12-world-aids-day.json",import.meta.url)));
const plan=JSON.parse(fs.readFileSync(new URL("../../seasonal-color/2026-12-world-aids-day-editorial-draft.json",import.meta.url)));
const authority=JSON.parse(fs.readFileSync(new URL("../render-runtime/carousel-v060-authority.json",import.meta.url)));
const contentId="SDOH-SAGE-CAR-9999";
const slides=Array.from({length:5},(_,i)=>({slide:i+1,copy:"Kamu tetap berharga."}));
const render=()=>buildCarouselRenderManifest({contentId,theme:"SAGE",slides,authority});
test("approved seasonal source and draft are bounded and cannot publish",()=>{
  assert.equal(config.status,"OWNER_APPROVED_CANONICAL_SEASONAL");
  assert.equal(config.activation.publication_authorized,false);
  assert.equal(config.activation.mode,"EXPLICIT_CONTENT_BINDING");
  assert.deepEqual(config.period,{start:"2026-12-01",end:"2026-12-14",timezone:"Asia/Makassar"});
  assert.equal(config.themes.SAGE.sha256,"ade2929c350b3b34308f7aebc21bf28e6ad5c17e8ca07ff54fabad0690776ffa");
  assert.equal(config.themes.BURGUNDY.sha256,"52509e091d129cf67a1ba0c85de3841cb3101c3dfdf8fd0589a8355f985369f9");
  assert.equal(config.themes.SAGE.foreground,"#922D3D");
  assert.equal(config.themes.BURGUNDY.foreground,"#FFFFFF");
  assert.equal(plan.content_ids_allocated,true);
  assert.equal(plan.publication_authorized,false);
  assert.equal(plan.items.length,8);
  assert.equal(plan.items.filter(x=>x.theme==="SAGE").length,4);
  assert.equal(new Set(plan.items.map(x=>x.content_id)).size,8);
  assert.equal(new Set(plan.items.map(x=>x.date)).size,8);
  assert.ok(plan.items.every(x=>x.status==="COPY_APPROVED" && x.sources.every(id=>plan.sources[id])));
});
test("no global date-based override; explicit content binding only",()=>{
  assert.equal(render().seasonal,undefined);
  authority.content_visual_plans[contentId]={...authority.sage_default_visual_plan,seasonal:{campaign:"WAD2026",publication_date:"2026-12-01"},expression_route:["E01",null,"E02","E06","E07"]};
  try {
    assert.deepEqual(render().seasonal,{campaign:"WAD2026",publication_date:"2026-12-01"});
    assert.equal(render().slides[1].character.expression_id,undefined);
    for(const date of ["2026-11-30","2026-12-15","2026-12-00","2026-12-1"]) {
      authority.content_visual_plans[contentId].seasonal.publication_date=date;
      assert.throws(render,/invalid WAD2026 binding/);
    }
    authority.content_visual_plans[contentId].seasonal={campaign:"OTHER",publication_date:"2026-12-14"};
    assert.throws(render,/invalid WAD2026 binding/);
  } finally {delete authority.content_visual_plans[contentId];}
  assert.equal(render().seasonal,undefined);
});
