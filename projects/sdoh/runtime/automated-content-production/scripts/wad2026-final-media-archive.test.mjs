import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
const read=name=>JSON.parse(fs.readFileSync(new URL("../../seasonal-color/"+name,import.meta.url),"utf8"));
test("WAD2026 final archive locks approved content without release authority",()=>{
 const a=read("2026-12-world-aids-day-final-media-archive.json");
 const p=read("2026-12-world-aids-day-editorial-draft.json");
 assert.equal(a.decision,"OWNER_FINAL_VISUAL_AND_CAPTION_APPROVED");
 assert.equal(a.archive_status,"ARCHIVED_AND_SHA256_READBACK_VERIFIED");
 assert.equal(a.archive.sha256,"372911b750491feed3fc2df7d9d2a45f8c86d06c65c66fc4e53c915cc836ec12");
 assert.equal(a.archive.drive_file_id,"1hFXxF9xRXyJLc0Krs2rAYrfX9rUKgrRf");
 assert.equal(a.archive.bytes,16127363);
 assert.deepEqual(a.publication,{activation_enabled:false,scheduled:false,authorized:false});
 assert.equal(p.publication_authorized,false);
 assert.equal(a.items.length,8);
 assert.equal(new Set(a.items.map(x=>x.content_id)).size,8);
 for(const item of a.items){
  const x=p.items.find(x=>x.content_id===item.content_id);
  assert.ok(x);
  assert.equal(x.quality_review.copy_fingerprint,item.copy_fingerprint);
  assert.equal(x.date,item.editorial_date);
  assert.equal(x.theme,item.theme);
  assert.equal(x.publication_authorized,false);
  assert.equal(item.media_approval,a.decision);
  assert.equal(item.publication_state,"PLANNED_UNSCHEDULED");
  assert.equal(item.jpeg_count,5);
  assert.equal(item.caption_path_inside_zip,item.content_id+"/caption.txt");
  assert.equal(item.jpeg_hash_manifest_path_inside_zip,item.content_id+"/media/render_report.json");
  for(const hash of [item.caption_txt_sha256,item.render_report_sha256])assert.match(hash,/^[0-9a-f]{64}$/);
 }
 assert.equal(a.verification.jpeg_verified,40);
 assert.equal(a.verification.captions_verified,8);
});
