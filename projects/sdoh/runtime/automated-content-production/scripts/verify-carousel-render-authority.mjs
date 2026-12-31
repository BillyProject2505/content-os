import fs from "node:fs";

const authority=JSON.parse(
  fs.readFileSync(
    "projects/sdoh/runtime/automated-content-production/render-runtime/carousel-v060-authority.json",
    "utf8"
  )
);
const registry=fs.readFileSync(
  "projects/sdoh/DIUA-DIC-000011_SDOH-Asset-Registry.md",
  "utf8"
);
const christmasConfig=JSON.parse(fs.readFileSync(
  "projects/sdoh/runtime/seasonal-color/2026-12-christmas.json",
  "utf8"
));

function assert(ok,message){ if(!ok) throw new Error(message); }

function requireRegistryRecord(label, id, sha) {
  assert(registry.includes(`\`${id}\``), `${label} Drive ID missing from canonical Asset Registry`);
  assert(registry.includes(`\`${sha}\``), `${label} SHA-256 missing from canonical Asset Registry`);
}

requireRegistryRecord("Caveat Medium",authority.font.drive_file_id,authority.font.sha256);
for(const [pose,rec] of Object.entries(authority.poses)){
  requireRegistryRecord(pose,rec.drive_file_id,rec.sha256);
}

const expressions=authority.expression_overlays;
assert(expressions.version==="1.0" && expressions.asset_id==="SDOH-OBJ-000014", "Expression version drift");
requireRegistryRecord("Expression source",expressions.drive_file_id,expressions.sha256);
assert(Object.keys(expressions.expressions).sort().join(",")==="E01,E02,E03,E04,E05,E06,E07,E08", "Expression IDs drift");
assert(Object.values(expressions.expressions).every(hash=>/^[a-f0-9]{64}$/.test(hash)), "Expression hash invalid");
const p=authority.sage_default_visual_plan;
assert(p.expression_route===undefined,"Default expression route forbidden");
assert(p.seasonal===undefined,"Default seasonal route forbidden");
assert(p.wad_line_wrap_overrides===undefined,"Default WAD wrap override forbidden");
assert(
  JSON.stringify(p.pose_route)===JSON.stringify(["P02","P03","P05","P06","P07"]),
  "Sage default pose route drift"
);
assert(p.anchor==="lower_right","Sage anchor drift");
assert(p.scale==="md","Sage character scale drift");
assert(p.ground_mode==="embedded","Sage ground mode drift");
assert(p.layout_mode==="illustrated_single_character","Sage layout mode drift");

const b=authority.content_visual_plans?.["SDOH-BURGUNDY-CAR-0007"];
assert(b && typeof b==="object","Burgundy 0007 visual plan missing");
assert(
  JSON.stringify(b.pose_route)===JSON.stringify(["P03","P04","P08","P02","P01"]),
  "Burgundy 0007 pose route drift"
);
assert(b.anchor==="lower_right","Burgundy 0007 anchor drift");
assert(b.scale==="md","Burgundy 0007 character scale drift");
assert(b.ground_mode==="embedded","Burgundy 0007 ground mode drift");
assert(b.layout_mode==="illustrated_single_character","Burgundy 0007 layout mode drift");

for (const [contentId, plan] of Object.entries(authority.content_visual_plans ?? {})) {
  assert(plan && typeof plan === "object", `${contentId} visual plan invalid`);
  assert(plan.layout_mode === "illustrated_single_character", `${contentId} layout mode invalid`);
  assert(["lower_right", "lower_center"].includes(plan.anchor), `${contentId} anchor invalid`);
  assert(["md", "lg"].includes(plan.scale), `${contentId} scale invalid`);
  assert(plan.ground_mode === "embedded", `${contentId} ground mode invalid`);
  assert(Array.isArray(plan.pose_route) && plan.pose_route.length === 5, `${contentId} pose route invalid`);
  for (const pose of plan.pose_route) {
    assert(authority.poses[pose], `${contentId} references unknown pose ${pose}`);
  }
  if (plan.expression_route !== undefined) {
    assert(Array.isArray(plan.expression_route) && plan.expression_route.length === 5 && plan.expression_route.some(id=>id!==null) && plan.expression_route.every(id=>id===null || (typeof id==="string" && Object.hasOwn(expressions.expressions,id))), contentId+" invalid expression route");
  }
  if(plan.seasonal !== undefined) {
    const seasonal=plan.seasonal;
    if(seasonal.review_only===true) {
      assert(contentId==="SDOH-SAGE-CAR-0030" && seasonal.campaign==="CHRISTMAS2026" &&
        seasonal.authorization_id==="SDOH-CHRISTMAS-REVIEW-2027-001" &&
        seasonal.review_date==="2027-01-01" &&
        seasonal.copy_fingerprint==="363e4be4e0737ebe53bacf715c7090ac16c9516312e00d3dac1dec2bf9586a87" &&
        seasonal.publication_date===undefined,contentId+" invalid review-only seasonal binding");
      const bindings=christmasConfig.activation.review_only_bindings ?? [];
      const matches=bindings.filter(b=>b.authorization_id===seasonal.authorization_id);
      assert(matches.length===1 && matches[0].content_id===contentId && matches[0].theme==="SAGE" &&
        matches[0].review_date===seasonal.review_date && matches[0].copy_fingerprint===seasonal.copy_fingerprint &&
        matches[0].owner_decision==="APPROVED_FOR_REVIEW_RENDER_ONLY" &&
        matches[0].owner_authorization_evidence?.date==="2027-01-01" &&
        matches[0].owner_authorization_evidence?.recorded_response==="ya" &&
        matches[0].publication_authorized===false && matches[0].scheduling_authorized===false &&
        christmasConfig.activation.publication_authorized===false &&
        christmasConfig.activation.scheduling_authorized===false,contentId+" review-only authorization drift");
    } else {
      const valid=seasonal.campaign==="CHRISTMAS2026" ? /^2026-12-(1[5-9]|2[0-8])$/.test(seasonal.publication_date) : seasonal.campaign==="WAD2026" && /^2026-12-(0[1-9]|1[0-4])$/.test(seasonal.publication_date);
      assert(typeof seasonal.publication_date==="string" && valid,contentId+" invalid seasonal binding");
    }
  }
  if (plan.wad_line_wrap_overrides !== undefined) {
    assert(plan.seasonal?.campaign==="WAD2026",contentId+" WAD override outside campaign");
    assert(Object.entries(plan.wad_line_wrap_overrides).length>0 && Object.entries(plan.wad_line_wrap_overrides).every(([n,lines])=>/^[1-5]$/.test(n) && Array.isArray(lines) && lines.length>=3 && lines.length<=4 && lines.every(line=>typeof line==="string" && line.trim()===line && line.length>0 && !/[\r\n\t]/.test(line))),contentId+" invalid WAD line wrap override");
  }
  if (plan.wrap_mode !== undefined) {
    assert(plan.wrap_mode === "balanced_3", `${contentId} wrap mode invalid`);
  }
}

assert(authority.renderer.version==="0.6.0","Renderer version drift");
assert(
  authority.renderer.sha256==="7bc6ffd0acf56b487e2eb88e55127d383e3e9b1709921f9af16a0e04519afb9f",
  "BUS-49 renderer SHA drift"
);

console.log("SDOH carousel render runtime authority self-test PASS");
