// whose most recent adjacent difference is exactly d. Processing elements left to right, adding a
// current value c after a previous value p forms difference |c-p|, which is allowed only if p's
// suffix-max over d per value for O(1) lookups. O(n * 300)
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubsequence = function (nums) {
  const V = 300, MAXD = 300; // difference index MAXD means "no constraint yet"
  const dp = Array.from({ length: V + 1 }, () => new Int32Array(MAXD + 1));
  const suf = Array.from({ length: V + 1 }, () => new Int32Array(MAXD + 2));
  let ans = 1;
  for (const c of nums) {
    let bestForC = new Int32Array(MAXD + 1);
    for (let p = 1; p <= V; p++) {
      const diff = Math.abs(c - p);
      if (diff > 299) continue;
      // extend a subsequence ending at p whose last diff >= diff
      const prev = suf[p][diff];
      if (prev > 0) { const cand = prev + 1; if (cand > bestForC[diff]) bestForC[diff] = cand; }
    }
    // merge into dp[c]
    // single-element base at MAXD
    if (1 > dp[c][MAXD]) dp[c][MAXD] = 1;
    for (let d = 0; d <= 299; d++) if (bestForC[d] > dp[c][d]) dp[c][d] = bestForC[d];
    // recompute suffix-max for value c and track answer
    let run = 0;
    for (let d = MAXD; d >= 0; d--) { if (dp[c][d] > run) run = dp[c][d]; suf[c][d] = run; }
    if (run > ans) ans = run;
  }
  return ans;
};
