// binary-search the answer L (the maximum allowed identical-run length). feasible(L) = the minimum
// flips to make every run <= L is at most numOps, and it is monotonic in L. For L == 1 the string
// L >= 2, each maximal run of length r needs floor(r / (L + 1)) flips (a lone flipped char sits
// inside the run and never forms a long run), summed over runs. O(n log n)
/**
 * @param {string} s
 * @param {number} numOps
 * @return {number}
 */
var minLength = function (s, numOps) {
  const n = s.length;
  // maximal run lengths
  const runs = [];
  let i = 0;
  while (i < n) { let j = i; while (j < n && s[j] === s[i]) j++; runs.push(j - i); i = j; }
  // flips to make alternating (L == 1)
  let a = 0, b = 0; // diffs to pattern starting with '0' / '1'
  for (let p = 0; p < n; p++) {
    const want0 = (p & 1) === 0 ? 48 : 49; // '0' at even for pattern A
    const c = s.charCodeAt(p);
    if (c !== want0) a++;
    if (c === want0) b++; // pattern B is the complement
  }
  const altCost = Math.min(a, b);
  const feasible = (L) => {
    if (L === 1) return altCost <= numOps;
    let cost = 0;
    for (const r of runs) cost += Math.floor(r / (L + 1));
    return cost <= numOps;
  };
  let lo = 1, hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (feasible(mid)) hi = mid; else lo = mid + 1;
  }
  return lo;
};
