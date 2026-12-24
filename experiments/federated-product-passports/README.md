# Federated product passports

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

Kim Duc Tran · Xianyi Zeng · Xuemei Ding · [Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran)

## Can four mills predict the carbon factor at a fifth?

Four textile mills jointly learn a carbon factor for dyeing. A new mill uses a different process. Compare the prediction interval from the four partners with one recalibrated on local batches before using a passport entry.

[Run this lab](https://kimphuctran.github.io/task-relative-intelligence/experiments/federated-product-passports/) · [Download the standalone lab](https://github.com/kimphuctran/task-relative-intelligence/raw/refs/heads/master/experiments/federated-product-passports/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*Transferring textile process impact factors between suppliers for use in digital product passports*  
Kim Duc Tran, Xianyi Zeng, Xuemei Ding and Kim Phuc Tran · **Under review**

[![Carbon factors for 40 new dye lots in the interactive lab](preview.webp)](https://kimphuctran.github.io/task-relative-intelligence/experiments/federated-product-passports/)

### Research origins

In **2020**, Kim Phuc Tran began leading a federated learning project in healthcare and joined the Tex-CARE Chair on circular fashion. The study brings these two research areas together by asking how a textile supplier can check the uncertainty of an environmental estimate learned at other mills.

The earlier manuscript was titled *FedLCA-DPP: Federated environmental-factor estimation with calibrated uncertainty and tamper-evident evidence for textile digital product passports*.

## A first experiment

Pin the new process and try 120 local calibration lots. Does the shared estimate change? Compare the number of missed lots and the width of the interval.

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Shared estimate | Prediction interval | Test coverage | Interpretation |
|---|---:|---:|---:|---|
| New process | 2.05 | 1.65–2.54 | 52.5% | The pooled interval misses the new mill’s target |
| Local recalibration | 2.05 | 1.50–2.79 | 92.5% | Local calibration meets the target in this sample |
| Similar process | 2.05 | 1.65–2.54 | 95% | The pooled interval meets the target in this sample |

The pooled interval spans 0.89 kg CO₂e per kg and misses 19 of 40 lots. Check local evidence and the process unit before relying on the passport entry.

## Research question and assumptions

The mills and batches in this example are synthetic. The results describe the example only.

A shared model can give a plausible estimate yet miss the variation at a new supplier. This synthetic exercise separates federated training from local uncertainty checks for a digital product passport.

```text
w = Σ nᵢwᵢ / Σ nᵢ    ·    Interval = 2 × exp(w ± q)
```

| Input | Range | Initial value |
|---|---:|---:|
| Mill differences | 0–30 % | 12 % |
| New mill shift | -40–60 % | 28 % |
| Target coverage | 80–95 % | 90 % |
| Local calibration lots | 0–160  | 0  |

Each mill fits a mean log ratio wᵢ relative to a fictional factor of 2. One averaging round weights these means by 30, 40, 50 and 60 training lots. Their underlying factors differ from 2 by −d, −d/3, d/3 and d, where d is the mill differences setting. The new mill shift is also relative to 2. All lots have simulated log noise with standard deviation 0.08.

Rank the absolute log errors on 40 separate lots per partner, or on local calibration lots if available. The radius q is the error at ascending rank ceil((N + 1) × target fraction) among N errors. Coverage on the 40 test lots is descriptive. Transfer to another mill can violate exchangeability. The interval covers one process factor and cannot certify a footprint or the underlying records.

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

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)
