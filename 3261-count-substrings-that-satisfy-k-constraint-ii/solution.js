// A window is valid while it has <= k zeros OR <= k ones; once both exceed k it (and any
// extension) is invalid. So from each left index i there is a furthest valid end R[i],
// and R is non-decreasing in i -> compute all R[i] with a two-pointer in O(n)
// since R is non-decreasing, find the pivot i0 = first i with R[i] >= r:
/**
 * @param {string} s
 * @param {number} k
 * @param {number[][]} queries
 * @return {number[]}
 */
var countKConstraintSubstrings = function (s, k, queries) {
  const n = s.length;
  const R = new Int32Array(n);
  let r = 0, c0 = 0, c1 = 0;
  for (let i = 0; i < n; i++) {
    if (r < i) { r = i; c0 = 0; c1 = 0; }
    while (r < n) {
      const z = s.charCodeAt(r) === 48;
      const nc0 = c0 + (z ? 1 : 0), nc1 = c1 + (z ? 0 : 1);
      if (nc0 <= k || nc1 <= k) { c0 = nc0; c1 = nc1; r++; } else break;
    }
    R[i] = r - 1; // last valid end from i
    if (s.charCodeAt(i) === 48) c0--; else c1--;
  }
  // prefix sum of R (as doubles; values fit well under 2^53)
  const PR = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) PR[i + 1] = PR[i] + R[i];

  const ans = [];
  for (const [l, rr] of queries) {
    // find first i in [l, rr] with R[i] >= rr (binary search, R non-decreasing)
    let lo = l, hi = rr + 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (R[mid] >= rr) hi = mid; else lo = mid + 1;
    }
    const i0 = lo; // in [l, rr+1]
    let total = 0;
    if (i0 > l) {
      const cnt = i0 - l;
      const sumR = PR[i0] - PR[l];
      const sumI = (l + (i0 - 1)) * cnt / 2;
      total += sumR - sumI + cnt;
    }
    if (i0 <= rr) {
      const cnt = rr - i0 + 1;
      const sumI = (i0 + rr) * cnt / 2;
      total += (rr + 1) * cnt - sumI;
    }
    ans.push(total);
  }
  return ans;
};
