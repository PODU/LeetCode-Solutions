// the previous (value, count) list with the new bucket via two pointers and
// running prefix sums. O(n * bucket) per call, buckets precomputed once
var BYDS = (function () {
  const m = [];
  for (let s = 0; s <= 50; s++) m.push([]);
  for (let v = 0; v <= 5000; v++) {
    let t = v, ss = 0;
    while (t) { ss += t % 10; t = (t / 10) | 0; }
    if (ss <= 50) m[ss].push(v);
  }
  return m;
})();
/**
 * @param {number[]} digitSum
 * @return {number}
 */
var countArrays = function (digitSum) {
  const MOD = 1000000007;
  let vals = BYDS[digitSum[0]] || [];
  if (vals.length === 0) return 0;
  let cnts = vals.map(() => 1);
  for (let i = 1; i < digitSum.length; i++) {
    const nv = BYDS[digitSum[i]] || [];
    if (nv.length === 0) return 0;
    const nc = new Array(nv.length).fill(0);
    let p = 0, run = 0;
    for (let j = 0; j < nv.length; j++) {
      while (p < vals.length && vals[p] <= nv[j]) {
        run = (run + cnts[p]) % MOD;
        p++;
      }
      nc[j] = run;
    }
    vals = nv;
    cnts = nc;
  }
  let tot = 0;
  for (const c of cnts) tot = (tot + c) % MOD;
  return tot;
};
