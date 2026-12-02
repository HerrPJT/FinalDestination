# Presentation script, abridged

The talking points of `prep.md`, one short list per slide, for a quick check of who says what. The full script, the concepts behind each slide, the Q&A answers and the sources are in `prep.md`. Keep the two in sync.

About 11:30 in total (limit 15:00). If behind, shorten slides 6 and 11 first.

## 1. Title (0:15) · Presenter: ___
- We're Rory, Pedro and Víctor.
- Answer in the title: speed and seatbelts, much more than airbag presence.

## 2. Research question (0:45) · Presenter: ___
- 20–50 million injured or killed on roads every year.
- Question: given a crash, how much do a seatbelt and an airbag change the odds of dying, at the same speed?
- We follow the course workflow: data, models + priors, fitting, checks, LOO, results.

## 3. Data (1:00) · Presenter: ___
- US NASS crash data 1997–2002, front-seat occupants. 26,216 after dropping 1 row without model year.
- 1,180 died: 4.5%. Rare outcome.
- Raw rates: death rises steeply with speed; belted die less at every speed.
- Slowest class: only 3 deaths in 686. Matters later.

## 4. Models (1:15) · Presenter: ___
- Bernoulli outcome, logit link.
- M1: intercept + seatbelt + airbag + 4 speed classes vs 1–9 km/h.
- M2: adds an intercept per vehicle model year, from Normal(0, σ_year); σ_year learned.
- Partial pooling: years with few crashes borrow strength.
- brms / Stan NUTS, 4 chains × 2,000 draws after warm-up.

## 5. Priors (1:00) · Presenter: ___
- Baseline (slow, unbelted, no airbag): about 3% die → −3.5 on log-odds.
- Speed: kinetic energy ∝ v², so 4 / 9 / 16 / 25% across classes.
- Restraints: modest protection, seatbelt odds × 0.82, airbag × 0.90; tight so harm is unlikely.
- σ_year: weakly informative half-normal.

## 6. Convergence (0:45) · Presenter: ___
- Trace plots: 4 chains overlap, no trends.
- R̂ = 1.00 everywhere; ESS > 2,000 bulk, > 1,500 tail; 0 divergences. Both models.

## 7. Calibration (1:00) · Presenter: ___
- Binary outcome: density overlays don't work, so a calibration plot (course recommendation).
- x: predicted risk. y: observed death rate (red, PAV). Diagonal = perfect.
- Blue band: where a calibrated model would fall by chance.
- Red follows the diagonal, inside the band. Most predictions < 5%. M1 looks the same.

## 8. Sensitivity (1:00) · Presenter: ___
- priorsense: power-scale the prior and the likelihood, see if the posterior moves.
- Airbag, σ_year: not flagged.
- Intercept, speed: prior-sensitive (3 deaths in the slowest class).
- Seatbelt: prior-data conflict. Prior −0.2, data −0.79: the data overrule our cautious prior, so the true effect is if anything stronger.
- Caveat: likelihood part on a 4,000-row subsample.

## 9. Model comparison (1:15) · Presenter: ___
- PSIS-LOO: predictive performance on unseen occupants. All Pareto k̂ < 0.7.
- elpd_diff −3.0 (SE 2.8). Below 4 = small: same predictive performance.
- p_loo: 45 year intercepts count as about 11 (partial pooling).
- Same coefficients; we report M2 because it accounts for model year.

## 10. Results: odds ratios (1:30) · Presenter: ___
- Log scale, 1 = no effect.
- Seatbelt × 0.45 (0.40–0.51): odds more than halved.
- Airbag × 0.95 (0.81–1.10): includes 1, no clear effect given speed, belt, year.
- Speed dominates: × 21 above 55 km/h.
- 10–24 below 1: artefact of the tiny slowest class (backup slide 15).

## 11. Vehicle model year (0:45) · Presenter: ___
- σ_year ≈ 0.15: a typical year shifts the odds by ~16%. Small, not zero.
- Airbags track year: 1% of pre-1990 cars, 98% of 1995+.
- So year and airbag overlap, and M2 gives a wider, more honest airbag interval.

## 12. Conclusions (1:00) · Presenter: ___
- Speed dominates: × 21 at 55+ km/h.
- Seatbelts roughly halve the odds.
- Fitted airbag: no clear effect once speed, belt, year are in.
- Observational: associations, not causes; age not modelled.
- Thank you, happy to take questions. **Stay on this slide during Q&A.**

## Backup slides (Q&A only)
After the conclusions slide and a "Backup slides" divider (slide 13).
- **Slide 14. References.**
- **Slide 15. 10–24 km/h coefficient:** 1–9 km/h has 3 deaths, all unbelted; same raw rate as 10–24 among unbelted.
- **Slide 16. Airbags:** within speed classes the gap is small; airbag cars are slower, more belted, newer.
- **Slide 17. Practical performance:** balanced accuracy 50% at 0.5, 76.8% at 0.05; Brier 0.0384 vs 0.0430.
- **Slide 18. Coefficients:** M1 and M2 practically identical.
- **Slide 19. Seatbelt prior vs posterior:** posterior 3 prior sds away.
- **Slide 20. Full brms summary of M2.**
- **Slide 21. Calibration of M1.**
