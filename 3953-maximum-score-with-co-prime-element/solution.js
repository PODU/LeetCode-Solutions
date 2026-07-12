// cnt(v) = #elements sharing a prime with v, via Mobius over squarefree
/**
 * @param {number[]} nums
 * @param {number} maxVal
 * @return {number}
 */
var maxScore = function (nums, maxVal) {
  const n = nums.length;
  const V = 100001;
  const spf = new Int32Array(V);
  for (let i = 2; i < V; i++) {
    if (spf[i] === 0) {
      for (let j = i; j < V; j += i) if (spf[j] === 0) spf[j] = i;
    }
  }
  const cntVal = new Int32Array(V);
  let maxNum = 1;
  for (const v of nums) {
    cntVal[v]++;
    if (v > maxNum) maxNum = v;
  }
  const lim = Math.max(maxNum, maxVal);
  const cntDiv = new Int32Array(lim + 1); // #elements divisible by d
  for (let d = 1; d <= lim; d++) {
    let t = 0;
    for (let m = d; m <= maxNum; m += d) t += cntVal[m];
    cntDiv[d] = t;
  }
  const primes = new Int32Array(7);
  const divs = new Int32Array(64);
  const mu = new Int32Array(64);
  const cntShare = (v) => {
    // n - sum over squarefree d | v of mu(d)*cntDiv[d]
    let np = 0;
    let x = v;
    while (x > 1) {
      const p = spf[x];
      primes[np++] = p;
      while (x % p === 0) x /= p;
    }
    if (np === 0) return 0; // v == 1 coprime with all
    let nd = 1;
    divs[0] = 1; mu[0] = 1;
    for (let a = 0; a < np; a++) {
      const p = primes[a];
      for (let b = 0; b < nd; b++) {
        divs[nd + b] = divs[b] * p;
        mu[nd + b] = -mu[b];
      }
      nd <<= 1;
    }
    let coprime = 0;
    for (let b = 0; b < nd; b++) coprime += mu[b] * cntDiv[divs[b]];
    return n - coprime;
  };
  let ans = -Infinity;
  const seen = new Set();
  for (const v of nums) {
    if (seen.has(v)) continue;
    seen.add(v);
    const c = cntShare(v);
    const score = v - c + (v > 1 ? 1 : 0);
    if (score > ans) ans = score;
  }
  // overwrite one element with v
  for (let v = 1; v <= maxVal; v++) {
    const c = v === 1 ? 0 : cntShare(v);
    const score = v - 1 - Math.max(0, c - 1);
    if (score > ans) ans = score;
  }
  return ans;
};
