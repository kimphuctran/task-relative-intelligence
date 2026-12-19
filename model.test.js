const assert = require('node:assert/strict');
const model = require('./model.js');
const run = values => model.run(values);
const sample = model.presets.map(([, v]) => run(v));
assert.equal(new Set(sample.map(r => r.verdict)).size, 3);
assert.deepEqual(sample[0].metrics.map(x => x[1]), ['26.13%', '0.462', '45.93']);
assert.ok(sample[0].lines[1][1][36] > 50);
assert.ok(sample[0].lines[0][1][36] < 50);
assert.ok(run([18,30,50,0.36]).lines[0][1][36] > 50);
assert.deepEqual(run([21,0,500,0.3]).lines[0][1], run([21,0,500,0.3]).lines[1][1]);
// For fully overlapping errors the dual also solves the binary KL equation.
for (const p of [15,18,30,40]) {
  const x = p / 100;
  const r = run([p,0,50,0.3]);
  const threshold = -Math.log(2 * Math.sqrt(x * (1 - x)));
  assert.equal(r.metrics[1][1], threshold.toFixed(3));
  for (let i=1;i<r.labels.length;i++) {
    const z = r.lines[1][1][i]/100;
    const kl = z*Math.log(z/x)+(1-z)*Math.log((1-z)/(1-x));
    assert.ok(Math.abs(kl - r.labels[i]) < 1e-10);
  }
}
for(const p of [15,18,40]) for(const q of [0,4,30])
for(const n of [50,1000,3000]) for(const k of [0,0.36,0.6]) {
  const r = run([p,q,n,k]);
  const [paired, separate, fallback] = r.lines.map(s=>s[1]);
  assert.ok(Math.abs(paired[0]-p)<1e-9);
  assert.equal(r.metrics[2][1],paired[Math.round(k*100)].toFixed(2));
  assert.ok(r.detail.length<=205);
  for(let i=0;i<r.labels.length;i++){
    assert.ok(paired[i] >= 0 && paired[i] <= separate[i]+1e-9 && separate[i] <= 100);
    assert.ok(i === 0 || paired[i] >= paired[i-1]);
    assert.equal(fallback[i],50);
  }
}
console.log('Paired audits, binary KL, boundary settings and shift curves passed.');
