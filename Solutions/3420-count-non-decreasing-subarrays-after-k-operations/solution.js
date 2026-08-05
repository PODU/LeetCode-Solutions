// with only increments, the min cost to make a subarray non-decreasing sets each element to the
// running prefix maximum: cost(l, r) = sum_{i=l}^{r} max(a[l..i]) - (P[r+1] - P[l]), where P is the
// form a suffix and the minimal valid l only moves forward (two pointers)
// let G(l) = sum_{i=l}^{r} max(a[l..i]) + P[l]; then cost(l,r) <= k  <=>  G(l) <= k + P[r+1]
// as r grows, G(l) gains max(a[l..r]) each step. Maintain the current max(a[l..r]) as piecewise-
// constant segments in a monotonic stack; a segment with value v contributes v per step, so store it
// lazily as G(l) = base(l) + v * (r - stamp) and flush base (a Fenwick range-add) only when a segment
// is absorbed by a larger incoming value. Point-query G(L) drives the two pointer. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countNonDecreasingSubarrays = function (nums, k) {
  const n = nums.length;
  const P = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];

  const bit = new Float64Array(n + 2);
  const fAdd = (i, v) => { for (i++; i <= n; i += i & -i) bit[i] += v; };
  const rangeAdd = (lo, hi, v) => { fAdd(lo, v); fAdd(hi + 1, -v); };
  const pointQuery = (i) => { let s = 0; for (i++; i > 0; i -= i & -i) s += bit[i]; return s; };

  // monotonic stack of segments [head..tail]: val (non-increasing by lo), lo, stamp
  const segVal = new Float64Array(n + 1);
  const segLo = new Int32Array(n + 1);
  const segStamp = new Int32Array(n + 1);
  let head = 0, tail = -1; // empty

  let L = 0, ans = 0;
  for (let r = 0; r < n; r++) {
    const x = nums[r];
    let mergedLo = r;
    let curHi = r - 1;
    while (tail >= head && segVal[tail] <= x) {
      const v = segVal[tail], lo = segLo[tail], stamp = segStamp[tail];
      if (r - 1 > stamp) rangeAdd(lo, curHi, v * ((r - 1) - stamp)); // flush steps (stamp, r-1]
      mergedLo = lo;
      curHi = lo - 1;
      tail--;
    }
    tail++;
    segVal[tail] = x; segLo[tail] = mergedLo; segStamp[tail] = r - 1;
    // base for the new element r is P[r]  (G(r) at step r-1 == P[r])
    rangeAdd(r, r, P[r]);

    // two-pointer: advance L while cost(L,r) > k, i.e. G(L) > k + P[r+1]
    const limit = k + P[r + 1];
    while (L <= r) {
      while (head < tail && L > (segLo[head + 1] - 1)) head++;
      const v = segVal[head], s = segStamp[head];
      const G = pointQuery(L) + v * (r - s);
      if (G > limit) L++; else break;
    }
    ans += r - L + 1;
  }
  return ans;
};
