# Glossary

Terms used in the presentation, as they apply to our project. Read this before `prep.md`.

| Term | Meaning in our project |
|---|---|
| **Odds** | p / (1 − p). A 4.5% death probability is odds of 0.047, about 1 to 21. |
| **Log-odds, logit** | log(p / (1 − p)). Logistic regression is linear on this scale. logit(0.03) ≈ −3.5, which is why our intercept prior is centred at −3.5. |
| **Probit** | An alternative link for binary outcomes: p = Φ(linear predictor), where Φ is the standard normal CDF. Same S-shape as the logistic curve, slightly thinner tails. Coefficients are about 1/1.6 of the logit ones, and they have no odds-ratio reading. We use logit. |
| **Odds ratio (OR)** | exp(coefficient). How much a predictor multiplies the odds. OR 0.45 = the odds become 45% of what they were. For rare outcomes an OR is close to a ratio of probabilities; for common ones (30% deaths at 55+ km/h) it is not. |
| **Bernoulli logistic regression** | Each occupant either died (y = 1) or not (y = 0). y_i ~ Bernoulli(p_i), and logit(p_i) is a linear sum of the predictors. |
| **dvcat** | The speed variable: 5 classes, 1–9, 10–24, 25–39, 40–54, 55+ km/h. 1–9 km/h is the reference, so each speed coefficient compares a class with 1–9 km/h. |
| **Baseline** | The occupant the intercept describes: 1–9 km/h, unbelted, no airbag (and, in M2, an average model year). |
| **Prior / likelihood / posterior** | Prior: what we believed before seeing data. Likelihood: how probable the data are for given parameters. Posterior ∝ prior × likelihood: what we believe after. |
| **Weakly informative prior** | A prior that rules out absurd values but lets the data decide within a sensible range. |
| **Hierarchical model, varying intercept** | M2 gives each vehicle model year its own intercept shift α_year, drawn from Normal(0, σ_year). σ_year is learned from the data. |
| **Partial pooling** | The middle ground between one shared intercept (complete pooling) and 45 independent ones (no pooling). Years with few crashes are pulled toward the overall mean. |
| **σ_year** | Standard deviation of the model-year shifts on the log-odds scale. Small σ_year = model years differ little. |
| **HMC / NUTS** | Hamiltonian Monte Carlo, the MCMC algorithm Stan uses. NUTS (No-U-Turn Sampler) chooses the trajectory length automatically. |
| **Chain, warm-up, draws** | 4 independent chains × 3,000 iterations; the first 1,000 of each are warm-up (tuning, discarded). 4 × 2,000 = 8,000 posterior draws. |
| **R̂ (R-hat)** | Compares between-chain and within-chain variation. 1.00 means the chains agree. The course's threshold: below 1.01. |
| **ESS (bulk / tail)** | Effective sample size: how many independent draws the correlated MCMC draws are worth. Bulk: for means and medians. Tail: for the 5% and 95% quantiles. |
| **Divergent transition** | HMC hit a region of the posterior so curved that the simulation broke down. Divergences mean the results may be biased. We had none. |
| **adapt_delta** | Target acceptance rate during warm-up. Raising it (0.95 instead of 0.8) makes smaller steps, which avoids divergences at some speed cost. |
| **Posterior predictive check (PPC)** | Compare the model's predictions with the observed data to find misfit. |
| **Calibration plot, PAV** | For a binary outcome: plot predicted probability (x) against the observed frequency of the event among occupants with that prediction (y). PAV (pool-adjacent-violators) fits a monotone step curve to estimate y. A calibrated model follows the diagonal. |
| **Consistency band** | The blue band in the calibration plot: where the red curve would fall 90% of the time if the model were perfectly calibrated (made by resampling outcomes from the model's own predictions). |
| **Power-scaling sensitivity (priorsense)** | Raise the prior (or the likelihood) to a power α between 0.8 and 1.25, and measure how much the posterior moves. Done with importance sampling, without refitting. |
| **Prior-data conflict** | priorsense flags this when the posterior is sensitive to both the prior and the likelihood: the prior and the data point in different directions. |
| **LOO-CV** | Leave-one-out cross-validation: how well the model predicts each observation when that observation is left out of the fit. |
| **PSIS** | Pareto-smoothed importance sampling: computes LOO from a single fit, without refitting 26,216 times. |
| **Pareto k̂** | Diagnostic of PSIS for each observation. Below 0.7 = the LOO estimate for that point is reliable. All of ours are. |
| **elpd_loo** | Expected log predictive density: the sum over observations of log p(y_i given all other data). Higher is better. |
| **elpd_diff, se_diff** | Difference in elpd between two models and its standard error. Course rule: a difference below 4 is small. |
| **p_loo** | Effective number of parameters. Close to the real count for simple models; smaller when partial pooling shrinks parameters. |
| **95% interval** | The central 95% posterior (credible) interval: we are 95% sure, given model and data, that the parameter lies in it. |
| **Sensitivity / specificity / balanced accuracy** | Sensitivity: share of deaths predicted as deaths. Specificity: share of survivors predicted as survivors. Balanced accuracy: their mean. 50% = no better than chance. |
| **Brier score** | Mean squared difference between predicted probability and outcome (0/1). Lower is better. |
| **Confounding** | A third variable affects both a predictor and the outcome and mixes their effects together. Example: cars with airbags also crash at lower speeds and carry more belted occupants. |
| **Observational data** | Nobody assigned seatbelts or airbags at random, so we estimate associations, not causal effects. |
