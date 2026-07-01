// each value reduces along divisor chains through present values:
// best[v] = min over present divisors' best; propagate ascending via a
// multiples sieve. O(V log V)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minArraySum = function (nums) {
  const MAX = 100001;
  const present = new Uint8Array(MAX);
  for (const v of nums) present[v] = 1;
  const best = new Float64Array(MAX).fill(Infinity);
  for (let v = 1; v < MAX; v++) {
    if (!present[v]) continue;
    if (v < best[v]) best[v] = v;
    for (let m = 2 * v; m < MAX; m += v) {
      if (present[m] && best[v] < best[m]) best[m] = best[v];
    }
  }
  let sum = 0;
  for (const v of nums) sum += best[v];
  return sum;
};
