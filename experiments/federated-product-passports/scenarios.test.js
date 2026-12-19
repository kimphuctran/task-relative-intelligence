'use strict';
const check=require('node:assert/strict');
const m=require('./model.js');
check.equal(m.controls.length,4);
check.equal(m.presets.length,3);
check.deepEqual(m.presets[0][1],m.controls.map(c=>c[5]));
let count=0;
function test(values){
  const res=m.run([...values]);
  check.deepEqual(res,m.run([...values]));
  check.equal(res.metrics.length,3);
  check.ok(res.verdict&&res.detail&&res.labels.length>=6);
  check.ok(res.labels.every((v,i)=>Number.isFinite(v)&&(!i||v>res.labels[i-1])));
  check.ok(res.lines.length>=2&&res.lines.length<=3);
  for (const [label,ys] of res.lines) {
    check.ok(label&&ys.length===res.labels.length&&ys.every(Number.isFinite));
  }
  check.ok(!/NaN|undefined|Infinity/.test(JSON.stringify(res)));
  count++;
}
for(const [name,values] of m.presets){
  check.equal(values.length,m.controls.length);
  values.forEach((v,i)=>{
    const [,,min,max,step]=m.controls[i];
    check.ok(v>=min&&v<=max&&Math.abs((v-min)/step-Math.round((v-min)/step))<1e-6,name);
  });
  test(values);
}
for(let n=0;n<81;n++)test(m.controls.map((c,i)=>[c[2],c[5],c[3]][Math.floor(n/3**i)%3]));
console.log(m.title+' · '+count+' scenarios checked');
