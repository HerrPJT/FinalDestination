# Presentation prep: slide by slide

This goes with `crash-fatality-bda.pptx`. The short talking points are in `script.md`; keep the two in sync.

The glossary of terms is in `glossary.md`: read it first.

Each slide has five parts:
- **On screen:** what the audience sees.
- **What you need to understand:** the concepts behind the slide, so whoever presents it can explain it in their own words.
- **Script:** one way to say it, at a calm pace. The timing is in each heading.
- **If asked:** short answers to the most likely questions. The TAs' questions count as the oral exam.
- **Sources:** where every number comes from.

How the sources are written:
- **Report** = the submitted PDF, `Bayesian_Data_Analysis_Project_Report.pdf` (final Overleaf version). Section and page numbers refer to it.
- **Code** = `full_script.R` in the FinalDestination repo (265 lines, the same code as the report's appendix 14.2).
- **Counts** = simple counts on the cleaned data (26,216 rows of `nassCDS.csv` in the FinalDestination repo), done for this presentation. They are not in the report.
- **Extra LOO metrics** = sensitivity, specificity and Brier scores, computed from the same LOO predictions as the report (Code, lines 176–193). They are not in the report. To reproduce: inside `classify()`, also return `sensitivity` and `specificity`; Brier = `mean((p_loo2 - y_obs)^2)`, and for the base rate `mean((mean(y_obs) - y_obs)^2)`.
- **Course** = the BDA lecture slides (by lecture number) and the course's Cross-validation FAQ (avehtari.github.io/modelselection/CV-FAQ.html).

Total: about 11:30 at a calm pace, which leaves room inside the 15 minutes. Slide 13 is a "Backup slides" divider, and slides 14–21 are backup slides, for Q&A only.

## Who presents what

Fill in. All three of us must speak, with a fair share of the time.

| Slide | Topic | Time | Presenter |
|---|---|---|---|
| 1 | Title | 0:15 | ___ |
| 2 | Research question | 0:45 | ___ |
| 3 | Data | 1:00 | ___ |
| 4 | Models | 1:15 | ___ |
| 5 | Priors | 1:00 | ___ |
| 6 | Convergence | 0:45 | ___ |
| 7 | Calibration | 1:00 | ___ |
| 8 | Sensitivity | 1:00 | ___ |
| 9 | Model comparison | 1:15 | ___ |
| 10 | Results: odds ratios | 1:30 | ___ |
| 11 | Vehicle model year | 0:45 | ___ |
| 12 | Conclusions | 1:00 | ___ |
| Q&A | Backup slides 14–21 | — | whoever presented the related slide |

Rule of the course: staff call 2 min and 1 min left. Going over time lowers the grade. If we are behind, shorten slides 6 and 11 first.

---

## 1. Title (0:15) · Presenter: ___

**On screen:** dark title slide: "Speed and seatbelts, not airbag presence, explain who dies in a car crash". Subtitle: 26,216 crash occupants, US NASS CDS 1997–2002. Our names, course, December 2026.

**What you need to understand:** the title is our conclusion in one line. "Airbag presence" is deliberate: the data say whether a car *had* an airbag, not whether it deployed.

**Script:**
> Hi, we're Rory, Pedro and Víctor. Our project asks what decides whether someone survives a car crash, and our answer is in the title: speed and seatbelts, much more than whether the car had an airbag.

**If asked:** nothing expected here.

**Sources:** Report, title page and Section 1 (p. 1).

---

## 2. Research question (0:45) · Presenter: ___

**On screen:** the question in a box: "Given that a crash happened, how much do a seatbelt and a fitted airbag change the odds that a front-seat occupant dies, at the same impact speed?" Below it, the workflow as six boxes: Data → Models + priors → Fitting → Model checks → LOO comparison → Results. Footnote: 20–50 million people are injured or killed on roads every year (WHO).

**What you need to understand:**
- **"Given that a crash happened":** every row is an occupant of a crash. We model the risk of dying *in* a crash, not the risk of crashing.
- **"At the same impact speed":** speed is the biggest driver of death. Comparing belted and unbelted occupants without adjusting for speed would mix the two effects. That's why speed is in every model.
- **The six boxes** are the Bayesian workflow from the course; the talk follows them in order.

**Script:**
> Road crashes injure or kill between 20 and 50 million people every year. Our question: given that a crash happened, how much do a seatbelt and an airbag change the odds that a front-seat occupant dies, comparing crashes at the same speed? We follow the Bayesian workflow from the course: the data, two models with their priors, fitting and convergence, model checks, a comparison with cross-validation, and the results.

**If asked "Why only seatbelt, airbag and speed?"** These are the restraints we wanted to study, plus speed as the main confounder. Age, sex, driver/passenger and frontal impact are in the data but not in the models. The report lists them as future work (Section 12.2).

**If asked "Why model year?"** Safety technology changes over time, so cars of the same year share risk factors that we don't observe directly. That's the hierarchical part (slide 4).

**Sources:** Report, Section 1 (p. 1); WHO (2026) in the report's bibliography; Course, lecture 8a (model checking within the Bayesian workflow).

---

## 3. Data (1:00) · Presenter: ___

**On screen:** bar chart of the observed death rate by speed class, belted (blue) vs unbelted (orange): 0.0 / 0.4 / 2.5 / 9.2 / 22.4% belted, 2.8 / 2.7 / 6.2 / 14.9 / 33.3% unbelted. Right: 26,216 front-seat occupants of towed-vehicle crashes; 1,180 died (4.5%); predictors; "Slowest class: only 3 deaths in 686". Source line: "Data: DAAG::nassCDS via Rdatasets (Arel-Bundock). 1 row with missing model year removed".

**What you need to understand:**
- **Source:** the US National Automotive Sampling System, Crashworthiness Data System (NASS CDS). Police-reported crashes 1997–2002 with at least one towed vehicle, front-seat occupants only. We use the copy in the R package DAAG, published on Rdatasets.
- **Cleaning:** 26,217 rows; we drop the 1 row without a vehicle model year, leaving 26,216.
- **Outcome:** `dead` (1,180 deaths = 4.5%). Rare outcome: always predicting "survived" would be 95.5% accurate.
- **Predictors:** seatbelt (belted / none), airbag (fitted / none), speed class `dvcat` (5 levels), vehicle model year `yearVeh` (1953–2003, 45 distinct years) as the grouping variable.
- **The chart is raw data**, not a model. Two patterns: deaths rise steeply with speed, and belted occupants die less often in every speed class.
- **The 1–9 km/h class is tiny:** 686 occupants, 3 deaths, all of them unbelted (0 of 580 belted). It is the reference class for speed, so this matters later (slide 10, backup slide 15).

**Script:**
> Our data come from the US crash sampling system NASS, crashes from 1997 to 2002, front-seat occupants only. After removing one row without a model year, we have 26,216 occupants, and 1,180 of them died, 4.5%. The chart shows the raw death rates. Two things stand out. Death rises steeply with impact speed, from almost zero to a third of unbelted occupants above 55 km/h. And belted occupants, in blue, die less often in every speed class. Note also that the slowest class has only 3 deaths, which will matter later.

**If asked "Is dvcat really the impact speed?"** It's the variable the dataset documents as estimated impact speed, in classes. In NASS it is based on delta-v, the change in the car's velocity during the crash, which is what drives the forces on the occupants.

**If asked "What about the `weight` column?"** NASS is a sample with unequal selection probabilities; `weight` are the sampling weights. We didn't use them, so our estimates describe this sample of crashes, not all US crashes. The DAAG documentation itself calls the weights "of uncertain accuracy". Fair limitation; say so.

**If asked "Why not keep the row with missing year?"** One row out of 26,217 can't change anything, and the hierarchical model needs a year for every occupant.

**Note:** the report's EDA paragraph (Section 2.3, p. 2) says the death rate rises "from 1% to 27%" and that at 55+ km/h it is "35% for airbag vs 36% for non-airbag". The correct numbers are 0.4% → 27.8% and 27.5% vs 28.0%. Use the slide's numbers if asked.

**Sources:** Report, Section 2 (pp. 1–2) and Table 1; Code, lines 9–18 (loading and cleaning); Counts for the chart and the 3-in-686 figure.

---

## 4. Models (1:15) · Presenter: ___

**On screen:** left, the equations in a shaded box:
- y_i ~ Bernoulli(p_i)
- M1: logit(p_i) = β₀ + β_belt·belted_i + β_airbag·airbag_i + β_speed[i]
- M2: M1 + α_year[i], with α_year ~ Normal(0, σ_year)

Right: "Why M2: safety technology changes with model year"; "Partial pooling: rare years borrow strength from the rest"; "brms / Stan NUTS, 4 chains × 2,000 draws after warm-up". Footnote: speed enters as 4 indicators vs the 1–9 km/h class.

**What you need to understand:**
- **Observation model:** each occupant died or not, so a Bernoulli distribution. Its probability p_i goes through the logit link, so the predictors act additively on the log-odds and multiplicatively on the odds.
- **M1 (non-hierarchical):** one intercept for all cars. 7 parameters: intercept, seatbelt, airbag, 4 speed indicators.
- **M2 (hierarchical):** adds a shift α for each of the 45 model years. The shifts share one distribution Normal(0, σ_year), and σ_year has its own prior: that's what makes it hierarchical. 53 parameters (7 + 45 + σ_year).
- **Partial pooling:** a year with few crashes gets a shift close to 0 (the average year); a year with many crashes can move further. σ_year controls how much: small σ_year means strong pooling.
- **Speed as a categorical variable:** 4 indicators, one per class above 1–9 km/h. This lets the effect have any shape instead of assuming a straight line in speed.
- **Fitting:** brms writes the Stan code; Stan samples with NUTS. 4 chains, 3,000 iterations each, 1,000 of them warm-up, so 8,000 draws. adapt_delta 0.95 and max_treedepth 12 for safety.
- In brms syntax: `y ~ 1 + seatbelt + airbag + dvcat` and `y ~ 1 + seatbelt + airbag + dvcat + (1 | yearVeh)`.

**Script:**
> We fit two Bayesian logistic regressions. Each occupant either died or survived, so the outcome is Bernoulli, and the probability of death goes through a logit link. The first model has one intercept plus the effects of seatbelt, airbag and the four speed classes, compared with the slowest class. The second model adds a separate intercept for each vehicle model year. These 45 intercepts come from one shared normal distribution whose standard deviation, sigma-year, is learned from the data. That's partial pooling: years with few crashes borrow strength from the others. We fit both with brms and Stan, four chains of 2,000 draws after warm-up.

**If asked "Why a varying intercept and not model year as a continuous predictor?"** A linear trend in year would force a straight line; the varying intercept lets each year differ, while pooling keeps rare years (e.g. 1953) from getting extreme values.

**If asked "Why not varying slopes, e.g. a seatbelt effect per year?"** Possible next step; with only 4.5% deaths and 45 years, many years have few deaths, and we kept the model simple. Mention it as an extension.

**If asked "Why logit and not probit?"** Standard for binary data, and coefficients are directly interpretable as log odds ratios. Probit would give almost the same predictions.

**If asked "What does partial pooling do to a year with 5 crashes?"** Its intercept is pulled almost all the way to the common mean, because its own data say little. A year with thousands of crashes keeps its own estimate.

**Sources:** Report, Sections 3 (p. 2), 5 (pp. 3–4, Figure 1) and 6 (p. 4); Code, lines 38–65 (both `brm()` calls); Course, lecture 7 (hierarchical models, brms-generated Stan code).

---

## 5. Priors (1:00) · Presenter: ___

**On screen:** table of priors on the log-odds scale and what they mean:

| Parameter | Prior | What it says |
|---|---|---|
| Intercept β₀ | Normal(−3.5, 1) | about 3% die at baseline |
| Seatbelt | Normal(−0.2, 0.2) | modest protection: odds × 0.82 |
| Airbag | Normal(−0.1, 0.3) | small protection: odds × 0.90 |
| Speed 10–24 / 25–39 / 40–54 / 55+ | means 0.3 / 1.1 / 1.8 / 2.4 | about 4% / 9% / 16% / 25% die |
| σ_year | Half-Normal(0, 1) | weakly informative |

Below: "Speed: kinetic energy grows with v², so risk should rise steeply. Baseline = 1–9 km/h, unbelted, no airbag." Footnote: Khorasani-Zavareh et al. (2015); speed prior sds 1, 0.8, 0.7, 0.3.

**What you need to understand:**
- **How to read a prior on log-odds:** exp(mean) is the odds multiplier we expected. exp(−0.2) = 0.82, i.e. the odds of death 18% lower for belted occupants. exp(−0.1) = 0.90 for airbags.
- **Intercept:** logit(0.03) ≈ −3.5, so we expected about 3% deaths at baseline. sd 1 allows roughly 1%–8%.
- **Speed:** kinetic energy is ½mv², so doubling speed quadruples the energy the car and occupants must absorb. We expected the death probability to rise from 3% to about 4%, 9%, 16% and 25% across the classes, and converted these to log-odds differences from the baseline: −3.5 + 0.3 → 4%, −3.5 + 1.1 → 9%, and so on.
- **Prior sds shrink with speed:** wide for low speeds (more variable), tight (0.3) for 55+. The report's reasoning: at very high speed there are fewer ways to survive.
- **Restraint priors are tight on purpose:** we believed seatbelts and airbags are very unlikely to *increase* deaths. In hindsight the seatbelt prior was too cautious (slide 8).
- **σ_year:** brms restricts sd parameters to be positive, so Normal(0, 1) becomes a half-normal. It favours small year differences (most of its mass is below about 2 on the log-odds scale) without ruling out large ones.

**Script:**
> Our priors come from physics and expectations. For the baseline, slow crashes, unbelted, no airbag, we expected about 3% deaths, which is minus 3.5 on the log-odds scale. For speed, kinetic energy grows with the square of the speed, so we expected the death rate to climb steeply, to about 4, 9, 16 and 25 percent across the classes. For restraints we expected modest protection: odds about 18% lower with a seatbelt and 10% lower with an airbag, with priors tight enough that a harmful effect is unlikely. The year standard deviation gets a weakly informative half-normal prior.

**If asked "Did you do a prior predictive check?"** Not as a plot. We checked by hand what each prior means on the probability scale (the third column). A prior predictive simulation would be the next thing to add.

**If asked "Is the intercept prior really on the baseline?"** Careful answer: by default brms puts the `Intercept` prior on the intercept of *centred* predictors, i.e. the log-odds at the average predictor values, not at the reference categories. So strictly, −3.5 is our prior for an "average" occupant (the observed rate is 4.5%, logit ≈ −3.1, so it's still sensible). The reported `b_Intercept` (−3.64) is transformed back to the reference occupant. To put the prior on the baseline itself, brms needs `0 + Intercept` in the formula. The report's table describes it as the baseline; that's a simplification.

**If asked "Why so tight on seatbelts, sd 0.2?"** To encode that seatbelts are unlikely to be harmful. It turned out too tight around too small an effect; the data overruled it (slide 8, backup slide 19).

**If asked "Why normal priors?"** Simple, symmetric, easy to read on the log-odds scale; with 26,216 observations the exact shape matters little except where data are scarce.

**Sources:** Report, Section 4 and Table 2 (pp. 2–3); Code, lines 20–36; Khorasani-Zavareh et al. (2015) in the report's bibliography; Course, lecture 7 (brms "temporary intercept for centered predictors").

---

## 6. Convergence (0:45) · Presenter: ___

**On screen:** trace plots of the hierarchical model for the intercept, seatbelt, airbag and σ_year, 4 chains overlaid. Right: "R̂ = 1.00 for every parameter"; "Bulk ESS ≥ 2,000, tail ESS ≥ 1,500"; "0 divergent transitions"; "Trace plots: 4 chains overlap, no trends".

**What you need to understand:**
- **Trace plot:** the value of a parameter at each iteration, one colour per chain. Good mixing looks like overlapping "hairy caterpillars", with no trends or stuck chains.
- **R̂ = 1.00:** the 4 chains agree with each other. Course threshold: below 1.01.
- **ESS:** lowest values in M2 are for σ_year (bulk 2,013, tail 1,583). Everything else is above 3,900. More than enough for 2-digit posterior summaries. In M1 the lowest is 2,749.
- **No divergences** in either model, so no sign of geometry problems. The hierarchical model can have them (funnel geometry); brms's non-centred parameterisation plus adapt_delta 0.95 avoided them.

**Script:**
> Before trusting any result we checked convergence. Here are the trace plots of the hierarchical model: the four chains overlap and show no trends. R-hat is 1.00 for every parameter in both models, the effective sample sizes are above 2,000 for the bulk and 1,500 for the tails, and there were no divergent transitions. So the samples describe the posterior reliably.

**If asked "What does R-hat measure?"** Whether the chains, started at different points, ended up in the same distribution: it compares variance between chains with variance within chains. Above 1.01 means they haven't mixed.

**If asked "Why is tail ESS lower than bulk ESS for σ_year?"** The tails of a scale parameter near zero are explored more slowly. 1,583 is still plenty for a 95% interval.

**If asked "What is a divergence?"** Stan simulates a physical trajectory; when the posterior's curvature changes too fast (e.g. a hierarchical funnel), the numerical simulation blows up and Stan flags it. Divergences mean the sampler may be missing part of the posterior.

**Note:** the report says ESS is "well exceeding 2,000 for all parameters" (Section 7). The tail ESS of σ_year is 1,583, so the slide says ≥ 1,500.

**Sources:** Report, Section 7 (pp. 4–5), Figure 2, appendix Figure 7 (p. 11); Code, lines 74–87; Course, lecture 5 (R̂ and effective sample size) and lecture 6 (HMC and divergences); backup slide 20.

---

## 7. Calibration (1:00) · Presenter: ___

**On screen:** the PAV calibration plot of the hierarchical model: x = predicted probability of death, y = observed death rate; black diagonal; red step curve; blue band; black histogram along the bottom. Callout: "most predictions < 5%". Right: "Red: observed death rate at each predicted risk (PAV fit)"; "Blue band: where a calibrated model would fall"; "Red follows the diagonal, inside the band"; "Binary outcome: density overlays are useless".

**What you need to understand:**
- **Why not the usual `pp_check` density overlay:** the outcome is 0/1. A density of zeros and ones says nothing, and a bar plot of the share of deaths only checks the overall rate, which any model with an intercept gets right. The course recommends calibration plots with `reliabilitydiag` for binary outcomes.
- **How the plot works:** for each occupant take the model's predicted death probability (the posterior mean over 1,000 draws). Sort occupants by it. PAV fits a monotone step curve of the observed outcomes against the predictions: the red curve. If predictions are calibrated, occupants predicted at 20% die about 20% of the time, so the curve follows the diagonal.
- **Blue band (consistency band):** where the red curve would land if the model were exactly calibrated, given the number of occupants at each prediction. It's wide on the right because few occupants get high predictions.
- **Histogram:** the distribution of predictions. Almost all are below 5%, matching the 4.5% death rate.
- **Reading:** the red curve stays on the diagonal and within the band, so no sign of misspecification. M2 predicts up to about 40%, M1 up to about 35% (it has only 20 distinct predictions: 5 speeds × 2 belts × 2 airbags; backup slide 21).
- **The last red step** (around 0.4 predicted, 0.5 observed) is based on very few occupants, which is why it can leave the band's edge.

**Script:**
> Next, does the model fit the data? Because the outcome is binary, a density overlay doesn't make sense, so we use a calibration plot, as recommended in the course. On the x-axis is the model's predicted risk of death; on the y-axis the observed death rate among occupants with that prediction, in red. If predictions are right, the red curve follows the diagonal. The blue band shows where a well-calibrated model's curve would fall by chance. Our red curve stays on the diagonal and inside the band. Most predictions are below 5%, as the histogram shows. The non-hierarchical model looks the same.

**If asked "Is this in-sample?"** Yes, predictions use the posterior fitted to all data. With 26,216 observations and 7 to 17 effective parameters, overfitting is minimal: p_loo is 6.1 and 16.9 (slide 9), close to the number of parameters that are actually free.

**If asked "Is this a posterior predictive check?"** Yes: it compares what the posterior predicts with what was observed. (The report's Figure 3 caption says "Prior predictive check"; that's a typo.)

**If asked "The plot title in the report says 'subset'."** Leftover from an earlier version: the code (`newdata = data_clean`) uses all 26,216 rows, with 1,000 posterior draws.

**If asked "What is PAV?"** Pool-adjacent-violators: isotonic regression. It fits the best non-decreasing step function, so no binning or smoothing choices are needed.

**Sources:** Report, Section 8 (pp. 5–6), Figure 3; Code, lines 89–129; Course, lecture 8a ("PPC for binary target": "with reliabilitydiag::reliabilitydiag() … Use this for binary data!"); backup slide 21.

---

## 8. Sensitivity (1:00) · Presenter: ___

**On screen:** priorsense ECDF plots of the hierarchical model for airbag, intercept, seatbelt and σ_year; top row prior power-scaling, bottom row likelihood power-scaling; blue α = 0.8, black 1, red 1.25. The seatbelt column is boxed in orange: "prior-data conflict". Right: "Seatbelt: prior −0.2, posterior −0.79 → data win"; "Intercept, speed: prior-sensitive (few deaths at low speed)"; "Airbag, σ_year: not flagged". Source line: "priorsense power-scaling on the hierarchical model, likelihood on a 4,000-row subsample".

**What you need to understand:**
- **Power-scaling:** raise the prior (or the likelihood) to a power α slightly below or above 1, which weakens or strengthens it, and see if the posterior moves. priorsense does this with importance sampling, no refitting. It reports a sensitivity number per parameter (a distance between posteriors, CJS) and flags values above 0.05.
- **The diagnoses:**
  - Prior-sensitive, likelihood-insensitive = **strong prior / weak likelihood**: the data say little, so the prior dominates. Flagged for the intercept and the speed coefficients.
  - Sensitive to both = **prior-data conflict**: prior and data disagree. Flagged for seatbelt.
  - Neither = fine. Airbag and σ_year.
- **In the plot:** separated curves = sensitivity. For seatbelt the curves separate in both rows; for airbag and σ_year they lie on top of each other.
- **Why seatbelt conflicts:** our prior was centred at −0.2 with sd 0.2. The posterior is −0.79, about 3 prior sds away. The data clearly say seatbelts protect more than we expected. Because the prior pulls toward −0.2, the data alone would probably give an even stronger effect, so our seatbelt estimate is if anything conservative (backup slide 19).
- **Why the intercept and speed are prior-sensitive:** the reference class 1–9 km/h has only 3 deaths, so the baseline and everything measured relative to it lean on the priors, and the 55+ prior is tight (sd 0.3).
- **The subsample:** the likelihood power-scaling was computed on 4,000 random rows (about 15%) for speed. That understates the likelihood's strength, which makes "strong prior / weak likelihood" flags more likely. The prior power-scaling uses the full posterior and isn't affected. So the subsample explains part of the flags (the report's explanation), but the seatbelt conflict is real: the posterior is far from the prior.
- **What we would do next:** widen the seatbelt prior (e.g. Normal(−0.5, 0.5)), refit, and check that the conclusions hold. They should: a wider prior lets the data pull even further.

**Script:**
> Do our conclusions depend on the priors? We checked with priorsense, which slightly strengthens or weakens the prior and the likelihood and watches how the posterior moves. Airbag and the year standard deviation barely move: not flagged. The intercept and speed coefficients are prior-sensitive, because the slowest class has only three deaths. The interesting one is the seatbelt, boxed in orange: priorsense flags a prior-data conflict. Our prior expected modest protection, minus 0.2; the data say minus 0.79. The data clearly overrule our cautious prior, so if anything the true seatbelt effect is stronger than we report. One caveat: to keep it fast we computed the likelihood part on 4,000 rows.

**If asked "How would you fix the conflict?"** Widen the seatbelt prior, refit and compare. A seatbelt prior of Normal(0, 1) or Normal(−0.5, 0.5) would be weakly informative and wouldn't conflict.

**If asked "Doesn't the conflict invalidate the result?"** No: the posterior is dominated by 26,216 observations. The prior pulls the estimate slightly toward zero, so the real effect is if anything a bit stronger than 0.45.

**If asked "Why a subsample?"** Computing log-likelihoods for 8,000 draws × 26,216 rows was slow and memory-heavy on our machines. It's a limitation; with more time we'd run it on all rows.

**Sources:** Report, Section 9 (pp. 6–7), Figure 4; Report, Section 12.1, third limitation (p. 8); Code, lines 131–163; Course, lecture 11a ("Prior and likelihood sensitivity checks with priorsense", Kallioinen et al. 2023); backup slide 19.

---

## 9. Model comparison (1:15) · Presenter: ___

**On screen:** table:

| Model | elpd_loo (SE) | p_loo | elpd_diff (SE) |
|---|---|---|---|
| Hierarchical (M2) | −3839 (86) | 16.9 | 0 |
| Non-hierarchical (M1) | −3842 (86) | 6.1 | −3.0 (2.8) |

Callout: "|elpd_diff| = 3.0 < 4: a small difference, same predictive performance". Right: "All Pareto k̂ < 0.7: LOO reliable"; "45 year intercepts ≈ 11 effective parameters"; "Same coefficients in both models".

**What you need to understand:**
- **elpd_loo:** for each occupant, the log probability the model gives to the observed outcome when that occupant is left out, summed over all 26,216. Higher (less negative) is better. It measures predictive performance on new data.
- **PSIS-LOO** gets these leave-one-out values from one fit by importance sampling. **Pareto k̂** checks each one; all are below 0.7, so the estimates are reliable.
- **elpd_diff −3.0, se_diff 2.8:** M1 is 3.0 lower than M2. The course rule (CV-FAQ, Sivula et al. 2025): a difference below 4 is small, the models predict practically equally well, and the SE doesn't need interpreting. Also: 3.0 is about one SE.
- **The SE of each elpd (86)** is large, but it isn't relevant for comparing: what matters is the SE of the *difference*, which is small because both models make nearly the same prediction for each occupant.
- **p_loo:** effective number of parameters. M1: 6.1 of 7 real parameters. M2: 16.9 of 53. The 45 year intercepts count as only about 11 because partial pooling shrinks them toward each other.
- **Why we report M2 anyway:** predictions are equal, coefficients are equal (backup slide 18), and M2 accounts for the grouping by model year. Ignoring the grouping makes the airbag interval too narrow, since airbag fitting depends on model year (slide 11). M2's airbag interval is wider: (−0.21, 0.10) vs (−0.18, 0.07).
- **Practical performance (backup slide 17):** at threshold 0.5 both predict "survived" for everyone (95.5% accuracy, 50% balanced accuracy). At 0.05, balanced accuracy is 76.8% for both. Brier score 0.0384 vs 0.0430 for always predicting the base rate. Better than chance, not good enough to predict individuals, which isn't our goal.

**Script:**
> We compared the two models with PSIS leave-one-out cross-validation, which estimates how well each model predicts occupants it hasn't seen. All Pareto-k diagnostics are below 0.7, so the estimates are reliable. The hierarchical model is ahead by 3.0 in expected log predictive density, with a standard error of 2.8. Following the course guidance, a difference below 4 is small: the two models predict equally well. The effective number of parameters is interesting: the hierarchical model has 45 year intercepts, but partial pooling makes them count as only about 11. Since both models give the same coefficients, we report the hierarchical one, because it accounts for the grouping by model year.

**If asked "Then why not pick the simpler model?"** Either is defensible since they predict the same. We keep M2 because the data really are grouped by model year, and ignoring that grouping makes the airbag uncertainty look smaller than it is. The conclusions are identical either way.

**If asked "What would a difference of 10 mean?"** Above 4, compare it with se_diff: 10 with SE 3 would be a clear preference.

**If asked "Why is the accuracy at 0.5 so useless?"** Only 4.5% die, so no occupant reaches a 50% predicted risk often enough. A lower threshold trades some false alarms for catching deaths. See backup slide 17.

**If asked "What does p_worse 0.86 mean?"** (In the loo output.) The probability that M1 is worse than M2 in elpd, from the normal approximation. With a difference this small, the course says not to rely on it.

**Sources:** Report, Section 10 (p. 7) and Table 3; Code, lines 165–193; Extra LOO metrics (backup slide 17 numbers); Course, CV-FAQ, "How to interpret the elpd difference" (the rule of 4) and "Pareto-k̂"; Course, lectures 8b and 9.

---

## 10. Results: odds ratios (1:30) · Presenter: ___

**On screen:** forest plot of odds ratios (log scale, 95% intervals), dashed line at 1:

| | OR | 95% interval |
|---|---|---|
| Seatbelt worn | 0.45 | 0.40–0.51 |
| Airbag fitted | 0.95 | 0.81–1.10 |
| 10–24 km/h | 0.62 | 0.40–0.96 |
| 25–39 km/h | 2.4 | 1.6–3.6 |
| 40–54 km/h | 7.6 | 5.1–11.5 |
| 55+ km/h | 21 | 14–32 |

Right: "Seatbelt: odds × 0.45 (0.40–0.51)"; "Airbag: × 0.95 (0.81–1.10), interval covers 1"; "Speed dominates: × 21 at 55+ km/h".

**What you need to understand:**
- **Odds ratios** are exp of the log-odds coefficients. exp(−0.79) = 0.45. The intervals are exp of the posterior 2.5% and 97.5% quantiles (exact, since exp is monotone). The point is exp of the posterior mean of the log-odds, practically the posterior median here.
- **Seatbelt:** the odds of death are about 55% lower when belted, other things equal. Interval well away from 1.
- **Airbag:** 0.95, interval 0.81–1.10, which includes 1. There's no clear association between having an airbag and dying, *once speed, belt use and model year are in the model*. That's not "airbags are useless":
  - The variable is "airbag fitted", not "airbag deployed".
  - Airbags are designed to work together with belts; our model has no interaction.
  - Airbag fitting is almost a function of model year (slide 11), so its effect is hard to separate.
  - Raw rates (3.5% vs 5.7%) look protective because airbag cars crash at lower speeds and carry more belted occupants: confounding (backup slide 16).
- **Speed:** compared with 1–9 km/h, the odds are × 2.4, × 7.6 and × 21 for the faster classes. By far the largest effect.
- **10–24 km/h below 1 (0.62):** looks like 10–24 km/h is safer than 1–9 km/h. That's an artefact of the reference class: 1–9 km/h has 686 occupants and only 3 deaths, all unbelted. Among unbelted occupants the raw rates are the same (2.8% vs 2.7%). The interval nearly touches 1 (0.40–0.96), and priorsense flags these parameters as prior-dominated. See backup slide 15.
- **Odds ratios vs probabilities:** at low risk an OR of 0.45 roughly halves the probability. At 55+ km/h unbelted (33% die) belts lower the odds by the same factor, but the probability drops to about 18%, not 15%.

**Script:**
> Now the results, as odds ratios on a log scale. One means no effect. Wearing a seatbelt multiplies the odds of dying by 0.45, so the odds are more than halved, with a 95% interval from 0.40 to 0.51. A fitted airbag multiplies them by 0.95, and the interval, from 0.81 to 1.10, includes one: once we account for speed, belt use and model year, airbag presence shows no clear effect. Speed dominates everything: at more than 55 km/h the odds of death are 21 times those in the slowest crashes. The 10-to-24 class appears slightly below one; that's an artefact of the very small slowest class, which has only three deaths, and we have a backup slide on it.

**If asked "So airbags don't work?"** We can't say that. We measure airbag *presence*, not deployment, in observational data. Airbag cars differ from others in model year, speed and belt use, and airbag fitting almost coincides with newer model years, which our year intercepts also capture. What we can say: given speed, belt use and model year, having an airbag doesn't add a clear reduction in this data.

**If asked "Is the seatbelt effect causal?"** Not proven: it's observational. People who buckle up may also drive more carefully or be different in other ways (age, for example, isn't in the model). The physical mechanism is well understood, though, so a causal effect is plausible.

**If asked "Why not report probabilities?"** We could: e.g. at 25–39 km/h with an airbag, in an average model year, the predicted death risk is about 5.5% unbelted and 2.6% belted. Odds ratios are what the model estimates directly and don't depend on the other predictors.

**If asked "How can 10–24 km/h be safer than 1–9 km/h?"** It isn't; see backup slide 15. Within unbelted occupants the raw rates are equal; the baseline class is too small to estimate well.

**Sources:** Report, Section 11 (pp. 7–8), Figure 5, and appendix Figure 7 (p. 11); Code, lines 195–250 (`posterior_summary`, `or_m2`, `mcmc_areas`); Counts for the 1–9 km/h and airbag breakdowns; backup slides 15, 16 and 18.

---

## 11. Vehicle model year (0:45) · Presenter: ___

**On screen:** posterior density of σ_year (shaded 80% / 95% areas). Right: "σ_year ≈ 0.15 (95%: 0.03–0.26)"; "Typical year shifts the odds by ~ × 1.16"; "Airbags track year: 1% of pre-1990 cars, 98% of 1995+"; "→ wider airbag interval in M2".

**What you need to understand:**
- **σ_year = 0.15:** model years differ from each other by about 0.15 on the log-odds scale (one sd), i.e. odds × exp(0.15) = 1.16. Small compared with speed or seatbelts, but the interval stays away from 0: years do differ a little.
- **Airbag ≈ model year:** in our data, 0.8% of pre-1990 cars, 41% of 1990–94 cars and 98% of 1995+ cars have an airbag. Knowing the year almost tells you whether there's an airbag. When two predictors carry the same information, the model can't separate their effects, and the uncertainty in each grows. That's why M2's airbag interval (−0.21 to 0.10) is wider than M1's (−0.18 to 0.07).
- **Partial pooling in action:** the 45 year intercepts count as 11 effective parameters (slide 9), because σ_year is small and pulls them together.

**Script:**
> What does the vehicle model year add? Its standard deviation is about 0.15 on the log-odds scale, meaning a typical model year shifts the odds of death by about 16%. Small, but not zero. More important is how it interacts with airbags: in our data only 1% of cars built before 1990 have an airbag, against 98% of cars from 1995 on. So model year and airbag carry almost the same information, and the hierarchical model gives a wider, more honest interval for the airbag effect.

**If asked "Which years are riskier?"** We didn't report the individual year intercepts; they're small shifts around 0. They can be extracted with `ranef(m2_hier)`.

**If asked "Isn't including year then hiding the airbag effect?"** Partly, yes: that's the point. Without year, the airbag coefficient could pick up anything that changed with newer cars (crumple zones, ABS, ...). With year, the remaining airbag effect is what's left after those, and the data can't pin it down.

**Note:** the 1% / 41% / 98% shares are counts for this presentation, not in the report.

**Sources:** Report, Section 11 (p. 8), Figure 6, appendix Figure 7 (σ_year row); appendix Figure 7 for the airbag intervals of both models; Counts (airbag share by model year); Code, lines 252–265.

---

## 12. Conclusions (1:00) · Presenter: ___ · stays on screen during Q&A

**On screen:** dark slide, four numbered conclusions:
1. Speed dominates: odds of death × 21 at 55+ km/h vs 1–9 km/h.
2. Seatbelts roughly halve the odds of dying (× 0.45, 95%: 0.40–0.51).
3. A fitted airbag shows no clear effect once speed, belt and model year are in (× 0.95, 0.81–1.10).
4. Observational data: associations, not causal effects. Age and impact direction not modelled.

Bottom: names, "firstname.lastname@aalto.fi", "Full report and R code: CS-E5710 project submission".

**What you need to understand:**
- The course rule: the last slide must have the summary and contact information. A "Thank you" or "Questions?" slide costs a grade point. **Don't click past this slide** during Q&A; go to a backup slide only if a question needs it, then come back.
- **Limitations to name if asked** (report Section 12.1, plus two we found):
  - Observational data: confounding by unmeasured factors (age, driving behaviour, vehicle size).
  - Few predictors: age, sex, driver/passenger, frontal impact are available but unused.
  - Rare outcome, especially at low speeds (3 deaths at 1–9 km/h).
  - Sensitivity analysis on a subsample.
  - Sampling weights not used (slide 3).
  - Seatbelt prior too narrow (slide 8).
- **Next steps:** add occupant age and frontal impact, a seatbelt × airbag interaction, a wider seatbelt prior, a prior predictive check, and sensitivity on all rows.

**Script:**
> To conclude. First, speed dominates: above 55 km/h the odds of death are about 21 times those in the slowest crashes. Second, seatbelts roughly halve the odds of dying. Third, once we account for speed, belt use and model year, a fitted airbag shows no clear effect in this data. And fourth, this is observational data, so these are associations, not causal effects, and factors like occupant age are not in the model. Thank you, we're happy to take questions.

**If asked "What would you do with more time?"** The next-steps list above. The single most useful: add occupant age, since it affects both survival and belt use.

**If asked "What did you learn?"** Translating domain knowledge into priors on the log-odds scale; that binary outcomes need calibration plots, not density overlays; that priorsense catches an overconfident prior; and that computation (26k rows) shapes what checks are practical. (Report Section 12.3.)

**Sources:** Report, Section 12 (pp. 8–9); course project page, "Project presentation" (rule about the last slide).

---

## Backup slides (Q&A only)

After the conclusions slide and a "Backup slides" divider (slide 13). Jump to one only when a question needs it; the slide numbers are in the bottom-right corner.

### Slide 14: References
- Full list of everything cited: data, Khorasani-Zavareh et al. (kinetic energy), Kallioinen et al. (priorsense), Sivula et al. (LOO SE), Vehtari et al. (PSIS-LOO), WHO.

### Slide 15: The 10–24 km/h coefficient
- Table of deaths by speed and belt use. 1–9 km/h: 0 of 580 belted died, 3 of 106 unbelted (2.8%). 10–24 km/h unbelted: 2.7%.
- **Explanation:** the reference class rests on 3 deaths, so it's poorly determined and leans on the prior; the speed coefficients are measured relative to it. Within unbelted occupants 1–9 and 10–24 are the same. The 10–24 interval nearly touches 1 (OR 0.40–0.96).
- **What we'd change:** merge 1–9 and 10–24 into one reference class, or treat speed as ordinal (brms `mo()`).
- Sources: Counts; Report, Section 11 (p. 8) mentions it without explanation.

### Slide 16: Airbags and confounding
- Death rate by speed, airbag vs no airbag: 0.7 vs 0.0, 0.8 vs 1.0, 3.1 vs 4.3, 10.9 vs 12.2, 27.5 vs 28.0%.
- Airbag cars: 77% belted vs 63%; 4% vs 7% of crashes at 55+ km/h; airbags in 1% of pre-1990 cars, 98% of 1995+.
- **Point:** the raw gap (3.5% vs 5.7%) is mostly speed and belt use; within speed classes it's small.
- Sources: Counts.

### Slide 17: Practical performance
- LOO classification, hierarchical model. Threshold 0.5: accuracy 95.5%, sensitivity 0%, balanced accuracy 50%. Threshold 0.05: accuracy 76.0%, sensitivity 77.6%, specificity 76.0%, balanced accuracy 76.8%. M1 also 76.8%.
- Brier: 0.0384 (both models) vs 0.0430 for always predicting 4.5%.
- Sources: Report, Section 10 (p. 7) for accuracy and balanced accuracy; Extra LOO metrics for sensitivity, specificity and Brier.

### Slide 18: Coefficients of both models
- Mean and 95% interval on the log-odds scale, M1 vs M2. Practically identical; only the airbag interval is wider in M2.
- Sources: Report, appendix Figure 7 (p. 11), which has the brms summaries of both models.

### Slide 19: Seatbelt prior vs posterior
- Prior Normal(−0.2, 0.2) drawn against the posterior (mean −0.79, sd 0.06, drawn as a normal).
- **Point:** the posterior is about 3 prior sds from the prior mean; the prior pulls toward −0.2, so the true effect may be slightly stronger. A wider prior wouldn't change the conclusion.
- Sources: Report, Table 2 and appendix Figure 7.

### Slide 20: Full brms summary
- The brms output for M2: estimates, intervals, R̂, bulk and tail ESS for every parameter.
- Sources: Report, appendix Figure 7 (p. 11).

### Slide 21: Calibration of M1
- Same plot for the non-hierarchical model: well calibrated, predictions up to about 35%, only 20 distinct predictions (5 speeds × 2 belts × 2 airbags).
- Sources: Report, Section 8, Figure 3a.

---

## Known slips in the report

The TAs may have read the report. If they quote one of these, acknowledge it briefly and give the correct value.

| Where | Report says | Correct |
|---|---|---|
| Section 2.3 (p. 2) | death rate "from 1% … to 27%" | 0.4% to 27.8% |
| Section 2.3 (p. 2) | at 55+ km/h, "35% for airbag vs 36% for non-airbag" | 27.5% vs 28.0% |
| Table 2, seatbelt row | "An air-bag is estimated to reduce…" | should say seatbelt |
| Table 2 caption | baseline at "1-9km/j" | km/h; and the brms intercept prior is on the centred intercept (slide 5, "If asked") |
| Section 7 (p. 4) | ESS "well exceeding 2,000 for all parameters" | tail ESS of σ_year is 1,583 |
| Figure 3 caption (p. 6) | "Prior predictive check" | posterior predictive check |
| Calibration plot titles | "(subset)" | the code uses all 26,216 rows |
| Section 12.1 (p. 8) | "only 3% of all accidents resulting in fatality" | 4.5% |
