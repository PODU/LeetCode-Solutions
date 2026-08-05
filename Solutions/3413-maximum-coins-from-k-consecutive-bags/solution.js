// some segment's right edge. Sort the non-overlapping segments by left edge, and for each candidate
// window compute the total coins with binary search + prefix sums (full segments in range plus the
// two boundary partial overlaps). O(n log n)
/**
 * @param {number[][]} coins
 * @param {number} k
 * @return {number}
 */
var maximumCoins = function (coins, k) {
  const segs = coins.slice().sort((a, b) => a[0] - b[0]);
  const n = segs.length;
  const L = segs.map(s => s[0]);
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + (segs[i][1] - segs[i][0] + 1) * segs[i][2];

  const upperBound = (x) => { let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (L[m] <= x) lo = m + 1; else hi = m; } return lo; };

  const windowSum = (winL) => {
    const winR = winL + k - 1;
    let b = upperBound(winR) - 1; // last index with L <= winR
    if (b < 0) return 0;
    // leftmost overlapping = first seg with r >= winL; scan not needed: find first seg with l such that... use r
    // find first index a with segs[a].r >= winL (segs sorted by l, r not sorted, but non-overlapping => r also increasing)
    // since segments are non-overlapping and sorted by l, their r are also increasing
    let alo = 0, ahi = b + 1;
    while (alo < ahi) { const m = (alo + ahi) >> 1; if (segs[m][1] >= winL) ahi = m; else alo = m + 1; }
    const a = alo;
    if (a > b) return 0;
    if (a === b) {
      const s = segs[a];
      const ov = Math.min(winR, s[1]) - Math.max(winL, s[0]) + 1;
      return ov > 0 ? ov * s[2] : 0;
    }
    // full segments a+1 .. b-1
    let total = prefix[b] - prefix[a + 1];
    const sa = segs[a], sb = segs[b];
    const ovA = Math.min(winR, sa[1]) - Math.max(winL, sa[0]) + 1;
    if (ovA > 0) total += ovA * sa[2];
    const ovB = Math.min(winR, sb[1]) - Math.max(winL, sb[0]) + 1;
    if (ovB > 0) total += ovB * sb[2];
    return total;
  };

  let ans = 0;
  for (const s of segs) {
    let cand = windowSum(s[0]); // window left edge at segment start
    if (cand > ans) ans = cand;
    cand = windowSum(s[1] - k + 1); // window right edge at segment end
    if (cand > ans) ans = cand;
  }
  return ans;
};
