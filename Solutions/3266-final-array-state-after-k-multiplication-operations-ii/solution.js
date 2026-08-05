// once in ascending order, preserving order -- so the remaining r ops distribute as
// elements (in ascending order). Apply the bulk via modular exponentiation, then mod
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} multiplier
 * @return {number[]}
 */
var getFinalState = function (nums, k, multiplier) {
  const P = 1000000007n;
  const n = nums.length;
  if (multiplier === 1) return nums.map(v => Number(BigInt(v) % P));

  const M = BigInt(multiplier);
  // min-heap of [BigInt value, index], ordered by value then index
  const hv = new Array(n); // bigInt values
  const hi = new Int32Array(n); // indices
  for (let i = 0; i < n; i++) { hv[i] = BigInt(nums[i]); hi[i] = i; }
  const less = (x, y) => hv[x] < hv[y] || (hv[x] === hv[y] && hi[x] < hi[y]);
  const swap = (x, y) => { const tv = hv[x]; hv[x] = hv[y]; hv[y] = tv; const ti = hi[x]; hi[x] = hi[y]; hi[y] = ti; };
  const down = (i, sz) => {
    for (;;) {
      let l = 2 * i + 1, r = l + 1, sm = i;
      if (l < sz && less(l, sm)) sm = l;
      if (r < sz && less(r, sm)) sm = r;
      if (sm === i) break;
      swap(i, sm); i = sm;
    }
  };
  for (let i = (n >> 1) - 1; i >= 0; i--) down(i, n);

  let globalMax = 0n;
  for (let i = 0; i < n; i++) if (hv[i] > globalMax) globalMax = hv[i];

  let ops = 0;
  while (ops < k) {
    // with '>=', a tie (equal values) would let the smaller index be re-picked, breaking
    // the clean-rotation assumption the bulk phase relies on
    if (hv[0] * M > globalMax) break; // balanced -> bulk phase
    hv[0] = hv[0] * M;
    if (hv[0] > globalMax) globalMax = hv[0];
    down(0, n);
    ops++;
  }

  const res = new Array(n);
  const remaining = k - ops;
  if (remaining === 0) {
    for (let i = 0; i < n; i++) res[hi[i]] = Number(hv[i] % P);
    return res;
  }
  // pop all in ascending order
  const order = new Array(n);
  let sz = n;
  for (let t = 0; t < n; t++) {
    order[t] = { v: hv[0], idx: hi[0] };
    sz--;
    hv[0] = hv[sz]; hi[0] = hi[sz];
    down(0, sz);
  }
  const full = Math.floor(remaining / n);
  const extra = remaining % n;
  const Mm = M % P;
  const modpow = (base, exp) => {
    let r = 1n; base %= P; let e = BigInt(exp);
    while (e > 0n) { if (e & 1n) r = (r * base) % P; base = (base * base) % P; e >>= 1n; }
    return r;
  };
  for (let t = 0; t < n; t++) {
    const e = full + (t < extra ? 1 : 0);
    const val = (order[t].v % P) * modpow(Mm, e) % P;
    res[order[t].idx] = Number(val);
  }
  return res;
};
