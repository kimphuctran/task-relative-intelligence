const model = {
  title: 'Task-relative intelligence',
  area: 'Decision theory',
  question: 'When do two inspectors beat the fallback under a change in conditions?',
  description: 'Two vision models have the same error rate on a reference line. Inspect the same items with both models to learn how often just one is wrong. Can a fair coin choose between them on a new line at lower cost than manual review?',
  reference: 'Task-relative intelligence relates a policy’s competence to the decision at hand. This example isolates how paired evidence about common errors changes the shifts a fixed policy can withstand.',
  controls: [
    ['Error per model', '%', 15, 40, 1, 18],
    ['Observed disagreement', '%', 0, 30, 2, 30],
    ['Paired items', '', 50, 3000, 50, 1000],
    ['Shift budget', 'nats', 0, 0.6, 0.01, 0.36]
  ],
  presets: [
    ['Pairs add value', [18, 30, 1000, 0.36]],
    ['Small shift', [18, 30, 1000, 0.12]],
    ['Overlapping errors', [18, 4, 1000, 0.36]]
  ],
  chart: 'Worst expected cost as the target line changes',
  x: 'KL shift budget (nats)',
  y: 'Points per 100 items',
  formula: 'd = max(0, d̂ − √(ln 20 / (2n)))   ·   ρ* = −ln[d + 2√((p − d/2)(1 − p − d/2))]',
  notes: [
    'Each model has known reference error p. A mistake costs one point and manual review costs half a point per item. The paired audit records the fraction d̂ of items where exactly one model errs. The one-sided 95% Hoeffding bound d assumes n independent reference items and a sample size fixed in advance.',
    'The target may change the joint error distribution within the specified Kullback–Leibler budget from a possible reference distribution. The most adverse pairing uses the smallest allowed disagreement. At ρ* the fair random choice can first cost as much as review. Separate audits allow d = 0. These synthetic calculations concern a single task.'
  ],
  exercise: 'Start with the paired example. Keep the error and disagreement rates fixed and reduce the audit to 50 items. Which side of the manual review line does the selected policy reach?',
  run([error, observed, count, budget]) {
    const p = error / 100;
    const d = Math.max(0, observed / 100 - Math.sqrt(Math.log(20) / (2 * count)));
    const critical = q => -Math.log(q + 2 * Math.sqrt((p - q / 2) * (1 - p - q / 2)));
    // For given disagreement q, the conditional loss of a fair random route
    // has support 0, 1/2, 1. Its exponential moment decreases with q, so
    // the smallest feasible q gives the largest KL-robust expected cost.
    function worst(q, radius) {
      if (radius === 0) return 100 * p;
      const a = 1 - p - q / 2;
      const b = p - q / 2;
      if (radius >= -Math.log(b)) return 100;
      // Subtract 1 from each loss before exponentiation for stability.
      function tilt(t) {
        const half = q * Math.exp(-t / 2);
        const z = a * Math.exp(-t) + half + b;
        const mean = (half / 2 + b) / z;
        return {mean, kl: t * (mean - 1) - Math.log(z)};
      }
      let lo = 0, hi = 1;
      while (tilt(hi).kl < radius) hi *= 2;
      for (let i = 0; i < 53; ++i) {
        const mid = (lo + hi) / 2;
        if (tilt(mid).kl < radius) lo = mid;
        else hi = mid;
      }
      return 100 * tilt((lo + hi) / 2).mean;
    }
    const labels = Array.from({length: 61}, (_, i) => i / 100);
    const paired = worst(d, budget);
    const separate = worst(0, budget);
    const threshold = critical(d);
    const certified = budget < threshold;
    const single = budget < critical(0);
    return {
      metrics: [
        ['Disagreement floor', (100 * d).toFixed(2) + '%', '95% lower bound on reference mismatch'],
        ['Break-even shift', threshold.toFixed(3), 'Nats at the manual review boundary'],
        ['Paired worst cost', paired.toFixed(2), 'Points per 100 at the selected shift']
      ],
      verdict: single ? 'One model already beats manual review' :
        certified ? 'Only the paired evidence establishes a gain' :
          'Manual review can match or beat the pair',
      detail: 'At ' + budget.toFixed(2) + ' nats, the worst cost per 100 is ' +
        paired.toFixed(2) + ' with paired evidence and ' + separate.toFixed(2) +
        ' using error rates alone. Manual review costs 50. ' +
        (d === 0 ? 'The audit cannot rule out identical errors.' : 'The audit limits how often both models fail together.'),
      labels,
      lines: [
        ['Paired audit', labels.map(r => worst(d, r))],
        ['Separate audits', labels.map(r => worst(0, r))],
        ['Manual review', labels.map(() => 50)]
      ]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
