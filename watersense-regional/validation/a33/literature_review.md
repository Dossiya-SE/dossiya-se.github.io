# WaterSense ONE | A33 scientific evidence review
25 December 2026 • Seven publications • Targeted review, not a systematic search or patent clearance

## Research question
For buildings with intermittent supply and storage, when does a further observation change a repair decision enough to cover its acquisition cost while preserving service?

## Evidence and engineering implications

1. Jain, Kim & Subramanian (2026). [Assessing geographic variations in household water disruptions across 30,109 communities in India in 2021](https://doi.org/10.1371/journal.pwat.0000334). PLOS Water. Results and methods. Among 578,062 households the weighted prevalence of a disruption lasting at least 24 hours in the previous two weeks was 18.7% (95% CI 18.6–18.8%). Use for context only. It estimates neither building losses nor willingness to pay. Stratify pilot sites by recorded supply continuity.

2. Meyer et al. (2023). [Learning from intermittent water supply schedules](https://doi.org/10.1016/j.scitotenv.2023.164393). Science of the Total Environment 892, 164393. Abstract and highlights. The studied Bengaluru schedules implied four times the storage requirement of Delhi’s. This is schedule-derived, not a tank-sizing prescription. Test the same inlet reading during legitimate refill and during overflow. Measure initial and final stocks.

3. AL-Washali et al. (2020). [Assessment of water losses in distribution networks](https://doi.org/10.1016/j.resconrec.2019.104515). Resources, Conservation and Recycling 152, 104515. Review and application sections. Estimates of real versus apparent loss depend on the assessment method and can alter intervention priorities. Low estimated uncertainty alone does not guarantee accuracy. Cross-check the residual against separate collection and inspect meter error before identifying a cause. Distribution-network findings need building-scale testing.

4. Steffelbauer et al. (2014). [Sensor placement and leakage localization considering demand uncertainties](https://doi.org/10.1016/j.proeng.2014.11.242). Procedia Engineering 89. Methods and abstract. The authors propagated hydraulic uncertainty in pressure-sensor placement on two systems. A33 should vary legitimate demand and instrument error separately. Include no-fault demand spikes and distinguish loss detection from correct zone identification. Transfer to building tanks is a hypothesis.

5. López & Alfonso (2022). [Methodology to Optimally Place Pressure Sensors for Leak Detection in Water Distribution Systems Using Value of Information](https://doi.org/10.1061/(ASCE)WR.1943-5452.0001578). Journal of Water Resources Planning and Management 148(8). Publisher metadata and abstract excerpts only. Direct prior work connects sensor placement to the consequences of a leak intervention. Do not claim the first application of information value to water leakage. Compare the proposed sequential building workflow with fixed sensing and direct inspection. No numerical performance borrowed.

6. Rothery et al. (2020). [Value of Information Analytical Methods, Report 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC7373630/). Value in Health. Methods on partial and sample information. A methodological transfer from health economics. Compare the best expected action after a noisy observation with the best action now. Subtract the one-time acquisition cost once. Perfect knowledge of loss rate bounds the value of a test informative only about that rate. This paper supplies no Indian tariff, prior or equipment cost.

7. [Value of Information under Imprecise Probabilities](https://arxiv.org/abs/2607.06570) (2026). Preprint, especially section 2. A range of values computed separately under different probability laws answers a different question from optimizing a common policy under ambiguity. Report both the chosen probability family and the rule for acting. Do not extrapolate three sampled values to all mixtures.

## Implications for the existing calculation
The adjacent value_of_information.py assumes confirmed overflow, ten identical annual events, five years, 8% real discount, persistent rate 45–75 L/h and independent uniform test error ±5 L/h. The test measures rate directly. The original three ±5 L volume bounds are a separate part of the model.

At 15 hours saved, a ₹30 test yields conditional expected net values of +₹8.49, +₹9.35 and −₹20.96 for lower-weighted, uniform and higher-weighted rate distributions respectively. These are model outputs. The ₹9.04–₹39.35 range covers three priors only. Use unrounded values for decisions. Each calculation permits its own prior-specific action before and after observing the test.

## Next comparative experiment
Freeze service limits and the allowed action set. Use pilot data to estimate error, recurrence, actual isolation delays and complete acquisition cost. Include existing meter plus inspection, fixed readings and sequential readings. Blind the reference team to recommendations. On held-out matched episodes report total cost, abstentions, false interventions, time to isolation, water loss, unmet demand and final storage. Retain unresolved cases. Predefine how a common measurement policy handles conflicting priors. Assess transfer to new buildings separately.

## Suggested competition wording
WaterSense ONE investigates when a building manager should collect another measurement before committing to a repair. Earlier research connects sensor placement with the value of information in water networks. Our proposed application brings this question to buildings with intermittent supply and storage, where refilling can resemble water loss. We compare the cost of gathering evidence with the consequences of acting on it. Independent tests will establish whether this approach improves decisions at equivalent service.
