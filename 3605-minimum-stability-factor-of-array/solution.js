// unstable. Any stable subarray longer than L contains a stable window of length exactly L+1 (every
// sub-subarray of a gcd>=2 segment also has gcd>=2), so keeping the longest stable subarray <= L means
// search the smallest feasible L. For a fixed window length, greedily stab intervals by placing a breaker
// sparse table answers window-gcd in O(1). O(n log n + log n * n)
/**
 * @param {number[]} nums
 * @param {number} maxC
 * @return {number}
 */
var minStable = function (nums, maxC) {
  const n = nums.length;
  const gcd = (a, b) => { while (b) { const t = a % b; a = b; b = t; } return a; };
  let LOG = 1;
  while ((1 << LOG) <= n) LOG++;
  const sp = [Int32Array.from(nums)];
  for (let j = 1; j < LOG; j++) {
    const prev = sp[j - 1];
    const len = n - (1 << j) + 1;
    const cur = new Int32Array(Math.max(0, len));
    for (let i = 0; i < len; i++) cur[i] = gcd(prev[i], prev[i + (1 << (j - 1))]);
    sp.push(cur);
  }
  const logTable = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) logTable[i] = logTable[i >> 1] + 1;
  const rangeGcd = (l, r) => { // inclusive
    const k = logTable[r - l + 1];
    return gcd(sp[k][l], sp[k][r - (1 << k) + 1]);
  };

  // feasible(L): can we keep every stable subarray length <= L with <= maxC breakers?
  const feasible = (L) => {
    const W = L + 1;
    if (W > n) return true; // no window of that length exists
    let count = 0, lastBreak = -1;
    for (let i = 0; i + W - 1 < n; i++) {
      const j = i + W - 1;
      if (rangeGcd(i, j) >= 2) {
        if (lastBreak < i) { lastBreak = j; count++; if (count > maxC) return false; }
      }
    }
    return count <= maxC;
  };

  let lo = 0, hi = n, ans = n;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (feasible(mid)) { ans = mid; hi = mid - 1; } else lo = mid + 1;
  }
  return ans;
};
