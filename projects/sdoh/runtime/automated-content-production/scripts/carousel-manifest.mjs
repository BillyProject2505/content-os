// Deterministic SDOH carousel render manifest (BUS-49 v0.6.0 input).
// Production Path supports Sage and Burgundy while preserving the Optional
// Generation Path's canonical Sage default plan.
//
// Copy is only wrapped (line breaks); it is never rewritten.

export function wrapCopy(copy) {
  const words = String(copy).trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return words.join("");
  if (words.length === 2) return words.join("\n");
  if (words.length === 3) {
    const first = words[0].length;
    if (first >= 8) return `${words[0]}\n${words.slice(1).join(" ")}`;
    return `${words.slice(0, 2).join(" ")}\n${words[2]}`;
  }
  if (words.length === 4) {
    return `${words.slice(0, 2).join(" ")}\n${words.slice(2).join(" ")}`;
  }
  const pivot = Math.ceil(words.length / 2);
  return `${words.slice(0, pivot).join(" ")}\n${words.slice(pivot).join(" ")}`;
}

function wrapSageIllustratedCopy(copy) {
  const words = String(copy).trim().split(/\s+/).filter(Boolean);
  const MAX_LINES = 3;
  const TARGET_CHARS = 22;
  const lines = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (current && candidate.length > TARGET_CHARS && lines.length < MAX_LINES - 1) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);

  if (lines.length > MAX_LINES) {
    throw new Error("Sage illustrated copy requires more than three deterministic lines");
  }
  return lines.join("\n");
}

function wrapBalancedThreeLines(copy) {
  const words = String(copy).trim().split(/\s+/).filter(Boolean);
  if (words.length < 3) return wrapCopy(copy);

  let best = null;
  for (let i = 1; i < words.length - 1; i += 1) {
    for (let j = i + 1; j < words.length; j += 1) {
      const lines = [
        words.slice(0, i).join(" "),
        words.slice(i, j).join(" "),
        words.slice(j).join(" "),
      ];
      const lengths = lines.map((line) => line.length);
      const max = Math.max(...lengths);
      const min = Math.min(...lengths);
      const score = [max, max - min, i, j];
      if (
        best === null ||
        score.some((value, index) => value < best.score[index] && score.slice(0, index).every((v, k) => v === best.score[k]))
      ) {
        best = { score, lines };
      }
    }
  }
  return best.lines.join("\n");
}

function assertVisualPlan(plan, label, contentId = null, theme = null) {
  if (!plan || typeof plan !== "object") {
    throw new Error(`${label} visual plan missing`);
  }
  if (
    plan.layout_mode !== "illustrated_single_character" ||
    !["lower_right", "lower_center"].includes(plan.anchor) ||
    !["md", "lg"].includes(plan.scale) ||
    plan.ground_mode !== "embedded" ||
    !Array.isArray(plan.pose_route) ||
    plan.pose_route.length !== 5 ||
    plan.pose_route.some((pose) => !/^P0[1-8]$/.test(pose))
  ) {
    throw new Error(`${label} visual plan mismatch`);
  }
  if (plan.expression_route !== undefined && (
    !Array.isArray(plan.expression_route) || plan.expression_route.length !== 5 ||
    !plan.expression_route.some(id => id !== null) ||
    plan.expression_route.some(id => id !== null && (typeof id !== "string" || !/^E0[1-8]$/.test(id)))
  )) throw new Error(label + " invalid expression route");
  if (plan.seasonal !== undefined) {
    const seasonal = plan.seasonal;
    if (seasonal.review_only === true) {
      const valid = contentId === "SDOH-SAGE-CAR-0030" &&
        theme === "SAGE" &&
        seasonal.campaign === "CHRISTMAS2026" &&
        seasonal.authorization_id === "SDOH-CHRISTMAS-REVIEW-2027-001" &&
        seasonal.review_date === "2027-01-01" &&
        seasonal.copy_fingerprint === "363e4be4e0737ebe53bacf715c7090ac16c9516312e00d3dac1dec2bf9586a87" &&
        seasonal.publication_date === undefined;
      if (!valid) throw new Error(label + " invalid Christmas review-only authorization");
    } else {
      const date=seasonal.publication_date;
      const valid = seasonal.campaign === "CHRISTMAS2026"
        ? /^2026-12-(1[5-9]|2[0-8])$/.test(date)
        : seasonal.campaign === "WAD2026" && /^2026-12-(0[1-9]|1[0-4])$/.test(date);
      if (typeof date !== "string" || !valid) throw new Error(label + " invalid WAD2026 binding or Christmas binding");
    }
  }
  if (plan.wad_line_wrap_overrides !== undefined) {
    const entries=Object.entries(plan.wad_line_wrap_overrides ?? {});
    if (plan.seasonal?.campaign !== "WAD2026" || !entries.length || !entries.every(([n,lines]) =>
      /^[1-5]$/.test(n) && Array.isArray(lines) && lines.length>=3 && lines.length<=4 &&
      lines.every(line=>typeof line==="string" && line.trim()===line && line.length>0 && !/[\r\n\t]/.test(line))))
      throw new Error(label + " invalid WAD line wrap override");
  }
  return plan;
}

function wadWrap(copy,lines) {
  if (lines.join(" ") !== copy) throw new Error("WAD line wrap differs from approved copy");
  return lines.join("\n");
}

function wrapBurgundyCopy(copy) {
  const words = String(copy).trim().split(/\s+/).filter(Boolean);
  const MAX_LINES = 3;
  const TARGET_CHARS = 24;
  const lines = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (current && candidate.length > TARGET_CHARS && lines.length < MAX_LINES - 1) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);

  if (lines.length > MAX_LINES) {
    throw new Error("Burgundy copy requires more than three deterministic lines");
  }
  return lines.join("\n");
}

export function assertCanonicalSageVisualPlan(authority) {
  const plan = assertVisualPlan(authority.sage_default_visual_plan, "Canonical Sage", null, "SAGE");
  if (JSON.stringify(plan.pose_route) !== JSON.stringify(["P02", "P03", "P05", "P06", "P07"])) {
    throw new Error("Canonical Sage visual plan mismatch");
  }
  return plan;
}

export function resolveVisualPlan({ contentId, theme, authority, preferInstancePlan = true }) {
  const instancePlan = preferInstancePlan ? authority.content_visual_plans?.[contentId] : null;
  if (instancePlan) {
    return assertVisualPlan(instancePlan, `${theme} ${contentId}`, contentId, theme);
  }
  if (theme === "SAGE") {
    return assertCanonicalSageVisualPlan(authority);
  }
  if (theme === "BURGUNDY") {
    throw new Error(`Burgundy ${contentId} visual plan missing`);
  }
  throw new Error(`Unsupported carousel theme: ${theme}`);
}

// Instance-only repair for BURGUNDY-CAR-0018, slide 02.
// Run 42370255756: even the best three-line wrap measured 606.75px (>600px).
// Canonical BUS-49 v0.6.0 + pinned font reproduced the failure locally;
// 4 lines (3/2/3/1 words) measured 471.75px, retaining all approved words.
// No source copy, renderer, palette, character route, or other item changes.
function wrapBurgundy0018Slide2(copy) {
  const words = String(copy).trim().split(/\s+/).filter(Boolean);
  if (words.length !== 9) {
    throw new Error("BURGUNDY-CAR-0018 slide 02 approved-copy layout changed; new Owner QA required");
  }
  return [
    words.slice(0, 3).join(" "),
    words.slice(3, 5).join(" "),
    words.slice(5, 8).join(" "),
    words.slice(8).join(" "),
  ].join("\n");
}

export function buildCarouselRenderManifest({ contentId, theme, slides, authority, preferInstancePlan = true }) {
  const plan = resolveVisualPlan({ contentId, theme, authority, preferInstancePlan });
  return {
    content_id: contentId,
    theme,
    layout_mode: plan.layout_mode,
    ...(plan.seasonal ? {seasonal: plan.seasonal} : {}),
    slides: slides.map((slide, index) => ({
      slide_number: slide.slide,
      copy: plan.wad_line_wrap_overrides?.[slide.slide]
        ? wadWrap(slide.copy,plan.wad_line_wrap_overrides[slide.slide])
        : theme === "BURGUNDY" &&
        contentId === "SDOH-BURGUNDY-CAR-0018" &&
        slide.slide === 2
        ? wrapBurgundy0018Slide2(slide.copy)
        : plan.wrap_mode === "balanced_3"
          ? wrapBalancedThreeLines(slide.copy)
        : theme === "BURGUNDY"
          ? (contentId === "SDOH-BURGUNDY-CAR-0008" ? wrapBalancedThreeLines(slide.copy) : wrapBurgundyCopy(slide.copy))
          : (contentId === "SDOH-SAGE-CAR-0006" ? wrapSageIllustratedCopy(slide.copy) : wrapCopy(slide.copy)),
      optical_y_correction: 0,
      character: {
        enabled: true,
        pose_id: plan.pose_route[index],
        anchor: plan.anchor,
        scale: plan.scale,
        ground_mode: plan.ground_mode,
        ...(plan.expression_route?.[index] ? {expression_id: plan.expression_route[index]} : {}),
      },
    })),
  };
}

// Backward-compatible wrapper for the Optional Generation Path pilot.
export function buildSageRenderManifest({ contentId, slides, authority }) {
  return buildCarouselRenderManifest({
    contentId,
    theme: "SAGE",
    slides,
    authority,
    preferInstancePlan: false,
  });
}
