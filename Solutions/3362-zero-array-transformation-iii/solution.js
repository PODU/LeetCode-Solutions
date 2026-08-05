// we must KEEP a set of queries so that every index i is covered by at least nums[i] of them
// (each covering query supplies one decrement); maximizing removals = maximizing (m - kept), so
// keep as few as possible. Sweep i left to right: push every query with l <= i into a max-heap
// query reaching farthest right (largest r >= i); if none, it's impossible -> -1. A difference
// counter expires kept queries once i passes their r. O((n + m) log m)
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var maxRemoval = function (nums, queries) {
  const n = nums.length, m = queries.length;
  const qs = queries.slice().sort((a, b) => a[0] - b[0]);
  // max-heap of r values
  const heap = [];
  const push = (v) => {
    heap.push(v); let i = heap.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (heap[p] >= heap[i]) break; const t = heap[p]; heap[p] = heap[i]; heap[i] = t; i = p; }
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) { heap[0] = last; let i = 0; const sz = heap.length; for (;;) { let l = 2 * i + 1, r = l + 1, b = i; if (l < sz && heap[l] > heap[b]) b = l; if (r < sz && heap[r] > heap[b]) b = r; if (b === i) break; const t = heap[b]; heap[b] = heap[i]; heap[i] = t; i = b; } }
    return top;
  };
  const expire = new Int32Array(n + 1);
  let cur = 0, j = 0, kept = 0;
  for (let i = 0; i < n; i++) {
    cur -= expire[i];
    while (j < m && qs[j][0] <= i) { push(qs[j][1]); j++; }
    while (cur < nums[i]) {
      if (heap.length === 0 || heap[0] < i) return -1;
      const R = pop();
      kept++; cur++; expire[R + 1]++;
    }
  }
  return m - kept;
};
