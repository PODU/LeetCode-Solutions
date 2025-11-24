// choose up to 4 pairwise non-overlapping intervals (sharing an endpoint counts as overlapping) to
// (dp[i+1][j]) or take i and jump to the first interval whose left > intervals[i].right
// (dp[next][j-1]), merging i's original index into the sorted list. "Better" means larger weight, or
// on a tie the lexicographically smaller list. O(n * 4) states with an O(log n) jump each
/**
 * @param {number[][]} intervals
 * @return {number[]}
 */
var maximumWeight = function (intervals) {
  const n = intervals.length;
  const idx = [...Array(n).keys()].sort((a, b) => intervals[a][0] - intervals[b][0]);
  const l = new Array(n), r = new Array(n), w = new Array(n), orig = new Array(n);
  for (let i = 0; i < n; i++) { const o = idx[i]; l[i] = intervals[o][0]; r[i] = intervals[o][1]; w[i] = intervals[o][2]; orig[i] = o; }

  // next[i] = first position p>i with l[p] > r[i]
  const firstGreater = (x) => { let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (l[m] <= x) lo = m + 1; else hi = m; } return lo; };
  const nxt = new Int32Array(n);
  for (let i = 0; i < n; i++) nxt[i] = firstGreater(r[i]);

  // compare two candidates {W, list}; return true if A is strictly better than B
  const mergeInsert = (o, list) => { // insert o into sorted list, return new sorted array
    const res = new Array(list.length + 1);
    let p = 0;
    while (p < list.length && list[p] < o) { res[p] = list[p]; p++; }
    res[p] = o;
    for (let q = p; q < list.length; q++) res[q + 1] = list[q];
    return res;
  };
  const lexLess = (a, b) => { // a < b lexicographically (arrays of numbers)
    const m = Math.min(a.length, b.length);
    for (let i = 0; i < m; i++) { if (a[i] !== b[i]) return a[i] < b[i]; }
    return a.length < b.length;
  };
  const better = (A, B) => { // A better than B?
    if (A.W !== B.W) return A.W > B.W;
    return lexLess(A.list, B.list);
  };

  const dp = Array.from({ length: n + 1 }, () => new Array(5));
  for (let j = 0; j <= 4; j++) dp[n][j] = { W: 0, list: [] };
  for (let i = n - 1; i >= 0; i--) {
    dp[i][0] = { W: 0, list: [] };
    for (let j = 1; j <= 4; j++) {
      let best = dp[i + 1][j]; // skip
      const sub = dp[nxt[i]][j - 1];
      const takeW = w[i] + sub.W;
      const takeList = mergeInsert(orig[i], sub.list);
      const take = { W: takeW, list: takeList };
      if (better(take, best)) best = take;
      dp[i][j] = best;
    }
  }
  return dp[0][4].list;
};
