// (best single element), represented by the smallest missing k. Enumerate
// distinct divisors > 1 of all values (sqrt each), Kadane per candidate,
// keep max diff with smallest k. O(n sqrt(V) + D * n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var divisibleGame = function (nums) {
  const MOD = 1000000007;
  const n = nums.length;
  const divs = new Set();
  for (const v of nums) {
    for (let d = 1; d * d <= v; d++) {
      if (v % d === 0) {
        if (d > 1) divs.add(d);
        if (v / d > 1) divs.add(v / d);
      }
    }
  }
  const cand = [...divs].sort((a, b) => a - b);
  let mn = Infinity;
  for (const v of nums) if (v < mn) mn = v;
  let bestDiff = -Infinity, bestK = Infinity;
  const consider = (diff, k) => {
    if (diff > bestDiff || (diff === bestDiff && k < bestK)) {
      bestDiff = diff;
      bestK = k;
    }
  };
  for (const k of cand) {
    let run = 0, best = -Infinity;
    for (let i = 0; i < n; i++) {
      const a = nums[i] % k === 0 ? nums[i] : -nums[i];
      run = run + a > a ? run + a : a;
      if (run > best) best = run;
    }
    consider(best, k);
  }
  // smallest k > 1 dividing nothing
  let k0 = 2;
  while (divs.has(k0)) k0++;
  consider(-mn, k0);
  const prod = bestDiff * bestK;
  return ((prod % MOD) + MOD) % MOD;
};
