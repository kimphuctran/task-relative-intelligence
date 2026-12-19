'use strict';

const model = {
  title: 'Federated product passports',
  area: 'Industrial AI',
  question: 'Can four mills predict the carbon factor at a fifth?',
  description: 'Four textile mills jointly learn a carbon factor for dyeing. A new mill uses a different process. Compare the prediction interval from the four partners with one recalibrated on local batches before using a passport entry.',
  reference: 'A shared model can give a plausible estimate yet miss the variation at a new supplier. This synthetic exercise separates federated training from local uncertainty checks for a digital product passport.',
  controls: [
    ['Mill differences', '%', 0, 30, 2, 12],
    ['New mill shift', '%', -40, 60, 2, 28],
    ['Target coverage', '%', 80, 95, 1, 90],
    ['Local calibration lots', '', 0, 160, 20, 0]
  ],
  presets: [
    ['New process', [12, 28, 90, 0]],
    ['Local recalibration', [12, 28, 90, 120]],
    ['Similar process', [12, 0, 90, 0]]
  ],
  chart: 'Carbon factors for 40 new dye lots',
  x: 'Held-out lot number',
  y: 'kg CO₂e / kg fabric',
  formula: 'w = Σ nᵢwᵢ / Σ nᵢ    ·    Interval = 2 × exp(w ± q)',
  notes: [
    'Each mill fits a mean log ratio wᵢ relative to a fictional factor of 2. One averaging round weights these means by 30, 40, 50 and 60 training lots. Their underlying factors differ from 2 by −d, −d/3, d/3 and d, where d is the mill differences setting. The new mill shift is also relative to 2. All lots have simulated log noise with standard deviation 0.08.',
    'Rank the absolute log errors on 40 separate lots per partner, or on local calibration lots if available. The radius q is the error at ascending rank ceil((N + 1) × target fraction) among N errors. Coverage on the 40 test lots is descriptive. Transfer to another mill can violate exchangeability. The interval covers one process factor and cannot certify a footprint or the underlying records.'
  ],
  exercise: 'Pin the new process and try 120 local calibration lots. Does the shared estimate change? Compare the number of missed lots and the width of the interval.',
  run([differences, shift, target, localCount]) {
    // Separate, fixed streams keep test lots paired across all experiments.
    // The local calibration sample is a prefix of its own stream.
    function sample(seed, count, offset) {
      let state = seed;
      function draw() {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        return (state + 0.5) / 4294967296;
      }
      return Array.from({length: count}, () => {
        const z = Math.sqrt(-2 * Math.log(draw())) * Math.cos(2 * Math.PI * draw());
        return Math.log1p(offset / 100) + 0.08 * z;
      });
    }
    const sum = xs => xs.reduce((a, b) => a + b, 0);
    const sites = [-1, -1 / 3, 1 / 3, 1].map((scale, i) => {
      const n = 30 + 10 * i;
      const offset = differences * scale;
      const localMean = sum(sample(4185 + 7919 * i, n, offset)) / n;
      return {n, localMean, offset};
    });
    const w = sum(sites.map(s => s.n * s.localMean)) / sum(sites.map(s => s.n));
    const estimate = 2 * Math.exp(w);
    const pooled = sites.flatMap((s, i) => sample(52000 + 3203 * i, 40, s.offset));
    const local = sample(132653, localCount, shift);
    const test = sample(81331, 40, shift).map(logFactor => 2 * Math.exp(logFactor));
    function interval(calibration) {
      const scores = calibration.map(x => Math.abs(x - w)).sort((a, b) => a - b);
      const rank = Math.ceil((scores.length + 1) * target / 100);
      const q = scores[rank - 1];
      const low = 2 * Math.exp(w - q);
      const high = 2 * Math.exp(w + q);
      const hits = test.filter(value => value >= low && value <= high).length;
      return {low, high, hits, coverage: 100 * hits / test.length};
    }
    const shared = interval(pooled);
    const useLocal = localCount > 0;
    const run = useLocal ? interval(local) : shared;
    const verdict = !useLocal
      ? (run.coverage < target ? 'The pooled interval misses the new mill’s target' : 'The pooled interval meets the target in this sample')
      : (run.coverage < target ? 'Local calibration still falls short in this sample' : 'Local calibration meets the target in this sample');
    const width = (run.high - run.low).toFixed(2);
    return {
      metrics: [
        ['Shared estimate', estimate.toFixed(2), 'kg CO₂e per kg of dyed fabric'],
        ['Prediction interval', run.low.toFixed(2) + '–' + run.high.toFixed(2), useLocal ? 'Local calibration' : 'Pooled calibration'],
        ['Test coverage', run.coverage + '%', run.hits + ' of 40 lots within bounds']
      ],
      verdict,
      detail: useLocal
        ? 'The pooled interval covers ' + shared.hits + ' lots. The local interval covers ' + run.hits + ' and spans ' + width + ' kg CO₂e per kg. Recalibration changes the bounds while the shared estimate stays fixed.'
        : 'The pooled interval spans ' + width + ' kg CO₂e per kg and misses ' + (40 - run.hits) + ' of 40 lots. Check local evidence and the process unit before relying on the passport entry.',
      labels: test.map((_, i) => i + 1),
      lines: [
        ['Observed factor', test],
        ['Lower bound', test.map(() => run.low)],
        ['Upper bound', test.map(() => run.high)]
      ]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
