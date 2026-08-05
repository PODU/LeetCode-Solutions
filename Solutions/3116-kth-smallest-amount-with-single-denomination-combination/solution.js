// their LCM. Binary search the smallest X whose Count(X) >= k. Upper bound
// min(coins)*k. O(2^n log(min*k))
/**
 * @param {number[]} coins
 * @param {number} k
 * @return {number}
 */
var findKthSmallest = function (coins, k) {
  const n = coins.length;
  const gcd = (a, b) => { while (b) { const t = a % b; a = b; b = t; } return a; };
  const subs = []; // [lcm, sign] for usable (non-overflowing) subsets
  for (let mask = 1; mask < (1 << n); mask++) {
    let l = 1, bits = 0, ok = true;
    for (let i = 0; i < n; i++) if (mask & (1 << i)) {
      bits++;
      l = l / gcd(l, coins[i]) * coins[i];
      if (l > 2e15) { ok = false; break; }
    }
    if (ok) subs.push([l, bits % 2 === 1 ? 1 : -1]);
  }
  const count = (X) => {
    let c = 0;
    for (const [l, sign] of subs) c += sign * Math.floor(X / l);
    return c;
  };
  let lo = 1, hi = Math.min(...coins) * k;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (count(mid) >= k) hi = mid; else lo = mid + 1;
  }
  return lo;
};
