// binary search the earliest second s. For a fixed s, decide which indices to
// zero via the "set to 0" op (cheap: 1 second at an occurrence + a later mark
// second) versus by decrementing (nums[i] seconds + a mark). Zeroing index i
// nums[i]. Sweeping seconds backward, each index's set-op is placed at its FIRST
// occurrence (leaving the most room to the right for its mark); a min-heap keeps
// the most valuable set-ops when mark-seconds ("free") run short. Finally the
// remaining free seconds must cover the (n-K) plain marks plus all leftover
// decrements. O((n+m) log n log m)
/**
 * @param {number[]} nums
 * @param {number[]} changeIndices
 * @return {number}
 */
var earliestSecondToMarkIndices = function (nums, changeIndices) {
  const n = nums.length, m = changeIndices.length;
  const total = nums.reduce((a, b) => a + b, 0);
  const hpush = (h, hs, v) => { h.push(v); let i = h.length - 1; while (i) { const p = (i - 1) >> 1; if (h[p] <= h[i]) break;[h[p], h[i]] = [h[i], h[p]]; i = p; } };
  const hpop = (h) => { const t = h[0], l = h.pop(); if (h.length) { h[0] = l; let i = 0; for (; ;) { let a = 2 * i + 1, b = a + 1, s = i; if (a < h.length && h[a] < h[s]) s = a; if (b < h.length && h[b] < h[s]) s = b; if (s === i) break;[h[s], h[i]] = [h[i], h[s]]; i = s; } } return t; };

  const check = (s) => {
    const firstOcc = new Array(n).fill(-1);
    for (let t = s - 1; t >= 0; t--) firstOcc[changeIndices[t] - 1] = t;
    const heap = []; let heapSum = 0, free = 0;
    for (let t = s - 1; t >= 0; t--) {
      const idx = changeIndices[t] - 1;
      if (nums[idx] > 1 && firstOcc[idx] === t) {
        hpush(heap, heapSum, nums[idx]); heapSum += nums[idx];
        if (free > 0) free--;
        else { heapSum -= hpop(heap); free++; } // keep only the most valuable set-ops
      } else {
        free++;
      }
    }
    const K = heap.length;
    return free >= (n - K) + (total - heapSum);
  };

  let lo = 1, hi = m, ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (check(mid)) { ans = mid; hi = mid - 1; } else lo = mid + 1;
  }
  return ans;
};
