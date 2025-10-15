// count, for every value d, how many pairs have gcd exactly d, without enumerating pairs
// cntMul[d] = how many numbers are divisible by d (sieve). Pairs whose gcd is a multiple of
// d = C(cntMul[d], 2); subtract exact counts of larger multiples (processed top-down) to get
// exact[d]. Then the sorted gcdPairs array has value d appearing exact[d] times, so a prefix
/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
var gcdValues = function (nums, queries) {
  let M = 0;
  for (const v of nums) if (v > M) M = v;
  const freq = new Float64Array(M + 1);
  for (const v of nums) freq[v]++;
  const cntMul = new Float64Array(M + 1);
  for (let d = 1; d <= M; d++) {
    let s = 0;
    for (let m = d; m <= M; m += d) s += freq[m];
    cntMul[d] = s;
  }
  const exact = new Float64Array(M + 1);
  for (let d = M; d >= 1; d--) {
    let pairs = cntMul[d] * (cntMul[d] - 1) / 2;
    for (let m = 2 * d; m <= M; m += d) pairs -= exact[m];
    exact[d] = pairs;
  }
  const cum = new Float64Array(M + 1);
  let run = 0;
  for (let d = 1; d <= M; d++) { run += exact[d]; cum[d] = run; }
  const ans = [];
  for (const q of queries) {
    // smallest d with cum[d] > q
    let lo = 1, hi = M;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cum[mid] > q) hi = mid; else lo = mid + 1;
    }
    ans.push(lo);
  }
  return ans;
};
