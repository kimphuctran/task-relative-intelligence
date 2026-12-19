'use strict';

const model = require('./model.js');
const assert = require('node:assert/strict');

const [pooled, local, similar] = model.presets.map(([, p]) => model.run(p));
assert.deepEqual(pooled.metrics.map(v => v[1]), ['2.05', '1.65–2.54', '52.5%']);
assert.deepEqual(local.metrics.map(v => v[1]), ['2.05', '1.50–2.79', '92.5%']);
assert.equal(similar.metrics[2][1], '95%');

// Recalibration must never change training or the test lots.
assert.deepEqual(local.metrics[0], pooled.metrics[0]);
assert.deepEqual(local.lines[0], pooled.lines[0]);
// An unseen mill's shift must not change the pooled calibration interval.
assert.deepEqual(pooled.lines.slice(1), similar.lines.slice(1));
pooled.lines[0][1].forEach((value, i) => {
  assert.ok(Math.abs(value / similar.lines[0][1][i] - 1.28) < 1e-12);
});

for (const d of [0, 12, 30]) {
  for (const shift of [-40, 0, 28, 60]) {
    for (const count of [0, 20, 120, 160]) {
      let lastWidth = 0;
      for (let target = 80; target <= 95; target++) {
        const r = model.run([d, shift, target, count]);
        const [xs, lo, hi] = r.lines.map(series => series[1]);
        assert.equal(xs.length, 40);
        assert.ok(xs.every(x => Number.isFinite(x) && x > 0));
        assert.ok(lo.every(x => x === lo[0] && x > 0));
        assert.ok(hi.every(x => x === hi[0] && x > lo[0]));
        const width = hi[0] - lo[0];
        assert.ok(width >= lastWidth);
        lastWidth = width;
        // An interval symmetric in log space has the estimate as geometric centre.
        assert.equal(Math.sqrt(lo[0] * hi[0]).toFixed(2), r.metrics[0][1]);
        const hits = xs.filter(x => x >= lo[0] && x <= hi[0]).length;
        assert.equal(r.metrics[2][1], (100 * hits / 40) + '%');
        assert.ok(r.detail.length <= 205 && r.verdict.length <= 58);
      }
    }
  }
}
