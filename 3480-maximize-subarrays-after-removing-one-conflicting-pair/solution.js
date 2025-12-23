// value v sits at position v. A pair [a,b] (lo=min, hi=max) forbids subarrays [l,r] with l<=lo and
// hi<=r. For a fixed r, threshold(r) = max lo over pairs with hi<=r; the good left-endpoints are
// (threshold(r), r], giving r - threshold(r) good subarrays. Sweep r keeping the top two lo among
/**
 * @param {number} n
 * @param {number[][]} conflictingPairs
 * @return {number}
 */
var maxSubarrays = function (n, conflictingPairs) {
  // assign each pair an id to accumulate gain; pack (lo,id) per hi
  let id = 0;
  const gain = [];
  const byHiId = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of conflictingPairs) {
    const lo = Math.min(a, b), hi = Math.max(a, b);
    byHiId[hi].push([lo, id]);
    gain.push(0);
    id++;
  }
  let top1 = 0, top1id = -1, top2 = 0;
  let baseline = 0;
  const total = n * (n + 1) / 2;
  for (let r = 1; r <= n; r++) {
    for (const [lo, pid] of byHiId[r]) {
      if (lo > top1) { top2 = top1; top1 = lo; top1id = pid; }
      else if (lo > top2) top2 = lo;
    }
    baseline += top1;
    if (top1id >= 0) gain[top1id] += top1 - top2;
  }
  let maxGain = 0;
  for (const g of gain) if (g > maxGain) maxGain = g;
  return total - baseline + maxGain;
};
