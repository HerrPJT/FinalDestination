// Builds crash-fatality-bda.pptx. Run from this folder:
//   NODE_PATH=<folder with node_modules/pptxgenjs> node build_deck.js
// Numbers come from the final report (report/overleaf-final), the LOO run
// (vgp-utils/loo/loo_outputs) and counts on FinalDestination/nassCDS.csv.
const path = require("path");
const pptxgen = require("pptxgenjs");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

const OUT = path.join(__dirname, "crash-fatality-bda.pptx");
const A = (f) => path.join(__dirname, "assets", f);

const THEME = {
  name: "BDA crash fatality",
  headFontFace: "Arial",
  bodyFontFace: "Arial",
  colors: {
    dk1: "2D2D2D", lt1: "FFFFFF", dk2: "1F4E79", lt2: "EEF3F8",
    accent1: "2E75B6", accent2: "D55E00", accent3: "777777", accent4: "A0BBDD",
    accent5: "CADCFC", accent6: "F7E3D6", hlink: "2E75B6", folHlink: "1F4E79",
  },
};
const HEX = THEME.colors;

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9"; // 10 x 5.625 in
pres.theme = { headFontFace: "Arial", bodyFontFace: "Arial" };
pres.title = "Speed and seatbelts, not airbag presence, explain who dies in a car crash";
pres.author = "Rory MacLennan, Pedro Tomas, Victor Gonzalez Prieto";
const C = pres.SchemeColor;
const COL = { navy: C.text2, blue: C.accent1, orange: C.accent2, muted: C.accent3, body: C.text1, tint: C.background2, white: C.background1 };

const M = 0.5;
const FS = { title: 24, body: 20, label: 16, small: 14, cite: 12 };

// ---------- layouts ----------
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: COL.white },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: M, y: 0.25, w: 9.0, h: 0.95, fontSize: FS.title, bold: true, color: COL.navy, valign: "top", align: "left", margin: 0 }, text: "" } },
  ],
  slideNumber: { x: 9.1, y: 5.22, w: 0.5, h: 0.25, fontSize: 10, color: HEX.accent3, align: "right" },
});
pres.defineSlideMaster({ title: "DARK", background: { color: HEX.dk2 }, objects: [] });

// ---------- helpers ----------
const T = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, fontFace: "Arial", color: COL.body, margin: 0 }, o));
const bullets = (s, items, o) =>
  T(s, items.map((it, i) => {
    const runs = Array.isArray(it) ? it : [{ text: it }];
    return runs.map((r, j) => ({ text: r.text, options: Object.assign({ breakLine: j === runs.length - 1 && i < items.length - 1 }, r.o || {}) }));
  }).flat(), Object.assign({ fontSize: FS.body, paraSpaceAfter: 10, valign: "top" }, o));
const cite = (s, text) => T(s, text, { x: M, y: 5.15, w: 8.4, h: 0.3, fontSize: FS.cite, color: COL.muted });
const b = (text) => ({ text, o: { bold: true } });
const t = (text) => ({ text });
const sub = (text) => ({ text, o: { subscript: true } });
const content = (title, section) => { const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section }); s.addText(title, { placeholder: "title" }); return s; };
const backup = (title) => content(title, "Backup");
const box = (s, x, y, w, h, fill, line) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: line ? { color: line, width: 1.25 } : { type: "none" } });

const chartBase = () => ({
  catAxisLabelColor: HEX.dk1, valAxisLabelColor: HEX.accent3, catAxisLabelFontSize: 14, valAxisLabelFontSize: 12,
  catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", dataLabelFontFace: "+mn-lt", legendFontFace: "+mn-lt",
  valGridLine: { color: "E2E8F0", size: 0.5 }, catGridLine: { style: "none" },
  chartArea: { fill: { color: "FFFFFF" } }, plotArea: { fill: { color: "FFFFFF" } },
});

// =====================================================================
// 1. Title
// =====================================================================
pres.addSection({ title: "Opening" });
{
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Opening" });
  T(s, "Speed and seatbelts, not airbag presence, explain who dies in a car crash", { x: 0.7, y: 1.15, w: 8.6, h: 1.6, fontSize: 32, bold: true, color: COL.white, valign: "top" });
  T(s, "A Bayesian analysis of 26,216 crash occupants (US NASS CDS, 1997–2002)", { x: 0.7, y: 2.85, w: 8.6, h: 0.45, fontSize: 18, color: C.accent5 });
  T(s, "Rory MacLennan  ·  Pedro Tomas  ·  Victor Gonzalez Prieto", { x: 0.7, y: 3.75, w: 8.6, h: 0.4, fontSize: 18, bold: true, color: COL.white });
  T(s, "CS-E5710 Bayesian Data Analysis  ·  Project presentation  ·  Aalto University, December 2026", { x: 0.7, y: 4.2, w: 8.6, h: 0.35, fontSize: 14, color: C.accent4 });
  s.addNotes("Introduce the group and the question in one sentence. ~15 s.");
}

// =====================================================================
// 2. Research question + roadmap
// =====================================================================
{
  const s = content("We ask whether seatbelts and airbags lower the risk of dying once crash speed is accounted for", "Opening");
  box(s, 1.0, 1.4, 8.0, 1.3, C.background2, C.accent1);
  T(s, "Given that a crash happened, how much do a seatbelt and a fitted airbag change the odds that a front-seat occupant dies, at the same impact speed?",
    { x: 1.25, y: 1.5, w: 7.5, h: 1.1, fontSize: 20, color: COL.navy, valign: "middle", align: "center" });
  T(s, "Workflow we follow", { x: M, y: 3.0, w: 9.0, h: 0.35, fontSize: FS.label, bold: true, color: COL.blue });
  const steps = ["Data", "Models + priors", "Fitting", "Model checks", "LOO comparison", "Results"];
  const w = 1.38, gap = 0.144;
  steps.forEach((st, i) => {
    const x = M + i * (w + gap);
    box(s, x, 3.45, w, 0.85, i === 5 ? C.accent1 : C.background2);
    T(s, st, { x: x + 0.05, y: 3.45, w: w - 0.1, h: 0.85, fontSize: 15, bold: true, align: "center", valign: "middle", color: i === 5 ? COL.white : COL.navy });
  });
  T(s, "20–50 million people are injured or killed on roads every year (WHO, 2026).", { x: M, y: 4.55, w: 9.0, h: 0.35, fontSize: FS.small, color: COL.muted });
  s.addNotes("State the question. Explain 'given a crash': we model death among occupants of crashes, not crash risk. Roadmap follows the Bayesian workflow.");
}

// =====================================================================
// 3. Data
// =====================================================================
pres.addSection({ title: "Data and models" });
{
  const s = content("Deaths are rare (4.5%) and rise steeply with speed, and belted occupants die less at every speed", "Data and models");
  s.addChart(pres.charts.BAR, [
    { name: "Belted", labels: ["1–9", "10–24", "25–39", "40–54", "55+"], values: [0.0, 0.4, 2.5, 9.2, 22.4] },
    { name: "Unbelted", labels: ["1–9", "10–24", "25–39", "40–54", "55+"], values: [2.8, 2.7, 6.2, 14.9, 33.3] },
  ], Object.assign(chartBase(), {
    x: M, y: 1.3, w: 5.6, h: 3.75, barDir: "col", barGapWidthPct: 60,
    chartColors: [HEX.accent1, HEX.accent2],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 11, dataLabelColor: HEX.dk1, dataLabelFormatCode: "0.0",
    showLegend: true, legendPos: "t", legendFontSize: 14,
    valAxisMaxVal: 40, valAxisMinVal: 0, valAxisMajorUnit: 10,
    showValAxisTitle: true, valAxisTitle: "Died (%)", valAxisTitleFontSize: 13, valAxisTitleColor: HEX.accent3,
    showCatAxisTitle: true, catAxisTitle: "Estimated impact speed (km/h)", catAxisTitleFontSize: 13, catAxisTitleColor: HEX.accent3,
  }));
  bullets(s, [
    [b("26,216"), t(" front-seat occupants of towed-vehicle crashes")],
    [b("1,180 died"), t(" (4.5%)")],
    [t("Predictors: seatbelt, airbag fitted, speed class, vehicle model year (45 years)")],
    [t("Slowest class: "), b("only 3 deaths"), t(" in 686")],
  ], { x: 6.35, y: 1.35, w: 3.15, h: 3.7, fontSize: 18 });
  cite(s, "Data: DAAG::nassCDS via Rdatasets (Arel-Bundock). 1 row with missing model year removed");
  s.addNotes("Raw death rates by speed and belt. 4.5% overall. Steep rise with speed. Belted lower everywhere. Flag the tiny 1-9 km/h class: it matters later.");
}

// =====================================================================
// 4. Models
// =====================================================================
{
  const s = content("Two Bernoulli logistic regressions, the second with baseline risk varying by vehicle model year", "Data and models");
  box(s, M, 1.35, 5.4, 3.0, C.background2);
  const eq = [
    [t("y"), sub("i"), t(" ~ Bernoulli(p"), sub("i"), t(")")],
    [b("M1: "), t("logit(p"), sub("i"), t(") = β"), sub("0"), t(" + β"), sub("belt"), t(" belted"), sub("i"), t(" + β"), sub("airbag"), t(" airbag"), sub("i"), t(" + β"), sub("speed[i]")],
    [b("M2: "), t("M1 + α"), sub("year[i]")],
    [t("        α"), sub("year"), t(" ~ Normal(0, σ"), sub("year"), t(")")],
  ];
  T(s, eq.map((runs, i) => runs.map((r, j) => ({ text: r.text, options: Object.assign({ breakLine: j === runs.length - 1 && i < eq.length - 1 }, r.o || {}) }))).flat(),
    { x: M + 0.25, y: 1.5, w: 5.0, h: 2.7, fontSize: 18, color: COL.navy, paraSpaceAfter: 14, valign: "middle" });
  bullets(s, [
    [b("Why M2: "), t("safety technology changes with model year")],
    [b("Partial pooling: "), t("rare years borrow strength from the rest")],
    [t("brms / Stan NUTS, 4 chains × 2,000 draws after warm-up")],
  ], { x: 6.2, y: 1.35, w: 3.3, h: 3.2, fontSize: 18 });
  T(s, "Speed enters as 4 indicators vs the 1–9 km/h class. Outcome y = 1 if the occupant died.", { x: M, y: 4.55, w: 9.0, h: 0.35, fontSize: FS.small, color: COL.muted });
  s.addNotes("Logistic regression on the log-odds of death. M1 pooled. M2 adds a varying intercept per vehicle model year, with a shared sd: partial pooling. Sampling settings.");
}

// =====================================================================
// 5. Priors
// =====================================================================
{
  const s = content("Priors encode physics and expectations: risk grows with speed, restraints protect", "Data and models");
  const hdr = (x) => ({ text: x, options: { bold: true, color: COL.white, fill: { color: HEX.dk2 } } });
  const rows = [
    [hdr("Parameter"), hdr("Prior (log-odds)"), hdr("What it says")],
    ["Intercept β₀", "Normal(−3.5, 1)", "about 3% die at baseline"],
    ["Seatbelt", "Normal(−0.2, 0.2)", "modest protection: odds × 0.82"],
    ["Airbag", "Normal(−0.1, 0.3)", "small protection: odds × 0.90"],
    ["Speed 10–24 / 25–39 / 40–54 / 55+", "means 0.3 / 1.1 / 1.8 / 2.4", "about 4% / 9% / 16% / 25% die"],
    ["σ_year", "Half-Normal(0, 1)", "weakly informative"],
  ];
  s.addTable(rows, { x: M, y: 1.35, w: 9.0, colW: [3.0, 2.8, 3.2], fontSize: 16, fontFace: "Arial", color: HEX.dk1, border: { type: "solid", pt: 0.5, color: "CCCCCC" }, rowH: 0.45, valign: "middle", margin: 0.06 });
  T(s, [
    { text: "Speed: ", options: { bold: true } },
    { text: "kinetic energy grows with v², so risk should rise steeply. Baseline = 1–9 km/h, unbelted, no airbag.", options: {} },
  ], { x: M, y: 4.3, w: 9.0, h: 0.6, fontSize: 16 });
  cite(s, "Khorasani-Zavareh et al. (2015). Speed prior sds: 1, 0.8, 0.7, 0.3.");
  s.addNotes("Walk through each prior and what it means on the probability scale. Speed priors from kinetic energy. Restraint priors: modest protection, unlikely to be harmful.");
}

// =====================================================================
// 6. Convergence
// =====================================================================
pres.addSection({ title: "Checks" });
{
  const s = content("Sampling converged for both models: R̂ = 1.00, high ESS, no divergences", "Checks");
  s.addImage({ path: A("trace_m2.png"), x: M, y: 1.3, w: 5.6, h: 5.6 * 855 / 1452, altText: "Trace plots of four chains for the intercept, seatbelt, airbag and year sd in the hierarchical model" });
  bullets(s, [
    [b("R̂ = 1.00"), t(" for every parameter")],
    [b("Bulk ESS ≥ 2,000"), t(", tail ESS ≥ 1,500")],
    [b("0 divergent"), t(" transitions")],
    [t("Trace plots: 4 chains overlap, no trends")],
  ], { x: 6.35, y: 1.35, w: 3.15, h: 3.5, fontSize: 18 });
  cite(s, "Hierarchical model shown. The non-hierarchical model looks the same (report, Section 7)");
  s.addNotes("R-hat, ESS, divergences. Lowest tail ESS is the year sd (1,583). Chains mix well.");
}

// =====================================================================
// 7. Calibration
// =====================================================================
{
  const s = content("Predicted risks match observed death rates: both models are well calibrated", "Checks");
  const h = 3.75, w = h * 820 / 775;
  s.addImage({ path: A("calib_m2.png"), x: M, y: 1.3, w, h, altText: "PAV calibration plot of the hierarchical model" });
  box(s, M + w * 0.30, 1.3 + h * 0.74, 2.4, 0.42, C.accent6, C.accent2);
  T(s, "← most predictions < 5%", { x: M + w * 0.30, y: 1.3 + h * 0.74, w: 2.4, h: 0.42, fontSize: 13, bold: true, align: "center", valign: "middle", color: COL.navy });
  bullets(s, [
    [b("Red: "), t("observed death rate at each predicted risk (PAV fit)")],
    [b("Blue band: "), t("where a calibrated model would fall")],
    [t("Red follows the diagonal, inside the band")],
    [t("Binary outcome: density overlays are useless")],
  ], { x: 4.75, y: 1.35, w: 4.75, h: 3.6, fontSize: 18 });
  cite(s, "Hierarchical model, reliabilitydiag (PAV). M1 in backup");
  s.addNotes("Explain the PAV calibration plot: x predicted probability, y observed conditional event rate. Diagonal = perfect. Blue = consistency band. Histogram: most predictions are near zero.");
}

// =====================================================================
// 8. Sensitivity
// =====================================================================
{
  const s = content("The data overrule our cautious seatbelt prior, while airbag and year results barely depend on priors", "Checks");
  const w = 6.0, h = w * 344 / 862;
  s.addImage({ path: A("sens_m2.png"), x: M, y: 1.45, w, h, altText: "Power-scaling sensitivity ECDF plots for airbag, intercept, seatbelt and year sd" });
  s.addShape(pres.shapes.RECTANGLE, { x: M + w * 0.505, y: 1.4, w: w * 0.255, h: h * 0.78, fill: { type: "none" }, line: { color: HEX.accent2, width: 2.5 } });
  T(s, "prior-data conflict", { x: M + w * 0.47, y: 1.45 + h + 0.05, w: 2.0, h: 0.3, fontSize: 14, bold: true, color: COL.orange });
  bullets(s, [
    [b("Seatbelt: "), t("prior −0.2, posterior −0.79 → data win")],
    [b("Intercept, speed: "), t("prior-sensitive (few deaths at low speed)")],
    [b("Airbag, σ_year: "), t("not flagged")],
  ], { x: 6.75, y: 1.35, w: 2.8, h: 3.6, fontSize: 16 });
  cite(s, "priorsense power-scaling on the hierarchical model, likelihood on a 4,000-row subsample");
  s.addNotes("Power-scaling: scale prior or likelihood by alpha 0.8-1.25 and watch the posterior. Seatbelt flagged as prior-data conflict: our prior was too cautious, the data say much stronger protection. Low-speed parameters lean on the prior.");
}

// =====================================================================
// 9. LOO
// =====================================================================
pres.addSection({ title: "Results" });
{
  const s = content("Both models predict equally well, so we report the hierarchical one", "Results");
  const hdr = (x) => ({ text: x, options: { bold: true, color: COL.white, fill: { color: HEX.dk2 } } });
  s.addTable([
    [hdr("Model"), hdr("elpd_loo (SE)"), hdr("p_loo"), hdr("elpd_diff (SE)")],
    ["Hierarchical (M2)", "−3839 (86)", "16.9", "0"],
    ["Non-hierarchical (M1)", "−3842 (86)", "6.1", { text: "−3.0 (2.8)", options: { bold: true, color: COL.orange } }],
  ], { x: M, y: 1.4, w: 9.0, colW: [3.0, 2.2, 1.4, 2.4], fontSize: 18, fontFace: "Arial", color: HEX.dk1, border: { type: "solid", pt: 0.5, color: "CCCCCC" }, rowH: 0.5, valign: "middle", margin: 0.06 });
  box(s, M, 3.1, 4.3, 1.6, C.accent6);
  T(s, [
    { text: "|elpd_diff| = 3.0 < 4", options: { bold: true, breakLine: true, color: COL.orange } },
    { text: "a small difference: same predictive performance", options: {} },
  ], { x: M + 0.2, y: 3.15, w: 3.9, h: 1.5, fontSize: 18, valign: "middle" });
  bullets(s, [
    [t("All Pareto k̂ < 0.7: LOO reliable")],
    [t("45 year intercepts ≈ 11 effective parameters")],
    [t("Same coefficients in both models")],
  ], { x: 5.2, y: 3.15, w: 4.3, h: 1.7, fontSize: 18 });
  cite(s, "PSIS-LOO with the loo package. Rule of thumb from Sivula et al. (2025)");
  s.addNotes("elpd: expected log predictive density for new data. Difference 3.0 under 4 = small. p_loo: effective parameters, partial pooling shrinks 45 intercepts to ~11. Keep M2: accounts for grouping, slightly more honest airbag uncertainty.");
}

// =====================================================================
// 10. Odds ratios (drawn forest plot)
// =====================================================================
{
  const s = content("Belted occupants have about half the odds of dying, while airbag presence shows no clear effect", "Results");
  const ax0 = 2.15, ax1 = 5.45, lo = Math.log(0.25), hi = Math.log(40);
  const X = (v) => ax0 + (Math.log(v) - lo) / (hi - lo) * (ax1 - ax0);
  const rows = [
    { head: "Restraints", y: 1.35 },
    { name: "Seatbelt worn", m: 0.453, l: 0.402, u: 0.511, y: 1.75, col: HEX.accent2, lab: "× 0.45" },
    { name: "Airbag fitted", m: 0.946, l: 0.812, u: 1.103, y: 2.15, col: HEX.accent3, lab: "× 0.95" },
    { head: "Speed vs 1–9 km/h", y: 2.6 },
    { name: "10–24 km/h", m: 0.615, l: 0.404, u: 0.958, y: 3.0, col: HEX.dk2, lab: "× 0.62" },
    { name: "25–39 km/h", m: 2.374, l: 1.583, u: 3.593, y: 3.35, col: HEX.dk2, lab: "× 2.4" },
    { name: "40–54 km/h", m: 7.558, l: 5.051, u: 11.495, y: 3.7, col: HEX.dk2, lab: "× 7.6" },
    { name: "55+ km/h", m: 21.083, l: 14.177, u: 31.829, y: 4.05, col: HEX.dk2, lab: "× 21" },
  ];
  // reference line at OR = 1
  s.addShape(pres.shapes.LINE, { x: X(1), y: 1.3, w: 0, h: 3.05, line: { color: HEX.accent3, width: 1, dashType: "dash" } });
  rows.forEach((r) => {
    if (r.head) { T(s, r.head, { x: M, y: r.y - 0.15, w: 2.5, h: 0.3, fontSize: 14, bold: true, color: COL.blue }); return; }
    T(s, r.name, { x: M, y: r.y - 0.15, w: 1.6, h: 0.3, fontSize: 15 });
    s.addShape(pres.shapes.LINE, { x: X(r.l), y: r.y, w: X(r.u) - X(r.l), h: 0, line: { color: r.col, width: 2.5 } });
    s.addShape(pres.shapes.OVAL, { x: X(r.m) - 0.07, y: r.y - 0.07, w: 0.14, h: 0.14, fill: { color: r.col }, line: { color: r.col } });
    T(s, r.lab, { x: 5.55, y: r.y - 0.15, w: 0.8, h: 0.3, fontSize: 15, bold: true, color: r.col === HEX.dk2 ? COL.navy : (r.col === HEX.accent2 ? COL.orange : COL.muted) });
  });
  // axis
  s.addShape(pres.shapes.LINE, { x: ax0, y: 4.35, w: ax1 - ax0, h: 0, line: { color: HEX.accent3, width: 0.75 } });
  [0.25, 0.5, 1, 2, 5, 10, 20, 40].forEach((v) => {
    s.addShape(pres.shapes.LINE, { x: X(v), y: 4.35, w: 0, h: 0.06, line: { color: HEX.accent3, width: 0.75 } });
    T(s, String(v), { x: X(v) - 0.25, y: 4.43, w: 0.5, h: 0.22, fontSize: 11, align: "center", color: COL.muted });
  });
  T(s, "Odds ratio of death (log scale), 95% interval", { x: ax0, y: 4.7, w: ax1 - ax0, h: 0.25, fontSize: 12, align: "center", color: COL.muted });
  bullets(s, [
    [b("Seatbelt: "), t("odds × 0.45 (0.40–0.51)")],
    [b("Airbag: "), t("× 0.95 (0.81–1.10), interval covers 1")],
    [b("Speed dominates: "), t("× 21 at 55+ km/h")],
  ], { x: 6.5, y: 1.35, w: 3.0, h: 3.6, fontSize: 18 });
  cite(s, "Hierarchical model. Odds ratios are exp of the posterior log-odds summaries");
  s.addNotes("Odds ratios, log scale. Seatbelt about halves the odds. Airbag interval covers 1: no clear effect given speed, belt and year. Speed: x21 at 55+. 10-24 below 1 is an artefact of the tiny baseline class (backup).");
}

// =====================================================================
// 11. Vehicle year
// =====================================================================
{
  const s = content("Vehicle model year shifts the odds only modestly, and it overlaps with airbag fitting", "Results");
  const w = 5.2, h = w * 377 / 680;
  s.addImage({ path: A("sd_year.png"), x: M, y: 1.5, w, h, altText: "Posterior density of the vehicle model year standard deviation" });
  T(s, "Posterior of σ_year (log-odds)", { x: M, y: 1.5 + h + 0.05, w, h: 0.3, fontSize: 13, align: "center", color: COL.muted });
  bullets(s, [
    [b("σ_year ≈ 0.15"), t(" (95%: 0.03–0.26)")],
    [t("Typical year shifts the odds by ~ × 1.16")],
    [b("Airbags track year: "), t("1% of pre-1990 cars, 98% of 1995+")],
    [t("→ wider airbag interval in M2")],
  ], { x: 6.25, y: 1.35, w: 3.25, h: 3.6, fontSize: 18 });
  cite(s, "Hierarchical model. Airbag shares counted on the cleaned data");
  s.addNotes("Year sd is small but not zero. Key point: airbag fitting is almost a function of model year, so the year intercepts and the airbag coefficient compete for the same signal.");
}

// =====================================================================
// 12. Conclusions (stays up during Q&A)
// =====================================================================
{
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Results" });
  T(s, "Conclusions", { x: M, y: 0.3, w: 9.0, h: 0.45, fontSize: 20, color: C.accent4 });
  const items = [
    ["1. Speed dominates: ", "odds of death × 21 at 55+ km/h vs 1–9 km/h."],
    ["2. Seatbelts roughly halve the odds of dying ", "(× 0.45, 95%: 0.40–0.51)."],
    ["3. A fitted airbag shows no clear effect ", "once speed, belt and model year are in (× 0.95, 0.81–1.10)."],
    ["4. Observational data: ", "associations, not causal effects. Age and impact direction not modelled."],
  ];
  T(s, items.map(([bb, rest], i) => [
    { text: bb, options: { bold: true } },
    { text: rest, options: { breakLine: i < items.length - 1 } },
  ]).flat(), { x: M, y: 0.9, w: 9.0, h: 3.6, fontSize: 20, color: COL.white, paraSpaceAfter: 16, valign: "top" });
  T(s, "Rory MacLennan · Pedro Tomas · Victor Gonzalez Prieto  |  firstname.lastname@aalto.fi  |  Full report and R code: CS-E5710 project submission",
    { x: M, y: 4.85, w: 9.0, h: 0.4, fontSize: 13, color: C.accent4 });
  s.addNotes("Read the four takeaways. Stay on this slide during Q&A.");
}

// =====================================================================
// Backup
// =====================================================================
pres.addSection({ title: "Backup" });
{
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Backup" });
  T(s, "Backup slides", { x: 0.7, y: 2.0, w: 8.6, h: 0.9, fontSize: 36, bold: true, color: COL.white });
  T(s, "For questions only", { x: 0.7, y: 2.9, w: 8.6, h: 0.45, fontSize: 18, color: C.accent4 });
  s.addNotes("Section divider before the backup slides. Don't show it during the talk: stay on the conclusions slide.");
}
{
  const s = backup("References");
  const refs = [
    "Arel-Bundock, V. (2026). Rdatasets: DAAG::nassCDS. vincentarelbundock.github.io/Rdatasets",
    "Khorasani-Zavareh, D., Bigdeli, M., Saadat, S., Mohammadi, R. (2015). Kinetic energy management in road traffic injury prevention: a call for action. J. Injury and Violence Research 7(1), 36–37.",
    "Kallioinen, N., Paananen, T., Bürkner, P.-C., Vehtari, A. (2023). Detecting and diagnosing prior and likelihood sensitivity with power-scaling. Statistics and Computing 34, 57.",
    "Sivula, T., Magnusson, M., Matamoros, A. A., Vehtari, A. (2025). Uncertainty in Bayesian leave-one-out cross-validation based model comparison. Bayesian Analysis.",
    "Vehtari, A., Gelman, A., Gabry, J. (2017). Practical Bayesian model evaluation using leave-one-out cross-validation and WAIC. Statistics and Computing 27, 1413–1432.",
    "World Health Organization (2026). Road traffic injuries. Fact sheet.",
  ];
  T(s, refs.map((r, i) => ({ text: r, options: { breakLine: i < refs.length - 1 } })), { x: M, y: 1.3, w: 9.0, h: 3.8, fontSize: 13, paraSpaceAfter: 8, valign: "top" });
}
{
  const s = backup("The negative 10–24 km/h effect comes from a tiny baseline class: 3 deaths in 686");
  const hdr = (x) => ({ text: x, options: { bold: true, color: COL.white, fill: { color: HEX.dk2 } } });
  s.addTable([
    [hdr("Speed (km/h)"), hdr("Belted: died / n"), hdr("Unbelted: died / n")],
    [{ text: "1–9 (baseline)", options: { bold: true } }, { text: "0 / 580 (0.0%)", options: { bold: true, color: COL.orange } }, { text: "3 / 106 (2.8%)", options: { bold: true, color: COL.orange } }],
    ["10–24", "37 / 10,009 (0.4%)", "77 / 2,838 (2.7%)"],
    ["25–39", "135 / 5,496 (2.5%)", "169 / 2,718 (6.2%)"],
    ["40–54", "159 / 1,734 (9.2%)", "185 / 1,243 (14.9%)"],
    ["55+", "169 / 753 (22.4%)", "246 / 739 (33.3%)"],
  ], { x: M, y: 1.35, w: 6.0, colW: [1.8, 2.1, 2.1], fontSize: 15, fontFace: "Arial", color: HEX.dk1, border: { type: "solid", pt: 0.5, color: "CCCCCC" }, rowH: 0.42, valign: "middle", margin: 0.06 });
  bullets(s, [
    [t("Unbelted: 1–9 and 10–24 have the same raw rate")],
    [t("Baseline rests on 3 deaths, so it leans on the prior")],
    [t("Interval nearly touches 1: (0.40–0.96)")],
  ], { x: 6.8, y: 1.35, w: 2.7, h: 3.6, fontSize: 16 });
}
{
  const s = backup("The raw airbag gap (3.5% vs 5.7%) is mostly speed and belt use, and it is small within each speed class");
  s.addChart(pres.charts.BAR, [
    { name: "Airbag fitted", labels: ["1–9", "10–24", "25–39", "40–54", "55+"], values: [0.7, 0.8, 3.1, 10.9, 27.5] },
    { name: "No airbag", labels: ["1–9", "10–24", "25–39", "40–54", "55+"], values: [0.0, 1.0, 4.3, 12.2, 28.0] },
  ], Object.assign(chartBase(), {
    x: M, y: 1.3, w: 5.6, h: 3.7, barDir: "col", barGapWidthPct: 60, chartColors: [HEX.accent1, HEX.accent3],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 11, dataLabelColor: HEX.dk1, dataLabelFormatCode: "0.0",
    showLegend: true, legendPos: "t", legendFontSize: 14, valAxisMaxVal: 35, valAxisMinVal: 0, valAxisMajorUnit: 10,
    showValAxisTitle: true, valAxisTitle: "Died (%)", valAxisTitleFontSize: 13, valAxisTitleColor: HEX.accent3,
    showCatAxisTitle: true, catAxisTitle: "Estimated impact speed (km/h)", catAxisTitleFontSize: 13, catAxisTitleColor: HEX.accent3,
  }));
  bullets(s, [
    [t("Airbag cars: more belted (77% vs 63%)")],
    [t("Fewer at 55+ km/h (4% vs 7%)")],
    [t("Airbag ≈ newer car: pre-1990 1%, 1995+ 98%")],
    [t("Fitted ≠ deployed")],
  ], { x: 6.35, y: 1.35, w: 3.15, h: 3.6, fontSize: 16 });
  cite(s, "Counts on the cleaned data (26,216 rows)");
}
{
  const s = backup("Both models separate deaths from survivors better than chance, but not well enough for individual prediction");
  const hdr = (x) => ({ text: x, options: { bold: true, color: COL.white, fill: { color: HEX.dk2 } } });
  s.addTable([
    [hdr("LOO, hierarchical model"), hdr("Threshold 0.5"), hdr("Threshold 0.05")],
    ["Accuracy", "95.5%", "76.0%"],
    ["Sensitivity (deaths caught)", "0%", "77.6%"],
    ["Specificity", "100%", "76.0%"],
    [{ text: "Balanced accuracy", options: { bold: true } }, "50%", { text: "76.8%", options: { bold: true } }],
  ], { x: M, y: 1.35, w: 6.4, colW: [3.0, 1.7, 1.7], fontSize: 16, fontFace: "Arial", color: HEX.dk1, border: { type: "solid", pt: 0.5, color: "CCCCCC" }, rowH: 0.45, valign: "middle", margin: 0.06 });
  bullets(s, [
    [t("Always 'survived': 95.5% accuracy")],
    [t("Brier: 0.0384 vs 0.0430 base rate")],
    [t("M1: 76.8% balanced too")],
  ], { x: 7.1, y: 1.35, w: 2.4, h: 3.6, fontSize: 16 });
  cite(s, "LOO predictive probabilities (loo_epred), all 26,216 occupants");
}
{
  const s = backup("The two models give practically identical coefficients");
  const hdr = (x) => ({ text: x, options: { bold: true, color: COL.white, fill: { color: HEX.dk2 } } });
  const r = (n, a, b2) => [n, a, b2];
  s.addTable([
    [hdr("Log-odds: mean (95% interval)"), hdr("M1 non-hierarchical"), hdr("M2 hierarchical")],
    r("Intercept", "−3.64 (−4.06, −3.23)", "−3.64 (−4.06, −3.24)"),
    r("Seatbelt", "−0.78 (−0.90, −0.66)", "−0.79 (−0.91, −0.67)"),
    r("Airbag", "−0.06 (−0.18, 0.07)", "−0.06 (−0.21, 0.10)"),
    r("10–24 km/h", "−0.49 (−0.92, −0.06)", "−0.49 (−0.91, −0.04)"),
    r("25–39 km/h", "0.87 (0.46, 1.28)", "0.86 (0.46, 1.28)"),
    r("40–54 km/h", "2.02 (1.62, 2.44)", "2.02 (1.62, 2.44)"),
    r("55+ km/h", "3.04 (2.64, 3.45)", "3.05 (2.65, 3.46)"),
    r("σ_year", "—", "0.15 (0.03, 0.26)"),
  ], { x: M, y: 1.3, w: 9.0, colW: [3.0, 3.0, 3.0], fontSize: 14, fontFace: "Arial", color: HEX.dk1, border: { type: "solid", pt: 0.5, color: "CCCCCC" }, rowH: 0.38, valign: "middle", margin: 0.06 });
  cite(s, "brms summaries, 8,000 posterior draws per model");
}
{
  const s = backup("Our seatbelt prior expected much weaker protection than the data show");
  const xs = []; for (let v = -1.1; v <= 0.4001; v += 0.025) xs.push(Math.round(v * 1000) / 1000);
  const dn = (x, m, sd) => Math.exp(-0.5 * ((x - m) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI));
  s.addChart(pres.charts.LINE, [
    { name: "Prior Normal(−0.2, 0.2)", labels: xs.map((v) => (Math.abs(v * 5 - Math.round(v * 5)) < 1e-6 ? v.toFixed(1) : "")), values: xs.map((v) => dn(v, -0.2, 0.2)) },
    { name: "Posterior (mean −0.79, sd 0.06)", labels: xs.map((v) => (Math.abs(v * 5 - Math.round(v * 5)) < 1e-6 ? v.toFixed(1) : "")), values: xs.map((v) => dn(v, -0.79, 0.06)) },
  ], Object.assign(chartBase(), {
    x: M, y: 1.3, w: 5.8, h: 3.7, chartColors: [HEX.accent3, HEX.accent2], lineSize: 2.5, lineDataSymbol: "none",
    showLegend: true, legendPos: "t", legendFontSize: 13, catAxisLabelFontSize: 12, catAxisLabelRotate: 0,
    showCatAxisTitle: true, catAxisTitle: "Seatbelt coefficient (log-odds)", catAxisTitleFontSize: 13, catAxisTitleColor: HEX.accent3,
    valAxisHidden: true, valGridLine: { style: "none" },
  }));
  bullets(s, [
    [t("Posterior sits 3 prior sds from the prior mean")],
    [t("Prior pulls toward −0.2, so the true effect may be stronger")],
    [t("Wider prior would not change the conclusion")],
  ], { x: 6.55, y: 1.35, w: 2.95, h: 3.6, fontSize: 16 });
  cite(s, "Posterior drawn as a normal with the brms mean and sd");
}
{
  const s = backup("Full brms summary of the hierarchical model");
  s.addImage({ path: A("conv_m2.png"), x: 1.0, y: 1.3, w: 8.0, h: 8.0 * 624 / 1358, altText: "brms summary table for the hierarchical model" });
}
{
  const s = backup("The non-hierarchical model is also well calibrated, over a narrower range of risks (0–35%)");
  const h = 3.75, w = h * 820 / 775;
  s.addImage({ path: A("calib_m1.png"), x: M, y: 1.3, w, h, altText: "PAV calibration plot of the non-hierarchical model" });
  bullets(s, [
    [t("Only 5 × 2 × 2 = 20 distinct predictions, hence the few red steps")],
    [t("M2 adds year intercepts: predictions up to ~40%")],
  ], { x: 4.75, y: 1.35, w: 4.75, h: 3.6, fontSize: 16 });
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
