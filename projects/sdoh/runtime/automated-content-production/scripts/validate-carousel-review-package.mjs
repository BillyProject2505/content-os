import fs from "node:fs";
import { assertSaveFirstGate } from "./christmas2026-save-first-gate.mjs";
import path from "node:path";
import { createHash } from "node:crypto";
import {
  assertManifestMatchesCopy,
  copyToCandidate,
  runApprovedCopyGates,
  validateApprovedCopy,
} from "./approved-copy-contract.mjs";

function arg(name) {
  const i = process.argv.indexOf(name);
  if (i < 0 || !process.argv[i + 1]) throw new Error(`Missing ${name}`);
  return process.argv[i + 1];
}
function optionalArg(name) {
  const i = process.argv.indexOf(name);
  return i < 0 ? null : (process.argv[i + 1] ?? null);
}
function sha256File(p) {
  const h=createHash("sha256");
  h.update(fs.readFileSync(p));
  return h.digest("hex");
}
function assert(ok, message) {
  if (!ok) throw new Error(message);
}

const reportPath=path.resolve(arg("--report"));
const manifestPath=path.resolve(arg("--manifest"));
// Exactly one source: the approved-copy snapshot (Production Path) or a
// generation candidate (Optional Generation Path).
const copyArg=optionalArg("--copy");
const candidateArg=optionalArg("--candidate");
assert((copyArg===null)!==(candidateArg===null), "Provide exactly one of --copy or --candidate");
const expectedCopyFingerprint=optionalArg("--expected-copy-fingerprint");
const authorityPath=path.resolve(arg("--authority"));
const outPath=path.resolve(arg("--out"));
const generationRunId=optionalArg("--generation-run-id");
assert(generationRunId === null || /^[1-9][0-9]{0,19}$/.test(generationRunId), "generation run ID must be a positive integer");
const renderDir=path.dirname(reportPath);

const report=JSON.parse(fs.readFileSync(reportPath,"utf8"));
const manifest=JSON.parse(fs.readFileSync(manifestPath,"utf8"));
const authority=JSON.parse(fs.readFileSync(authorityPath,"utf8"));
const plan =
  manifest.theme === "SAGE"
    ? authority.sage_default_visual_plan
    : authority.content_visual_plans?.[manifest.content_id];
assert(plan && typeof plan === "object", "Visual plan missing");

assert(report.template_version === authority.renderer.version, "Renderer version mismatch");
assert(report.content_id === manifest.content_id, "Content ID mismatch");
assert(manifest.theme === "SAGE" || manifest.theme === "BURGUNDY", "Manifest theme mismatch");
assert(report.theme === manifest.theme, "Theme mismatch");
assert(report.layout_mode === "illustrated_single_character", "Layout mode mismatch");
assert(report.outputs.length === 5, "Expected five render outputs");
const expectedSeasonal=authority.content_visual_plans?.[manifest.content_id]?.seasonal ?? null;
assert(JSON.stringify(manifest.seasonal ?? null)===JSON.stringify(expectedSeasonal),"Seasonal route mismatch");
if (expectedSeasonal) {
  const christmas=expectedSeasonal.campaign==="CHRISTMAS2026";
  const config=JSON.parse(fs.readFileSync(new URL(christmas?"../../seasonal-color/2026-12-christmas.json":"../../seasonal-color/2026-12-world-aids-day.json",import.meta.url),"utf8"));
  assert(config.status==="OWNER_APPROVED_CANONICAL_SEASONAL" && config.campaign===expectedSeasonal.campaign,"Invalid seasonal authority");
  const reviewOnly=expectedSeasonal.review_only===true;
  if(reviewOnly) {
    const bindings=config.activation.review_only_bindings ?? [];
    const matches=bindings.filter(b=>b.authorization_id===expectedSeasonal.authorization_id);
    assert(christmas && manifest.content_id==="SDOH-SAGE-CAR-0030" && manifest.theme==="SAGE" &&
      expectedSeasonal.authorization_id==="SDOH-CHRISTMAS-REVIEW-2027-001" &&
      expectedSeasonal.review_date==="2027-01-01" &&
      expectedSeasonal.copy_fingerprint===expectedCopyFingerprint &&
      expectedSeasonal.publication_date===undefined &&
      matches.length===1 && matches[0].content_id===manifest.content_id && matches[0].theme==="SAGE" &&
      matches[0].review_date===expectedSeasonal.review_date && matches[0].copy_fingerprint===expectedCopyFingerprint &&
      matches[0].owner_decision==="APPROVED_FOR_REVIEW_RENDER_ONLY" &&
      matches[0].owner_authorization_evidence?.date==="2027-01-01" &&
      matches[0].owner_authorization_evidence?.recorded_response==="ya" &&
      matches[0].publication_authorized===false && matches[0].scheduling_authorized===false &&
      config.activation.publication_authorized===false && config.activation.scheduling_authorized===false,
      "Invalid Christmas review-only authorization");
  } else {
    assert((christmas?/^2026-12-(1[5-9]|2[0-8])$/:/^2026-12-(0[1-9]|1[0-4])$/).test(expectedSeasonal.publication_date),"Invalid seasonal publication binding");
  }
  const bg=config.themes[manifest.theme];
  const evidence=report.seasonal;
  const dateEvidence=reviewOnly
    ? evidence?.review_date===expectedSeasonal.review_date
    : evidence?.publication_date===expectedSeasonal.publication_date;
  assert(evidence?.campaign===expectedSeasonal.campaign && dateEvidence &&
    evidence?.background_sha256===bg.sha256 && evidence?.background_drive_file_id===bg.drive_file_id &&
    evidence?.foreground===bg.foreground && evidence?.signature===config.signature.text &&
    (reviewOnly ? evidence?.review_only===true : evidence?.review_only!==true),"Seasonal provenance mismatch");
} else assert(report.seasonal===undefined,"Unexpected seasonal evidence");
assert(report.asset_hashes.font === authority.font.sha256, "Font hash mismatch");

for (const [index, output] of report.outputs.entries()) {
  const slide=index+1;
  const manifestSlide=manifest.slides[index];
  const pose=manifestSlide.character?.pose_id;
  const expectedPose=authority.poses[pose];
  assert(expectedPose, `Unknown pose S${slide}`);
  assert(output.slide === slide, `Slide order mismatch at ${slide}`);
  assert(JSON.stringify(output.dimensions) === JSON.stringify([1080,1350]), `Dimensions mismatch S${slide}`);
  assert(output.icc_present === true, `ICC missing S${slide}`);
  assert(output.exif_entries === 0, `EXIF not empty S${slide}`);
  assert(output.jpeg_sampling === 0, `JPEG is not 4:4:4 S${slide}`);
  assert(output.main_text_ink_width_px <= 600, `Illustrated text overflow S${slide}`);
  assert(output.character?.pose_id === pose, `Pose mismatch S${slide}`);
  assert(output.character?.anchor === manifestSlide.character?.anchor, `Anchor mismatch S${slide}`);
  assert(output.character?.scale === manifestSlide.character?.scale, `Scale mismatch S${slide}`);
  assert(output.character?.ground_mode === manifestSlide.character?.ground_mode, `Ground mode mismatch S${slide}`);
  assert(output.character?.sha256 === expectedPose.sha256, `Pose SHA mismatch S${slide}`);
  if (expectedSeasonal) assert(Number.isFinite(output.seasonal_min_contrast) && output.seasonal_min_contrast>=4.5, `Seasonal contrast QA failed S${slide}`);
  const expressionId=manifestSlide.character?.expression_id ?? null;
  const expectedExpression=authority.content_visual_plans?.[manifest.content_id]?.expression_route?.[index] ?? null;
  assert(expressionId===expectedExpression, `Expression route mismatch S${slide}`);
  if (expressionId===null) {
    assert(output.character?.expression===undefined, `Unexpected expression S${slide}`);
  } else {
    const pin=authority.expression_overlays;
    const rec=output.character?.expression;
    assert(pin?.expressions?.[expressionId] && rec?.asset_id===pin.asset_id && rec?.version===pin.version &&
      rec?.expression_id===expressionId && rec?.sha256===pin.expressions[expressionId] && rec?.bundle_sha256===pin.sha256,
      `Expression evidence mismatch S${slide}`);
  }
  const jpg=path.join(renderDir,output.filename);
  assert(fs.existsSync(jpg), `Rendered JPEG missing S${slide}`);
  assert(sha256File(jpg) === output.sha256, `Rendered JPEG SHA mismatch S${slide}`);
}

let source;
let saveFirst=null;
if(copyArg!==null){
  // Production Path: re-verify the run's frozen copy (status, integrity, both
  // gates) and prove the renderer received exactly that copy.
  assert(generationRunId===null, "--generation-run-id applies only to the Optional Generation Path");
  const copy=validateApprovedCopy(
    JSON.parse(fs.readFileSync(path.resolve(copyArg),"utf8")),
    {expectedContentId:manifest.content_id, expectedCopyFingerprint:expectedCopyFingerprint ?? undefined}
  );
  runApprovedCopyGates(copy);
  assertManifestMatchesCopy(manifest, copy);
  saveFirst=assertSaveFirstGate({copy,manifest});
  source={
    production_path:"APPROVED_COPY",
    source_copy:{
      status:copy.status,
      copy_fingerprint:copy.copy_fingerprint,
      caption:copyToCandidate(copy).caption
    }
  };
}else{
  assert(!manifest.seasonal,"Seasonal campaign requires approved-copy path");
  assert(expectedCopyFingerprint===null, "--expected-copy-fingerprint applies only to the Production Path");
  const candidate=JSON.parse(fs.readFileSync(path.resolve(candidateArg),"utf8"));
  assert(manifest.content_id === "SDOH-SAGE-CAR-0009", "Generation pilot is locked to SDOH-SAGE-CAR-0009");
  assert(candidate.content_id === manifest.content_id, "Candidate content ID mismatch");
  source={
    production_path:"OPTIONAL_GENERATION",
    source_candidate:{
      provider:candidate.generation_metadata.provider,
      model:candidate.generation_metadata.model,
      request_fingerprint:candidate.generation_metadata.request_fingerprint,
      response_fingerprint:candidate.generation_metadata.response_fingerprint,
      generation_run_id:generationRunId,
      generation_attempt:candidate.generation_metadata.generation_attempt ?? null,
      remediation_hint_fingerprint:candidate.generation_metadata.remediation_hint_fingerprint ?? null,
      caption:candidate.caption
    }
  };
}

const review={
  schema_version:"1",
  content_id:manifest.content_id,
  state:"READY_FOR_OWNER_REVIEW",
  approval:"NOT_GRANTED",
  publication_state:"PLANNED",
  ...source,
  ...(saveFirst ? {save_first_qa:saveFirst} : {}),
  visual_plan:{
    layout_mode:manifest.layout_mode,
    pose_route:manifest.slides.map((slide)=>slide.character.pose_id),
    anchor:manifest.slides[0].character.anchor,
    scale:manifest.slides[0].character.scale,
    ground_mode:manifest.slides[0].character.ground_mode,
    ...(manifest.slides.some(s=>s.character.expression_id) ? {expression_route:manifest.slides.map(s=>s.character.expression_id ?? null)} : {})
  },
  renderer:{
    version:authority.renderer.version,
    source_snapshot_sha256:authority.renderer.sha256,
    ...(expectedSeasonal ? {seasonal:report.seasonal} : {})
  },
  technical_qa:{
    result:"PASS",
    output_count:5,
    canvas:"1080x1350",
    sRGB_icc:true,
    jpeg_sampling:"4:4:4",
    zero_exif:true,
    text_overflow:false
  },
  outputs:report.outputs.map(o=>({
    slide:o.slide,
    filename:o.filename,
    sha256:o.sha256,
    main_text_ink_width_px:o.main_text_ink_width_px,
    pose_id:o.character.pose_id,
    ...(o.character.expression ? {expression:o.character.expression} : {}),
    ...(expectedSeasonal ? {seasonal_min_contrast:o.seasonal_min_contrast} : {})
  }))
};
fs.writeFileSync(outPath,JSON.stringify(review,null,2)+"\n");
console.log("technical_qa=PASS");
console.log("review_state=READY_FOR_OWNER_REVIEW");
console.log("owner_approval=NOT_GRANTED");
