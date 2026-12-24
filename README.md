# Task-relative intelligence

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## When do two inspectors beat the fallback under a change in conditions?

Two vision models have the same error rate on a reference line. Inspect the same items with both models to learn how often just one is wrong. Can a fair coin choose between them on a new line at lower cost than manual review?

[Run this lab](https://kimphuctran.github.io/task-relative-intelligence/) · [Download the standalone lab](https://github.com/kimphuctran/task-relative-intelligence/raw/refs/heads/master/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*Robust expert selection under dependence uncertainty*  
Kim Phuc Tran · **Under review**

[![Worst expected cost as the target line changes in the interactive lab](preview.webp)](https://kimphuctran.github.io/task-relative-intelligence/)

### Research origins

The statistical foundations date to work on process monitoring and measurement error that began in **2014**. Here the crucial observation is whether two inspectors make mistakes on the same items.

An earlier version was titled *Task-Relative Intelligence: Dependence Uncertainty, Robust Coverage and Verification Limits*. The [research implementation](https://github.com/kimphuctran/robust-expert-selection) includes the broader comparison of expert selection methods.

## A first experiment

Start with the paired example. Keep the error and disagreement rates fixed and reduce the audit to 50 items. Which side of the manual review line does the selected policy reach?

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Disagreement floor | Break-even shift | Paired worst cost | Interpretation |
|---|---:|---:|---:|---|
| Pairs add value | 26.13% | 0.462 | 45.93 | Only the paired evidence establishes a gain |
| Small shift | 26.13% | 0.462 | 33.39 | One model already beats manual review |
| Overlapping errors | 0.13% | 0.264 | 55.87 | Manual review can match or beat the pair |

At 0.36 nats, the worst cost per 100 is 45.93 with paired evidence and 55.90 using error rates alone. Manual review costs 50. The audit limits how often both models fail together.

## Research question and assumptions

Task-relative intelligence relates a policy’s competence to the decision at hand. This example isolates how paired evidence about common errors changes the shifts a fixed policy can withstand.

```text
d = max(0, d̂ − √(ln 20 / (2n)))   ·   ρ* = −ln[d + 2√((p − d/2)(1 − p − d/2))]
```

| Input | Range | Initial value |
|---|---:|---:|
| Error per model | 15–40 % | 18 % |
| Observed disagreement | 0–30 % | 30 % |
| Paired items | 50–3000  | 1000  |
| Shift budget | 0–0.6 nats | 0.36 nats |

Each model has known reference error p. A mistake costs one point and manual review costs half a point per item. The paired audit records the fraction d̂ of items where exactly one model errs. The one-sided 95% Hoeffding bound d assumes n independent reference items and a sample size fixed in advance.

The target may change the joint error distribution within the specified Kullback–Leibler budget from a possible reference distribution. The most adverse pairing uses the smallest allowed disagreement. At ρ* the fair random choice can first cost as much as review. Separate audits allow d = 0. These synthetic calculations concern a single task.

The numbers describe synthetic scenarios. This interactive example illustrates a research question. It provides no empirical estimates or evidence of real-world effectiveness.

## Run and verify

Save `index.html` and open it in a browser. All computations and exports run locally. No installation, account, internet connection or data upload is required after download.

With Node.js 18 or later, run the model checks and a sweep over the three presets and 81 combinations of control settings.

```bash
node model.test.js
node scenarios.test.js
```

The standalone page embeds the same calculation as `model.js`. After editing the model, use `node sync.js` to refresh the embedded copy. The README table and screenshot reflect the original settings.

[Explore the research software collection](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Related experiments in this repository

- [Federated product passports](https://kimphuctran.github.io/task-relative-intelligence/experiments/federated-product-passports/) · Can four mills predict the carbon factor at a fifth? [Source and assumptions](https://github.com/kimphuctran/task-relative-intelligence/tree/master/experiments/federated-product-passports)  
  Related manuscript · [*Transferring textile process impact factors between suppliers for use in digital product passports*](https://github.com/kimphuctran/task-relative-intelligence/tree/master/experiments/federated-product-passports#related-manuscript)  
  Kim Duc Tran, Xianyi Zeng, Xuemei Ding and Kim Phuc Tran

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)
