// first subarray starts at 0 (cost nums[0]). Choose leftmost extra start i1>=1;
// k-2 smallest with two heaps + lazy deletion and a running low-sum. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} dist
 * @return {number}
 */
var minimumCost = function (nums, k, dist) {
  const n = nums.length;
  const m = k - 2; // count of smallest to keep in window
  // max-heap for the `low` set, min-heap for `high` set; store values
  const low = [], high = []; // low: max-heap, high: min-heap
  const lowLazy = new Map(), highLazy = new Map();
  let lowSize = 0, highSize = 0, sumLow = 0;
  const upL = (i) => { while (i > 0) { const p = (i - 1) >> 1; if (low[p] < low[i]) { [low[p], low[i]] = [low[i], low[p]]; i = p; } else break; } };
  const downL = (i) => { for (;;) { let l = 2 * i + 1, r = l + 1, b = i; if (l < low.length && low[l] > low[b]) b = l; if (r < low.length && low[r] > low[b]) b = r; if (b === i) break;[low[b], low[i]] = [low[i], low[b]]; i = b; } };
  const pushL = (v) => { low.push(v); upL(low.length - 1); };
  const upH = (i) => { while (i > 0) { const p = (i - 1) >> 1; if (high[p] > high[i]) { [high[p], high[i]] = [high[i], high[p]]; i = p; } else break; } };
  const downH = (i) => { for (;;) { let l = 2 * i + 1, r = l + 1, b = i; if (l < high.length && high[l] < high[b]) b = l; if (r < high.length && high[r] < high[b]) b = r; if (b === i) break;[high[b], high[i]] = [high[i], high[b]]; i = b; } };
  const pushH = (v) => { high.push(v); upH(high.length - 1); };
  const pruneL = () => { while (low.length) { const t = low[0]; const c = lowLazy.get(t) || 0; if (c > 0) { lowLazy.set(t, c - 1); low[0] = low[low.length - 1]; low.pop(); if (low.length) downL(0); } else break; } };
  const pruneH = () => { while (high.length) { const t = high[0]; const c = highLazy.get(t) || 0; if (c > 0) { highLazy.set(t, c - 1); high[0] = high[high.length - 1]; high.pop(); if (high.length) downH(0); } else break; } };
  const physPopL = () => { pruneL(); const v = low[0]; low[0] = low[low.length - 1]; low.pop(); if (low.length) downL(0); return v; };
  const physPopH = () => { pruneH(); const v = high[0]; high[0] = high[high.length - 1]; high.pop(); if (high.length) downH(0); return v; };
  const rebalance = () => {
    while (lowSize < m && highSize > 0) { const v = physPopH(); highSize--; pushL(v); lowSize++; sumLow += v; }
    while (lowSize > m) { const v = physPopL(); lowSize--; sumLow -= v; pushH(v); highSize++; }
  };
  const add = (x) => {
    pruneL();
    if (lowSize < m || (low.length && x <= low[0])) { pushL(x); lowSize++; sumLow += x; }
    else { pushH(x); highSize++; }
    rebalance();
  };
  const remove = (x) => {
    pruneL();
    if (lowSize > 0 && low.length && x <= low[0]) { lowLazy.set(x, (lowLazy.get(x) || 0) + 1); lowSize--; sumLow -= x; }
    else { highLazy.set(x, (highLazy.get(x) || 0) + 1); highSize--; }
    rebalance();
  };
  // init window for i1 = 1: indices 2 .. min(n-1, 1+dist)
  let R = Math.min(n - 1, 1 + dist);
  for (let idx = 2; idx <= R; idx++) add(nums[idx]);
  let best = Infinity;
  for (let i1 = 1; i1 <= n - 1; i1++) {
    // window currently = (i1, i1+dist]; ensure it holds >= m elements
    if (lowSize + highSize >= m) {
      best = Math.min(best, nums[i1] + sumLow);
    }
    const rmIdx = i1 + 1;
    if (rmIdx <= n - 1 && rmIdx <= i1 + dist + 1 - 1) { /* rmIdx was in window (i1,i1+dist] since i1+1<=i1+dist for dist>=1 */ }
    if (rmIdx <= n - 1) remove(nums[rmIdx]);
    const addIdx = i1 + 1 + dist;
    if (addIdx <= n - 1) add(nums[addIdx]);
  }
  return nums[0] + best;
};
